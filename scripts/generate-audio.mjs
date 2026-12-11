// Skrip opsional build-time untuk membuat berkas audio statis MauPintar memakai Gemini TTS.
// Jalankan: GEMINI_API_KEY=... node scripts/generate-audio.mjs
// Kunci API TIDAK pernah ditaruh di kode klien.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const suaraPath = path.join(ROOT, 'src', 'data', 'suara.json');
const MODEL = 'gemini-3.8-flash-lite-tts';
const VOICE_NAME = 'Puck'; // Satu suara dasar ceria yang dikunci agar konsisten di seluruh aplikasi

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('GEMINI_API_KEY belum diatur. Jalankan: GEMINI_API_KEY=... node scripts/generate-audio.mjs');
  process.exit(1);
}

const ttsAi = new GoogleGenAI({
  apiKey,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const suara = JSON.parse(fs.readFileSync(suaraPath, 'utf8'));

async function synthToFile(text, outAbs) {
  if (fs.existsSync(outAbs)) return 'skip';
  fs.mkdirSync(path.dirname(outAbs), { recursive: true });
  const res = await ttsAi.models.generateContent({
    model: MODEL,
    contents: `${suara.gayaBaku}\n\nTeks:\n${text}`,
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: VOICE_NAME },
        },
      },
    },
  });
  const part = res.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part?.inlineData?.data) throw new Error('Audio kosong dari model TTS.');
  fs.writeFileSync(outAbs, Buffer.from(part.inlineData.data, 'base64'));
  return 'ok';
}

async function main() {
  const jobs = [];
  for (const [k, v] of Object.entries(suara.umum)) {
    jobs.push({ id: `umum/${k}`, text: v.teks, file: v.audioFile });
  }
  for (const [k, v] of Object.entries(suara.subBab)) {
    jobs.push({ id: k, text: v.teks, file: v.audioFile });
  }
  let ok = 0;
  let skip = 0;
  let fail = 0;
  for (const j of jobs) {
    const abs = path.join(ROOT, 'public', j.file.replace(/^\//, ''));
    try {
      const r = await synthToFile(j.text, abs);
      if (r === 'ok') ok++;
      else skip++;
    } catch (e) {
      console.error(`Gagal ${j.id}:`, e.message);
      fail++;
    }
  }
  console.log(`Audio selesai! Dibuat: ${ok}, Dilewati: ${skip}, Gagal: ${fail}`);
}

main();
