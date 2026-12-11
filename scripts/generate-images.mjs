// Skrip opsional build-time untuk membuat gambar unik per sub bab memakai Gemini Nano Banana.
// Jalankan di terminal server/lokal: GEMINI_API_KEY=... node scripts/generate-images.mjs
// Kunci API TIDAK pernah ditaruh di kode klien.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'src', 'data');
const OUT_DIR = path.join(ROOT, 'public', 'images');
const MODEL = 'gemini-3.1-flash-lite-image';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('GEMINI_API_KEY belum diatur. Jalankan: GEMINI_API_KEY=... node scripts/generate-images.mjs');
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const kurikulum = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'kurikulum.json'), 'utf8'));

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function generateWithRetry(prompt, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
      });
      const parts = res.candidates?.[0]?.content?.parts || [];
      const imgPart = parts.find((p) => p.inlineData?.data);
      if (!imgPart?.inlineData?.data) throw new Error('Respons tidak berisi gambar.');
      return Buffer.from(imgPart.inlineData.data, 'base64');
    } catch (err) {
      if (attempt === retries) throw err;
      await sleep(1500 * attempt);
    }
  }
}

async function main() {
  let done = 0;
  let skipped = 0;
  const failed = [];

  for (const m of kurikulum.mapel) {
    for (const b of m.bab) {
      for (const s of b.subBab) {
        const subFile = path.join(DATA_DIR, s.file.replace(/^\.\//, ''));
        const data = JSON.parse(fs.readFileSync(subFile, 'utf8'));
        for (let i = 0; i < data.gambar.length; i++) {
          const g = data.gambar[i];
          if (!g.dibuatAI) {
            skipped++;
            continue;
          }
          const targetDir = path.join(OUT_DIR, m.id, `bab-${b.babNo}`);
          fs.mkdirSync(targetDir, { recursive: true });
          const outName = `sub-${s.subBabNo}-${i + 1}.png`;
          const outPath = path.join(targetDir, outName);
          if (fs.existsSync(outPath)) {
            skipped++;
            continue;
          }
          try {
            console.log(`Membuat gambar ${m.id}/bab-${b.babNo}/${outName}...`);
            const buf = await generateWithRetry(g.prompt);
            fs.writeFileSync(outPath, buf);
            g.file = `/images/${m.id}/bab-${b.babNo}/${outName}`;
            g.model = MODEL;
            fs.writeFileSync(subFile, JSON.stringify(data, null, 2), 'utf8');
            done++;
            await sleep(800);
          } catch (err) {
            failed.push(`${s.id}: ${err.message}`);
          }
        }
      }
    }
  }

  console.log(`Selesai! Dibuat: ${done}, Dilewati: ${skipped}, Gagal: ${failed.length}`);
  if (failed.length) {
    fs.appendFileSync(
      path.join(ROOT, 'CATATAN_VERIFIKASI.md'),
      `\n\n## Log Kegagalan Gambar (${new Date().toISOString()})\n${failed.map((f) => `- ${f}`).join('\n')}\n`
    );
  }
}

main();
