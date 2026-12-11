import { DEFAULT_SETTINGS, STORAGE_KEYS } from '../config';
import type {
  ActiveExamState,
  AppSettings,
  ExamSessionRecord,
  SubBabProgress,
} from '../types/curriculum';

export interface DeviceLockRecord {
  locked: boolean;
  lockedAt: string;
  reason: string;
  studentName: string;
  subBabJudul: string;
  violationCount: number;
}

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadSettings(): AppSettings {
  return { ...DEFAULT_SETTINGS, ...safeRead<Partial<AppSettings>>(STORAGE_KEYS.settings, {}) };
}

export function saveSettings(settings: AppSettings) {
  safeWrite(STORAGE_KEYS.settings, settings);
}

export function loadProgress(): Record<string, SubBabProgress> {
  return safeRead<Record<string, SubBabProgress>>(STORAGE_KEYS.progress, {});
}

export function markMateriRead(subBabId: string): Record<string, SubBabProgress> {
  const all = loadProgress();
  const prev = all[subBabId] || {
    subBabId,
    materiDibaca: false,
    skorTerbaik: 0,
    bintang: 0,
    percobaan: 0,
    terakhirBelajar: '',
  };
  all[subBabId] = {
    ...prev,
    materiDibaca: true,
    terakhirBelajar: new Date().toISOString(),
  };
  safeWrite(STORAGE_KEYS.progress, all);
  return all;
}

export function updateExamProgress(subBabId: string, skor: number, bintang: number): Record<string, SubBabProgress> {
  const all = loadProgress();
  const prev = all[subBabId] || {
    subBabId,
    materiDibaca: true,
    skorTerbaik: 0,
    bintang: 0,
    percobaan: 0,
    terakhirBelajar: '',
  };
  all[subBabId] = {
    ...prev,
    skorTerbaik: Math.max(prev.skorTerbaik, skor),
    bintang: Math.max(prev.bintang, bintang),
    percobaan: prev.percobaan + 1,
    terakhirBelajar: new Date().toISOString(),
  };
  safeWrite(STORAGE_KEYS.progress, all);
  return all;
}

export function loadExamRecords(): ExamSessionRecord[] {
  return safeRead<ExamSessionRecord[]>(STORAGE_KEYS.records, []);
}

export function appendExamRecord(record: ExamSessionRecord): ExamSessionRecord[] {
  const all = [record, ...loadExamRecords()].slice(0, 500);
  safeWrite(STORAGE_KEYS.records, all);
  return all;
}

export function clearExamRecords(): ExamSessionRecord[] {
  safeWrite(STORAGE_KEYS.records, []);
  return [];
}

export function loadActiveExam(): ActiveExamState | null {
  return safeRead<ActiveExamState | null>(STORAGE_KEYS.activeExam, null);
}

export function saveActiveExam(state: ActiveExamState | null) {
  if (!state) {
    try {
      localStorage.removeItem(STORAGE_KEYS.activeExam);
    } catch {
      // ignore
    }
    return;
  }
  safeWrite(STORAGE_KEYS.activeExam, state);
}

export function loadDeviceLock(): DeviceLockRecord | null {
  const rec = safeRead<DeviceLockRecord | null>(STORAGE_KEYS.deviceLock, null);
  return rec && rec.locked ? rec : null;
}

export function saveDeviceLock(record: DeviceLockRecord | null) {
  if (!record || !record.locked) {
    try {
      localStorage.removeItem(STORAGE_KEYS.deviceLock);
    } catch {
      // ignore
    }
    return;
  }
  safeWrite(STORAGE_KEYS.deviceLock, record);
}

export function exportRecordsToCsv(records: ExamSessionRecord[]): string {
  const headers = [
    'Tanggal',
    'Nama Siswa',
    'Kelas',
    'Mata Pelajaran',
    'Bab',
    'Sub Bab',
    'Benar',
    'Salah',
    'Kosong',
    'Skor',
    'Bintang',
    'Durasi (detik)',
    'Pelanggaran',
    'Acak Ulang',
    'Risiko AI',
    'Level AI',
    'Status',
    'Ringkasan AI',
  ];

  const escapeCsv = (val: string | number) => {
    const s = String(val ?? '').replace(/"/g, '""');
    // Neutralize CSV formula injection (=, +, -, @)
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
    return `"${safe}"`;
  };

  const rows = records.map((r) =>
    [
      new Date(r.tanggal).toLocaleString('id-ID'),
      r.studentName,
      r.studentClass,
      r.mapelNama,
      r.babNo,
      `${r.subBabNo}. ${r.subBabJudul}`,
      r.benar,
      r.salah,
      r.kosong,
      r.skor,
      r.bintang,
      r.durasiDetik,
      r.jumlahPelanggaran,
      r.jumlahAcakUlang,
      r.aiRiskScore,
      r.aiRiskLevel,
      r.status,
      r.aiSummary,
    ]
      .map(escapeCsv)
      .join(',')
  );

  return [headers.map(escapeCsv).join(','), ...rows].join('\r\n');
}
