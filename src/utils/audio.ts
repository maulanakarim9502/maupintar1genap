// Web Audio synthesized pixel block SFX + MauPintar expressive TTS voice engine

let audioCtx: AudioContext | null = null;
let currentAudioEl: HTMLAudioElement | null = null;
let speechStateListeners = new Set<(state: VoiceState) => void>();

export interface VoiceState {
  speaking: boolean;
  paused: boolean;
  text: string;
  emotion: string;
}

let voiceState: VoiceState = {
  speaking: false,
  paused: false,
  text: '',
  emotion: 'ceria',
};

function emitVoiceState() {
  for (const listener of speechStateListeners) {
    listener({ ...voiceState });
  }
}

export function subscribeVoiceState(listener: (state: VoiceState) => void): () => void {
  speechStateListeners.add(listener);
  listener({ ...voiceState });
  return () => {
    speechStateListeners.delete(listener);
  };
}

export function playBlockSfx(type: 'click' | 'success' | 'warn' | 'lock' | 'star', enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;
    if (!audioCtx) audioCtx = new AudioContextCtor();
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'click') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.055);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'star') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.setValueAtTime(880, now + 0.09);
      osc.frequency.setValueAtTime(1046.5, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.43);
    } else if (type === 'warn') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.setValueAtTime(220, now + 0.12);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'lock') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.setValueAtTime(210, now + 0.14);
      osc.frequency.setValueAtTime(160, now + 0.28);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.52);
    }
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export function stopMauPintar() {
  if (currentAudioEl) {
    currentAudioEl.pause();
    currentAudioEl.currentTime = 0;
    currentAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  voiceState = { ...voiceState, speaking: false, paused: false };
  emitVoiceState();
}

export function togglePauseMauPintar() {
  if (currentAudioEl) {
    if (currentAudioEl.paused) {
      void currentAudioEl.play();
      voiceState = { ...voiceState, speaking: true, paused: false };
    } else {
      currentAudioEl.pause();
      voiceState = { ...voiceState, speaking: true, paused: true };
    }
    emitVoiceState();
    return;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      voiceState = { ...voiceState, speaking: true, paused: false };
    } else if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      voiceState = { ...voiceState, speaking: true, paused: true };
    }
    emitVoiceState();
  }
}

function pickIndonesianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const exactId = voices.find((v) => v.lang.toLowerCase() === 'id-id');
  if (exactId) return exactId;
  const startsId = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
  if (startsId) return startsId;
  const malay = voices.find((v) => v.lang.toLowerCase().startsWith('ms'));
  return malay || voices[0];
}

export function speakMauPintar(
  text: string,
  options?: {
    enabled?: boolean;
    rate?: 'lambat' | 'normal';
    emotion?: string;
    audioFile?: string;
    forceSubtitleOnly?: boolean;
  }
) {
  const cleanText = text.replace(/\s+/g, ' ').trim();
  if (!cleanText) return;

  stopMauPintar();

  const emotion = options?.emotion || 'ceria';
  voiceState = {
    speaking: false,
    paused: false,
    text: cleanText,
    emotion,
  };
  emitVoiceState();

  if (options?.enabled === false || options?.forceSubtitleOnly) return;
  if (typeof window === 'undefined') return;

  // Try pre-generated Gemini TTS static audio first when provided
  if (options?.audioFile) {
    const audio = new Audio(options.audioFile);
    audio.playbackRate = options.rate === 'lambat' ? 0.9 : 1.0;
    currentAudioEl = audio;
    audio.onplay = () => {
      voiceState = { speaking: true, paused: false, text: cleanText, emotion };
      emitVoiceState();
    };
    audio.onended = () => {
      currentAudioEl = null;
      voiceState = { speaking: false, paused: false, text: cleanText, emotion };
      emitVoiceState();
    };
    audio.onerror = () => {
      currentAudioEl = null;
      speakWithBrowserFallback(cleanText, options.rate || 'lambat', emotion);
    };
    audio.play().catch(() => {
      currentAudioEl = null;
      speakWithBrowserFallback(cleanText, options.rate || 'lambat', emotion);
    });
    return;
  }

  speakWithBrowserFallback(cleanText, options?.rate || 'lambat', emotion);
}

function speakWithBrowserFallback(text: string, rate: 'lambat' | 'normal', emotion: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    const voice = pickIndonesianVoice();
    if (voice) utter.voice = voice;
    // Slightly higher pitch & lively cadence reminiscent of a cheerful 10-year-old boy guide
    utter.rate = rate === 'lambat' ? 0.86 : 0.98;
    utter.pitch = emotion === 'semangat' ? 1.24 : emotion === 'lembut' ? 1.08 : 1.16;
    utter.onstart = () => {
      voiceState = { speaking: true, paused: false, text, emotion };
      emitVoiceState();
    };
    utter.onend = () => {
      voiceState = { speaking: false, paused: false, text, emotion };
      emitVoiceState();
    };
    utter.onerror = () => {
      voiceState = { speaking: false, paused: false, text, emotion };
      emitVoiceState();
    };
    window.speechSynthesis.speak(utter);
  } catch {
    voiceState = { speaking: false, paused: false, text, emotion };
    emitVoiceState();
  }
}
