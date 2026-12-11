import type { AppSettings } from './types/curriculum';

export const APP_NAME = 'Dunia Belajar Kotak';
export const APP_SUBTITLE = 'SD/MI Kelas 1 · Semester Genap · Kurikulum Merdeka (Fase A)';
export const APP_REGION = 'Kecamatan Porong, Kabupaten Sidoarjo';
export const NAMA_PEMANDU = 'MauPintar';
export const LOGO_PATH = '/assets/aistudio/logo_maupintar_282e2273.png';

export const IMAGE_PATHS = {
  gotongRoyong: '/src/assets/images/ilustrasi_gotong_royong_1796681930678.jpg',
  sidoarjoPorong: '/src/assets/images/ilustrasi_sidoarjo_porong_1796681932045.jpg',
  buahHewan: '/src/assets/images/ilustrasi_buah_dan_hewan_1796681932823.jpg',
  olahraga: '/src/assets/images/ilustrasi_olahraga_anak_1796681935470.jpg',
  masjidWudu: '/src/assets/images/ilustrasi_masjid_wudu_1796681935034.jpg',
  benderaPancasila: '/src/assets/images/ilustrasi_bendera_pancasila_1796984345980.jpg',
  menabungProfesi: '/src/assets/images/ilustrasi_menabung_profesi_1796984345952.jpg',
  seniRupaKolase: '/src/assets/images/ilustrasi_seni_rupa_kolase_1796984346270.jpg',
  satoIwenJawa: '/src/assets/images/ilustrasi_sato_iwen_jawa_1796984346314.jpg',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  fontSize: 'besar', // ramah anak kelas 1 (20px+)
  voiceEnabled: true,
  voiceRate: 'lambat', // lebih jelas untuk usia 6-7 tahun
  sfxEnabled: true,
  // Mode ujian ketat aktif secara bawaan sesuai instruksi pemilik proyek
  examStrictLockdown: true,
  examLockOnEveryViolation: true,
  examMaxViolations: 3,
  examDurationMin: 30,
  examAutoReshuffleOnViolation: true,
  examAIMonitoring: true,
  examAllowReadAloud: true,
};

export const STORAGE_KEYS = {
  settings: 'dbk_k1g_settings_v1',
  progress: 'dbk_k1g_progress_v1',
  records: 'dbk_k1g_exam_records_v1',
  activeExam: 'dbk_k1g_active_exam_v1',
  deviceLock: 'dbk_k1g_device_lock_v1',
} as const;
