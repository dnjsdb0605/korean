// Web Audio API synthesizer + Web Speech API (ko-KR) helper with mobile unlock & graceful fallback

let audioCtx: AudioContext | null = null;
let cachedKoreanVoice: SpeechSynthesisVoice | null = null;
let voicesChecked = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

function resolveKoreanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  try {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      voicesChecked = true;
      const exactKoKr = voices.find((v) => v.lang.toLowerCase() === 'ko-kr');
      const anyKo = voices.find((v) => v.lang.toLowerCase().startsWith('ko'));
      cachedKoreanVoice = exactKoKr || anyKo || null;
    }
  } catch {
    cachedKoreanVoice = null;
  }
  return cachedKoreanVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.onvoiceschanged = () => {
      resolveKoreanVoice();
    };
    resolveKoreanVoice();
  } catch {
    // Ignore environments where onvoiceschanged is restricted
  }
}

/**
 * Must be called inside a user gesture (tap/click) on mobile browsers (iOS Safari / mobile Chrome)
 * to unlock Web Audio API and prime speechSynthesis.
 */
export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    try {
      // Play a silent 1-sample buffer to unlock iOS Safari Web Audio
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignore unlock edge cases
    }
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      resolveKoreanVoice();
      // Prime speechSynthesis without audible speech on iOS Safari
      if (!window.speechSynthesis.speaking) {
        const primer = new SpeechSynthesisUtterance('');
        primer.lang = 'ko-KR';
        primer.volume = 0;
        window.speechSynthesis.speak(primer);
      }
    } catch {
      // Ignore TTS priming failures
    }
  }
}

function playTone(
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.18
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio context scheduling errors
  }
}

/** Soft tactile pop when tapping a block or completing a single stroke */
export function playPopSound(muted: boolean): void {
  if (muted) return;
  playTone(587.33, 0, 0.11, 'triangle', 0.16); // D5
  playTone(880.0, 0.05, 0.12, 'sine', 0.12); // A5
}

/** Cheerful chime when answering a question correctly */
export function playCorrectSound(muted: boolean): void {
  if (muted) return;
  playTone(523.25, 0, 0.16, 'triangle', 0.2); // C5
  playTone(659.25, 0.08, 0.16, 'triangle', 0.2); // E5
  playTone(783.99, 0.16, 0.2, 'triangle', 0.2); // G5
  playTone(1046.5, 0.25, 0.36, 'sine', 0.22); // C6
}

/** Gentle, non-harsh wooden boop when trying again */
export function playWrongSound(muted: boolean): void {
  if (muted) return;
  playTone(311.13, 0, 0.14, 'sine', 0.14); // Eb4
  playTone(261.63, 0.1, 0.18, 'sine', 0.12); // C4
}

/** Celebration fanfare when finishing all 5 questions in a level */
export function playFanfareSound(muted: boolean): void {
  if (muted) return;
  playTone(523.25, 0, 0.14, 'triangle', 0.2); // C5
  playTone(659.25, 0.1, 0.14, 'triangle', 0.2); // E5
  playTone(783.99, 0.2, 0.14, 'triangle', 0.2); // G5
  playTone(1046.5, 0.32, 0.18, 'triangle', 0.22); // C6
  playTone(987.77, 0.44, 0.12, 'sine', 0.16); // B5
  playTone(1046.5, 0.56, 0.48, 'triangle', 0.24); // C6
}

export interface SpeakOptions {
  muted: boolean;
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onVisualFallback?: () => void;
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

/**
 * Speaks Korean text using Web Speech API (ko-KR).
 * Never throws or surfaces errors if TTS is unsupported or offline;
 * triggers onVisualFallback() so the UI emphasizes the word visually instead.
 */
export function speakKorean(text: string, options: SpeakOptions): void {
  const { muted, rate = 0.85, onStart, onEnd, onVisualFallback } = options;

  if (muted) {
    onVisualFallback?.();
    return;
  }

  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    onVisualFallback?.();
    return;
  }

  try {
    const voice = resolveKoreanVoice();
    // If voices finished loading and there is no Korean voice, still trigger visual emphasis alongside attempt
    const hasKoreanVoice = Boolean(voice);

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = rate;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    if (voice) {
      utterance.voice = voice;
    }

    let settled = false;
    const fallbackTimer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        onVisualFallback?.();
        onEnd?.();
      }
    }, 2800);

    utterance.onstart = () => {
      onStart?.();
    };

    utterance.onend = () => {
      if (!settled) {
        settled = true;
        window.clearTimeout(fallbackTimer);
        onEnd?.();
      }
    };

    utterance.onerror = () => {
      if (!settled) {
        settled = true;
        window.clearTimeout(fallbackTimer);
        onVisualFallback?.();
        onEnd?.();
      }
    };

    if (voicesChecked && !hasKoreanVoice) {
      // Provide visual emphasis immediately when no ko-KR voice is installed
      onVisualFallback?.();
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    onVisualFallback?.();
    onEnd?.();
  }
}
