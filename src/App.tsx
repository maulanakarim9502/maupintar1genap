import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Home,
  Info,
  Lock,
  Moon,
  Printer,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  Sun,
  Unlock,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  APP_NAME,
  APP_REGION,
  APP_SUBTITLE,
  LOGO_PATH,
  NAMA_PEMANDU,
} from './config';
import { kurikulum, loadSubBabById, suaraNaskah } from './data/loader';
import type {
  ActiveExamState,
  AppSettings,
  BabIndexItem,
  ExamSessionRecord,
  MapelIndexItem,
  SubBabData,
  SubBabProgress,
} from './types/curriculum';
import {
  appendExamRecord,
  clearExamRecords,
  loadActiveExam,
  loadDeviceLock,
  loadExamRecords,
  loadProgress,
  loadSettings,
  markMateriRead,
  saveActiveExam,
  saveDeviceLock,
  saveSettings,
  updateExamProgress,
  type DeviceLockRecord,
} from './utils/storage';
import { playBlockSfx, speakMauPintar, stopMauPintar } from './utils/audio';
import { TeacherAuthModal } from './components/TeacherAuthModal';
import { MauPintarBar } from './components/MauPintarBar';
import { MateriView } from './components/MateriView';
import { StrictExamEngine } from './components/StrictExamEngine';
import { PrintCenter, type PrintDocMode } from './components/PrintCenter';
import { TeacherPanel } from './components/TeacherPanel';
import { AboutAndImagesView } from './components/AboutAndImagesView';

type AppView =
  | 'home'
  | 'mapel'
  | 'bab'
  | 'materi'
  | 'exam'
  | 'progress'
  | 'settings'
  | 'print'
  | 'teacher'
  | 'about';

interface PrintTarget {
  mapelId?: string;
  babNo?: number;
  subBabId?: string;
  mode: PrintDocMode;
}

