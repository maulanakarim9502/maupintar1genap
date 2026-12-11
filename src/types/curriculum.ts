export type OptionKey = 'A' | 'B' | 'C' | 'D';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export interface SumberRujukan {
  jenis: 'buku' | 'cp' | 'modul-lokal' | 'artikel';
  judul: string;
  penerbit: string;
  tahun: number;
  halaman: string;
  url?: string;
}

export interface KosakataItem {
  istilah: string;
  arti: string;
  contohKalimat: string;
}

export interface TabelBlock {
  judul: string;
  headers: string[];
  rows: string[][];
}

export interface MathVisualBlock {
  jenis: 'hitung' | 'nilai-tempat' | 'diagram' | 'ukur';
  judul: string;
  keterangan: string;
  items: { label: string; nilai: number; warna?: string; emoji?: string }[];
}

export interface GambarMeta {
  file: string;
  caption: string;
  alt: string;
  prompt: string;
  model: string;
  dibuatAI: boolean;
  statusCek: 'ok' | 'perlu-cek-guru';
  catatan?: string;
}

export interface MateriBagian {
  subjudul: string;
  paragraf: string[];
  poin?: string[];
  tabel?: TabelBlock;
  visualMath?: MathVisualBlock;
}

export interface PilganSoal {
  id: string;
  indikator: string;
  soal: string;
  pilihan: Record<OptionKey, string>;
  kunci: OptionKey;
  pembahasan: string;
  level: DifficultyLevel;
}

export interface UraianSoal {
  id: string;
  indikator: string;
  soal: string;
  skor: number;
  kunci: string;
  pedoman: string;
  jumlahGaris: number;
  tipeTulisKembali: boolean;
}

export interface SubBabData {
  id: string;
  mapelId: string;
  mapel: string;
  babNo: number;
  babJudul: string;
  subBabNo: number;
  subBabJudul: string;
  verifikasi: boolean;
  catatanVerifikasi?: string;
  cp: string[];
  atp: string[];
  modulPorong: string;
  sumber: SumberRujukan[];
  kosakata: KosakataItem[];
  pertanyaanPemantik: string[];
  pengertian: string;
  contoh: string[];
  penjelasan: MateriBagian[];
  hafalkan: string[];
  tahukahKamu: string;
  rangkuman: string[];
  gambar: GambarMeta[];
  naskahSuara: {
    pengantar: string;
    emosi: string;
    audioFile?: string;
  };
  pilgan: PilganSoal[];
  uraian: UraianSoal[];
}

export interface SubBabIndexItem {
  id: string;
  subBabNo: number;
  judul: string;
  atp: string;
  file: string;
  jumlahPG: number;
  jumlahUraian: number;
  verifikasi: boolean;
}

export interface BabIndexItem {
  babNo: number;
  judul: string;
  ikon: string;
  halamanBuku: string;
  cp: string;
  verifikasi: boolean;
  subBab: SubBabIndexItem[];
}

export interface MapelIndexItem {
  id: string;
  nama: string;
  namaPendek: string;
  ikon: string;
  warna: string;
  warnaTeks: string;
  opsional: boolean;
  agama?: string;
  agamaTersedia?: string[];
  bukuAcuan: string;
  tahunBuku: number;
  penerbit: string;
  deskripsi: string;
  bab: BabIndexItem[];
}

export interface KurikulumIndex {
  jenjang: string;
  semester: string;
  fase: string;
  kurikulum: string;
  keputusanCP: string;
  konteksLokal: string;
  statusModulPorong: string;
  totalMapel: number;
  totalBab: number;
  totalSubBab: number;
  totalPG: number;
  totalUraian: number;
  mapel: MapelIndexItem[];
}

export interface ViolationLog {
  waktu: string;
  jenis:
    | 'keluar-fullscreen'
    | 'pindah-tab'
    | 'jendela-blur'
    | 'split-screen-resize'
    | 'pintasan-terlarang'
    | 'salin-tempel'
    | 'klik-kanan'
    | 'tombol-back'
    | 'refresh-halaman'
    | 'pointer-keluar'
    | 'ai-anomali-kecepatan'
    | 'devtools-deteksi';
  keterangan: string;
  tindakan: string;
}

export interface AIProctorAnalysis {
  riskScore: number;
  level: 'aman' | 'waspada' | 'kritis';
  summary: string;
  shouldLock: boolean;
  shouldReshuffle: boolean;
  flags: string[];
  analyzedAt: string;
  source: 'gemini-4-hydrogen' | 'lokal-realtime';
}

export interface ActiveExamState {
  sessionId: string;
  subBabId: string;
  mapelId: string;
  mapelNama: string;
  babNo: number;
  subBabNo: number;
  subBabJudul: string;
  studentName: string;
  studentClass: string;
  startedAt: number;
  durationSec: number;
  questionOrder: string[]; // shuffled PG IDs
  optionOrders: Record<string, OptionKey[]>; // shuffled options per question ID
  answers: Record<string, OptionKey>;
  answerTimestamps: Record<string, number>;
  currentIndex: number;
  violations: ViolationLog[];
  reshuffleCount: number;
  isLocked: boolean;
  lockReason: string;
  lastAIAnalysis?: AIProctorAnalysis;
  strictMode: boolean;
  maxViolationsBeforeAutoSubmit: number;
  lockOnEveryViolation: boolean;
}

export interface ExamSessionRecord {
  id: string;
  subBabId: string;
  mapelId: string;
  mapelNama: string;
  babNo: number;
  subBabNo: number;
  subBabJudul: string;
  studentName: string;
  studentClass: string;
  tanggal: string;
  durasiDetik: number;
  benar: number;
  salah: number;
  kosong: number;
  total: number;
  skor: number;
  bintang: number;
  jumlahPelanggaran: number;
  jumlahAcakUlang: number;
  status: 'selesai' | 'dihentikan-pelanggaran' | 'dihentikan-guru';
  pelanggaran: ViolationLog[];
  aiRiskScore: number;
  aiRiskLevel: 'aman' | 'waspada' | 'kritis';
  aiSummary: string;
}

export interface AppSettings {
  darkMode: boolean;
  fontSize: 'normal' | 'besar' | 'sangat-besar';
  voiceEnabled: boolean;
  voiceRate: 'lambat' | 'normal';
  sfxEnabled: boolean;
  examStrictLockdown: boolean;
  examLockOnEveryViolation: boolean;
  examMaxViolations: number;
  examDurationMin: number;
  examAutoReshuffleOnViolation: boolean;
  examAIMonitoring: boolean;
  examAllowReadAloud: boolean; // khusus kelas 1 SD
}

export interface SubBabProgress {
  subBabId: string;
  materiDibaca: boolean;
  skorTerbaik: number;
  bintang: number;
  percobaan: number;
  terakhirBelajar: string;
}
