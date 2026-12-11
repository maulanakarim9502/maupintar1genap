import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'src', 'data');

const kurikulum = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'kurikulum.json'), 'utf8'));
const suara = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'suara.json'), 'utf8'));

const BANNED_RE = /\b(lorem ipsum|TODO|FIXME|CONTOH DUMMY|PLACEHOLDER)\b/i;
const errors = [];
const summaryRows = [];

for (const m of kurikulum.mapel) {
  let mapelSub = 0;
  let mapelPG = 0;
  let mapelUr = 0;
  let mapelErr = 0;
  let mapelImg = 0;

  for (const b of m.bab) {
    for (const s of b.subBab) {
      mapelSub++;
      const absFile = path.join(DATA_DIR, s.file.replace(/^\.\//, ''));
      if (!fs.existsSync(absFile)) {
        errors.push(`[MISSING] ${s.id}: file ${s.file} tidak ada`);
        mapelErr++;
        continue;
      }
      const raw = fs.readFileSync(absFile, 'utf8');
      if (BANNED_RE.test(raw)) {
        errors.push(`[BANNED_TEXT] ${s.id}: ditemukan kata placeholder/TODO/lorem`);
        mapelErr++;
      }

      const d = JSON.parse(raw);

      // 1. Check PG = 20, valid choices, balanced keys (3-7 each), no duplicates
      if (!Array.isArray(d.pilgan) || d.pilgan.length !== 20) {
        errors.push(`[PG_COUNT] ${s.id}: jumlah PG = ${d.pilgan?.length}, harus 20`);
        mapelErr++;
      } else {
        mapelPG += d.pilgan.length;
        const keyCount = { A: 0, B: 0, C: 0, D: 0 };
        const seenSoal = new Set();
        for (const q of d.pilgan) {
          if (!['A', 'B', 'C', 'D'].includes(q.kunci)) {
            errors.push(`[PG_KEY] ${q.id}: kunci tidak valid (${q.kunci})`);
            mapelErr++;
          } else {
            keyCount[q.kunci]++;
          }
          for (const opt of ['A', 'B', 'C', 'D']) {
            if (!q.pilihan?.[opt] || !String(q.pilihan[opt]).trim()) {
              errors.push(`[PG_OPT] ${q.id}: pilihan ${opt} kosong`);
              mapelErr++;
            }
          }
          const norm = q.soal.toLowerCase().replace(/[^a-z0-9]/g, '');
          if (seenSoal.has(norm)) {
            errors.push(`[PG_DUP] ${q.id}: duplikasi teks soal`);
            mapelErr++;
          }
          seenSoal.add(norm);
        }
        for (const k of ['A', 'B', 'C', 'D']) {
          if (keyCount[k] < 3 || keyCount[k] > 7) {
            errors.push(`[PG_BALANCE] ${s.id}: sebaran kunci ${k} = ${keyCount[k]} (harus 3–7)`);
            mapelErr++;
          }
        }
      }

      // 2. Check Uraian = 10, total score = 100, >= 6 tulis kembali
      if (!Array.isArray(d.uraian) || d.uraian.length !== 10) {
        errors.push(`[UR_COUNT] ${s.id}: jumlah uraian = ${d.uraian?.length}, harus 10`);
        mapelErr++;
      } else {
        mapelUr += d.uraian.length;
        const totalScore = d.uraian.reduce((sum, u) => sum + Number(u.skor || 0), 0);
        if (totalScore !== 100) {
          errors.push(`[UR_SCORE] ${s.id}: total skor uraian = ${totalScore}, harus 100`);
          mapelErr++;
        }
        const recallCount = d.uraian.filter((u) => u.tipeTulisKembali).length;
        if (recallCount < 6) {
          errors.push(`[UR_RECALL] ${s.id}: soal tulis kembali = ${recallCount}, minimal 6`);
          mapelErr++;
        }
      }

      // 3. Mandatory material fields: pengertian, >= 3 contoh, hafalkan, rangkuman, cp, atp, sumber, modulPorong
      if (!d.pengertian || d.pengertian.length < 15) {
        errors.push(`[MATERI] ${s.id}: pengertian kosong/terlalu pendek`);
        mapelErr++;
      }
      if (!Array.isArray(d.contoh) || d.contoh.length < 3) {
        errors.push(`[CONTOH] ${s.id}: contoh kurang dari 3`);
        mapelErr++;
      }
      if (!Array.isArray(d.hafalkan) || d.hafalkan.length < 5) {
        errors.push(`[HAFALKAN] ${s.id}: kotak hafalkan kurang dari 5 butir`);
        mapelErr++;
      }
      if (!Array.isArray(d.rangkuman) || d.rangkuman.length < 2) {
        errors.push(`[RANGKUMAN] ${s.id}: rangkuman kosong`);
        mapelErr++;
      }
      if (!Array.isArray(d.sumber) || d.sumber.length < 2) {
        errors.push(`[SUMBER] ${s.id}: sumber kurang`);
        mapelErr++;
      }
      if (!d.modulPorong) {
        errors.push(`[PORONG] ${s.id}: catatan modul pendamping Porong kosong`);
        mapelErr++;
      }

      // 4. Image metadata & existence check
      if (!Array.isArray(d.gambar) || d.gambar.length < 1) {
        errors.push(`[IMG] ${s.id}: tidak ada metadata gambar`);
        mapelErr++;
      } else {
        mapelImg += d.gambar.length;
        for (const g of d.gambar) {
          if (!g.caption || !g.alt || !g.prompt || !g.model || !g.statusCek) {
            errors.push(`[IMG_META] ${s.id}: metadata gambar tidak lengkap`);
            mapelErr++;
          }
          if (g.dibuatAI && g.file.startsWith('/src/')) {
            const imgAbs = path.join(ROOT, g.file.replace(/^\//, ''));
            if (!fs.existsSync(imgAbs)) {
              errors.push(`[IMG_FILE] ${s.id}: berkas gambar tidak ditemukan (${g.file})`);
              mapelErr++;
            }
          }
        }
      }

      // 5. Voice script presence
      if (!suara.subBab?.[s.id]?.teks) {
        errors.push(`[VOICE] ${s.id}: naskah suara tidak ada di suara.json`);
        mapelErr++;
      }
    }
  }

  summaryRows.push({
    mapel: m.namaPendek,
    bab: m.bab.length,
    subBab: mapelSub,
    pg: mapelPG,
    uraian: mapelUr,
    gambar: mapelImg,
    status: mapelErr === 0 ? 'LULUS' : `GAGAL (${mapelErr})`,
  });
}

console.log('\n=== LAPORAN VALIDASI OTOMATIS (BAGIAN 12) ===');
console.table(summaryRows);
console.log(
  `TOTAL: ${kurikulum.totalMapel} mapel | ${kurikulum.totalBab} bab | ${kurikulum.totalSubBab} sub bab | ${kurikulum.totalPG} PG | ${kurikulum.totalUraian} uraian`
);

if (errors.length > 0) {
  console.error(`\nDitemukan ${errors.length} galat:`);
  for (const e of errors.slice(0, 30)) console.error(' -', e);
  process.exit(1);
}

console.log('\nSTATUS: 100% LULUS SEMUA PEMERIKSAAN MUTU (0 GALAT).');