interface SearchHit {
  mapel: MapelIndexItem;
  bab: BabIndexItem;
  subBabNo: number;
  subBabId: string;
  subBabJudul: string;
  atp: string;
}

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [progressMap, setProgressMap] = useState<Record<string, SubBabProgress>>(() =>
    loadProgress()
  );
  const [examRecords, setExamRecords] = useState<ExamSessionRecord[]>(() =>
    loadExamRecords()
  );
  const [deviceLock, setDeviceLock] = useState<DeviceLockRecord | null>(() =>
    loadDeviceLock()
  );
  const [pendingActiveExam] = useState<ActiveExamState | null>(() => loadActiveExam());

  // Skip splash immediately if resuming a locked exam or locked device so refresh cannot bypass lockdown
  const [showSplash, setShowSplash] = useState<boolean>(
    () => !loadActiveExam() && !loadDeviceLock()
  );

  const [view, setView] = useState<AppView>(() =>
    loadActiveExam() ? 'exam' : 'home'
  );
  const [selectedMapelId, setSelectedMapelId] = useState<string>(kurikulum.mapel[0].id);
  const [selectedBabNo, setSelectedBabNo] = useState<number>(kurikulum.mapel[0].bab[0].babNo);
  const [selectedSubBabNo, setSelectedSubBabNo] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Exam state
  const [examSubData, setExamSubData] = useState<SubBabData | null>(null);
  const [resumedExamState, setResumedExamState] = useState<ActiveExamState | null>(
    pendingActiveExam
  );
  const [loadingExam, setLoadingExam] = useState<boolean>(Boolean(pendingActiveExam));

  // Print state
  const [printTarget, setPrintTarget] = useState<PrintTarget>({ mode: 'paket' });

  // Teacher session stored strictly in React memory (never localStorage/sessionStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [managedByEnv, setManagedByEnv] = useState<boolean>(false);
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    title: string;
    subtitle: string;
    allowClose: boolean;
  }>({
    open: false,
    title: 'Akses Khusus Guru',
    subtitle: 'Masukkan kata sandi guru untuk melanjutkan.',
    allowClose: true,
  });
  const pendingAuthActionRef = useRef<(() => void) | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode);
  }, [settings.darkMode]);

  // Auto-load sub-bab data if resuming an active exam after page refresh
  useEffect(() => {
    if (!pendingActiveExam) return;
    let cancelled = false;
    setLoadingExam(true);
    loadSubBabById(pendingActiveExam.subBabId)
      .then((data) => {
        if (cancelled) return;
        setExamSubData(data);
        setSelectedMapelId(pendingActiveExam.mapelId);
        setSelectedBabNo(pendingActiveExam.babNo);
        setSelectedSubBabNo(pendingActiveExam.subBabNo);
        setResumedExamState(pendingActiveExam);
        setView('exam');
        setLoadingExam(false);
      })
      .catch(() => {
        if (cancelled) return;
        saveActiveExam(null);
        setResumedExamState(null);
        setLoadingExam(false);
        setView('home');
      });
    return () => {
      cancelled = true;
    };
  }, [pendingActiveExam]);

  const updateSettings = useCallback((next: AppSettings) => {
    setSettings(next);
    saveSettings(next);
  }, []);

  const selectedMapel = useMemo(
    () => kurikulum.mapel.find((m) => m.id === selectedMapelId) || kurikulum.mapel[0],
    [selectedMapelId]
  );

  const selectedBab = useMemo(
    () =>
      selectedMapel.bab.find((b) => b.babNo === selectedBabNo) || selectedMapel.bab[0],
    [selectedMapel, selectedBabNo]
  );

  // Overall progress stats
  const overallStats = useMemo(() => {
    const maxStars = kurikulum.totalSubBab * 3;
    let earnedStars = 0;
    let readCount = 0;
    let passedCount = 0;
    for (const m of kurikulum.mapel) {
      for (const b of m.bab) {
        for (const s of b.subBab) {
          const p = progressMap[s.id];
          if (p) {
            earnedStars += p.bintang || 0;
            if (p.materiDibaca) readCount++;
            if (p.skorTerbaik >= 70) passedCount++;
          }
        }
      }
    }
    const pct = maxStars > 0 ? Math.round((earnedStars / maxStars) * 100) : 0;
    return { maxStars, earnedStars, readCount, passedCount, pct };
  }, [progressMap]);

  // Live search across all 8 mapel, 31 bab, 62 sub bab & ATP
  const searchResults = useMemo<SearchHit[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: SearchHit[] = [];
    for (const m of kurikulum.mapel) {
      for (const b of m.bab) {
        for (const s of b.subBab) {
          const hay = `${m.nama} ${m.namaPendek} bab ${b.babNo} ${b.judul} ${s.judul} ${s.atp}`.toLowerCase();
          if (hay.includes(q)) {
            hits.push({
              mapel: m,
              bab: b,
              subBabNo: s.subBabNo,
              subBabId: s.id,
              subBabJudul: s.judul,
              atp: s.atp,
            });
          }
        }
      }
    }
    return hits.slice(0, 24);
  }, [searchQuery]);

  const requestTeacherAuth = useCallback(
    (
      afterAction: () => void,
      title = 'Akses Khusus Guru',
      subtitle = 'Masukkan kata sandi guru untuk membuka menu ini.',
      allowClose = true,
      forceReverify = false
    ) => {
      if (teacherToken && !forceReverify) {
        afterAction();
        return;
      }
      pendingAuthActionRef.current = afterAction;
      setAuthModal({ open: true, title, subtitle, allowClose });
    },
    [teacherToken]
  );

  const handleAuthenticated = useCallback((token: string, envManaged: boolean) => {
    setTeacherToken(token);
    setManagedByEnv(envManaged);
    setAuthModal((prev) => ({ ...prev, open: false }));
    const action = pendingAuthActionRef.current;
    pendingAuthActionRef.current = null;
    if (action) action();
  }, []);

  const handleTeacherLogout = useCallback(async () => {
    if (teacherToken) {
      try {
        await fetch('/api/teacher/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${teacherToken}` },
        });
      } catch {
        // Ignore network errors on logout
      }
    }
    setTeacherToken(null);
    setManagedByEnv(false);
    if (view === 'teacher' || view === 'print') {
      setView('home');
    }
  }, [teacherToken, view]);

  const handleEnterApp = () => {
    playBlockSfx('star', settings.sfxEnabled);
    setShowSplash(false);
    speakMauPintar(suaraNaskah.umum.sambutan.teks, {
      enabled: settings.voiceEnabled,
      rate: settings.voiceRate,
      emotion: suaraNaskah.umum.sambutan.emosi,
      audioFile: suaraNaskah.umum.sambutan.audioFile,
    });
  };

  const playHowToLearn = () => {
    playBlockSfx('click', settings.sfxEnabled);
    speakMauPintar(suaraNaskah.umum.caraBelajar.teks, {
      enabled: settings.voiceEnabled,
      rate: settings.voiceRate,
      emotion: suaraNaskah.umum.caraBelajar.emosi,
      audioFile: suaraNaskah.umum.caraBelajar.audioFile,
    });
  };

  const goMapel = () => {
    playBlockSfx('click', settings.sfxEnabled);
    setView('mapel');
    speakMauPintar(suaraNaskah.umum.pilihMapel.teks, {
      enabled: settings.voiceEnabled,
      rate: settings.voiceRate,
      emotion: suaraNaskah.umum.pilihMapel.emosi,
      audioFile: suaraNaskah.umum.pilihMapel.audioFile,
    });
  };

  const openMapelBab = (mapel: MapelIndexItem) => {
    playBlockSfx('click', settings.sfxEnabled);
    setSelectedMapelId(mapel.id);
    setSelectedBabNo(mapel.bab[0].babNo);
    setSelectedSubBabNo(1);
    setView('bab');
    speakMauPintar(suaraNaskah.umum.pilihBab.teks, {
      enabled: settings.voiceEnabled,
      rate: settings.voiceRate,
      emotion: suaraNaskah.umum.pilihBab.emosi,
      audioFile: suaraNaskah.umum.pilihBab.audioFile,
    });
  };

  const openSubBab = (mapelId: string, babNo: number, subBabNo: number) => {
    playBlockSfx('click', settings.sfxEnabled);
    setSelectedMapelId(mapelId);
    setSelectedBabNo(babNo);
    setSelectedSubBabNo(subBabNo);
    setView('materi');
  };

  const handleMarkRead = useCallback((subBabId: string) => {
    setProgressMap(markMateriRead(subBabId));
  }, []);

  const handleStartExam = useCallback((subData: SubBabData) => {
    stopMauPintar();
    setExamSubData(subData);
    setResumedExamState(null);
    setView('exam');
  }, []);

  const handleFinishSaveRecord = useCallback((record: ExamSessionRecord) => {
    setExamRecords(appendExamRecord(record));
    setProgressMap(updateExamProgress(record.subBabId, record.skor, record.bintang));
    setDeviceLock(loadDeviceLock());
  }, []);

  const handleExitExam = useCallback(() => {
    setExamSubData(null);
    setResumedExamState(null);
    setDeviceLock(loadDeviceLock());
    setView('materi');
  }, []);

  const handleOpenPrintCenter = useCallback(
    (target: PrintTarget) => {
      requestTeacherAuth(
        () => {
          stopMauPintar();
          setPrintTarget(target);
          setView('print');
        },
        'Pusat Cetak A4 (Khusus Guru)',
        'Masukkan kata sandi guru untuk membuka tempat cetak materi, soal, dan paket belajar.'
      );
    },
    [requestTeacherAuth]
  );

  const handleOpenTeacherPanel = useCallback(() => {
    requestTeacherAuth(
      () => {
        setDeviceLock(loadDeviceLock());
        setView('teacher');
      },
      'Panel Guru & Keamanan Ujian',
      'Masukkan kata sandi guru untuk membuka laporan ujian, log AI, pengaturan lockdown, dan ganti sandi.'
    );
  }, [requestTeacherAuth]);

  const handleUnlockDeviceFromLockScreen = () => {
    // Always require fresh server verification to unlock a locked device
    requestTeacherAuth(
      () => {
        saveDeviceLock(null);
        setDeviceLock(null);
        playBlockSfx('success', settings.sfxEnabled);
      },
      'Buka Kunci Perangkat (Guru)',
      'Perangkat terkunci otomatis karena pelanggaran ujian. Masukkan kata sandi guru untuk membuka akses.',
      true,
      true
    );
  };

  const handleUnlockDeviceFromExam = useCallback(
    (onUnlocked: () => void, reasonText: string) => {
      requestTeacherAuth(
        () => {
          saveDeviceLock(null);
          setDeviceLock(null);
          onUnlocked();
        },
        'Verifikasi Guru · Buka Kunci Ujian',
        reasonText,
        true,
        true
      );
    },
    [requestTeacherAuth]
  );

  const fontScaleClass =
    settings.fontSize === 'sangat-besar'
      ? 'text-[21px] leading-relaxed'
      : settings.fontSize === 'besar'
      ? 'text-[18px] leading-relaxed'
      : 'text-[16px] leading-normal';

  const getMapelProgress = (mapel: MapelIndexItem) => {
    let totalSub = 0;
    let earnedStars = 0;
    let readSub = 0;
    for (const b of mapel.bab) {
      for (const s of b.subBab) {
        totalSub++;
        const p = progressMap[s.id];
        if (p) {
          earnedStars += p.bintang || 0;
          if (p.materiDibaca) readSub++;
        }
      }
    }
    const maxStars = totalSub * 3;
    const pct = maxStars > 0 ? Math.round((earnedStars / maxStars) * 100) : 0;
    return { totalSub, maxStars, earnedStars, readSub, pct };
  };

  // 1. Auto-resume loading state for active exam
  if (loadingExam) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center gap-4">
        <ShieldAlert className="w-14 h-14 text-amber-400" />
        <h1 className="font-pixel text-xl">Memulihkan Sesi Ujian Aman...</h1>
        <p className="text-slate-300 max-w-md text-sm">
          Sesi ujian masih aktif dan tidak dapat ditinggalkan sebelum selesai. Memuat soal Anda kembali.
        </p>
      </div>
    );
  }

  // 2. Active Strict Exam Engine (takes over entire viewport, zero escape nav)
  if (view === 'exam' && examSubData) {
    return (
      <>
        <StrictExamEngine
          subBabData={examSubData}
          settings={settings}
          resumedState={resumedExamState}
          onFinishSaveRecord={handleFinishSaveRecord}
          onExitAfterFinish={handleExitExam}
          onRequestTeacherUnlock={handleUnlockDeviceFromExam}
        />
        <TeacherAuthModal
          open={authModal.open}
          title={authModal.title}
          subtitle={authModal.subtitle}
          allowClose={authModal.allowClose}
          onClose={() => {
            pendingAuthActionRef.current = null;
            setAuthModal((prev) => ({ ...prev, open: false }));
          }}
          onAuthenticated={handleAuthenticated}
        />
      </>
    );
  }

  // 3. Persistent Device Lock Screen (survives refresh until teacher unlocks)
  if (deviceLock && deviceLock.locked) {
    return (
      <div className="min-h-screen bg-red-950 text-white flex items-center justify-center p-5 select-none">
        <div className="block-panel bg-slate-900 text-white max-w-lg w-full p-7 text-center space-y-5 border-red-500">
          <div className="w-20 h-20 mx-auto rounded-xl bg-red-600/20 border-2 border-red-500 flex items-center justify-center">
            <Lock className="w-10 h-10 text-red-400" />
          </div>
          <div className="space-y-2">
            <h1 className="font-pixel text-xl sm:text-2xl text-red-300">
              PERANGKAT TERKUNCI OTOMATIS
            </h1>
            <p className="text-sm text-slate-300">
              Akses aplikasi dikunci untuk menjaga kejujuran dan integritas data ujian. Panggil Ibu atau Bapak guru untuk membuka kunci.
            </p>
          </div>

          <div className="bg-slate-800/90 border-2 border-slate-700 rounded-lg p-4 text-left text-sm space-y-1.5">
            <p>
              <span className="text-slate-400">Siswa:</span>{' '}
              <strong className="text-white">{deviceLock.studentName || 'Tidak tercatat'}</strong>
            </p>
            <p>
              <span className="text-slate-400">Sub Bab:</span>{' '}
              <strong className="text-white">{deviceLock.subBabJudul || '-'}</strong>
            </p>
            <p>
              <span className="text-slate-400">Alasan Kunci:</span>{' '}
              <strong className="text-amber-300">{deviceLock.reason}</strong>
            </p>
            <p>
              <span className="text-slate-400">Total Pelanggaran:</span>{' '}
              <strong className="font-mono-num text-red-300">{deviceLock.violationCount}x</strong>
            </p>
            <p>
              <span className="text-slate-400">Waktu:</span>{' '}
              <span className="font-mono-num text-slate-200">
                {new Date(deviceLock.lockedAt).toLocaleString('id-ID')}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleUnlockDeviceFromLockScreen}
            className="block-btn w-full py-3.5 px-5 bg-amber-400 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2"
          >
            <Unlock className="w-5 h-5" />
            Buka Kunci (Khusus Guru)
          </button>
        </div>

        <TeacherAuthModal
          open={authModal.open}
          title={authModal.title}
          subtitle={authModal.subtitle}
          allowClose={authModal.allowClose}
          onClose={() => {
            pendingAuthActionRef.current = null;
            setAuthModal((prev) => ({ ...prev, open: false }));
          }}
          onAuthenticated={handleAuthenticated}
        />
      </div>
    );
  }

  // 4. Tap-to-Start Welcome Splash (unlocks browser audio cleanly on first tap)
  if (showSplash) {
    return (
      <div className="min-h-screen sky-world-bg flex flex-col justify-between relative overflow-hidden">
        {/* Subtle decorative pixel clouds */}
        <div className="pointer-events-none absolute inset-x-0 top-10 flex justify-between px-8 opacity-70 dark:opacity-20">
          <div className="w-28 h-8 bg-white shadow-[12px_8px_0_rgba(255,255,255,0.85)]" />
          <div className="w-36 h-10 bg-white shadow-[-16px_8px_0_rgba(255,255,255,0.85)] hidden sm:block" />
        </div>

        <div className="flex-1 flex items-center justify-center p-5 relative z-10">
          <div className="block-panel bg-white/95 dark:bg-slate-900/95 max-w-xl w-full p-7 sm:p-9 text-center space-y-6">
            <img
              src={LOGO_PATH}
              alt={`Logo ${NAMA_PEMANDU}`}
              className="w-32 h-32 sm:w-36 sm:h-36 mx-auto object-contain drop-shadow"
            />
            <div className="space-y-2">
              <h1 className="font-pixel text-2xl sm:text-3xl text-slate-900 dark:text-white leading-snug">
                {APP_NAME}
              </h1>
              <p className="text-base sm:text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
                {APP_SUBTITLE}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {APP_REGION} · Ditemani Pemandu Suara <strong>{NAMA_PEMANDU}</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={handleEnterApp}
              className="block-btn w-full py-4 px-6 bg-emerald-500 text-white font-extrabold text-lg sm:text-xl flex items-center justify-center gap-3 cursor-pointer"
            >
              <Volume2 className="w-6 h-6 shrink-0" />
              Ketuk untuk Mulai Petualangan!
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
              {kurikulum.totalMapel} Mapel · {kurikulum.totalBab} Bab · {kurikulum.totalSubBab} Sub Bab · {kurikulum.totalPG.toLocaleString('id-ID')} Soal PG · {kurikulum.totalUraian} Uraian
            </p>
          </div>
        </div>

        <div className="w-full">
          <div className="pixel-grass-strip w-full" />
          <div className="pixel-dirt-strip h-10 w-full" />
        </div>
      </div>
    );
  }

  // 5. Dedicated Print Center View (teacher-verified)
  if (view === 'print' && teacherToken) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
        <PrintCenter
          initialMapelId={printTarget.mapelId}
          initialBabNo={printTarget.babNo}
          initialSubBabId={printTarget.subBabId}
          initialMode={printTarget.mode}
          examRecords={examRecords}
          onBack={() => setView('home')}
        />
      </div>
    );
  }

  // 6. Standard App Shell with clean 3-zone Top Bar
  return (
    <div className="min-h-screen sky-world-bg flex flex-col">
      {/* Top Navigation Bar (hidden on print) */}
      <header className="sticky top-0 z-30 no-print bg-white/95 dark:bg-slate-900/95 border-b-4 border-slate-800 dark:border-slate-950 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
          {/* Left: Brand */}
          <button
            type="button"
            onClick={() => {
              playBlockSfx('click', settings.sfxEnabled);
              setView('home');
            }}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer"
          >
            <img
              src={LOGO_PATH}
              alt={NAMA_PEMANDU}
              className="w-10 h-10 object-contain shrink-0"
            />
            <span className="font-pixel text-sm sm:text-base text-slate-900 dark:text-white whitespace-nowrap">
              {APP_NAME}
            </span>
          </button>

          {/* Center: Single-line nav links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {[
              { id: 'home', label: 'Beranda', icon: Home, onClick: () => setView('home') },
              { id: 'mapel', label: 'Belajar', icon: BookOpen, onClick: goMapel },
              { id: 'progress', label: 'Dunia Saya', icon: Award, onClick: () => setView('progress') },
              { id: 'about', label: 'Tentang', icon: Info, onClick: () => setView('about') },
            ].map((item) => {
              const Icon = item.icon;
              const active =
                view === item.id ||
                (item.id === 'mapel' && (view === 'bab' || view === 'materi'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playBlockSfx('click', settings.sfxEnabled);
                    item.onClick();
                  }}
                  className={`px-3 py-2 rounded-md font-bold text-sm flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: 1 primary action (Mode Guru) */}
          <button
            type="button"
            onClick={handleOpenTeacherPanel}
            className={`block-btn px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
              teacherToken
                ? 'bg-emerald-500 text-white'
                : 'bg-amber-400 text-slate-950'
            }`}
          >
            {teacherToken ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            {teacherToken ? 'Panel Guru' : 'Mode Guru'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${fontScaleClass}`}>
        {/* HOME VIEW */}
        {view === 'home' && (
          <div className="max-w-5xl mx-auto px-4 pt-8 pb-28 space-y-8">
            {/* Hero Section */}
            <section className="block-panel bg-white/95 dark:bg-slate-900/95 p-6 sm:p-10 relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-7">
                <img
                  src={LOGO_PATH}
                  alt={`Logo ${NAMA_PEMANDU}`}
                  className="w-32 h-32 sm:w-40 sm:h-40 object-contain shrink-0"
                />
                <div className="flex-1 text-center md:text-left space-y-3">
                  <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    SD/MI Kelas 1 · Semester Genap · Fase A
                  </p>
                  <h1 className="font-pixel text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight">
                    {APP_NAME}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 font-semibold max-w-2xl">
                    Belajar mandiri semua mata pelajaran Kurikulum Merdeka bersama pemandu suara <strong>{NAMA_PEMANDU}</strong> — lengkap dengan materi ramah anak, hafalan, latihan uraian, ujian lockdown aman, dan cetak A4.
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold">
                    <span className="font-mono-num">{kurikulum.totalMapel}</span> Mapel ·{' '}
                    <span className="font-mono-num">{kurikulum.totalBab}</span> Bab ·{' '}
                    <span className="font-mono-num">{kurikulum.totalSubBab}</span> Sub Bab ·{' '}
                    <span className="font-mono-num">{kurikulum.totalPG.toLocaleString('id-ID')}</span> PG ·{' '}
                    <span className="font-mono-num">{kurikulum.totalUraian}</span> Uraian
                  </p>
                </div>
              </div>

              {/* Primary Tactile Sandbox Buttons */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <button
                  type="button"
                  onClick={goMapel}
                  className="block-btn sm:col-span-2 lg:col-span-1 py-4 px-5 bg-emerald-500 text-white font-extrabold text-lg flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <BookOpen className="w-6 h-6 shrink-0" />
                  Mulai Belajar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playBlockSfx('click', settings.sfxEnabled);
                    setView('progress');
                  }}
                  className="block-btn py-4 px-5 bg-sky-500 text-white font-extrabold text-base flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Star className="w-5 h-5 shrink-0 fill-amber-300 text-amber-300" />
                  Dunia Saya ({overallStats.earnedStars}★)
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenPrintCenter({ mode: 'paket' })}
                  className="block-btn py-4 px-5 bg-amber-400 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Printer className="w-5 h-5 shrink-0" />
                  Cetak A4 (Guru)
                </button>
              </div>

              {/* Secondary Clean Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                <button
                  type="button"
                  onClick={playHowToLearn}
                  className="block-btn py-2.5 px-4 bg-violet-100 dark:bg-violet-950 text-violet-950 dark:text-violet-100 font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Cara Belajar (Suara)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playBlockSfx('click', settings.sfxEnabled);
                    setView('settings');
                  }}
                  className="block-btn py-2.5 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Settings className="w-4 h-4" />
                  Pengaturan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playBlockSfx('click', settings.sfxEnabled);
                    setView('about');
                  }}
                  className="block-btn py-2.5 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  Tentang & Sumber
                </button>
              </div>
            </section>

            {/* Quick Subject Access Strip */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-pixel text-base sm:text-lg text-slate-900 dark:text-white">
                  8 Dunia Mata Pelajaran
                </h2>
                <button
                  type="button"
                  onClick={goMapel}
                  className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Lihat & Cari
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {kurikulum.mapel.map((m) => {
                  const stat = getMapelProgress(m);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => openMapelBab(m)}
                      className="block-btn bg-white dark:bg-slate-900 p-3.5 text-left flex flex-col justify-between gap-2.5 cursor-pointer overflow-hidden"
                    >
                      <div
                        className="h-2 w-full rounded-sm"
                        style={{ backgroundColor: m.warna }}
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-2xl leading-none" aria-hidden="true">
                          {m.ikon}
                        </span>
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                          {m.namaPendek}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 font-semibold flex items-center justify-between">
                        <span>{m.bab.length} Bab</span>
                        <span className="font-mono-num text-amber-600 dark:text-amber-400 font-bold">
                          {stat.earnedStars}/{stat.maxStars}★
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Security Notice Banner */}
            <section className="block-panel bg-slate-900 text-slate-100 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-7 h-7 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h3 className="font-extrabold text-base text-white">
                    Mode Ujian Lockdown & Pemantau AI Aktif
                  </h3>
                  <p className="text-sm text-slate-300">
                    Saat ujian dimulai, layar wajib penuh dan siswa hanya bisa keluar setelah selesai. Pelanggaran otomatis mengacak ulang soal serta mengunci perangkat hingga dibuka oleh guru.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleOpenTeacherPanel}
                className="block-btn px-4 py-2 bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                Kelola Keamanan
              </button>
            </section>
          </div>
        )}

        {/* MAPEL INVENTORY VIEW */}
        {view === 'mapel' && (
          <div className="max-w-6xl mx-auto px-4 py-6 pb-28 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setView('home')}
                  className="block-btn px-3.5 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Beranda
                </button>
                <div>
                  <h1 className="font-pixel text-lg sm:text-2xl text-slate-900 dark:text-white">
                    Pilih Mata Pelajaran
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold">
                    {kurikulum.totalMapel} Mapel · Semester Genap · Tanpa IPAS (Fase A)
                  </p>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari bab, sub bab, atau topik..."
                  className="w-full pl-9 pr-9 py-2.5 rounded-md border-2 border-slate-700 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Live Search Results */}
            {searchQuery.trim() ? (
              <div className="block-panel bg-white dark:bg-slate-900 p-5 space-y-3">
                <p className="text-sm font-extrabold text-slate-700 dark:text-slate-300">
                  Hasil pencarian “{searchQuery.trim()}”: {searchResults.length} sub bab ditemukan
                </p>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Tidak ada topik yang cocok. Coba kata lain seperti “Al-Ikhlas”, “gotong royong”, “bilangan”, atau “porong”.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {searchResults.map((hit) => (
                      <button
                        key={hit.subBabId}
                        type="button"
                        onClick={() =>
                          openSubBab(hit.mapel.id, hit.bab.babNo, hit.subBabNo)
                        }
                        className="w-full py-3 px-2 hover:bg-emerald-50 dark:hover:bg-slate-800/70 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                      >
                        <div className="space-y-0.5">
                          <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                            {hit.mapel.ikon} {hit.mapel.namaPendek} · Bab {hit.bab.babNo}: {hit.bab.judul}
                          </p>
                          <p className="font-extrabold text-base text-slate-900 dark:text-white">
                            {hit.bab.babNo}.{hit.subBabNo} {hit.subBabJudul}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                            {hit.atp}
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {kurikulum.mapel.map((m) => {
                  const stat = getMapelProgress(m);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => openMapelBab(m)}
                      className="block-panel bg-white dark:bg-slate-900 text-left flex flex-col justify-between overflow-hidden hover:-translate-y-0.5 transition-transform cursor-pointer"
                    >
                      <div
                        className="h-3 w-full"
                        style={{ backgroundColor: m.warna }}
                      />
                      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-4xl leading-none" aria-hidden="true">
                              {m.ikon}
                            </span>
                            <span className="text-xs font-mono-num font-bold text-amber-600 dark:text-amber-400">
                              {stat.earnedStars}/{stat.maxStars}★
                            </span>
                          </div>
                          <h2 className="font-extrabold text-lg text-slate-900 dark:text-white leading-snug">
                            {m.nama}
                          </h2>
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                            {m.deskripsi}
                          </p>
                          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {m.bab.length} Bab · {stat.totalSub} Sub Bab
                            {m.opsional ? ' · Mapel Pilihan' : ''}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                            <span>Progres Bintang</span>
                            <span className="font-mono-num">{stat.pct}%</span>
                          </div>
                          <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-700 dark:border-slate-950 rounded-sm overflow-hidden">
                            <div
                              className="h-full transition-all"
                              style={{
                                width: `${stat.pct}%`,
                                backgroundColor: m.warna,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* BAB LEVEL MAP VIEW */}
        {view === 'bab' && (
          <div className="max-w-5xl mx-auto px-4 py-6 pb-28 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setView('mapel')}
                className="block-btn px-3.5 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Semua Mapel
              </button>
              <button
                type="button"
                onClick={() =>
                  handleOpenPrintCenter({
                    mapelId: selectedMapel.id,
                    mode: 'paket',
                  })
                }
                className="block-btn px-4 py-2 bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Cetak Mapel Ini (Guru)
              </button>
            </div>

            <div className="block-panel bg-white dark:bg-slate-900 overflow-hidden">
              <div
                className="h-3 w-full"
                style={{ backgroundColor: selectedMapel.warna }}
              />
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <span className="text-5xl leading-none" aria-hidden="true">
                  {selectedMapel.ikon}
                </span>
                <div className="space-y-1">
                  <h1 className="font-pixel text-xl sm:text-2xl text-slate-900 dark:text-white">
                    {selectedMapel.nama}
                  </h1>
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-semibold">
                    {selectedMapel.deskripsi}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Buku Acuan: {selectedMapel.bukuAcuan} ({selectedMapel.penerbit}, {selectedMapel.tahunBuku})
                    {selectedMapel.agama ? ` · Agama default: ${selectedMapel.agama}` : ''}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {selectedMapel.bab.map((b) => {
                const babStars = b.subBab.reduce(
                  (acc, s) => acc + (progressMap[s.id]?.bintang || 0),
                  0
                );
                const babMax = b.subBab.length * 3;
                return (
                  <div
                    key={b.babNo}
                    className="block-panel bg-white dark:bg-slate-900 p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className="w-12 h-12 rounded-md border-2 border-slate-800 flex items-center justify-center text-2xl shrink-0"
                          style={{ backgroundColor: selectedMapel.warna }}
                          aria-hidden="true"
                        >
                          {b.ikon}
                        </div>
                        <div className="space-y-1">
                          <h2 className="font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white">
                            Bab {b.babNo}: {b.judul}
                          </h2>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                            Halaman buku: {b.halamanBuku} · {b.subBab.length} Sub Bab ·{' '}
                            {b.subBab.reduce((a, s) => a + s.jumlahPG, 0)} PG ·{' '}
                            {b.subBab.reduce((a, s) => a + s.jumlahUraian, 0)} Uraian
                          </p>
                          <p className="text-sm text-slate-700 dark:text-slate-300">
                            {b.cp}
                          </p>
                        </div>
                      </div>
                      <div className="font-mono-num text-sm font-extrabold text-amber-600 dark:text-amber-400 shrink-0">
                        {babStars}/{babMax}★
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {b.subBab.map((s) => {
                        const p = progressMap[s.id];
                        const stars = p?.bintang || 0;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => openSubBab(selectedMapel.id, b.babNo, s.subBabNo)}
                            className="block-btn bg-slate-50 dark:bg-slate-800 p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <div className="space-y-1 min-w-0">
                              <p className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
                                {b.babNo}.{s.subBabNo} {s.judul}
                              </p>
                              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                                {s.atp}
                              </p>
                              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                {p?.materiDibaca ? 'Sudah dibaca' : 'Belum dibaca'} ·{' '}
                                {p?.percobaan ? `Skor terbaik: ${p.skorTerbaik}` : `${s.jumlahPG} PG · ${s.jumlahUraian} Uraian`}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3].map((n) => (
                                  <Star
                                    key={n}
                                    className={`w-4 h-4 ${
                                      n <= stars
                                        ? 'fill-amber-400 text-amber-500'
                                        : 'text-slate-300 dark:text-slate-600'
                                    }`}
                                  />
                                ))}
                              </div>
                              <ChevronRight className="w-5 h-5 text-slate-500" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* MATERI VIEW */}
        {view === 'materi' && (
          <MateriView
            mapel={selectedMapel}
            bab={selectedBab}
            initialSubBabNo={selectedSubBabNo}
            settings={settings}
            progressMap={progressMap}
            isTeacherAuthenticated={Boolean(teacherToken)}
            onBack={() => setView('bab')}
            onMarkRead={handleMarkRead}
            onStartExam={handleStartExam}
            onRequestTeacherAuth={(afterAction, title, subtitle) =>
              requestTeacherAuth(afterAction, title, subtitle)
            }
            onOpenPrintForSubBab={(mapelId, babNo, subBabId, mode = 'paket') =>
              handleOpenPrintCenter({ mapelId, babNo, subBabId, mode })
            }
          />
        )}

        {/* PROGRESS ("DUNIA SAYA") VIEW */}
        {view === 'progress' && (
          <div className="max-w-5xl mx-auto px-4 py-6 pb-28 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setView('home')}
                className="block-btn px-3.5 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Beranda
              </button>
              <button
                type="button"
                onClick={goMapel}
                className="block-btn px-4 py-2 bg-emerald-500 text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Lanjut Belajar
              </button>
            </div>

            <div className="block-panel bg-white dark:bg-slate-900 p-6 space-y-4">
              <h1 className="font-pixel text-xl sm:text-2xl text-slate-900 dark:text-white">
                Dunia Saya · Progres Belajar
              </h1>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-md border-2 border-slate-300 dark:border-slate-700 bg-amber-50 dark:bg-amber-950/30">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Total Bintang</p>
                  <p className="font-mono-num text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                    {overallStats.earnedStars}/{overallStats.maxStars}★
                  </p>
                </div>
                <div className="p-4 rounded-md border-2 border-slate-300 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-950/30">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Materi Dibaca</p>
                  <p className="font-mono-num text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
                    {overallStats.readCount}/{kurikulum.totalSubBab}
                  </p>
                </div>
                <div className="p-4 rounded-md border-2 border-slate-300 dark:border-slate-700 bg-sky-50 dark:bg-sky-950/30">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Tuntas (≥70)</p>
                  <p className="font-mono-num text-2xl font-extrabold text-sky-700 dark:text-sky-400">
                    {overallStats.passedCount}/{kurikulum.totalSubBab}
                  </p>
                </div>
                <div className="p-4 rounded-md border-2 border-slate-300 dark:border-slate-700 bg-violet-50 dark:bg-violet-950/30">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Sesi Ujian</p>
                  <p className="font-mono-num text-2xl font-extrabold text-violet-700 dark:text-violet-400">
                    {examRecords.length}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-300">
                  <span>XP Petualangan Semester Genap</span>
                  <span className="font-mono-num">{overallStats.pct}%</span>
                </div>
                <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-800 rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all"
                    style={{ width: `${overallStats.pct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Per-Subject Progress */}
            <div className="block-panel bg-white dark:bg-slate-900 p-6 space-y-4">
              <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                Progres per Mata Pelajaran
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {kurikulum.mapel.map((m) => {
                  const stat = getMapelProgress(m);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => openMapelBab(m)}
                      className="p-3.5 rounded-md border-2 border-slate-300 dark:border-slate-700 hover:border-slate-600 text-left space-y-2 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                          {m.ikon} {m.namaPendek}
                        </span>
                        <span className="font-mono-num text-xs font-bold text-amber-600 dark:text-amber-400">
                          {stat.earnedStars}/{stat.maxStars}★ ({stat.pct}%)
                        </span>
                      </div>
                      <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 border border-slate-600 rounded-sm overflow-hidden">
                        <div
                          className="h-full"
                          style={{ width: `${stat.pct}%`, backgroundColor: m.warna }}
                        />
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Dibaca: {stat.readSub} dari {stat.totalSub} sub bab
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recent Student Exam Scores */}
            <div className="block-panel bg-white dark:bg-slate-900 p-6 space-y-3">
              <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                Riwayat Nilai Terbaru
              </h2>
              {examRecords.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Belum ada riwayat ujian. Ayo baca materi dan kerjakan latihan PG pertamamu!
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b-2 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                        <th className="py-2 pr-3">Tanggal</th>
                        <th className="py-2 pr-3">Siswa</th>
                        <th className="py-2 pr-3">Materi</th>
                        <th className="py-2 pr-3 text-right">Skor</th>
                        <th className="py-2 text-right">Bintang</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {examRecords.slice(0, 12).map((r) => (
                        <tr key={r.id}>
                          <td className="py-2.5 pr-3 text-xs font-mono-num text-slate-500 whitespace-nowrap">
                            {new Date(r.tanggal).toLocaleDateString('id-ID')}
                          </td>
                          <td className="py-2.5 pr-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                            {r.studentName} ({r.studentClass})
                          </td>
                          <td className="py-2.5 pr-3 text-slate-700 dark:text-slate-300">
                            {r.mapelNama} · {r.babNo}.{r.subBabNo} {r.subBabJudul}
                          </td>
                          <td className="py-2.5 pr-3 text-right font-mono-num font-extrabold text-emerald-700 dark:text-emerald-400">
                            {r.skor}
                          </td>
                          <td className="py-2.5 text-right font-mono-num text-amber-500 font-bold">
                            {'★'.repeat(r.bintang)}
                            {'☆'.repeat(Math.max(0, 3 - r.bintang))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SETTINGS VIEW */}
        {view === 'settings' && (
          <div className="max-w-3xl mx-auto px-4 py-6 pb-28 space-y-6">
            <button
              type="button"
              onClick={() => setView('home')}
              className="block-btn px-3.5 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Beranda
            </button>

            <div className="block-panel bg-white dark:bg-slate-900 p-6 space-y-6">
              <div className="flex items-center gap-3">
                <Sliders className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                <h1 className="font-pixel text-xl text-slate-900 dark:text-white">
                  Pengaturan Tampilan & Suara
                </h1>
              </div>

              {/* Theme */}
              <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-extrabold text-base text-slate-900 dark:text-white">
                    Tema Layar
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Mode cetak A4 tetap otomatis putih-hitam hemat tinta.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playBlockSfx('click', settings.sfxEnabled);
                    updateSettings({ ...settings, darkMode: !settings.darkMode });
                  }}
                  className="block-btn px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  {settings.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  {settings.darkMode ? 'Mode Gelap' : 'Mode Terang'}
                </button>
              </div>

              {/* Font Size */}
              <div className="space-y-2 py-3 border-b border-slate-200 dark:border-slate-800">
                <p className="font-extrabold text-base text-slate-900 dark:text-white">
                  Ukuran Huruf Layar
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'normal', label: 'Normal' },
                      { id: 'besar', label: 'Besar (Anak)' },
                      { id: 'sangat-besar', label: 'Sangat Besar' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playBlockSfx('click', settings.sfxEnabled);
                        updateSettings({ ...settings, fontSize: opt.id });
                      }}
                      className={`block-btn py-2.5 px-3 text-sm font-extrabold cursor-pointer ${
                        settings.fontSize === opt.id
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice Guide */}
              <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-extrabold text-base text-slate-900 dark:text-white">
                    Pemandu Suara {NAMA_PEMANDU}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Bacakan sambutan, petunjuk, dan materi untuk anak kelas 1.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = !settings.voiceEnabled;
                    if (!next) stopMauPintar();
                    updateSettings({ ...settings, voiceEnabled: next });
                  }}
                  className={`block-btn px-4 py-2 font-bold text-sm flex items-center gap-2 cursor-pointer ${
                    settings.voiceEnabled
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
                  }`}
                >
                  {settings.voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  {settings.voiceEnabled ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>

              {/* Voice Speed */}
              <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-extrabold text-base text-slate-900 dark:text-white">
                    Kecepatan Suara
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Tempo lambat lebih jelas untuk usia 6–7 tahun.
                  </p>
                </div>
                <div className="flex gap-2">
                  {(['lambat', 'normal'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => updateSettings({ ...settings, voiceRate: r })}
                      className={`block-btn px-3.5 py-2 text-sm font-extrabold capitalize cursor-pointer ${
                        settings.voiceRate === r
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* SFX */}
              <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-extrabold text-base text-slate-900 dark:text-white">
                    Efek Suara Tombol
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Bunyi ketukan kotak lembut dan bintang.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = !settings.sfxEnabled;
                    updateSettings({ ...settings, sfxEnabled: next });
                    if (next) playBlockSfx('click', true);
                  }}
                  className={`block-btn px-4 py-2 font-bold text-sm cursor-pointer ${
                    settings.sfxEnabled
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
                  }`}
                >
                  {settings.sfxEnabled ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>

              {/* Lockdown settings live inside Teacher Panel */}
              <div className="p-4 rounded-md bg-amber-50 dark:bg-amber-950/30 border-2 border-amber-400/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-amber-600" />
                    Pengaturan Lockdown Ujian & AI Terkunci
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Hanya guru yang dapat mengubah aturan keamanan ujian, batas pelanggaran, dan pusat cetak.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenTeacherPanel}
                  className="block-btn px-4 py-2 bg-amber-400 text-slate-950 font-extrabold text-xs whitespace-nowrap cursor-pointer"
                >
                  Buka Panel Guru
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TEACHER PANEL VIEW */}
        {view === 'teacher' && teacherToken && (
          <TeacherPanel
            token={teacherToken}
            managedByEnv={managedByEnv}
            settings={settings}
            records={examRecords}
            deviceLock={deviceLock}
            onUpdateSettings={updateSettings}
            onClearRecords={() => setExamRecords(clearExamRecords())}
            onUnlockDevice={() => {
              saveDeviceLock(null);
              setDeviceLock(null);
            }}
            onOpenPrintCenter={(mode = 'paket') => {
              stopMauPintar();
              setPrintTarget({ mode });
              setView('print');
            }}
            onLogout={handleTeacherLogout}
            onBack={() => setView('home')}
          />
        )}

        {/* ABOUT & IMAGES VIEW */}
        {view === 'about' && (
          <AboutAndImagesView
            onBack={() => setView('home')}
            onPlayHowToLearn={playHowToLearn}
          />
        )}
      </main>

      {/* Pixel Grass & Dirt Footer (hidden on print) */}
      <footer className="no-print mt-auto">
        <div className="pixel-grass-strip w-full" />
        <div className="pixel-dirt-strip text-amber-50/90 py-4 px-4 text-center text-xs font-semibold">
          {APP_NAME} · {APP_SUBTITLE} · {APP_REGION}
        </div>
      </footer>

      {/* Floating MauPintar Voice Bar */}
      <MauPintarBar
        voiceEnabled={settings.voiceEnabled}
        voiceRate={settings.voiceRate}
        onToggleVoice={() => {
          const next = !settings.voiceEnabled;
          if (!next) stopMauPintar();
          updateSettings({ ...settings, voiceEnabled: next });
        }}
        onToggleRate={() =>
          updateSettings({
            ...settings,
            voiceRate: settings.voiceRate === 'lambat' ? 'normal' : 'lambat',
          })
        }
        hidden={false}
      />

      {/* Server-Verified Teacher Authentication Modal */}
      <TeacherAuthModal
        open={authModal.open}
        title={authModal.title}
        subtitle={authModal.subtitle}
        allowClose={authModal.allowClose}
        onClose={() => {
          pendingAuthActionRef.current = null;
          setAuthModal((prev) => ({ ...prev, open: false }));
        }}
        onAuthenticated={handleAuthenticated}
      />
    </div>
  );
}
