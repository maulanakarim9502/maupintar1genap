# Catatan Verifikasi Kurikulum & Aset — Dunia Belajar Kotak (Kelas 1 Semester Genap)

## 1. Acuan Resmi Kurikulum
- **Kurikulum**: Kurikulum Merdeka — **Fase A (SD/MI Kelas 1, Semester Genap / Semester 2)**
- **Capaian Pembelajaran (CP)**: Keputusan Kepala BSKAP Kemendikbudristek **No. 032/H/KR/2024** tentang Capaian Pembelajaran pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah.
- **Catatan Struktur Fase A**: Mata pelajaran **IPAS tidak tersedia** pada Kelas 1 & 2 (IPAS dimulai di Kelas 3 / Fase B).
- **Konteks Lokal**: Kecamatan Porong, Kabupaten Sidoarjo, Provinsi Jawa Timur (pasar, sawah, Candi Pari, bandeng/udang, gotong royong kampung, unggah-ungguh Jawa Timuran).

## 2. Status Modul Pendamping Lokal Porong & Pola Sigap Belajar (SIBER)
- **Status**: Disusun selaras buku resmi **SIBI Kemendikbudristek** (termasuk Pendidikan Pancasila Edisi Revisi 2023), ***Tantri Basa Kelas 1* Dinas Pendidikan Jawa Timur** (Wulangan 4–7), CP BSKAP **No. 032/H/KR/2024**, dan disusun mengikuti alur **Modul Pendamping Siswa ala Sigap Belajar (SIBER)** (Identitas CP/TP, Apersepsi & Tujuan Belajar, Uraian Materi & Contoh Kontekstual, Ringkasan Tabel Inti, Kotak Hafalkan, Kosakata Kata Kunci, Tulis Ulang, dan Uji Kompetensi).
- Berkas PDF modul cetak lokal KKG Kecamatan Porong belum diunggah pengguna sehingga catatan transparansi ini tercantum di setiap sub bab.

## 3. Cakupan Mata Pelajaran, Bab, & Bank Soal (Tervalidasi)
| No | Mata Pelajaran | Status | Buku Acuan | Bab | Sub Bab | PG | Uraian |
|----|----------------|--------|------------|-----|---------|----|--------|
| 1 | PAI & Budi Pekerti | Wajib (default Islam, struktur siap agama lain) | Kemendikbudristek / SIBI (2021) | 5 (Bab 6–10) | 10 | 200 | 100 |
| 2 | Pendidikan Pancasila | Wajib | Kemendikbudristek / SIBI Edisi Revisi (2023) — Canny Ilmiati dkk. | 2 (Bab 3–4) | 4 | 80 | 40 |
| 3 | Bahasa Indonesia | Wajib | Kemendikbudristek / SIBI (2021) — *Aku Bisa!* | 4 (Bab 5–8) | 8 | 160 | 80 |
| 4 | Matematika | Wajib | Kemendikbudristek / SIBI (2022) — *Matematika Kelas I* | 4 (Bab 5–8) | 8 | 160 | 80 |
| 5 | PJOK | Wajib | Kemendikbudristek / SIBI (2022) | 4 (Bab 5–8) | 8 | 160 | 80 |
| 6 | Seni Rupa | Wajib (cabang seni) | Kemendikbudristek / SIBI (2021) — Unit Semester Genap | 3 (Bab 5–7) | 6 | 120 | 60 |
| 7 | Bahasa Inggris | Pilihan / Opsional | Kemendikbudristek / SIBI (2021) — *My Next Words Grade 1* | 6 (Unit 8–13) | 12 | 240 | 120 |
| 8 | Bahasa Jawa (Mulok Jatim) | Muatan Lokal | *Tantri Basa Kelas 1* / Pergub Jatim | 4 (Wulangan 4–7) | 8 | 160 | 80 |
| **Total** | **8 Mapel** | | | **32 Bab** | **64 Sub Bab** | **1.280 PG** | **640 Uraian** |

Hasil pemeriksaan `node scripts/validate-data.mjs`: **0 galat** (setiap sub bab memiliki tepat 20 PG dengan distribusi seimbang 5A/5B/5C/5D tanpa duplikasi teks soal, serta tepat 10 uraian dengan total skor 100 dan minimal 7 soal tipe tulis kembali).

## 4. Transparansi Gambar, Watermark Cetak Anti-Plagiasi, & Suara AI
- **Ilustrasi AI (`Nano Banana`)**: 9 ilustrasi vektor datar bersih (berlatar putih, tanpa teks di dalam gambar) disimpan di `src/assets/images/` dan dapat diperluas dengan `scripts/generate-images.mjs`.
- **Visual Matematika (Non-AI)**: Seluruh benda hitung, nilai tempat puluhan-satuan, perbandingan panjang, dan piktogram dirender sebagai komponen SVG/HTML presisi (`src/components/MathVisual.tsx`) agar hitungan selalu 100% akurat.
- **Logo & Watermark Anti-Plagiasi Cetak A4**: Setiap halaman cetak (`Materi`, `Soal PG`, `Soal Uraian`, `Paket Hafalan`, `Kunci Jawaban`, dan `Laporan Ujian`) otomatis menyematkan logo **MauPintar** di kop tiap sub-halaman, lapisan watermark tipis di tengah kertas A4, serta footer hak cipta.
- **Pemandu Suara `MauPintar`**: Mendukung audio pra-buat via `scripts/generate-audio.mjs` dengan cadangan otomatis `Web Speech API` (`id-ID`) di peramban.
- **Pemantau Kecurangan Ujian AI**: Endpoint server `/api/exam/ai-monitor` menggunakan Gemini (`@google/genai`) disertai detektor perilaku lokal real-time di peramban.

## 5. Batasan Teknis Keamanan Peramban Web
Peramban web secara bawaan tidak memiliki izin sistem operasi untuk memblokir tombol Home/Power fisik atau notifikasi pop-up dari aplikasi lain di HP. Untuk lockdown tingkat sistem operasi penuh, aktifkan **Screen Pinning** (Android), **Guided Access** (iOS/iPadOS), **Safe Exam Browser (SEB)** (Windows/macOS), atau **Managed Kiosk Mode** (ChromeOS). Panduan ringkas tersedia di menu **Panel Guru → Bantuan Kiosk**.
