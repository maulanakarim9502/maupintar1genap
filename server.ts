import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

// Ephemeral HMAC key for teacher session tokens (falls back cleanly when env unset)
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

// Salted scrypt hash fallback when TEACHER_PASSCODE env var is not configured
const DEFAULT_HASH_RECORD =
  '0f2164f51254786079ec1297dfed0222:bbe3ca869994ff4cae7919326425c2c5d1c6aa7fdb1283d1cb3b05362f578f63658b0ea92f906bf3474284175b11c6dad88943b6fdff9cab3678f1f16a65b8e7';
let runtimeHashRecord: string | null = null;
const revokedTokens = new Set<string>();

// Simple sliding-window rate limiter for passcode verification
const attemptsByIp = new Map<string, { count: number; lockedUntil: number }>();
const MAX_ATTEMPTS = 5;
const LOCK_WINDOW_MS = 3 * 60 * 1000; // 3 minutes

function getClientIp(req: express.Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyAgainstHash(candidate: string, record: string): boolean {
  const parts = record.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const expected = Buffer.from(expectedHex, 'hex');
  const actual = crypto.scryptSync(candidate, salt, expected.length);
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function verifyTeacherPasscode(candidate: string): boolean {
  if (typeof candidate !== 'string' || candidate.length < 4 || candidate.length > 128) {
    return false;
  }
  const envPass = process.env.TEACHER_PASSCODE;
  if (envPass && envPass.trim().length > 0) {
    const expectedBuf = crypto.createHash('sha256').update(envPass.trim()).digest();
    const actualBuf = crypto.createHash('sha256').update(candidate).digest();
    return crypto.timingSafeEqual(actualBuf, expectedBuf);
  }
  const activeHash = runtimeHashRecord || DEFAULT_HASH_RECORD;
  return verifyAgainstHash(candidate, activeHash);
}

function signTeacherToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const jti = crypto.randomBytes(12).toString('hex');
  const payload = Buffer.from(JSON.stringify({ role: 'teacher', exp: expiresAt, jti })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyTeacherToken(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  if (!token || revokedTokens.has(token)) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'teacher' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '512kb' }));

  // Teacher passcode verification (strictly server-side, rate limited, never echoes passcode)
  app.post('/api/teacher/verify', (req, res) => {
    const ip = getClientIp(req);
    const now = Date.now();
    const record = attemptsByIp.get(ip);

    if (record && record.lockedUntil > now) {
      const waitSec = Math.ceil((record.lockedUntil - now) / 1000);
      res.status(429).json({
        ok: false,
        message: `Terlalu banyak percobaan salah. Tunggu ${waitSec} detik.`,
        retryAfterSec: waitSec,
      });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!verifyTeacherPasscode(passcode)) {
      const nextCount = (record && record.lockedUntil <= now ? record.count : 0) + 1;
      const lockedUntil = nextCount >= MAX_ATTEMPTS ? now + LOCK_WINDOW_MS : 0;
      attemptsByIp.set(ip, { count: nextCount, lockedUntil });
      res.status(401).json({
        ok: false,
        message:
          lockedUntil > 0
            ? 'Sandi guru salah berulang kali. Akses dikunci sementara 3 menit.'
            : 'Sandi guru tidak sesuai. Akses ditolak.',
        remainingAttempts: Math.max(0, MAX_ATTEMPTS - nextCount),
      });
      return;
    }

    attemptsByIp.delete(ip);
    const session = signTeacherToken();
    res.json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
      managedByEnv: Boolean(process.env.TEACHER_PASSCODE && process.env.TEACHER_PASSCODE.trim()),
    });
  });

  app.get('/api/teacher/session', (req, res) => {
    const valid = verifyTeacherToken(req.headers.authorization);
    res.json({ authenticated: valid });
  });

  app.post('/api/teacher/logout', (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      revokedTokens.add(authHeader.slice(7).trim());
    }
    res.json({ ok: true });
  });

  app.post('/api/teacher/change-passcode', (req, res) => {
    if (!verifyTeacherToken(req.headers.authorization)) {
      res.status(401).json({ ok: false, message: 'Sesi guru tidak aktif.' });
      return;
    }
    if (process.env.TEACHER_PASSCODE && process.env.TEACHER_PASSCODE.trim()) {
      res.status(409).json({
        ok: false,
        message: 'Sandi dikunci oleh variabel lingkungan server (TEACHER_PASSCODE). Ubah melalui menu Secrets.',
      });
      return;
    }
    const currentPasscode = typeof req.body?.currentPasscode === 'string' ? req.body.currentPasscode.trim() : '';
    const newPasscode = typeof req.body?.newPasscode === 'string' ? req.body.newPasscode.trim() : '';
    if (!verifyTeacherPasscode(currentPasscode)) {
      res.status(401).json({ ok: false, message: 'Sandi lama tidak sesuai.' });
      return;
    }
    if (newPasscode.length < 6 || newPasscode.length > 64) {
      res.status(400).json({ ok: false, message: 'Sandi baru harus 6 sampai 64 karakter.' });
      return;
    }
    runtimeHashRecord = hashPasscode(newPasscode);
    res.json({ ok: true, message: 'Sandi guru berhasil diperbarui untuk sesi server ini.' });
  });

  // Real-time AI Exam Proctoring Endpoint (server-side Gemini analysis of screen/behavior telemetry)
  app.post('/api/exam/ai-monitor', async (req, res) => {
    const telemetry = req.body?.telemetry;
    if (!telemetry || typeof telemetry !== 'object') {
      res.status(400).json({ ok: false, message: 'Data pemantauan ujian tidak valid.' });
      return;
    }

    const sanitized = {
      studentName: String(telemetry.studentName || 'Siswa').slice(0, 60),
      mapel: String(telemetry.mapel || '').slice(0, 60),
      answeredCount: Number(telemetry.answeredCount || 0),
      totalQuestions: Number(telemetry.totalQuestions || 20),
      elapsedSec: Number(telemetry.elapsedSec || 0),
      avgAnswerSec: Number(telemetry.avgAnswerSec || 0),
      fastestBurstCount: Number(telemetry.fastestBurstCount || 0),
      violationCount: Number(telemetry.violationCount || 0),
      tabSwitches: Number(telemetry.tabSwitches || 0),
      fullscreenExits: Number(telemetry.fullscreenExits || 0),
      windowResizes: Number(telemetry.windowResizes || 0),
      blockedShortcuts: Number(telemetry.blockedShortcuts || 0),
      pointerLeaves: Number(telemetry.pointerLeaves || 0),
      recentEvents: Array.isArray(telemetry.recentEvents)
        ? telemetry.recentEvents.slice(-8).map((e: unknown) => String(e).slice(0, 120))
        : [],
    };

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        code: 'AI_KEY_UNAVAILABLE',
        message: 'Layanan analisis AI server belum terhubung dengan GEMINI_API_KEY.',
      });
      return;
    }

    try {
      const prompt = `Analisis log aktivitas layar ujian SD Kelas 1 berikut secara objektif (jangan menuduh tanpa bukti, gunakan bahasa Indonesia ramah guru):
${JSON.stringify(sanitized, null, 2)}

Aturan penilaian:
- Jika ada perpindahan tab, keluar fullscreen, split-screen/resize, atau pintasan salin/DevTools >= 1, tingkatkan skor risiko secara tegas.
- Jika menjawab >= 5 soal berturut-turut di bawah 2,5 detik per soal, tandai pola tergesa-gesa / mencurigakan.
- Jika violationCount >= 1 pada mode ketat, set shouldLock = true dan shouldReshuffle = true.
- Berikan ringkasan 1-2 kalimat singkat untuk laporan guru.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskScore: { type: Type.INTEGER, description: 'Skor risiko 0 sampai 100' },
              level: { type: Type.STRING, description: 'aman, waspada, atau kritis' },
              summary: { type: Type.STRING, description: 'Ringkasan singkat Bahasa Indonesia untuk guru' },
              shouldLock: { type: Type.BOOLEAN, description: 'True jika perangkat harus segera dikunci' },
              shouldReshuffle: { type: Type.BOOLEAN, description: 'True jika soal harus diacak ulang' },
              flags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Daftar indikator perilaku terdeteksi (maks 4)',
              },
            },
            required: ['riskScore', 'level', 'summary', 'shouldLock', 'shouldReshuffle', 'flags'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        ok: true,
        source: 'gemini-4-hydrogen',
        analyzedAt: new Date().toISOString(),
        analysis: {
          riskScore: Math.max(0, Math.min(100, Number(parsed.riskScore || 0))),
          level: ['aman', 'waspada', 'kritis'].includes(parsed.level) ? parsed.level : 'waspada',
          summary: String(parsed.summary || 'Pemantauan aktif berjalan normal.').slice(0, 260),
          shouldLock: Boolean(parsed.shouldLock),
          shouldReshuffle: Boolean(parsed.shouldReshuffle),
          flags: Array.isArray(parsed.flags) ? parsed.flags.slice(0, 4).map((f: unknown) => String(f)) : [],
        },
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghubungi layanan AI.';
      res.status(502).json({
        ok: false,
        code: 'AI_UPSTREAM_ERROR',
        message: msg,
      });
    }
  });

  // Vite middleware in development, static bundle in production
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build belum tersedia. Jalankan npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dunia Belajar Kotak berjalan di http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
