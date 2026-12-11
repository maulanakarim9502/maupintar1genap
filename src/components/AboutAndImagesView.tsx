import React from 'react';
import { BookOpen, Image as ImageIcon, ShieldCheck, Volume2, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { kurikulum } from '../data/loader';
import { APP_NAME, APP_REGION, IMAGE_PATHS, LOGO_PATH, NAMA_PEMANDU } from '../config';

interface AboutAndImagesViewProps {
  onBack: () => void;
  onPlayHowToLearn: () => void;
}

export const AboutAndImagesView: React.FC<AboutAndImagesViewProps> = ({
  onBack,
  onPlayHowToLearn,
}) => {
  const aiImages = [
    { file: IMAGE_PATHS.gotongRoyong, title: 'Gotong Royong & Sekolah', mapel: 'Pancasila, PAI, B. Indonesia, B. Jawa, PJOK', status: 'OK' },
    { file: IMAGE_PATHS.sidoarjoPorong, title: 'Lanskap Sidoarjo–Porong & Candi Pari', mapel: 'Pancasila, B. Indonesia, Seni Rupa, B. Jawa, PAI', status: 'OK' },
    { file: IMAGE_PATHS.buahHewan, title: 'Hewan Ternak & Buah Segar', mapel: 'B. Inggris, B. Indonesia, Seni Rupa', status: 'OK' },
    { file: IMAGE_PATHS.olahraga, title: 'Aktivitas Gerak & Olahraga Pagi', mapel: 'PJOK, PAI, B. Jawa', status: 'OK' },
    { file: IMAGE_PATHS.masjidWudu, title: 'Masjid & Tempat Wudu Bersih', mapel: 'PAI & BP, PJOK', status: 'OK' },
    { file: IMAGE_PATHS.benderaPancasila, title: 'Upacara Bendera Merah Putih', mapel: 'Pendidikan Pancasila (Bab 3)', status: 'OK' },
    { file: IMAGE_PATHS.menabungProfesi, title: 'Gemar Menabung di Celengan', mapel: 'B. Indonesia (Bab 7)', status: 'OK' },
    { file: IMAGE_PATHS.seniRupaKolase, title: 'Prakarya Kardus, Lukis & Kolase', mapel: 'Seni Budaya / Seni Rupa', status: 'OK' },
    { file: IMAGE_PATHS.satoIwenJawa, title: 'Sato Iwen & Karang Kitri', mapel: 'Bahasa Jawa (Wulangan 7)', status: 'OK' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 pb-28 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="block-btn px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </button>
        <button
          type="button"
          onClick={onPlayHowToLearn}
          className="block-btn px-4 py-2 bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center gap-2 whitespace-nowrap"
        >
          <Volume2 className="w-4 h-4" />
          Dengar Cara Belajar
        </button>
      </div>

      {/* Header */}
      <div className="block-panel bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row items-center gap-5">
        <img
          src={LOGO_PATH}
          alt={`Logo ${NAMA_PEMANDU}`}
          className="w-24 h-24 object-contain shrink-0"
        />
        <div className="space-y-1.5 text-center sm:text-left">
          <h1 className="font-pixel text-xl sm:text-2xl text-slate-900 dark:text-white">
            Tentang {APP_NAME}
          </h1>
          <p className="text-base text-slate-700 dark:text-slate-300 font-semibold">
            {kurikulum.jenjang} · {kurikulum.semester} · {kurikulum.kurikulum} ({kurikulum.fase}) · {APP_REGION}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Acuan CP: {kurikulum.keputusanCP}. Total {kurikulum.totalMapel} mapel, {kurikulum.totalBab} bab, {kurikulum.totalSubBab} sub bab, {kurikulum.totalPG} soal PG, dan {kurikulum.totalUraian} soal uraian.
          </p>
        </div>
      </div>

      {/* Metode Belajar Hafalan */}
      <section className="block-panel bg-emerald-50 dark:bg-emerald-950/30 p-6 space-y-3">
        <h2 className="font-pixel text-base sm:text-lg text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          Metode Belajar: Hafal &amp; Tulis Ulang
        </h2>
        <ol className="list-decimal pl-6 space-y-1.5 text-base sm:text-lg text-slate-800 dark:text-slate-100 font-medium">
          <li>Baca materi pelan-pelan dan dengarkan panduan suara {NAMA_PEMANDU}.</li>
          <li>Hafalkan kotak <strong>Hafalkan</strong> sedikit demi sedikit.</li>
          <li>Tutup materi, lalu tulis ulang dengan kata-katamu sendiri pada <strong>Soal Uraian</strong>.</li>
          <li>Cocokkan kembali dengan materi, perbaiki bagian yang masih lupa.</li>
          <li>Kerjakan <strong>20 Soal Pilihan Ganda</strong> di Mode Ujian Aman dengan jujur!</li>
          <li>Ulangi sampai meraih 3 bintang dan percaya diri.</li>
        </ol>
      </section>

      {/* Kejujuran Sumber & Status Modul Porong */}
      <section className="block-panel bg-white dark:bg-slate-900 p-6 space-y-4">
        <h2 className="font-pixel text-base sm:text-lg text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-sky-600" />
          Daftar Buku &amp; Sumber Resmi
        </h2>

        <div className="p-4 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-950 dark:text-amber-100">
            <strong>Status Modul Pendamping Kecamatan Porong:</strong> {kurikulum.statusModulPorong} Guru dapat mengunggah PDF/foto modul lokal di sesi berikutnya untuk penyelarasan ulang urutan/istilah lokal.
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 text-left">
                <th className="p-2.5 border border-slate-300 dark:border-slate-700">Mapel</th>
                <th className="p-2.5 border border-slate-300 dark:border-slate-700">Buku Acuan</th>
                <th className="p-2.5 border border-slate-300 dark:border-slate-700">Tahun</th>
                <th className="p-2.5 border border-slate-300 dark:border-slate-700 text-center">Bab / Sub</th>
                <th className="p-2.5 border border-slate-300 dark:border-slate-700 text-center">PG / Uraian</th>
              </tr>
            </thead>
            <tbody>
              {kurikulum.mapel.map((m) => {
                const subCount = m.bab.reduce((acc, b) => acc + b.subBab.length, 0);
                return (
                  <tr key={m.id} className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2.5 border border-slate-300 dark:border-slate-700 font-bold">
                      {m.nama}
                      {m.opsional ? ' (Opsional)' : ''}
                    </td>
                    <td className="p-2.5 border border-slate-300 dark:border-slate-700">{m.bukuAcuan}</td>
                    <td className="p-2.5 border border-slate-300 dark:border-slate-700 font-mono-num">{m.tahunBuku}</td>
                    <td className="p-2.5 border border-slate-300 dark:border-slate-700 text-center font-mono-num">
                      {m.bab.length} / {subCount}
                    </td>
                    <td className="p-2.5 border border-slate-300 dark:border-slate-700 text-center font-mono-num">
                      {subCount * 20} / {subCount * 10}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Catatan Kurikulum Merdeka: Pada Fase A (Kelas 1–2 SD/MI), IPAS belum menjadi mata pelajaran tersendiri. Pendidikan Agama tersedia untuk Islam sebagai bawaan dengan struktur data siap diperluas ke Kristen, Katolik, Hindu, Buddha, dan Konghucu.
        </p>
      </section>

      {/* Tentang Gambar AI */}
      <section className="block-panel bg-white dark:bg-slate-900 p-6 space-y-4">
        <h2 className="font-pixel text-base sm:text-lg text-slate-900 dark:text-white flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-violet-600" />
          Tentang Gambar (Keterbukaan Ilustrasi AI)
        </h2>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
          Seluruh ilustrasi pendukung materi dibuat menggunakan model gambar AI <strong>Gemini Nano Banana</strong> (tanpa teks di dalam gambar, latar putih hemat tinta cetak A4). Khusus <strong>Matematika</strong> (balok hitung, nilai tempat, perbandingan panjang, dan diagram gambar), digunakan komponen visual presisi berbasis kode agar jumlah benda selalu 100% akurat.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {aiImages.map((img) => (
            <figure key={img.title} className="border-2 border-slate-200 dark:border-slate-700 rounded-md overflow-hidden bg-slate-50 dark:bg-slate-800">
              <img
                src={img.file}
                alt={img.title}
                referrerPolicy="no-referrer"
                className="w-full h-36 object-contain bg-white p-1"
              />
              <figcaption className="p-3 text-xs space-y-0.5">
                <div className="font-bold text-slate-900 dark:text-white">{img.title}</div>
                <div className="text-slate-600 dark:text-slate-400">{img.mapel}</div>
                <div className="text-emerald-700 dark:text-emerald-400 font-semibold">Status cek: {img.status}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Keamanan Anak */}
      <section className="block-panel bg-white dark:bg-slate-900 p-6 space-y-2">
        <h2 className="font-pixel text-base sm:text-lg text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          Keamanan Anak &amp; Privasi
        </h2>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
          Aplikasi ini bebas iklan, bebas tautan media sosial, dan tidak mengumpulkan data pribadi anak ke pihak ketiga. Progres belajar dan riwayat skor tersimpan lokal di perangkat (<code>localStorage</code>). Saat ujian aktif, pemantauan perilaku layar hanya mencatat aktivitas di dalam halaman aplikasi (perpindahan tab, keluar layar penuh, kecepatan jawab) untuk menjaga kejujuran ujian.
        </p>
      </section>
    </div>
  );
};
