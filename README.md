# Dunia Belajar Kotak — SD/MI Kelas 1 Semester Genap

Aplikasi web belajar mandiri dan ujian aman untuk **SD/MI Kelas 1 Semester Genap** (Kurikulum Merdeka Fase A, acuan CP BSKAP No. 032/H/KR/2024, konteks lokal Kecamatan Porong, Kabupaten Sidoarjo) dengan pemandu suara **MauPintar** dan tema kotak piksel orisinal.

## Fitur Utama
- **8 Mata Pelajaran Lengkap (32 Bab · 64 Sub Bab · 1.280 Soal PG · 640 Soal Uraian)**: PAI & BP (default Islam), Pendidikan Pancasila (Edisi Revisi 2023), Bahasa Indonesia (*Aku Bisa!*), Matematika, PJOK, Seni Rupa, Bahasa Inggris (*My Next Words Grade 1* Unit 8–13, pilihan), dan Bahasa Jawa (*Tantri Basa* Wulangan 4–7, Mulok Jawa Timur), disusun mengikuti alur modul pendamping siswa ala *Sigap Belajar (SIBER)*.
- **Pemandu Suara MauPintar**: Layar sambutan ketuk-untuk-mulai, bilah pemutar suara + teks melayang (putar/jeda/ulang/stop/kecepatan lambat-normal/bisu), mendukung audio pra-buat Gemini TTS dengan cadangan otomatis `id-ID` browser TTS.
- **Mode Ujian Lockdown Ketat & Deteksi Kecurangan AI**:
  - Layar penuh wajib, blokir tombol Back, pindah tab, jendela blur, split-screen/resize, salin-tempel, klik kanan, pintasan terlarang, serta watermark identitas siswa.
  - Wake Lock & Keyboard Lock otomatis pada perangkat yang mendukung.
  - Siswa hanya bisa keluar setelah menyelesaikan ujian. Jika terjadi pelanggaran, **soal & pilihan A/B/C/D otomatis diacak ulang** dan **perangkat langsung terkunci persisten** (tetap terkunci walau halaman dimuat ulang) hingga dibuka oleh guru.
  - Pemantauan perilaku layar real-time (detektor lokal + analisis server-side `/api/exam/ai-monitor`).
- **Akses Guru Terlindung di Server**: Panel Guru, kunci jawaban, pembuka kunci perangkat, dan Pusat Cetak A4 dilindungi kata sandi guru yang diverifikasi ketat di server (`scrypt` + `timingSafeEqual` + rate limiting + token HMAC `Bearer`). Kata sandi tidak pernah ditampilkan di antarmuka maupun disimpan polos di kode klien.
- **Pusat Cetak A4 Hemat Tinta & Logo Anti-Plagiasi (Khusus Guru)**: Otomatis mematikan tema permainan menjadi **Times New Roman 11 pt**, putih-hitam murni, margin standar A4 dengan **logo & watermark MauPintar + catatan hak cipta pada setiap halaman** untuk:
  - Materi Lengkap
  - Soal Pilihan Ganda (20/sub bab)
  - Soal Uraian (10/sub bab, total skor 100, garis tulis lebar ramah kelas 1)
  - Paket Modul Pendamping & Hafalan (sampul, peta bab, materi, lembar tulis ulang opsional, kunci jawaban terpisah opsional)
  - Laporan Hasil Ujian Guru & Ekspor CSV

## Menjalankan & Membangun
```bash
npm install
npm run validate   # Validasi 64 file sub bab, 1.280 PG, & 640 uraian
npm run dev        # Menjalankan server Express + Vite di port 3000
npm run build      # Membangun aplikasi produksi ke folder dist/
npm start          # Menjalankan build produksi
```

## Variabel Lingkungan (`.env` / Secrets)
Salin `.env.example` dan isi melalui panel Secrets:
- `GEMINI_API_KEY`: Kunci API Gemini server-side untuk pemantau ujian AI (`/api/exam/ai-monitor`) dan skrip opsional `scripts/generate-images.mjs` / `scripts/generate-audio.mjs`.
- `TEACHER_PASSCODE`: *(Opsional)* Menimpa kata sandi guru bawaan secara langsung dari sisi server.
- `APP_URL`: URL aplikasi yang sedang berjalan.

## Skrip Aset Opsional (Build-Time, Server/Terminal)
- `node scripts/generate-images.mjs`: Membuat ilustrasi tambahan menggunakan `gemini-3.1-flash-lite-image` (dapat dilanjutkan / resumable).
- `node scripts/generate-audio.mjs`: Membuat file audio pemandu suara `MauPintar` menggunakan `gemini-3.8-flash-lite-tts`.

## Rekomendasi Lockdown Tingkat Perangkat (HP/Laptop)
Karena batasan keamanan peramban web, aktifkan fitur kunci layar bawaan perangkat saat ujian berlangsung agar notifikasi dan tombol Home/aplikasi lain benar-benar terblokir:
- **Android**: *Screen Pinning* (Sematkan Layar) + mode *Jangan Ganggu (DND)*.
- **iOS / iPadOS**: *Guided Access* (Akses Terpandu).
- **Windows / macOS**: *Safe Exam Browser (SEB)*.
- **ChromeOS**: *Managed Kiosk Mode*.
