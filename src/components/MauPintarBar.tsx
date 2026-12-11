import React, { useEffect, useState } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Square,
  ChevronDown,
  ChevronUp,
  Gauge,
} from 'lucide-react';
import { LOGO_PATH, NAMA_PEMANDU } from '../config';
import {
  speakMauPintar,
  stopMauPintar,
  subscribeVoiceState,
  togglePauseMauPintar,
  type VoiceState,
} from '../utils/audio';

interface MauPintarBarProps {
  voiceEnabled: boolean;
  voiceRate: 'lambat' | 'normal';
  onToggleVoice: () => void;
  onToggleRate: () => void;
  hidden?: boolean;
}

export const MauPintarBar: React.FC<MauPintarBarProps> = ({
  voiceEnabled,
  voiceRate,
  onToggleVoice,
  onToggleRate,
  hidden = false,
}) => {
  const [state, setState] = useState<VoiceState>({
    speaking: false,
    paused: false,
    text: '',
    emotion: 'ceria',
  });
  const [minimized, setMinimized] = useState(false);

  useEffect(() => subscribeVoiceState(setState), []);

  if (hidden || !state.text) return null;

  if (minimized) {
    return (
      <div className="fixed bottom-3 right-3 z-40 no-print">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="block-btn flex items-center gap-2 bg-amber-400 dark:bg-amber-500 text-slate-950 px-3 py-2 font-extrabold text-sm"
          aria-label={`Tampilkan pemandu suara ${NAMA_PEMANDU}`}
        >
          <img
            src={LOGO_PATH}
            alt={NAMA_PEMANDU}
            className="w-6 h-6 object-contain rounded-full bg-white"
          />
          <span>{NAMA_PEMANDU}</span>
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed bottom-2 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1rem)] max-w-4xl no-print"
      role="region"
      aria-label={`Pemandu suara ${NAMA_PEMANDU}`}
    >
      <div className="block-panel bg-amber-50/95 dark:bg-slate-900/95 backdrop-blur-md px-3 py-2 sm:px-4 sm:py-2.5 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-2.5 w-full sm:w-auto min-w-0 flex-1">
          <img
            src={LOGO_PATH}
            alt={`Logo ${NAMA_PEMANDU}`}
            className={`w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-full bg-white border-2 border-amber-500 shrink-0 ${
              state.speaking && !state.paused ? 'scale-105 transition-transform' : ''
            }`}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-800 dark:text-amber-300">
              <span>{NAMA_PEMANDU}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                {state.speaking
                  ? state.paused
                    ? 'Dijeda'
                    : 'Sedang berbicara'
                  : voiceEnabled
                  ? 'Siap memandu'
                  : 'Mode teks (senyap)'}
              </span>
            </div>
            <p
              className={`text-sm sm:text-[15px] leading-snug line-clamp-2 ${
                state.speaking && !state.paused
                  ? 'font-bold text-slate-950 dark:text-white'
                  : 'font-semibold text-slate-700 dark:text-slate-200'
              }`}
            >
              {state.text}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="sm:hidden p-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-950"
            aria-label="Kecilkan panel suara"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={() => {
              if (state.speaking) {
                togglePauseMauPintar();
              } else {
                speakMauPintar(state.text, {
                  enabled: true,
                  rate: voiceRate,
                  emotion: state.emotion,
                });
              }
            }}
            className="min-w-[38px] min-h-[38px] px-2.5 flex items-center justify-center gap-1 rounded border-2 border-slate-700 bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
            title={state.speaking && !state.paused ? 'Jeda' : 'Putar'}
          >
            {state.speaking && !state.paused ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span className="hidden md:inline">
              {state.speaking && !state.paused ? 'Jeda' : 'Putar'}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              speakMauPintar(state.text, {
                enabled: true,
                rate: voiceRate,
                emotion: state.emotion,
              })
            }
            className="min-w-[38px] min-h-[38px] p-2 rounded border-2 border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700"
            title="Ulangi"
            aria-label="Ulangi suara"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={stopMauPintar}
            className="min-w-[38px] min-h-[38px] p-2 rounded border-2 border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700"
            title="Lewati / Berhenti"
            aria-label="Berhentikan suara"
          >
            <Square className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleRate}
            className="min-h-[38px] px-2.5 flex items-center gap-1 rounded border-2 border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap"
            title="Ubah kecepatan bicara"
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{voiceRate === 'lambat' ? 'Pelan' : 'Normal'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleVoice}
            className={`min-w-[38px] min-h-[38px] p-2 rounded border-2 border-slate-700 ${
              voiceEnabled
                ? 'bg-amber-300 text-slate-950'
                : 'bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}
            title={voiceEnabled ? 'Matikan suara' : 'Hidupkan suara'}
            aria-label={voiceEnabled ? 'Matikan suara' : 'Hidupkan suara'}
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="hidden sm:flex min-w-[34px] min-h-[38px] items-center justify-center rounded border-2 border-slate-500 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200"
            title="Kecilkan"
            aria-label="Kecilkan panel suara"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
