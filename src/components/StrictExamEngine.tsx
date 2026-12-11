import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  Maximize2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  AIProctorAnalysis,
  ActiveExamState,
  AppSettings,
  ExamSessionRecord,
  OptionKey,
  PilganSoal,
  SubBabData,
  ViolationLog,
} from '../types/curriculum';
import { suaraNaskah } from '../data/loader';
import { playBlockSfx, speakMauPintar, stopMauPintar } from '../utils/audio';
import { saveActiveExam, saveDeviceLock } from '../utils/storage';
import { NAMA_PEMANDU } from '../config';

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

// Secure Fisher-Yates shuffle using Web Crypto
function cryptoShuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  const rand = new Uint32Array(copy.length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(rand);
  } else {
    for (let i = 0; i < rand.length; i++) rand[i] = Math.floor(Math.random() * 0xffffffff);
  }
  for (let i = copy.length - 1; i > 0; i--) {
    const j = rand[i] % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Strip answer key and explanation from active question object so students cannot see them in rendered exam props
interface SanitizedQuestion {
  id: string;
  indikator: string;
  soal: string;
  pilihan: Record<OptionKey, string>;
  level: string;
}

function buildOptionOrders(ids: string[]): Record<string, OptionKey[]> {
  const out: Record<string, OptionKey[]> = {};
  for (const id of ids) {
    out[id] = cryptoShuffle(OPTION_KEYS);
  }
  return out;
}

function computeLocalAIAnalysis(state: ActiveExamState, pointerLeaves: number, blockedShortcuts: number): AIProctorAnalysis {
  const tsValues = Object.values(state.answerTimestamps).sort((a, b) => a - b);
  let fastBurst = 0;
  let maxBurst = 0;
  for (let i = 1; i < tsValues.length; i++) {
    if (tsValues[i] - tsValues[i - 1] < 2500) {
      fastBurst++;
      maxBurst = Math.max(maxBurst, fastBurst);
    } else {
      fastBurst = 0;
    }
  }

  const vCount = state.violations.length;
  const tabCount = state.violations.filter((v) => v.jenis === 'pindah-tab' || v.jenis === 'jendela-blur').length;
  const fsCount = state.violations.filter((v) => v.jenis === 'keluar-fullscreen').length;
  const resizeCount = state.violations.filter((v) => v.jenis === 'split-screen-resize').length;

  let score = 0;
  const flags: string[] = [];
  if (vCount > 0) {
    score += Math.min(75, vCount * 35);
    flags.push(`${vCount} pelanggaran lockdown layar`);
  }
  if (tabCount > 0) flags.push(`${tabCount}x perpindahan tab/aplikasi`);
  if (fsCount > 0) flags.push(`${fsCount}x keluar layar penuh`);
  if (resizeCount > 0) flags.push(`${resizeCount}x split-screen/ubah ukuran`);
  if (blockedShortcuts > 0) {
    score += Math.min(20, blockedShortcuts * 10);
    flags.push(`${blockedShortcuts}x pintasan/salin diblokir`);
  }
  if (maxBurst >= 4) {
    score += 22;
    flags.push(`Pola jawab sangat cepat (${maxBurst + 1} soal < 2,5 dtk)`);
  }
  if (pointerLeaves >= 5) {
    score += 10;
    flags.push(`Kursor sering keluar area ujian (${pointerLeaves}x)`);
  }

  score = Math.min(100, score);
  const level: 'aman' | 'waspada' | 'kritis' = score >= 55 ? 'kritis' : score >= 20 ? 'waspada' : 'aman';
  const summary =
    level === 'aman'
      ? 'Aktivitas layar stabil dan wajar. Tidak terdeteksi indikasi kecurangan.'
      : level === 'waspada'
      ? `Perlu perhatian guru: ${flags.join(', ')}.`
      : `Risiko tinggi terdeteksi (${flags.join(', ')}). Akses dikunci dan soal diacak ulang.`;

  return {
    riskScore: score,
    level,
    summary,
    shouldLock: vCount > 0 && state.lockOnEveryViolation,
    shouldReshuffle: vCount > 0,
    flags: flags.slice(0, 4),
    analyzedAt: new Date().toISOString(),
    source: 'lokal-realtime',
  };
}

interface StrictExamEngineProps {
  subBabData: SubBabData;
  settings: AppSettings;
  resumedState?: ActiveExamState | null;
  onFinishSaveRecord: (record: ExamSessionRecord) => void;
  onExitAfterFinish: () => void;
  onRequestTeacherUnlock: (onUnlocked: () => void, reasonText: string) => void;
}

export const StrictExamEngine: React.FC<StrictExamEngineProps> = ({
  subBabData,
  settings,
  resumedState = null,
  onFinishSaveRecord,
  onExitAfterFinish,
  onRequestTeacherUnlock,
}) => {
  const [phase, setPhase] = useState<'briefing' | 'active' | 'result'>(
    resumedState ? 'active' : 'briefing'
  );
  const [studentName, setStudentName] = useState(resumedState?.studentName || '');
  const [studentClass, setStudentClass] = useState(resumedState?.studentClass || '1A');
  const [agreed, setAgreed] = useState(false);

  const [examState, setExamState] = useState<ActiveExamState | null>(resumedState);
  const [remainingSec, setRemainingSec] = useState<number>(() => {
    if (!resumedState) return settings.examDurationMin * 60;
    const elapsed = Math.floor((Date.now() - resumedState.startedAt) / 1000);
    return Math.max(0, resumedState.durationSec - elapsed);
  });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    typeof document !== 'undefined' && Boolean(document.fullscreenElement)
  );
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [bannerToast, setBannerToast] = useState<string>('');
  const [finishedRecord, setFinishedRecord] = useState<ExamSessionRecord | null>(null);
  const [finalAnswers, setFinalAnswers] = useState<Record<string, OptionKey>>({});
  const [aiStatusText, setAiStatusText] = useState<string>('Pemantau AI real-time siap');

  const pointerLeavesRef = useRef(0);
  const blockedShortcutsRef = useRef(0);
  const initialViewportRef = useRef({ w: 0, h: 0 });
  const lastViolationTimeRef = useRef(0);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const graceUntilRef = useRef(0);
  const examStateRef = useRef<ActiveExamState | null>(examState);
  examStateRef.current = examState;

  // Sanitized questions (no kunci/pembahasan during active exam!)
  const sanitizedMap = useMemo(() => {
    const map = new Map<string, SanitizedQuestion>();
    for (const q of subBabData.pilgan) {
      map.set(q.id, {
        id: q.id,
        indikator: q.indikator,
        soal: q.soal,
        pilihan: q.pilihan,
        level: q.level,
      });
    }
    return map;
  }, [subBabData.pilgan]);

  // Brief reading on briefing screen
  useEffect(() => {
    if (phase === 'briefing') {
      speakMauPintar(suaraNaskah.umum.aturanUjian.teks, {
        enabled: settings.voiceEnabled,
        rate: settings.voiceRate,
        emotion: 'lembut',
      });
    }
  }, [phase]);

  // Request Screen Wake Lock + Keyboard Lock if supported
  const acquireLocks = useCallback(async () => {
    try {
      const nav = navigator as unknown as {
        wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
        keyboard?: { lock?: (keys?: string[]) => Promise<void> };
      };
      if (nav.wakeLock) {
        wakeLockRef.current = await nav.wakeLock.request('screen');
      }
      if (nav.keyboard?.lock) {
        await nav.keyboard.lock(['Escape', 'Tab', 'MetaLeft', 'MetaRight']);
      }
    } catch {
      // Gracefully ignore when browser does not grant hardware lock
    }
  }, []);

  const releaseLocks = useCallback(async () => {
    try {
      await wakeLockRef.current?.release();
      wakeLockRef.current = null;
      const nav = navigator as unknown as { keyboard?: { unlock?: () => void } };
      nav.keyboard?.unlock?.();
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  }, []);

  const enterFullscreen = useCallback(async () => {
    graceUntilRef.current = Date.now() + 1800;
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      setIsFullscreen(Boolean(document.fullscreenElement));
      initialViewportRef.current = { w: window.innerWidth, h: window.innerHeight };
    } catch {
      // Some sandboxed iframes/iOS Safari restrict Fullscreen API; keep running strict tab/blur/resize guards
      setIsFullscreen(false);
    }
  }, []);

  // Call server-side Gemini AI Proctoring endpoint (gemini-4-hydrogen)
  const triggerServerAIMonitor = useCallback(
    async (state: ActiveExamState) => {
      const localEval = computeLocalAIAnalysis(
        state,
        pointerLeavesRef.current,
        blockedShortcutsRef.current
      );
      setExamState((prev) => {
        if (!prev) return prev;
        const next = { ...prev, lastAIAnalysis: localEval };
        saveActiveExam(next);
        return next;
      });

      if (!settings.examAIMonitoring) return localEval;

      const ts = Object.values(state.answerTimestamps).sort((a, b) => a - b);
      let fastBurst = 0;
      for (let i = 1; i < ts.length; i++) {
        if (ts[i] - ts[i - 1] < 2500) fastBurst++;
      }
      const elapsedSec = Math.max(1, Math.floor((Date.now() - state.startedAt) / 1000));
      const answeredCount = Object.keys(state.answers).length;
      const avgAnswerSec = answeredCount > 0 ? Number((elapsedSec / answeredCount).toFixed(1)) : 0;

      try {
        setAiStatusText('AI sedang menganalisis aktivitas layar...');
        const res = await fetch('/api/exam/ai-monitor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            telemetry: {
              studentName: state.studentName,
              mapel: state.mapelNama,
              answeredCount,
              totalQuestions: state.questionOrder.length,
              elapsedSec,
              avgAnswerSec,
              fastestBurstCount: fastBurst,
              violationCount: state.violations.length,
              tabSwitches: state.violations.filter((v) => v.jenis === 'pindah-tab' || v.jenis === 'jendela-blur').length,
              fullscreenExits: state.violations.filter((v) => v.jenis === 'keluar-fullscreen').length,
              windowResizes: state.violations.filter((v) => v.jenis === 'split-screen-resize').length,
              blockedShortcuts: blockedShortcutsRef.current,
              pointerLeaves: pointerLeavesRef.current,
              recentEvents: state.violations.slice(-5).map((v) => `${v.jenis}: ${v.keterangan}`),
            },
          }),
        });
        if (!res.ok) {
          setAiStatusText('Pemantau AI lokal aktif (mode offline/tanpa kunci server)');
          return localEval;
        }
        const json = (await res.json()) as {
          ok?: boolean;
          analyzedAt?: string;
          analysis?: Omit<AIProctorAnalysis, 'analyzedAt' | 'source'>;
        };
        if (json.ok && json.analysis) {
          const merged: AIProctorAnalysis = {
            ...json.analysis,
            riskScore: Math.max(localEval.riskScore, json.analysis.riskScore),
            analyzedAt: json.analyzedAt || new Date().toISOString(),
            source: 'gemini-4-hydrogen',
          };
          setExamState((prev) => {
            if (!prev) return prev;
            const next = { ...prev, lastAIAnalysis: merged };
            saveActiveExam(next);
            return next;
          });
          setAiStatusText(`Gemini AI aktif · Risiko ${merged.level.toUpperCase()} (${merged.riskScore}/100)`);
          return merged;
        }
      } catch {
        setAiStatusText('Pemantau AI lokal aktif');
      }
      return localEval;
    },
    [settings.examAIMonitoring]
  );

  // Grade & submit exam (only NOW do we touch kunci!)
  const finalizeExam = useCallback(
    async (
      status: 'selesai' | 'dihentikan-pelanggaran' | 'dihentikan-guru',
      overrideState?: ActiveExamState
    ) => {
      const st = overrideState || examStateRef.current;
      if (!st) return;

      stopMauPintar();
      await releaseLocks();

      const keyMap = new Map<string, PilganSoal>();
      for (const q of subBabData.pilgan) keyMap.set(q.id, q);

      let benar = 0;
      let salah = 0;
      let kosong = 0;
      for (const qId of st.questionOrder) {
        const chosen = st.answers[qId];
        const q = keyMap.get(qId);
        if (!chosen) {
          kosong++;
        } else if (q && chosen === q.kunci) {
          benar++;
        } else {
          salah++;
        }
      }
      const total = st.questionOrder.length;
      const skor = Math.round((benar / total) * 100);
      const bintang = skor >= 85 ? 3 : skor >= 70 ? 2 : skor >= 50 ? 1 : 0;
      const durasiDetik = Math.max(1, Math.floor((Date.now() - st.startedAt) / 1000));
      const aiEval =
        st.lastAIAnalysis ||
        computeLocalAIAnalysis(st, pointerLeavesRef.current, blockedShortcutsRef.current);

      const record: ExamSessionRecord = {
        id: st.sessionId,
        subBabId: st.subBabId,
        mapelId: st.mapelId,
        mapelNama: st.mapelNama,
        babNo: st.babNo,
        subBabNo: st.subBabNo,
        subBabJudul: st.subBabJudul,
        studentName: st.studentName,
        studentClass: st.studentClass,
        tanggal: new Date().toISOString(),
        durasiDetik,
        benar,
        salah,
        kosong,
        total,
        skor,
        bintang,
        jumlahPelanggaran: st.violations.length,
        jumlahAcakUlang: st.reshuffleCount,
        status,
        pelanggaran: st.violations,
        aiRiskScore: aiEval.riskScore,
        aiRiskLevel: aiEval.level,
        aiSummary: aiEval.summary,
      };

      setFinalAnswers({ ...st.answers });
      setFinishedRecord(record);
      setPhase('result');
      saveActiveExam(null);
      if (status === 'selesai' || status === 'dihentikan-guru') {
        saveDeviceLock(null);
      }
      onFinishSaveRecord(record);

      if (status === 'selesai') {
        playBlockSfx(bintang === 3 ? 'star' : 'success', settings.sfxEnabled);
        const praise =
          skor >= 85
            ? suaraNaskah.umum.hasilTinggi.teks
            : skor >= 60
            ? suaraNaskah.umum.hasilSedang.teks
            : suaraNaskah.umum.hasilBelajarLagi.teks;
        speakMauPintar(praise, {
          enabled: settings.voiceEnabled,
          rate: settings.voiceRate,
          emotion: skor >= 85 ? 'semangat' : 'ceria',
        });
      }
    },
    [onFinishSaveRecord, releaseLocks, settings.sfxEnabled, settings.voiceEnabled, settings.voiceRate, subBabData.pilgan]
  );

  // Record a security violation -> AUTO-RESHUFFLE questions & options + AUTO-LOCK DEVICE!
  const recordViolation = useCallback(
    (jenis: ViolationLog['jenis'], keterangan: string, shouldLockDevice = true) => {
      const st = examStateRef.current;
      if (!st || phase !== 'active') return;
      const now = Date.now();
      if (now < graceUntilRef.current) return;
      // Debounce duplicate simultaneous events (e.g., blur + visibilitychange in same 900ms)
      if (now - lastViolationTimeRef.current < 900) return;
      lastViolationTimeRef.current = now;

      const willReshuffle = settings.examAutoReshuffleOnViolation;
      const willLock = shouldLockDevice && (st.lockOnEveryViolation || st.strictMode);
      const nextCount = st.violations.length + 1;

      const logEntry: ViolationLog = {
        waktu: new Date().toLocaleTimeString('id-ID'),
        jenis,
        keterangan,
        tindakan: `${willReshuffle ? 'Soal & pilihan diacak ulang' : 'Tercatat'}${
          willLock ? ' · Perangkat dikunci otomatis' : ''
        }`,
      };

      // Reshuffle question order and A/B/C/D option orders for next work!
      const nextQuestionOrder = willReshuffle
        ? cryptoShuffle(st.questionOrder)
        : st.questionOrder;
      const nextOptionOrders = willReshuffle
        ? buildOptionOrders(nextQuestionOrder)
        : st.optionOrders;

      // Pick first unanswered question after reshuffle
      const firstUnansweredIdx = nextQuestionOrder.findIndex((id) => !st.answers[id]);
      const nextIdx = firstUnansweredIdx >= 0 ? firstUnansweredIdx : 0;

      const lockReason = `Pelanggaran #${nextCount}: ${keterangan}. ${
        willReshuffle ? 'Urutan soal & pilihan telah diacak ulang.' : ''
      }`;

      const updated: ActiveExamState = {
        ...st,
        questionOrder: nextQuestionOrder,
        optionOrders: nextOptionOrders,
        currentIndex: nextIdx,
        violations: [...st.violations, logEntry],
        reshuffleCount: willReshuffle ? st.reshuffleCount + 1 : st.reshuffleCount,
        isLocked: willLock || nextCount >= st.maxViolationsBeforeAutoSubmit,
        lockReason,
      };

      setExamState(updated);
      saveActiveExam(updated);

      if (updated.isLocked) {
        saveDeviceLock({
          locked: true,
          lockedAt: new Date().toISOString(),
          reason: lockReason,
          studentName: updated.studentName,
          subBabJudul: `${updated.mapelNama} · ${updated.subBabJudul}`,
          violationCount: nextCount,
        });
      }

      playBlockSfx('lock', settings.sfxEnabled);
      speakMauPintar(suaraNaskah.umum.peringatanPelanggaran.teks, {
        enabled: settings.voiceEnabled,
        rate: settings.voiceRate,
        emotion: 'lembut',
      });

      void triggerServerAIMonitor(updated);

      if (nextCount >= st.maxViolationsBeforeAutoSubmit) {
        // Keep device locked while recording violation auto-submit
        setBannerToast(`Batas ${st.maxViolationsBeforeAutoSubmit} pelanggaran tercapai! Ujian dikunci otomatis.`);
      }
    },
    [phase, settings.examAutoReshuffleOnViolation, settings.sfxEnabled, settings.voiceEnabled, settings.voiceRate, triggerServerAIMonitor]
  );

  // Start a fresh exam attempt
  const handleStartExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !agreed) return;
    playBlockSfx('click', settings.sfxEnabled);
    stopMauPintar();

    const ids = cryptoShuffle(subBabData.pilgan.map((q) => q.id));
    const fresh: ActiveExamState = {
      sessionId: `EX-${Date.now().toString(36).toUpperCase()}`,
      subBabId: subBabData.id,
      mapelId: subBabData.mapelId,
      mapelNama: subBabData.mapel,
      babNo: subBabData.babNo,
      subBabNo: subBabData.subBabNo,
      subBabJudul: subBabData.subBabJudul,
      studentName: studentName.trim(),
      studentClass: studentClass.trim() || '1',
      startedAt: Date.now(),
      durationSec: settings.examDurationMin * 60,
      questionOrder: ids,
      optionOrders: buildOptionOrders(ids),
      answers: {},
      answerTimestamps: {},
      currentIndex: 0,
      violations: [],
      reshuffleCount: 0,
      isLocked: false,
      lockReason: '',
      strictMode: settings.examStrictLockdown,
      maxViolationsBeforeAutoSubmit: settings.examMaxViolations,
      lockOnEveryViolation: settings.examLockOnEveryViolation,
    };

    pointerLeavesRef.current = 0;
    blockedShortcutsRef.current = 0;
    setExamState(fresh);
    saveActiveExam(fresh);
    setRemainingSec(fresh.durationSec);
    setPhase('active');
    graceUntilRef.current = Date.now() + 2200;

    await enterFullscreen();
    await acquireLocks();
    initialViewportRef.current = { w: window.innerWidth, h: window.innerHeight };
    setAiStatusText('Pemantau layar AI aktif · Kondisi AMAN');
  };

  // Detect if resumed from browser refresh -> log refresh violation!
  useEffect(() => {
    if (resumedState && phase === 'active') {
      initialViewportRef.current = { w: window.innerWidth, h: window.innerHeight };
      void acquireLocks();
      if (!resumedState.isLocked) {
        graceUntilRef.current = 0;
        recordViolation(
          'refresh-halaman',
          'Halaman dimuat ulang atau ditutup saat ujian belum selesai',
          true
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Countdown timer (keeps ticking even across refreshes!)
  useEffect(() => {
    if (phase !== 'active' || !examState) return;
    const t = setInterval(() => {
      const elapsed = Math.floor((Date.now() - examState.startedAt) / 1000);
      const left = Math.max(0, examState.durationSec - elapsed);
      setRemainingSec(left);
      if (left <= 0) {
        clearInterval(t);
        void finalizeExam('selesai');
      }
    }, 1000);
    return () => clearInterval(t);
  }, [phase, examState?.startedAt, examState?.durationSec, finalizeExam]);

  // Attach ALL strict browser lockdown listeners
  useEffect(() => {
    if (phase !== 'active') return;

    // Trap browser Back button
    window.history.pushState({ examLock: true }, '', window.location.href);
    const onPopState = () => {
      window.history.pushState({ examLock: true }, '', window.location.href);
      recordViolation('tombol-back', 'Mencoba menekan tombol Kembali (Back) saat ujian');
    };

    const onVisibility = () => {
      if (document.hidden) {
        recordViolation('pindah-tab', 'Berpindah tab, meminimalkan browser, atau membuka aplikasi lain');
      }
    };

    const onBlur = () => {
      // Ignore blur if locked modal input is focused inside same document
      if (document.hasFocus()) return;
      recordViolation('jendela-blur', 'Fokus layar berpindah keluar (notifikasi/aplikasi/jendela lain)');
    };

    const onPageHide = () => {
      recordViolation('pindah-tab', 'Mencoba meninggalkan halaman ujian (pagehide)');
    };

    const onFullscreenChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (!fs && examStateRef.current && !examStateRef.current.isLocked) {
        recordViolation('keluar-fullscreen', 'Keluar dari mode layar penuh (Fullscreen)');
      }
    };

    const onResize = () => {
      const init = initialViewportRef.current;
      if (!init.w || !init.h) {
        initialViewportRef.current = { w: window.innerWidth, h: window.innerHeight };
        return;
      }
      const dw = Math.abs(window.innerWidth - init.w);
      const dh = Math.abs(window.innerHeight - init.h);
      // Detect split screen / floating window / DevTools dock change
      if (dw > 160 || dh > 220) {
        initialViewportRef.current = { w: window.innerWidth, h: window.innerHeight };
        recordViolation(
          'split-screen-resize',
          'Perubahan ukuran layar drastis terdeteksi (indikasi split-screen / floating window / DevTools)'
        );
      }
    };

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = 'Ujian sedang berlangsung dan terkunci!';
    };

    const showBlockedToast = (msg: string) => {
      setBannerToast(msg);
      setTimeout(() => setBannerToast((cur) => (cur === msg ? '' : cur)), 2800);
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      blockedShortcutsRef.current++;
      showBlockedToast('Klik kanan / tahan lama dinonaktifkan selama ujian.');
    };

    const onClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
      blockedShortcutsRef.current++;
      recordViolation('salin-tempel', `Mencoba melakukan aksi ${e.type} pada soal ujian`);
    };

    const onDragStart = (e: DragEvent) => e.preventDefault();
    const onSelectStart = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTeacherInput = target?.id === 'teacher-passcode-input';
      if (isTeacherInput) return;

      const key = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const blockedCombo =
        e.key === 'F12' ||
        e.key === 'PrintScreen' ||
        (ctrl && ['c', 'v', 'x', 'a', 'p', 's', 'u', 'f', 'r', 'w', 't', 'n', 'g'].includes(key)) ||
        (ctrl && e.shiftKey && ['i', 'j', 'c', 'k', 's'].includes(key)) ||
        (e.altKey && ['tab', 'f4'].includes(key));

      if (blockedCombo) {
        e.preventDefault();
        e.stopPropagation();
        blockedShortcutsRef.current++;
        recordViolation(
          e.key === 'F12' || (ctrl && e.shiftKey) ? 'devtools-deteksi' : 'pintasan-terlarang',
          `Menekan pintasan terlarang (${e.ctrlKey ? 'Ctrl+' : ''}${e.metaKey ? 'Cmd+' : ''}${
            e.shiftKey ? 'Shift+' : ''
          }${e.altKey ? 'Alt+' : ''}${e.key})`
        );
      }
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        pointerLeavesRef.current++;
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    window.addEventListener('pagehide', onPageHide);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('copy', onClipboard);
    document.addEventListener('cut', onClipboard);
    document.addEventListener('paste', onClipboard);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('selectstart', onSelectStart);
    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('pagehide', onPageHide);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('copy', onClipboard);
      document.removeEventListener('cut', onClipboard);
      document.removeEventListener('paste', onClipboard);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('selectstart', onSelectStart);
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [phase, recordViolation]);

  const handleSelectOption = (questionId: string, originalOptKey: OptionKey) => {
    if (!examState || examState.isLocked) return;
    playBlockSfx('click', settings.sfxEnabled);
    const now = Date.now();
    const updated: ActiveExamState = {
      ...examState,
      answers: { ...examState.answers, [questionId]: originalOptKey },
      answerTimestamps: { ...examState.answerTimestamps, [questionId]: now },
    };
    setExamState(updated);
    saveActiveExam(updated);

    const answeredCount = Object.keys(updated.answers).length;
    // Run real-time AI behavioral check every 5 answered questions
    if (answeredCount > 0 && answeredCount % 5 === 0) {
      void triggerServerAIMonitor(updated);
    }
  };

  const handleReadQuestionAloud = (q: SanitizedQuestion, order: OptionKey[]) => {
    const labels = ['A', 'B', 'C', 'D'];
    const optSpeech = order
      .map((origKey, idx) => `Pilihan ${labels[idx]}: ${q.pilihan[origKey]}.`)
      .join(' ');
    speakMauPintar(`Soal: ${q.soal} ${optSpeech}`, {
      enabled: true,
      rate: 'lambat',
      emotion: 'lembut',
    });
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ==================== PHASE 1: BRIEFING ====================
  if (phase === 'briefing') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 pb-28">
        <div className="block-panel bg-white dark:bg-slate-900 overflow-hidden">
          <div className="bg-red-700 text-white px-6 py-5 border-b-2 border-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold opacity-90">
              <ShieldAlert className="w-4 h-4" />
              MODE UJIAN AMAN · LOCKDOWN KETAT &amp; DETEKSI AI
            </div>
            <h1 className="font-pixel text-lg sm:text-xl mt-1">
              {subBabData.mapel} — Sub Bab {subBabData.babNo}.{subBabData.subBabNo}
            </h1>
            <p className="text-sm font-semibold mt-0.5">{subBabData.subBabJudul}</p>
          </div>

          <form onSubmit={handleStartExam} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label htmlFor="exam-student-name" className="block text-sm font-extrabold mb-1">
                  Nama Lengkap Siswa *
                </label>
                <input
                  id="exam-student-name"
                  type="text"
                  required
                  maxLength={60}
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Tulis namamu di sini..."
                  className="w-full min-h-[48px] px-3.5 py-2.5 text-base font-bold bg-slate-50 dark:bg-slate-800 border-2 border-slate-400 dark:border-slate-600 rounded-md focus:border-emerald-600 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="exam-student-class" className="block text-sm font-extrabold mb-1">
                  Kelas
                </label>
                <input
                  id="exam-student-class"
                  type="text"
                  maxLength={12}
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  placeholder="1A"
                  className="w-full min-h-[48px] px-3.5 py-2.5 text-base font-bold bg-slate-50 dark:bg-slate-800 border-2 border-slate-400 dark:border-slate-600 rounded-md focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-lg bg-red-50 dark:bg-red-950/35 border-2 border-red-200 dark:border-red-800 p-4 space-y-2 text-sm text-slate-800 dark:text-slate-100">
              <div className="font-extrabold text-red-800 dark:text-red-300 flex items-center gap-2">
                <Lock className="w-4 h-4 shrink-0" />
                Aturan Wajib Mode Lockdown Ujian:
              </div>
              <ul className="list-disc pl-5 space-y-1">
                <li>Jumlah soal: <strong>20 Pilihan Ganda</strong> · Waktu: <strong>{settings.examDurationMin} menit</strong>.</li>
                <li>Layar otomatis masuk <strong>Fullscreen</strong>. Semua menu belajar, tombol Kembali, klik kanan, salin/tempel, dan notifikasi dalam aplikasi dinonaktifkan.</li>
                <li><strong>AI Deteksi Kecurangan Real-Time</strong> memantau aktivitas layar, perpindahan fokus, split-screen, dan pola kecepatan jawab.</li>
                <li>Jika terjadi pelanggaran (keluar layar penuh, pindah tab/aplikasi, refresh, split-screen, pintasan terlarang): <strong>soal langsung diacak ulang</strong> dan <strong>akses perangkat dikunci otomatis</strong> hingga guru membuka dengan sandi rahasia.</li>
                <li>Batas pelanggaran: <strong>{settings.examMaxViolations}x</strong>. Hanya bisa keluar setelah ujian selesai dikumpulkan.</li>
              </ul>
            </div>

            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-5 h-5 mt-0.5 accent-emerald-600 shrink-0"
              />
              <span className="text-sm font-bold leading-snug">
                Saya berjanji mengerjakan ujian ini sendiri dengan jujur tanpa membuka aplikasi lain, buku, atau bantuan AI.
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={onExitAfterFinish}
                className="block-btn px-4 py-3 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm"
              >
                Kembali ke Materi
              </button>
              <button
                type="submit"
                disabled={!studentName.trim() || !agreed}
                className="block-btn px-6 py-3 bg-emerald-600 text-white font-pixel text-sm flex items-center gap-2"
              >
                <Maximize2 className="w-4 h-4" />
                Saya Siap Mulai!
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ==================== PHASE 2: ACTIVE LOCKDOWN EXAM ====================
  if (phase === 'active' && examState) {
    const qId = examState.questionOrder[examState.currentIndex];
    const currentQ = sanitizedMap.get(qId);
    const currentOptionOrder = examState.optionOrders[qId] || OPTION_KEYS;
    const chosenOriginal = examState.answers[qId];
    const answeredCount = Object.keys(examState.answers).length;
    const totalCount = examState.questionOrder.length;
    const aiEval = examState.lastAIAnalysis;
    const watermarkText = `${examState.studentName} (${examState.studentClass}) · ${examState.sessionId}`;

    return (
      <div className="fixed inset-0 z-[90] bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-y-auto exam-locked-surface no-print">
        {/* Subtle anti-screenshot diagonal watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 overflow-hidden opacity-[0.045] dark:opacity-[0.06] select-none flex flex-wrap gap-16 p-8 -rotate-12 scale-125"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className="text-sm font-mono-num font-bold whitespace-nowrap">
              {watermarkText}
            </span>
          ))}
        </div>

        {/* Locked Top Exam Bar (zero exit button until finished!) */}
        <header className="sticky top-0 z-20 bg-slate-900 text-white border-b-4 border-red-600 px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <Lock className="w-5 h-5 text-red-400 shrink-0" />
            <div className="min-w-0">
              <div className="font-pixel text-xs sm:text-sm truncate">
                LOCKDOWN · {examState.studentName} ({examState.studentClass})
              </div>
              <div className="text-[11px] text-slate-300 truncate">
                {examState.mapelNama} · Sub Bab {examState.babNo}.{examState.subBabNo} · Notifikasi dibungkam
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm font-mono-num font-bold shrink-0">
            <span className="flex items-center gap-1 text-amber-300" title="Sisa waktu">
              <Clock className="w-4 h-4" />
              {formatTimer(remainingSec)}
            </span>
            <span aria-hidden="true" className="text-slate-500">|</span>
            <span
              className={
                examState.violations.length > 0 ? 'text-red-400' : 'text-emerald-400'
              }
            >
              Pelanggaran: {examState.violations.length}/{examState.maxViolationsBeforeAutoSubmit}
            </span>
            {examState.reshuffleCount > 0 && (
              <>
                <span aria-hidden="true" className="text-slate-500 hidden sm:inline">|</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-amber-300">
                  <Shuffle className="w-3.5 h-3.5" /> Acak {examState.reshuffleCount}x
                </span>
              </>
            )}
            {!isFullscreen && !examState.isLocked && (
              <button
                type="button"
                onClick={() => void enterFullscreen()}
                className="px-2.5 py-1 rounded bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center gap-1"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Layar Penuh
              </button>
            )}
          </div>
        </header>

        {/* Live AI Proctoring quiet strip */}
        <div className="relative z-20 bg-slate-800 text-slate-200 px-4 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Brain className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>{aiStatusText}</span>
          </div>
          <div className="font-mono-num text-slate-300">
            Terjawab {answeredCount}/{totalCount}
            {aiEval ? ` · Risiko AI: ${aiEval.riskScore}/100 (${aiEval.level})` : ''}
          </div>
        </div>

        {bannerToast && (
          <div className="relative z-30 max-w-3xl mx-auto px-4 pt-3">
            <div className="p-3 rounded-md bg-amber-100 dark:bg-amber-950 border-2 border-amber-500 text-amber-950 dark:text-amber-100 text-sm font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {bannerToast}
            </div>
          </div>
        )}

        {/* Main Question Card */}
        <main className="relative z-20 max-w-3xl mx-auto px-4 py-5 sm:py-7 space-y-5">
          {currentQ && (
            <div className="block-panel bg-white dark:bg-slate-900 p-5 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-200 dark:border-slate-800 pb-3">
                <div className="font-pixel text-sm sm:text-base text-slate-900 dark:text-white">
                  Soal {examState.currentIndex + 1} dari {totalCount}
                </div>
                <div className="flex items-center gap-2">
                  {settings.examAllowReadAloud && (
                    <button
                      type="button"
                      onClick={() => handleReadQuestionAloud(currentQ, currentOptionOrder)}
                      className="px-3 py-1.5 rounded border-2 border-slate-700 bg-amber-300 text-slate-950 text-xs font-extrabold flex items-center gap-1.5"
                    >
                      <Volume2 className="w-4 h-4" />
                      Dengarkan Soal
                    </button>
                  )}
                </div>
              </div>

              <p className="text-xl sm:text-2xl font-extrabold leading-relaxed text-slate-950 dark:text-white">
                {currentQ.soal}
              </p>

              <div className="grid grid-cols-1 gap-3">
                {currentOptionOrder.map((origKey, displayIdx) => {
                  const displayLetter = OPTION_KEYS[displayIdx];
                  const selected = chosenOriginal === origKey;
                  return (
                    <button
                      key={`${qId}-${origKey}`}
                      type="button"
                      onClick={() => handleSelectOption(qId, origKey)}
                      className={`block-btn min-h-[58px] p-4 text-left flex items-center gap-4 text-lg sm:text-xl font-bold transition-colors ${
                        selected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-emerald-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded border-2 flex items-center justify-center font-pixel text-sm shrink-0 ${
                          selected
                            ? 'bg-white text-emerald-800 border-emerald-900'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white border-slate-500'
                        }`}
                      >
                        {displayLetter}
                      </span>
                      <span className="leading-snug">{currentQ.pilihan[origKey]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next / Finish */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t-2 border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  disabled={examState.currentIndex === 0}
                  onClick={() => {
                    playBlockSfx('click', settings.sfxEnabled);
                    const next = { ...examState, currentIndex: examState.currentIndex - 1 };
                    setExamState(next);
                    saveActiveExam(next);
                  }}
                  className="block-btn px-4 py-3 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-extrabold text-sm sm:text-base flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Sebelumnya
                </button>

                {examState.currentIndex < totalCount - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      playBlockSfx('click', settings.sfxEnabled);
                      const next = { ...examState, currentIndex: examState.currentIndex + 1 };
                      setExamState(next);
                      saveActiveExam(next);
                    }}
                    className="block-btn px-5 py-3 bg-sky-600 text-white font-extrabold text-sm sm:text-base flex items-center gap-1.5"
                  >
                    Berikutnya
                    <ChevronRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmSubmitOpen(true)}
                    className="block-btn px-6 py-3 bg-emerald-600 text-white font-pixel text-xs sm:text-sm"
                  >
                    Selesai &amp; Kumpulkan
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Question Number Grid */}
          <div className="block-panel bg-white dark:bg-slate-900 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-600 dark:text-slate-300">
              <span>Nomor Soal (hijau = sudah dijawab)</span>
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="text-emerald-700 dark:text-emerald-400 underline font-extrabold"
              >
                Selesai ({answeredCount}/{totalCount})
              </button>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {examState.questionOrder.map((id, idx) => {
                const isDone = Boolean(examState.answers[id]);
                const isCur = idx === examState.currentIndex;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      playBlockSfx('click', settings.sfxEnabled);
                      const next = { ...examState, currentIndex: idx };
                      setExamState(next);
                      saveActiveExam(next);
                    }}
                    className={`min-h-[42px] rounded border-2 font-mono-num text-sm font-extrabold ${
                      isCur
                        ? 'bg-amber-400 border-slate-950 text-slate-950'
                        : isDone
                        ? 'bg-emerald-600 border-emerald-800 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() =>
                onRequestTeacherUnlock(() => {
                  void finalizeExam('dihentikan-guru');
                }, 'Masukkan sandi guru untuk menghentikan sesi ujian ini secara paksa.')
              }
              className="text-xs text-slate-500 dark:text-slate-400 hover:underline font-semibold"
            >
              Opsi Guru: Hentikan Ujian
            </button>
          </div>
        </main>

        {/* Submit Confirmation Modal */}
        {confirmSubmitOpen && (
          <div className="fixed inset-0 z-[105] bg-slate-950/75 flex items-center justify-center p-4">
            <div className="block-panel bg-white dark:bg-slate-900 max-w-md w-full p-6 space-y-4">
              <h2 className="font-pixel text-base sm:text-lg">Kumpulkan Ujian?</h2>
              <p className="text-base text-slate-700 dark:text-slate-300">
                Kamu sudah menjawab <strong>{answeredCount}</strong> dari <strong>{totalCount}</strong> soal.
                {answeredCount < totalCount && (
                  <span className="block mt-1 text-red-700 dark:text-red-400 font-bold">
                    Masih ada {totalCount - answeredCount} soal yang belum dijawab!
                  </span>
                )}
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  className="block-btn px-4 py-2.5 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm"
                >
                  Periksa Lagi
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmSubmitOpen(false);
                    void finalizeExam('selesai');
                  }}
                  className="block-btn px-5 py-2.5 bg-emerald-600 text-white font-extrabold text-sm"
                >
                  Ya, Kumpulkan!
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AUTOMATIC DEVICE LOCKDOWN OVERLAY ON VIOLATION */}
        {examState.isLocked && (
          <div className="fixed inset-0 z-[110] bg-red-950/95 text-white flex items-center justify-center p-5 backdrop-blur-md">
            <div className="block-panel bg-slate-900 border-red-500 max-w-lg w-full p-6 sm:p-8 text-center space-y-5">
              <div className="w-20 h-20 mx-auto rounded-lg bg-red-600 border-4 border-red-300 flex items-center justify-center">
                <Lock className="w-11 h-11 text-white" />
              </div>
              <h2 className="font-pixel text-lg sm:text-2xl text-red-300">
                PERANGKAT TERKUNCI OTOMATIS
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {examState.lockReason}
              </p>
              <div className="p-3.5 rounded-md bg-slate-800 border border-slate-700 text-xs sm:text-sm text-left space-y-1">
                <div>
                  <strong>Siswa:</strong> {examState.studentName} ({examState.studentClass})
                </div>
                <div>
                  <strong>Total Pelanggaran:</strong>{' '}
                  <span className="text-red-400 font-mono-num font-bold">
                    {examState.violations.length} / {examState.maxViolationsBeforeAutoSubmit}
                  </span>
                </div>
                <div>
                  <strong>Status Soal:</strong>{' '}
                  <span className="text-amber-300 font-bold">
                    Sudah diacak ulang ({examState.reshuffleCount}x) untuk pengerjaan berikutnya.
                  </span>
                </div>
                {examState.lastAIAnalysis && (
                  <div>
                    <strong>Analisis AI:</strong> {examState.lastAIAnalysis.summary} (Skor risiko{' '}
                    {examState.lastAIAnalysis.riskScore}/100)
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-300">
                Panggil Ibu/Bapak Guru untuk memeriksa dan membuka kunci perangkat. Memuat ulang halaman tidak akan membuka kunci ini.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                {examState.violations.length < examState.maxViolationsBeforeAutoSubmit && (
                  <button
                    type="button"
                    onClick={() =>
                      onRequestTeacherUnlock(() => {
                        graceUntilRef.current = Date.now() + 2500;
                        saveDeviceLock(null);
                        setExamState((prev) => {
                          if (!prev) return prev;
                          const next = { ...prev, isLocked: false, lockReason: '' };
                          saveActiveExam(next);
                          return next;
                        });
                        void enterFullscreen();
                      }, 'Masukkan sandi guru untuk membuka kunci dan melanjutkan ujian dengan soal yang sudah diacak ulang.')
                    }
                    className="block-btn w-full sm:w-auto px-5 py-3 bg-amber-400 text-slate-950 font-extrabold text-sm"
                  >
                    Buka Kunci &amp; Lanjut (Guru)
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onRequestTeacherUnlock(() => {
                      saveDeviceLock(null);
                      void finalizeExam('dihentikan-pelanggaran');
                    }, 'Masukkan sandi guru untuk mengakhiri dan mengumpulkan ujian dengan catatan pelanggaran.')
                  }
                  className="block-btn w-full sm:w-auto px-5 py-3 bg-red-600 text-white font-extrabold text-sm"
                >
                  Kumpulkan &amp; Akhiri (Guru)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== PHASE 3: RESULT & REVIEW ====================
  if (phase === 'result' && finishedRecord) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-7 pb-32 space-y-6">
        <div className="block-panel bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-11 h-11 ${
                  finishedRecord.bintang >= n
                    ? 'fill-amber-400 text-amber-500'
                    : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
          <h1 className="font-pixel text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Skor Kamu: {finishedRecord.skor}
          </h1>
          <p className="text-base font-bold text-slate-700 dark:text-slate-300">
            {finishedRecord.studentName} ({finishedRecord.studentClass}) · {finishedRecord.mapelNama} · Sub Bab{' '}
            {finishedRecord.babNo}.{finishedRecord.subBabNo}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-2xl mx-auto">
            <div className="p-3 rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Benar</div>
              <div className="text-2xl font-black font-mono-num text-emerald-700 dark:text-emerald-200">
                {finishedRecord.benar}
              </div>
            </div>
            <div className="p-3 rounded-md bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800">
              <div className="text-xs font-bold text-red-800 dark:text-red-300">Salah</div>
              <div className="text-2xl font-black font-mono-num text-red-700 dark:text-red-200">
                {finishedRecord.salah}
              </div>
            </div>
            <div className="p-3 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Pelanggaran</div>
              <div className="text-2xl font-black font-mono-num">{finishedRecord.jumlahPelanggaran}</div>
            </div>
            <div className="p-3 rounded-md bg-sky-50 dark:bg-sky-950/40 border border-sky-300 dark:border-sky-800">
              <div className="text-xs font-bold text-sky-800 dark:text-sky-300">Risiko AI</div>
              <div className="text-xl font-black font-mono-num uppercase">
                {finishedRecord.aiRiskLevel} ({finishedRecord.aiRiskScore})
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto p-3.5 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-left flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong>Ringkasan Integritas ({NAMA_PEMANDU} Proctor):</strong> {finishedRecord.aiSummary}
              {finishedRecord.status === 'dihentikan-pelanggaran' && (
                <span className="block text-red-700 dark:text-red-400 font-bold mt-1">
                  Status: Dihentikan karena pelanggaran mode ujian.
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onExitAfterFinish}
              className="block-btn px-5 py-3 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-extrabold text-sm"
            >
              Kembali ke Materi
            </button>
            <button
              type="button"
              onClick={() => {
                setFinishedRecord(null);
                setExamState(null);
                setAgreed(false);
                setPhase('briefing');
              }}
              className="block-btn px-5 py-3 bg-emerald-600 text-white font-extrabold text-sm flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi &amp; Acak Soal Baru
            </button>
          </div>
        </div>

        {/* Pembahasan (only visible AFTER submitting!) */}
        <div className="block-panel bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4">
          <h2 className="font-pixel text-base sm:text-lg">Pembahasan 20 Soal Pilihan Ganda</h2>
          <div className="space-y-3">
            {subBabData.pilgan.map((q, idx) => {
              const userAns = finalAnswers[q.id];
              const isRight = userAns === q.kunci;
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-lg border-2 space-y-1.5 ${
                    isRight
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800'
                      : 'bg-red-50/70 dark:bg-red-950/25 border-red-300 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2 font-bold text-base">
                    {isRight ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    )}
                    <span>
                      {idx + 1}. {q.soal}
                    </span>
                  </div>
                  <div className="pl-7 text-sm space-y-0.5">
                    <div>
                      Jawabanmu:{' '}
                      <strong>
                        {userAns ? `${userAns}. ${q.pilihan[userAns]}` : 'Tidak dijawab'}
                      </strong>
                    </div>
                    {!isRight && (
                      <div className="text-emerald-800 dark:text-emerald-300 font-bold">
                        Jawaban benar: {q.kunci}. {q.pilihan[q.kunci]}
                      </div>
                    )}
                    <div className="text-slate-600 dark:text-slate-300">
                      Pembahasan: {q.pembahasan}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
};
