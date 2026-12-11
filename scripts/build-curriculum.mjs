import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMG, PART1_MAPEL } from './banks-part1.mjs';
import { PART2_MAPEL } from './banks-part2.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'src', 'data');

const ALL_MAPEL = [...PART1_MAPEL, ...PART2_MAPEL];
const OPTION_KEYS = ['A', 'B', 'C', 'D'];
const STYLE_BAKU =
  'Ilustrasi flat vector ramah siswa SD kelas 1, kartun lembut, warna cerah rapi, garis tegas, latar putih bersih (hemat tinta cetak A4), rasio 4:3, tanpa teks, tanpa huruf, tanpa angka, tanpa logo merek.';

function seededHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle(arr, seedStr) {
  const copy = [...arr];
  let seed = seededHash(seedStr);
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBalancedPilgan(mapelId, babNo, subBabNo, atp, qaPairs) {
  if (!Array.isArray(qaPairs) || qaPairs.length !== 20) {
    throw new Error(`Expected 20 QA pairs for ${mapelId} bab ${babNo} sub ${subBabNo}, got ${qaPairs?.length}`);
  }
  // Exact 5 A, 5 B, 5 C, 5 D balanced distribution, shuffled per sub-chapter (no predictable pattern)
  const targetKeys = seededShuffle(
    [
      'A', 'A', 'A', 'A', 'A',
      'B', 'B', 'B', 'B', 'B',
      'C', 'C', 'C', 'C', 'C',
      'D', 'D', 'D', 'D', 'D',
    ],
    `${mapelId}-${babNo}-${subBabNo}-keys`
  );

  return qaPairs.map((item, idx) => {
    const [stem, correct, d1, d2, d3, pembahasan] = item;
    const kunci = targetKeys[idx];
    const distractors = seededShuffle([d1, d2, d3], `${mapelId}-${babNo}-${subBabNo}-q${idx}`);
    const pilihan = { A: '', B: '', C: '', D: '' };
    let dPtr = 0;
    for (const k of OPTION_KEYS) {
      if (k === kunci) {
        pilihan[k] = correct;
      } else {
        pilihan[k] = distractors[dPtr++];
      }
    }
    const level = idx < 12 ? 'mudah' : idx < 18 ? 'sedang' : 'sulit';
    const soalText = stem.endsWith('?') || stem.endsWith('.') || stem.endsWith(':')
      ? stem
      : `${stem} ....`;
    return {
      id: `${mapelId}-b${babNo}-s${subBabNo}-pg${String(idx + 1).padStart(2, '0')}`,
      indikator: atp,
      soal: soalText,
      pilihan,
      kunci,
      pembahasan,
      level,
    };
  });
}

function buildUraian(mapelId, babNo, subBabNo, sub) {
  const idPrefix = `${mapelId}-b${babNo}-s${subBabNo}-ur`;
  const h = sub.hafalkan;
  const k = sub.kosakata;
  const c = sub.contoh;
  const qa = sub.qaPairs;

  // Exactly 10 uraian totaling 100 points; 7 are "Tuliskan kembali..." hafalan recall items
  const items = [
    {
      id: `${idPrefix}01`,
      indikator: `Menuliskan kembali pengertian ${sub.judul}`,
      soal: `Tuliskan kembali pengertian tentang "${sub.judul}" dengan kata-katamu sendiri!`,
      skor: 12,
      kunci: sub.pengertian,
      pedoman: 'Skor 12 bila inti pengertian lengkap dan benar; skor 6 bila sebagian benar; skor 2 bila mencoba menjawab.',
      jumlahGaris: 3,
      tipeTulisKembali: true,
    },
    {
      id: `${idPrefix}02`,
      indikator: `Menyebutkan contoh nyata ${sub.judul}`,
      soal: `Tuliskan kembali 2 contoh nyata tentang "${sub.judul}" yang kamu ketahui!`,
      skor: 12,
      kunci: `Contoh: 1) ${c[0]} 2) ${c[1]}`,
      pedoman: 'Skor 6 untuk setiap contoh yang benar (maksimal 12). Contoh lain yang sesuai tetap dinilai benar.',
      jumlahGaris: 3,
      tipeTulisKembali: true,
    },
    {
      id: `${idPrefix}03`,
      indikator: `Menulis ulang poin hafalan 1–2`,
      soal: `Tuliskan kembali 2 poin penting dari kotak "Hafalkan" pada materi "${sub.judul}"!`,
      skor: 12,
      kunci: `1) ${h[0]} 2) ${h[1]}`,
      pedoman: 'Skor 6 untuk tiap poin hafalan yang tepat dan jelas.',
      jumlahGaris: 3,
      tipeTulisKembali: true,
    },
    {
      id: `${idPrefix}04`,
      indikator: `Menulis arti kosakata penting 1`,
      soal: `Tuliskan kembali arti dari istilah "${k[0].istilah}"!`,
      skor: 8,
      kunci: `${k[0].istilah} artinya ${k[0].arti.toLowerCase()}.`,
      pedoman: 'Skor 8 bila arti sesuai tabel kosakata; skor 4 bila mendekati.',
      jumlahGaris: 2,
      tipeTulisKembali: true,
    },
    {
      id: `${idPrefix}05`,
      indikator: `Menulis arti kosakata penting 2`,
      soal: `Tuliskan kembali arti dari istilah "${k[1].istilah}"!`,
      skor: 8,
      kunci: `${k[1].istilah} artinya ${k[1].arti.toLowerCase()}.`,
      pedoman: 'Skor 8 bila arti sesuai tabel kosakata; skor 4 bila mendekati.',
      jumlahGaris: 2,
      tipeTulisKembali: true,
    },
    {
      id: `${idPrefix}06`,
      indikator: `Menulis kalimat sederhana dari kosakata`,
      soal: `Tuliskan kembali satu contoh kalimat pendek menggunakan kata "${k[2] ? k[2].istilah : k[0].istilah}"!`,
      skor: 10,
      kunci: k[2] ? k[2].contohKalimat : k[0].contohKalimat,
      pedoman: 'Skor 10 bila kalimat jelas, memuat kata kunci, dan diakhiri tanda baca.',
      jumlahGaris: 2,
      tipeTulisKembali: true,
    },
    {
      id: `${idPrefix}07`,
      indikator: `Menulis ulang poin hafalan lanjutan`,
      soal: `Tuliskan kembali 1 hal penting yang harus kamu ingat tentang: "${h[2] ? h[2].split(':')[0].split('.')[0] : sub.judul}"!`,
      skor: 10,
      kunci: h[2] || h[0],
      pedoman: 'Skor 10 bila makna sesuai dengan poin hafalan di materi.',
      jumlahGaris: 2,
      tipeTulisKembali: true,
    },
    {
      id: `${idPrefix}08`,
      indikator: sub.atp,
      soal: `Lengkapi dengan jawaban singkat: ${qa[0][0].endsWith('?') ? qa[0][0] : qa[0][0] + ' ____'}`,
      skor: 8,
      kunci: qa[0][1],
      pedoman: 'Skor 8 bila jawaban tepat; skor 0 bila kosong atau tidak sesuai.',
      jumlahGaris: 2,
      tipeTulisKembali: false,
    },
    {
      id: `${idPrefix}09`,
      indikator: sub.atp,
      soal: `Jawablah dengan singkat dan jelas: ${qa[3][0].endsWith('?') ? qa[3][0] : qa[3][0] + ' ____'}`,
      skor: 10,
      kunci: qa[3][1],
      pedoman: 'Skor 10 bila jawaban benar dan terbaca rapi.',
      jumlahGaris: 2,
      tipeTulisKembali: false,
    },
    {
      id: `${idPrefix}10`,
      indikator: `Penerapan materi dalam kehidupan sehari-hari`,
      soal: `Bagaimana cara kamu menerapkan materi "${sub.judul}" di rumah atau di sekolahmu? Tuliskan 1 kalimat pendek!`,
      skor: 10,
      kunci: `Contoh jawaban: ${c[c.length - 1]}`,
      pedoman: 'Skor 10 bila memberikan contoh perilaku nyata yang relevan dengan materi.',
      jumlahGaris: 3,
      tipeTulisKembali: false,
    },
  ];

  // Ensure exact total = 100
  const total = items.reduce((s, it) => s + it.skor, 0);
  if (total !== 100) {
    throw new Error(`Uraian total for ${idPrefix} is ${total}, expected 100`);
  }
  return items;
}

function buildPenjelasan(sub, mapelNama) {
  const pemantikUtama =
    Array.isArray(sub.pemantik) && sub.pemantik.length > 0
      ? sub.pemantik[0]
      : `Apa yang kamu ketahui tentang ${sub.judul}?`;

  const blocks = [
    {
      subjudul: '1. Apersepsi & Tujuan Belajar',
      paragraf: [
        `Tujuan Belajar: ${sub.atp}`,
        `Ayo pikirkan sejenak: ${pemantikUtama} Setelah membaca modul pendamping ini, kamu akan bisa menjelaskan, memberi contoh nyata, menghafalkan poin inti, dan menulis kembali dengan rapi.`,
      ],
    },
    {
      subjudul: '2. Uraian Materi Inti & Contoh Kontekstual',
      paragraf: [
        `Ayo kita pahami bersama materi ${sub.judul}! ${sub.pengertian}`,
        `Perhatikan contoh-contoh dekat dengan keseharian siswa kelas 1 SD berikut ini agar kamu makin paham:`,
      ],
      poin: sub.contoh,
    },
    {
      subjudul: `3. Ringkasan Tabel Inti (${sub.tabel.judul})`,
      paragraf: [
        `Tabel intisari berikut merangkum bagian pokok pada pelajaran ${mapelNama} sub bab ${sub.judul}. Baca pelan-pelan dan bandingkan setiap barisnya.`,
      ],
      tabel: sub.tabel,
    },
  ];

  if (sub.visualMath) {
    blocks.push({
      subjudul: `4. Peraga Visual (${sub.visualMath.judul})`,
      paragraf: [
        'Khusus Matematika kelas 1, gambar balok dan diagram memakai kotak hitung presisi agar setiap benda bisa dihitung satu per satu tanpa salah.',
      ],
      visualMath: sub.visualMath,
    });
  } else {
    blocks.push({
      subjudul: '4. Panduan Berlatih & Tulis Ulang (Pola Sigap Belajar)',
      paragraf: [
        'Tutup bukumu sebentar, lalu sebutkan kembali 3 poin dari kotak Hafalkan dengan suara lantang bersama ayah, ibu, atau guru.',
        'Setelah hafal, tuliskan kembali jawabanmu di bagian Soal Uraian dan kerjakan 20 soal Pilihan Ganda secara jujur!',
      ],
      poin: [
        `Langkah 1: Baca pelan kotak Pengertian tentang "${sub.judul}".`,
        'Langkah 2: Pahami arti kata kunci di tabel Kosakata.',
        'Langkah 3: Hafalkan butir-butir di kotak Hafalkan satu per satu.',
        'Langkah 4: Tutup materi lalu berlatih menulis ulang di Soal Uraian dan menguji diri pada 20 Soal Pilihan Ganda!',
      ],
    });
  }
  return blocks;
}

function run() {
  // Clean old generated subbab directories safely
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const kurikulumMapel = [];
  const suaraSubBab = {};
  let totalBab = 0;
  let totalSubBab = 0;
  let totalPG = 0;
  let totalUraian = 0;

  for (const m of ALL_MAPEL) {
    const babIndexList = [];
    for (const b of m.bab) {
      totalBab++;
      const subIndexList = [];
      const babDir = path.join(DATA_DIR, m.id, `bab-${b.babNo}`);
      fs.mkdirSync(babDir, { recursive: true });

      for (const s of b.subBab) {
        totalSubBab++;
        const subId = `${m.id}-bab${b.babNo}-sub${s.subBabNo}`;
        const relFile = `./${m.id}/bab-${b.babNo}/sub-${s.subBabNo}.json`;
        const absFile = path.join(babDir, `sub-${s.subBabNo}.json`);

        const pilgan = buildBalancedPilgan(m.id, b.babNo, s.subBabNo, s.atp, s.qaPairs);
        const uraian = buildUraian(m.id, b.babNo, s.subBabNo, s);
        totalPG += pilgan.length;
        totalUraian += uraian.length;

        const imgPath = s.isMathVisual ? '' : IMG[s.imgKey] || IMG.gotong;
        const gambarList = s.isMathVisual
          ? [
              {
                file: 'visual-svg-math',
                caption: `${s.visualMath.judul} — dibuat dengan diagram kotak presisi (bukan gambar AI) agar hitungan akurat 100%.`,
                alt: s.visualMath.judul,
                prompt: 'Dikecualikan dari gambar AI sesuai aturan Bagian 6.3: memakai visual balok/diagram SVG presisi.',
                model: 'svg-presisi-lokal',
                dibuatAI: false,
                statusCek: 'ok',
                catatan: 'Visual matematika memakai komponen SVG terukur agar jumlah benda tepat.',
              },
            ]
          : [
              {
                file: imgPath,
                caption: `${s.imgCaption} Ilustrasi dibuat dengan AI (Gemini Nano Banana).`,
                alt: `Ilustrasi materi ${s.judul} untuk siswa kelas 1 SD`,
                prompt: `${s.imgPrompt}. ${STYLE_BAKU}`,
                model: 'gemini-3.1-flash-lite-image',
                dibuatAI: true,
                statusCek: 'ok',
              },
            ];

        const pengantarSuara = `Halo teman hebat! Aku MauPintar! Yuk kita belajar ${m.namaPendek}, Bab ${b.babNo}, tentang ${s.judul}. Baca pelan-pelan kotak Pengertian dan Hafalkan, lalu coba tulis ulang ya! Semangat!`;

        suaraSubBab[subId] = {
          judul: `${m.namaPendek} · Bab ${b.babNo}.${s.subBabNo} ${s.judul}`,
          emosi: 'ceria',
          teks: pengantarSuara,
          stylePrompt:
            'Bacakan dalam Bahasa Indonesia dengan suara anak laki-laki usia sekitar 10 tahun, ekspresif, ceria, antusias, nada naik-turun alami, tempo agak lambat untuk anak kelas 1 SD, jelas dan tidak kaku.',
          audioFile: `/audio/${m.id}/bab-${b.babNo}-sub-${s.subBabNo}.wav`,
          statusAudio: 'cadangan-browser-tts (jalankan scripts/generate-audio.mjs untuk audio Gemini TTS)',
        };

        const subBabData = {
          id: subId,
          mapelId: m.id,
          mapel: m.nama,
          babNo: b.babNo,
          babJudul: b.judul,
          subBabNo: s.subBabNo,
          subBabJudul: s.judul,
          verifikasi: b.verifikasi,
          catatanVerifikasi:
            'Selaras buku resmi SIBI Kemendikbudristek (termasuk Pendidikan Pancasila Edisi Revisi 2023), Tantri Basa Jatim (Wulangan 4–7), CP BSKAP No. 032/H/KR/2024, dan disusun bergaya modul pendamping siswa Sigap Belajar (SIBER). PDF modul lokal Kecamatan Porong belum diunggah pengguna.',
          cp: [b.cp],
          atp: [s.atp],
          modulPorong:
            'Disusun mengikuti alur modul pendamping Sigap Belajar (SIBER) & konteks Porong–Sidoarjo; berkas PDF modul cetak lokal KKG Kecamatan Porong belum diunggah pengguna.',
          sumber: [
            {
              jenis: 'buku',
              judul: `${m.bukuAcuan} (${m.penulis})`,
              penerbit: m.penerbit,
              tahun: m.tahunBuku,
              halaman: b.halamanBuku,
              url: m.urlBuku,
            },
            {
              jenis: 'cp',
              judul: 'Keputusan Kepala BSKAP No. 032/H/KR/2024 tentang Capaian Pembelajaran Kurikulum Merdeka Fase A',
              penerbit: 'Kemendikbudristek RI',
              tahun: 2024,
              halaman: 'Fase A (Kelas I–II)',
              url: 'https://kurikulum.kemdikbud.go.id',
            },
            {
              jenis: 'modul-lokal',
              judul: 'Struktur Modul Pendamping Siswa ala Sigap Belajar (SIBER) — Konteks Kab. Sidoarjo / Kec. Porong',
              penerbit: 'Referensi Pola Modul Pendamping Jawa Timur (PDF lokal KKG Porong belum diunggah)',
              tahun: 2024,
              halaman: 'Penyelarasan CP/TP & Latihan Bertingkat',
            },
          ],
          kosakata: s.kosakata,
          pertanyaanPemantik: s.pemantik,
          pengertian: s.pengertian,
          contoh: s.contoh,
          penjelasan: buildPenjelasan(s, m.namaPendek),
          hafalkan: s.hafalkan,
          tahukahKamu: s.tahukahKamu,
          rangkuman: [
            s.pengertian,
            ...s.hafalkan.slice(0, 3),
          ],
          gambar: gambarList,
          naskahSuara: {
            pengantar: pengantarSuara,
            emosi: 'ceria',
            audioFile: `/audio/${m.id}/bab-${b.babNo}-sub-${s.subBabNo}.wav`,
          },
          pilgan,
          uraian,
        };

        fs.writeFileSync(absFile, JSON.stringify(subBabData, null, 2), 'utf8');

        subIndexList.push({
          id: subId,
          subBabNo: s.subBabNo,
          judul: s.judul,
          atp: s.atp,
          file: relFile,
          jumlahPG: pilgan.length,
          jumlahUraian: uraian.length,
          verifikasi: b.verifikasi,
        });
      }

      babIndexList.push({
        babNo: b.babNo,
        judul: b.judul,
        ikon: b.ikon,
        halamanBuku: b.halamanBuku,
        cp: b.cp,
        verifikasi: b.verifikasi,
        subBab: subIndexList,
      });
    }

    kurikulumMapel.push({
      id: m.id,
      nama: m.nama,
      namaPendek: m.namaPendek,
      ikon: m.ikon,
      warna: m.warna,
      warnaTeks: m.warnaTeks,
      opsional: m.opsional,
      agama: m.agama,
      agamaTersedia: m.agamaTersedia,
      bukuAcuan: m.bukuAcuan,
      tahunBuku: m.tahunBuku,
      penerbit: m.penerbit,
      deskripsi: m.deskripsi,
      bab: babIndexList,
    });
  }

  const kurikulum = {
    jenjang: 'SD/MI Kelas 1',
    semester: 'Semester Genap',
    fase: 'Fase A (Kelas 1–2)',
    kurikulum: 'Kurikulum Merdeka',
    keputusanCP: 'Keputusan Kepala BSKAP No. 032/H/KR/2024',
    konteksLokal: 'Kecamatan Porong, Kabupaten Sidoarjo, Jawa Timur',
    statusModulPorong:
      'Memakai buku resmi SIBI Kemendikbudristek (termasuk Pancasila Revisi 2023), Tantri Basa Jatim (Wulangan 4–7), dan format modul pendamping siswa bergaya Sigap Belajar (SIBER). PDF modul lokal Kecamatan Porong belum diunggah pengguna.',
    totalMapel: kurikulumMapel.length,
    totalBab,
    totalSubBab,
    totalPG,
    totalUraian,
    mapel: kurikulumMapel,
  };

  fs.writeFileSync(path.join(DATA_DIR, 'kurikulum.json'), JSON.stringify(kurikulum, null, 2), 'utf8');

  const suara = {
    namaPemandu: 'MauPintar',
    karakter: 'Suara anak laki-laki usia sekitar 10 tahun, ceria, ekspresif, hangat, jelas, dan menyemangati adik kelas 1 SD.',
    modelTTS: 'gemini-3.8-flash-lite-tts',
    gayaBaku:
      'Bacakan dalam Bahasa Indonesia dengan suara anak laki-laki sekitar 10 tahun, ekspresif, ceria, antusias, nada naik-turun alami, jeda singkat sebelum kata penting, tempo agak lambat dan jelas untuk siswa kelas 1 SD.',
    umum: {
      sambutan: {
        emosi: 'ceria',
        teks: 'Halo teman-teman hebat! Selamat datang di Dunia Belajar Kotak! Namaku MauPintar. Aku akan menemanimu belajar semua mata pelajaran kelas satu semester genap. Ayo ketuk tombol Mulai Belajar untuk berpetualang!',
        audioFile: '/audio/umum/sambutan.wav',
      },
      caraBelajar: {
        emosi: 'semangat',
        teks: 'Ini cara belajar paling ampuh bersama MauPintar! Satu, baca materi pelan-pelan dan dengarkan suaraku. Dua, hafalkan kotak Hafalkan sedikit demi sedikit. Tiga, tutup materi lalu tulis ulang dengan kata-katamu di soal uraian. Empat, cocokkan dengan materi dan perbaiki bagian yang lupa. Lima, kerjakan pilihan ganda dengan jujur tanpa bantuan siapa pun. Enam, ulangi sampai percaya diri! Kamu pasti bisa!',
        audioFile: '/audio/umum/cara-belajar.wav',
      },
      pilihMapel: {
        emosi: 'ceria',
        teks: 'Wah, ada delapan dunia mata pelajaran! Pilih satu kotak pelajaran yang ingin kamu pelajari hari ini ya!',
        audioFile: '/audio/umum/pilih-mapel.wav',
      },
      pilihBab: {
        emosi: 'ceria',
        teks: 'Keren! Sekarang pilih bab yang ingin kamu buka. Kumpulkan tiga bintang di setiap sub bab!',
        audioFile: '/audio/umum/pilih-bab.wav',
      },
      aturanUjian: {
        emosi: 'lembut',
        teks: 'Perhatian ya teman pintar! Ujian ini memakai Mode Ujian Aman ketat. Tetap berada di layar penuh sampai semua dua puluh soal selesai. Jangan keluar halaman, jangan pindah aplikasi, dan kerjakan dengan jujur. Jika terjadi pelanggaran, layar akan terkunci otomatis dan soal diacak ulang. Tarik napas, baca doa, lalu ketuk Saya Siap!',
        audioFile: '/audio/umum/aturan-ujian.wav',
      },
      peringatanPelanggaran: {
        emosi: 'lembut',
        teks: 'Ups! Terdeteksi keluar dari layar ujian. Akses dikunci sementara untuk menjaga kejujuran ujian. Panggil Ibu atau Bapak guru untuk membuka kunci ya.',
        audioFile: '/audio/umum/peringatan-pelanggaran.wav',
      },
      hasilTinggi: {
        emosi: 'semangat',
        teks: 'Wah, hebat sekali! Nilaimu sangat bagus dan kamu meraih tiga bintang! Terus pertahankan semangat belajarmu ya!',
        audioFile: '/audio/umum/hasil-tinggi.wav',
      },
      hasilSedang: {
        emosi: 'ceria',
        teks: 'Bagus! Kamu sudah berusaha dengan jujur! Ayo baca ulang bagian yang masih salah, lalu coba lagi supaya dapat tiga bintang!',
        audioFile: '/audio/umum/hasil-sedang.wav',
      },
      hasilBelajarLagi: {
        emosi: 'lembut',
        teks: 'Jangan sedih ya, kamu sudah berani mencoba dengan jujur! Yuk buka lagi kotak Hafalkan, tulis ulang di kertas, lalu coba kuisnya lagi. MauPintar yakin kamu pasti bisa!',
        audioFile: '/audio/umum/hasil-belajar-lagi.wav',
      },
    },
    subBab: suaraSubBab,
  };

  fs.writeFileSync(path.join(DATA_DIR, 'suara.json'), JSON.stringify(suara, null, 2), 'utf8');

  // Write lazy-loading helper using Vite import.meta.glob
  const loaderTs = `import kurikulumJson from './kurikulum.json';
import suaraJson from './suara.json';
import type { KurikulumIndex, SubBabData } from '../types/curriculum';

export const kurikulum = kurikulumJson as KurikulumIndex;
export const suaraNaskah = suaraJson;

const subBabModules = import.meta.glob<SubBabData>('./*/bab-*/sub-*.json', {
  import: 'default',
});

const cache = new Map<string, SubBabData>();

export async function loadSubBabByPath(relPath: string): Promise<SubBabData> {
  const cached = cache.get(relPath);
  if (cached) return cached;
  const loader = subBabModules[relPath];
  if (!loader) {
    throw new Error(\`Data sub bab tidak ditemukan: \${relPath}\`);
  }
  const data = await loader();
  cache.set(relPath, data);
  return data;
}

export async function loadSubBabById(subBabId: string): Promise<SubBabData> {
  for (const m of kurikulum.mapel) {
    for (const b of m.bab) {
      const found = b.subBab.find((s) => s.id === subBabId);
      if (found) {
        return loadSubBabByPath(found.file);
      }
    }
  }
  throw new Error(\`ID sub bab tidak ditemukan: \${subBabId}\`);
}

export async function loadMultipleSubBabs(subBabIds: string[]): Promise<SubBabData[]> {
  return Promise.all(subBabIds.map((id) => loadSubBabById(id)));
}
`;
  fs.writeFileSync(path.join(DATA_DIR, 'loader.ts'), loaderTs, 'utf8');

  console.log(
    `Sukses membuat data kurikulum lengkap: ${kurikulumMapel.length} mapel, ${totalBab} bab, ${totalSubBab} sub bab, ${totalPG} soal PG, ${totalUraian} soal uraian.`
  );
}

run();
