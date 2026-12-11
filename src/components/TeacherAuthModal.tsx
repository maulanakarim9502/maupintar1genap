import React, { useEffect, useState } from 'react';
import { Lock, ShieldAlert, X, Eye, EyeOff, KeyRound } from 'lucide-react';

interface TeacherAuthModalProps {
  open: boolean;
  title?: string;
  subtitle?: string;
  allowClose?: boolean;
  onClose?: () => void;
  onAuthenticated: (token: string, managedByEnv: boolean) => void;
}

export const TeacherAuthModal: React.FC<TeacherAuthModalProps> = ({
  open,
  title = 'Akses Khusus Guru',
  subtitle = 'Masukkan kata sandi guru untuk membuka menu ini.',
  allowClose = true,
  onClose,
  onAuthenticated,
}) => {
  const [passcode, setPasscode] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!open) {
      setPasscode('');
      setError('');
      setShowPass(false);
    }
  }, [open]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim() || loading || cooldown > 0) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/teacher/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        managedByEnv?: boolean;
        message?: string;
        retryAfterSec?: number;
        remainingAttempts?: number;
      };
      if (!res.ok || !data.ok || !data.token) {
        if (data.retryAfterSec) setCooldown(data.retryAfterSec);
        const rem =
          typeof data.remainingAttempts === 'number' && data.remainingAttempts > 0
            ? ` (Sisa ${data.remainingAttempts} percobaan)`
            : '';
        setError((data.message || 'Sandi tidak sesuai.') + rem);
        setPasscode('');
        return;
      }
      setPasscode('');
      onAuthenticated(data.token, Boolean(data.managedByEnv));
    } catch {
      setError('Gagal menghubungi server verifikasi. Periksa koneksi aplikasi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-auth-title"
    >
      <div className="block-panel w-full max-w-md bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 overflow-hidden">
        <div className="flex items-center justify-between bg-slate-800 dark:bg-slate-950 text-white px-5 py-4 border-b-2 border-slate-900">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-amber-400 shrink-0" />
            <h2 id="teacher-auth-title" className="font-pixel text-sm sm:text-base">
              {title}
            </h2>
          </div>
          {allowClose && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded hover:bg-slate-700 text-slate-200 focus-visible:outline-2 focus-visible:outline-amber-400"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {subtitle}
          </p>

          <div className="space-y-1.5">
            <label
              htmlFor="teacher-passcode-input"
              className="block text-sm font-bold text-slate-700 dark:text-slate-200"
            >
              Kata Sandi Guru
            </label>
            <div className="relative">
              <KeyRound className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="teacher-passcode-input"
                type={showPass ? 'text' : 'password'}
                autoComplete="off"
                spellCheck={false}
                autoFocus
                disabled={loading || cooldown > 0}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Masukkan sandi rahasia"
                className="w-full min-h-[48px] pl-10 pr-12 py-2.5 text-base font-semibold bg-slate-50 dark:bg-slate-800 border-2 border-slate-400 dark:border-slate-600 rounded-md focus:border-emerald-600 focus:outline-none text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                aria-label={showPass ? 'Sembunyikan sandi' : 'Lihat sandi'}
              >
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 p-3 rounded-md bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 text-red-800 dark:text-red-200 text-sm font-semibold">
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
              <span>
                {error}
                {cooldown > 0 ? ` (${cooldown} detik)` : ''}
              </span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            {allowClose && onClose && (
              <button
                type="button"
                onClick={onClose}
                className="block-btn px-4 py-2.5 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-sm whitespace-nowrap"
              >
                Batal
              </button>
            )}
            <button
              type="submit"
              disabled={loading || cooldown > 0 || !passcode.trim()}
              className="block-btn px-5 py-2.5 bg-emerald-600 text-white font-extrabold text-sm whitespace-nowrap"
            >
              {loading ? 'Memeriksa...' : cooldown > 0 ? `Terkunci (${cooldown}d)` : 'Buka Akses'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
