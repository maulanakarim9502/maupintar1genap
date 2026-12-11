import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Download,
  HelpCircle,
  KeyRound,
  Lock,
  LogOut,
  Printer,
  ShieldAlert,
  Sliders,
  Trash2,
  Unlock,
} from 'lucide-react';
import type { AppSettings, ExamSessionRecord } from '../types/curriculum';
import { exportRecordsToCsv, type DeviceLockRecord } from '../utils/storage';

interface TeacherPanelProps {
  token: string;
  managedByEnv: boolean;
  settings: AppSettings;
  records: ExamSessionRecord[];
  deviceLock: DeviceLockRecord | null;
  onUpdateSettings: (next: AppSettings) => void;
  onClearRecords: () => void;
  onUnlockDevice: () => void;
  onOpenPrintCenter: (mode?: 'paket' | 'laporan') => void;
  onLogout: () => void;
  onBack: () => void;
}

export const TeacherPanel: React.FC<TeacherPanelProps> = ({
  token,
  managedByEnv,
  settings,
  records,
  deviceLock,
  onUpdateSettings,
  onClearRecords,
  onUnlockDevice,
  onOpenPrintCenter,
  onLogout,
  onBack,
}) => {
  const [tab, setTab] = useState<'laporan' | 'keamanan' | 'sandi' | 'bantuan'>('laporan');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [curPass, setCurPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [newPass2, setNewPass2] = useState('');
  const [passMsg, setPassMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [savingPass, setSavingPass] = useState(false);

  const handleDownloadCsv = () => {
    const csv = exportRecordsToCsv(records);
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-ujian-kelas1-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleChangePasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg(null);
    if (newPass.length < 6) {
      setPassMsg({ ok: false, text: 'Sandi baru minimal 6 karakter.' });
      return;
    }
    if (newPass !== newPass2) {
      setPassMsg({ ok: false, text: 'Konfirmasi sandi baru tidak cocok.' });
      return;
    }
    setSavingPass(true);
    try {
      const res = await fetch('/api/teacher/change-passcode', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPasscode: curPass, newPasscode: newPass }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      setPassMsg({ ok: Boolean(res.ok && data.ok), text: data.message || 'Selesai.' });
      if (res.ok && data.ok) {
        setCurPass('');
        setNewPass('');
        setNewPass2('');
      }
    } catch {
      setPassMsg({ ok: false, text: 'Gagal menghubungi server.' });
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 pb-28 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="block-btn px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Beranda
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenPrintCenter('paket')}
            className="block-btn px-4 py-2 bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            Pusat Cetak A4
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="block-btn px-4 py-2 bg-slate-800 text-white font-bold text-sm flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Kunci &amp; Keluar Guru
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="block-panel bg-slate-900 text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-amber-300">MODE GURU TERVERIFIKASI</div>
          <h1 className="font-pixel text-lg sm:text-2xl mt-0.5">
            Ruang Kendali Guru &amp; Keamanan Ujian
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Kelola laporan ujian siswa, log deteksi kecurangan AI, pengaturan lockdown, pusat cetak A4, dan sandi guru.
          </p>
        </div>
        {deviceLock && (
          <button
            type="button"
            onClick={onUnlockDevice}
            className="block-btn px-4 py-2.5 bg-red-600 text-white font-extrabold text-sm flex items-center gap-2"
          >
            <Unlock className="w-4 h-4" />
            Buka Kunci Perangkat Siswa
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => setTab('laporan')}
          className={`block-btn py-2.5 px-3 text-sm font-extrabold flex items-center justify-center gap-2 ${
            tab === 'laporan'
              ? 'bg-emerald-600 text-white'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          Laporan ({records.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('keamanan')}
          className={`block-btn py-2.5 px-3 text-sm font-extrabold flex items-center justify-center gap-2 ${
            tab === 'keamanan'
              ? 'bg-red-600 text-white'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
          }`}
        >
          <Sliders className="w-4 h-4" />
          Lockdown &amp; AI
        </button>
        <button
          type="button"
          onClick={() => setTab('sandi')}
          className={`block-btn py-2.5 px-3 text-sm font-extrabold flex items-center justify-center gap-2 ${
            tab === 'sandi'
              ? 'bg-sky-600 text-white'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
          }`}
        >
          <KeyRound className="w-4 h-4" />
          Ubah Sandi
        </button>
        <button
          type="button"
          onClick={() => setTab('bantuan')}
          className={`block-btn py-2.5 px-3 text-sm font-extrabold flex items-center justify-center gap-2 ${
            tab === 'bantuan'
              ? 'bg-amber-400 text-slate-950'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          Bantuan OS Kiosk
        </button>
      </div>

      {/* Tab Content */}
      {tab === 'laporan' && (
        <div className="block-panel bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-pixel text-base sm:text-lg">Laporan Sesi Ujian &amp; Deteksi AI</h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadCsv}
                disabled={records.length === 0}
                className="block-btn px-3.5 py-2 bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Ekspor CSV
              </button>
              <button
                type="button"
                onClick={() => onOpenPrintCenter('laporan')}
                disabled={records.length === 0}
                className="block-btn px-3.5 py-2 bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Cetak A4
              </button>
              <button
                type="button"
                onClick={() => {
                  if (records.length > 0) onClearRecords();
                }}
                disabled={records.length === 0}
                className="block-btn px-3.5 py-2 bg-red-600 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" /> Hapus Semua
              </button>
            </div>
          </div>

          {records.length === 0 ? (
            <div className="p-8 text-center text-slate-500 dark:text-slate-400 font-semibold">
              Belum ada siswa yang menyelesaikan ujian pada perangkat ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-left">
                    <th className="p-2.5 border border-slate-300 dark:border-slate-700">Waktu</th>
                    <th className="p-2.5 border border-slate-300 dark:border-slate-700">Siswa</th>
                    <th className="p-2.5 border border-slate-300 dark:border-slate-700">Mapel / Sub Bab</th>
                    <th className="p-2.5 border border-slate-300 dark:border-slate-700 text-center">Skor</th>
                    <th className="p-2.5 border border-slate-300 dark:border-slate-700 text-center">Langgar / Acak</th>
                    <th className="p-2.5 border border-slate-300 dark:border-slate-700 text-center">Risiko AI</th>
                    <th className="p-2.5 border border-slate-300 dark:border-slate-700">Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((r) => {
                    const isOpen = expandedId === r.id;
                    return (
                      <React.Fragment key={r.id}>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <td className="p-2.5 border border-slate-300 dark:border-slate-700 text-xs font-mono-num whitespace-nowrap">
                            {new Date(r.tanggal).toLocaleString('id-ID')}
                          </td>
                          <td className="p-2.5 border border-slate-300 dark:border-slate-700 font-bold">
                            {r.studentName} ({r.studentClass})
                          </td>
                          <td className="p-2.5 border border-slate-300 dark:border-slate-700">
                            {r.mapelNama} · {r.babNo}.{r.subBabNo} {r.subBabJudul}
                          </td>
                          <td className="p-2.5 border border-slate-300 dark:border-slate-700 text-center font-mono-num font-black">
                            {r.skor} ({r.benar}/{r.total})
                          </td>
                          <td className="p-2.5 border border-slate-300 dark:border-slate-700 text-center font-mono-num">
                            <span className={r.jumlahPelanggaran > 0 ? 'text-red-600 font-bold' : ''}>
                              {r.jumlahPelanggaran}x
                            </span>{' '}
                            / {r.jumlahAcakUlang}x
                          </td>
                          <td className="p-2.5 border border-slate-300 dark:border-slate-700 text-center text-xs font-bold uppercase">
                            <span
                              className={
                                r.aiRiskLevel === 'kritis'
                                  ? 'text-red-600 dark:text-red-400'
                                  : r.aiRiskLevel === 'waspada'
                                  ? 'text-amber-700 dark:text-amber-300'
                                  : 'text-emerald-700 dark:text-emerald-400'
                              }
                            >
                              {r.aiRiskLevel} ({r.aiRiskScore})
                            </span>
                          </td>
                          <td className="p-2.5 border border-slate-300 dark:border-slate-700">
                            <button
                              type="button"
                              onClick={() => setExpandedId(isOpen ? null : r.id)}
                              className="text-xs font-bold text-sky-700 dark:text-sky-300 flex items-center gap-1"
                            >
                              {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                              Log
                            </button>
                          </td>
                        </tr>
                        {isOpen && (
                          <tr className="bg-slate-50 dark:bg-slate-800/60">
                            <td colSpan={7} className="p-3 border border-slate-300 dark:border-slate-700 text-xs space-y-2">
                              <div>
                                <strong>Status:</strong> {r.status} · <strong>Durasi:</strong> {r.durasiDetik} detik
                              </div>
                              <div>
                                <strong>Analisis AI:</strong> {r.aiSummary}
                              </div>
                              {r.pelanggaran.length === 0 ? (
                                <div className="text-emerald-700 dark:text-emerald-400 font-semibold">
                                  Tidak ada pelanggaran tercatat.
                                </div>
                              ) : (
                                <ul className="list-disc pl-5 space-y-1 text-red-800 dark:text-red-300">
                                  {r.pelanggaran.map((v, vi) => (
                                    <li key={vi}>
                                      <span className="font-mono-num">[{v.waktu}]</span>{' '}
                                      <strong>{v.jenis}</strong>: {v.keterangan} ({v.tindakan})
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'keamanan' && (
        <div className="block-panel bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="font-pixel text-base sm:text-lg">Pengaturan Keamanan &amp; Lockdown Ujian</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-start gap-3 p-4 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.examStrictLockdown}
                onChange={(e) => onUpdateSettings({ ...settings, examStrictLockdown: e.target.checked })}
                className="w-5 h-5 mt-0.5 accent-red-600"
              />
              <div>
                <div className="font-extrabold text-sm">Mode Lockdown Ketat (Fullscreen + Anti-Keluar)</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Mewajibkan layar penuh, memblokir tombol Back, klik kanan, salin/tempel, dan membungkam notifikasi aplikasi.
                </div>
              </div>
            </label>

            <label className="flex items-start gap-3 p-4 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.examLockOnEveryViolation}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, examLockOnEveryViolation: e.target.checked })
                }
                className="w-5 h-5 mt-0.5 accent-red-600"
              />
              <div>
                <div className="font-extrabold text-sm">Kunci Perangkat Otomatis Saat Pelanggaran</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Layar langsung terkunci (tahan refresh) hingga guru membuka dengan sandi rahasia.
                </div>
              </div>
            </label>

            <label className="flex items-start gap-3 p-4 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.examAutoReshuffleOnViolation}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, examAutoReshuffleOnViolation: e.target.checked })
                }
                className="w-5 h-5 mt-0.5 accent-amber-600"
              />
              <div>
                <div className="font-extrabold text-sm">Acak Ulang Soal &amp; Pilihan Otomatis</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Setiap pelanggaran langsung mengacak urutan soal dan pilihan A/B/C/D untuk pengerjaan selanjutnya.
                </div>
              </div>
            </label>

            <label className="flex items-start gap-3 p-4 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.examAIMonitoring}
                onChange={(e) => onUpdateSettings({ ...settings, examAIMonitoring: e.target.checked })}
                className="w-5 h-5 mt-0.5 accent-sky-600"
              />
              <div>
                <div className="font-extrabold text-sm">Deteksi Kecurangan Berbasis AI Real-Time</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Memantau aktivitas layar, fokus, split-screen, dan pola kecepatan jawab via Gemini AI server-side + lokal.
                </div>
              </div>
            </label>

            <label className="flex items-start gap-3 p-4 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.examAllowReadAloud}
                onChange={(e) => onUpdateSettings({ ...settings, examAllowReadAloud: e.target.checked })}
                className="w-5 h-5 mt-0.5 accent-emerald-600"
              />
              <div>
                <div className="font-extrabold text-sm">Tombol "Dengarkan Soal" (Khusus Kelas 1 SD)</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Membantu siswa usia 6–7 tahun yang masih belajar membaca tanpa membocorkan jawaban.
                </div>
              </div>
            </label>

            <div className="p-4 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-3">
              <div>
                <div className="flex justify-between text-sm font-extrabold">
                  <span>Batas Maksimal Pelanggaran</span>
                  <span className="font-mono-num">{settings.examMaxViolations}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={settings.examMaxViolations}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, examMaxViolations: Number(e.target.value) })
                  }
                  className="w-full accent-red-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm font-extrabold">
                  <span>Durasi Ujian (menit)</span>
                  <span className="font-mono-num">{settings.examDurationMin} mnt</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={60}
                  step={5}
                  value={settings.examDurationMin}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, examDurationMin: Number(e.target.value) })
                  }
                  className="w-full accent-emerald-600"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'sandi' && (
        <div className="block-panel bg-white dark:bg-slate-900 p-6 max-w-lg space-y-4">
          <h2 className="font-pixel text-base sm:text-lg flex items-center gap-2">
            <Lock className="w-5 h-5 text-sky-600" />
            Ubah Kata Sandi Guru
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Kata sandi guru diverifikasi sepenuhnya di sisi server dengan hash aman (<code>scrypt</code>) dan tidak pernah ditampilkan atau dikirim ke browser siswa.
          </p>
          {managedByEnv ? (
            <div className="p-3.5 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-300 text-sm">
              Sandi saat ini dikelola melalui variabel lingkungan server <code>TEACHER_PASSCODE</code>. Ubah melalui menu <strong>Settings &gt; Secrets</strong>.
            </div>
          ) : (
            <form onSubmit={handleChangePasscode} className="space-y-3">
              <div>
                <label className="block text-sm font-bold mb-1">Sandi Saat Ini</label>
                <input
                  type="password"
                  required
                  value={curPass}
                  onChange={(e) => setCurPass(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Sandi Baru (min. 6 karakter)</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Ulangi Sandi Baru</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPass2}
                  onChange={(e) => setNewPass2(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              {passMsg && (
                <div
                  className={`p-3 rounded text-sm font-bold ${
                    passMsg.ok
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                      : 'bg-red-50 text-red-800 border border-red-300'
                  }`}
                >
                  {passMsg.text}
                </div>
              )}
              <button
                type="submit"
                disabled={savingPass}
                className="block-btn px-5 py-2.5 bg-sky-600 text-white font-extrabold text-sm"
              >
                {savingPass ? 'Menyimpan...' : 'Simpan Sandi Baru'}
              </button>
            </form>
          )}
        </div>
      )}

      {tab === 'bantuan' && (
        <div className="block-panel bg-white dark:bg-slate-900 p-6 space-y-4 text-sm sm:text-base">
          <h2 className="font-pixel text-base sm:text-lg">
            Batas Teknis Browser &amp; Panduan Kiosk Perangkat Sekolah
          </h2>
          <p className="text-slate-700 dark:text-slate-300">
            Secara jujur dan transparan: <strong>aplikasi web di browser biasa tidak dapat memblokir tombol Home sistem operasi, notifikasi SMS/WhatsApp sistem HP, kamera, atau HP kedua</strong> karena pembatasan keamanan Android/iOS/Windows. Aplikasi ini sudah memasang pengamanan berlapis maksimal di sisi browser (Fullscreen wajib, deteksi pindah tab/blur/split-screen/refresh, jebakan tombol Back, blokir salin/klik kanan/DevTools, Wake Lock, acak ulang soal, kunci perangkat tahan refresh, dan deteksi kecurangan AI real-time).
          </p>
          <p className="font-bold text-slate-900 dark:text-white">
            Untuk menonaktifkan 100% notifikasi HP, tombol Home, dan aplikasi lain selama ujian di kelas, aktifkan fitur bawaan perangkat berikut:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-1">
              <div className="font-extrabold">1. HP / Tablet Android (Screen Pinning + DND)</div>
              <p>Aktifkan <strong>Jangan Ganggu (Do Not Disturb)</strong> untuk mematikan notifikasi. Lalu buka <em>Pengaturan → Keamanan → Sematkan Aplikasi (App Pinning)</em>, centang "Minta PIN untuk melepas". Buka browser ujian, tekan Recent Apps → ketuk ikon browser → <strong>Sematkan</strong>.</p>
            </div>
            <div className="p-4 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-1">
              <div className="font-extrabold">2. iPhone / iPad (Guided Access)</div>
              <p>Buka <em>Settings → Accessibility → Guided Access</em>, aktifkan dan pasang passcode guru. Buka halaman ujian, tekan tombol samping/Home 3x untuk mengunci layar ke satu aplikasi saja.</p>
            </div>
            <div className="p-4 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-1">
              <div className="font-extrabold">3. Laptop Windows / Mac (Safe Exam Browser)</div>
              <p>Pasang <strong>Safe Exam Browser (SEB)</strong> gratis dan arahkan Start URL ke alamat aplikasi ini agar Alt+Tab, taskbar, notifikasi, dan screenshot terkunci total di level OS.</p>
            </div>
            <div className="p-4 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-1">
              <div className="font-extrabold">4. Chromebook Sekolah (Kiosk Mode)</div>
              <p>Atur melalui Google Admin Console → Chrome Management → Kiosk Settings untuk meluncurkan URL ujian langsung tanpa akses tab lain.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
