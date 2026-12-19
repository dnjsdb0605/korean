import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Eraser, Volume2, VolumeX } from 'lucide-react';
import { playPopSound, speakKorean, stopSpeaking, unlockAudio } from '../utils/audio';

interface GanadaChartProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onGoHome: () => void;
}

interface ConsonantEntry {
  jamo: string;
  name: string;
  choseongIndex: number;
}

interface VowelEntry {
  jamo: string;
  sound: string;
  jungseongIndex: number;
}

const BASIC_CONSONANTS: ConsonantEntry[] = [
  { jamo: 'ㄱ', name: '기역', choseongIndex: 0 },
  { jamo: 'ㄴ', name: '니은', choseongIndex: 2 },
  { jamo: 'ㄷ', name: '디귿', choseongIndex: 3 },
  { jamo: 'ㄹ', name: '리을', choseongIndex: 5 },
  { jamo: 'ㅁ', name: '미음', choseongIndex: 6 },
  { jamo: 'ㅂ', name: '비읍', choseongIndex: 7 },
  { jamo: 'ㅅ', name: '시옷', choseongIndex: 9 },
  { jamo: 'ㅇ', name: '이응', choseongIndex: 11 },
  { jamo: 'ㅈ', name: '지읒', choseongIndex: 12 },
  { jamo: 'ㅊ', name: '치읓', choseongIndex: 14 },
  { jamo: 'ㅋ', name: '키읔', choseongIndex: 15 },
  { jamo: 'ㅌ', name: '티읕', choseongIndex: 16 },
  { jamo: 'ㅍ', name: '피읖', choseongIndex: 17 },
  { jamo: 'ㅎ', name: '히읗', choseongIndex: 18 },
];

const BASIC_VOWELS: VowelEntry[] = [
  { jamo: 'ㅏ', sound: '아', jungseongIndex: 0 },
  { jamo: 'ㅑ', sound: '야', jungseongIndex: 2 },
  { jamo: 'ㅓ', sound: '어', jungseongIndex: 4 },
  { jamo: 'ㅕ', sound: '여', jungseongIndex: 6 },
  { jamo: 'ㅗ', sound: '오', jungseongIndex: 8 },
  { jamo: 'ㅛ', sound: '요', jungseongIndex: 12 },
  { jamo: 'ㅜ', sound: '우', jungseongIndex: 13 },
  { jamo: 'ㅠ', sound: '유', jungseongIndex: 17 },
  { jamo: 'ㅡ', sound: '으', jungseongIndex: 18 },
  { jamo: 'ㅣ', sound: '이', jungseongIndex: 20 },
];

const HANGUL_BASE_CODE = 0xac00;
const JUNGSEONG_COUNT = 21;
const JONGSEONG_COUNT = 28;

function composeSyllable(choseongIndex: number, jungseongIndex: number): string {
  const codePoint =
    HANGUL_BASE_CODE +
    choseongIndex * JUNGSEONG_COUNT * JONGSEONG_COUNT +
    jungseongIndex * JONGSEONG_COUNT;
  return String.fromCharCode(codePoint);
}

export function GanadaChart({
  isAudioMuted,
  onToggleMute,
  onGoHome,
}: GanadaChartProps) {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [selectedCol, setSelectedCol] = useState<number | null>(null);
  const [activeCellKey, setActiveCellKey] = useState<string | null>(null);
  const activeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (activeTimerRef.current !== null) {
        window.clearTimeout(activeTimerRef.current);
      }
      stopSpeaking();
    };
  }, []);

  const hasHighlight = selectedRow !== null || selectedCol !== null;

  const handleCellClick = useCallback(
    (rowIdx: number, colIdx: number, syllable: string) => {
      unlockAudio();
      playPopSound(isAudioMuted);
      speakKorean(syllable, { muted: isAudioMuted, rate: 0.82 });

      const key = `${rowIdx}-${colIdx}`;
      setActiveCellKey(key);
      if (activeTimerRef.current !== null) {
        window.clearTimeout(activeTimerRef.current);
      }
      activeTimerRef.current = window.setTimeout(() => {
        setActiveCellKey((prev) => (prev === key ? null : prev));
        activeTimerRef.current = null;
      }, 750);
    },
    [isAudioMuted]
  );

  const handleConsonantHeaderClick = useCallback(
    (rowIdx: number, consonant: ConsonantEntry) => {
      unlockAudio();
      playPopSound(isAudioMuted);
      setSelectedRow((prev) => {
        const next = prev === rowIdx ? null : rowIdx;
        if (next !== null) {
          speakKorean(consonant.name, { muted: isAudioMuted, rate: 0.85 });
        }
        return next;
      });
    },
    [isAudioMuted]
  );

  const handleVowelHeaderClick = useCallback(
    (colIdx: number, vowel: VowelEntry) => {
      unlockAudio();
      playPopSound(isAudioMuted);
      setSelectedCol((prev) => {
        const next = prev === colIdx ? null : colIdx;
        if (next !== null) {
          speakKorean(vowel.sound, { muted: isAudioMuted, rate: 0.85 });
        }
        return next;
      });
    },
    [isAudioMuted]
  );

  const handleClearHighlights = useCallback(() => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setSelectedRow(null);
    setSelectedCol(null);
    setActiveCellKey(null);
    if (activeTimerRef.current !== null) {
      window.clearTimeout(activeTimerRef.current);
      activeTimerRef.current = null;
    }
  }, [isAudioMuted]);

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FBFBF8]">
      {/* Compact Classroom Top Bar */}
      <header className="flex w-full shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-[#FBFBF8] px-3 py-2.5 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onGoHome();
          }}
          className="flex h-12 min-w-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label="처음 화면으로 돌아가기"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" />
          <span>처음으로</span>
        </button>

        <div className="flex min-w-0 flex-1 flex-col items-center justify-center text-center">
          <h1 className="font-display text-xl leading-tight text-slate-900 whitespace-nowrap sm:text-2xl md:text-3xl">
            가나다표
          </h1>
          <p className="hidden text-sm font-medium text-slate-500 sm:block">
            글자를 누르면 소리를 들을 수 있어요
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleClearHighlights}
            disabled={!hasHighlight}
            className={`flex h-12 min-w-[48px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              hasHighlight
                ? 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 btn-tactile-slate'
                : 'cursor-not-allowed border-slate-200/80 bg-slate-100/70 text-slate-400'
            }`}
            aria-label="표시 지우기"
            title="표시 지우기"
          >
            <Eraser className="h-4 w-4 shrink-0" />
            <span className="sm:hidden">지우기</span>
            <span className="hidden sm:inline">표시 지우기</span>
          </button>

          <button
            type="button"
            onClick={() => {
              unlockAudio();
              onToggleMute();
            }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label={isAudioMuted ? '소리 켜기' : '소리 끄기'}
            title={isAudioMuted ? '소리 켜기' : '소리 끄기'}
          >
            {isAudioMuted ? (
              <VolumeX className="h-5 w-5 text-slate-400" />
            ) : (
              <Volume2 className="h-5 w-5 text-blue-600" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile full-width instruction line (non-sticky so header stays slim) */}
      <p className="shrink-0 bg-[#FBFBF8] px-3 pt-2 text-center text-xs font-medium text-slate-500 sm:hidden">
        글자를 누르면 소리를 들을 수 있어요
      </p>

      {/* Full-Bleed Scrollable Interactive Ganada Grid */}
      <main className="min-h-0 flex-1 overflow-auto px-2 pb-6 pt-1 sm:px-4 md:px-6 lg:px-8">
        <div
          className="mx-auto w-full min-w-[640px] max-w-[1440px]"
          role="grid"
          aria-label="가나다표 자음 14개와 모음 10개 조합표"
        >
          {/* Sticky Top Header Row: Vowels */}
          <div
            role="row"
            className="sticky top-0 z-20 grid grid-cols-11 gap-1.5 bg-[#FBFBF8] pb-1.5 pt-2 sm:gap-2 sm:pb-2 sm:pt-3"
          >
            {/* Sticky Top-Left Corner Cell */}
            <div
              role="columnheader"
              className="sticky left-0 z-30 flex aspect-square min-h-[52px] flex-col items-center justify-center rounded-xl border border-slate-200/90 bg-slate-100 text-[11px] font-bold leading-tight text-slate-500 shadow-[4px_0_0_0_#FBFBF8] sm:rounded-2xl sm:text-xs md:text-sm"
            >
              <span>모음 →</span>
              <span className="mt-0.5 text-slate-400">자음 ↓</span>
            </div>

            {BASIC_VOWELS.map((vowel, colIdx) => {
              const isSelected = selectedCol === colIdx;
              return (
                <button
                  key={vowel.jamo}
                  type="button"
                  role="columnheader"
                  aria-pressed={isSelected}
                  aria-label={`모음 ${vowel.sound} 줄 ${isSelected ? '표시 해제' : '표시 및 소리 듣기'}`}
                  onClick={() => handleVowelHeaderClick(colIdx, vowel)}
                  className={`flex aspect-square min-h-[52px] w-full flex-col items-center justify-center rounded-xl border-2 font-display text-2xl transition-colors sm:rounded-2xl sm:text-3xl md:text-4xl lg:text-5xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                    isSelected
                      ? 'border-orange-600 bg-orange-500 text-white shadow-sm'
                      : 'border-orange-200 bg-orange-50 text-orange-700 hover:border-orange-400 hover:bg-orange-100'
                  }`}
                >
                  <span>{vowel.jamo}</span>
                </button>
              );
            })}
          </div>

          {/* 14 Consonant Rows */}
          <div className="flex flex-col gap-1.5 sm:gap-2">
            {BASIC_CONSONANTS.map((consonant, rowIdx) => {
              const isRowSelected = selectedRow === rowIdx;

              return (
                <div
                  key={consonant.jamo}
                  role="row"
                  className="grid grid-cols-11 gap-1.5 sm:gap-2"
                >
                  {/* Sticky Left Header Cell: Consonant */}
                  <button
                    type="button"
                    role="rowheader"
                    aria-pressed={isRowSelected}
                    aria-label={`자음 ${consonant.name} 줄 ${isRowSelected ? '표시 해제' : '표시 및 소리 듣기'}`}
                    onClick={() => handleConsonantHeaderClick(rowIdx, consonant)}
                    className={`sticky left-0 z-10 flex aspect-square min-h-[52px] w-full flex-col items-center justify-center rounded-xl border-2 font-display text-2xl shadow-[4px_0_0_0_#FBFBF8] transition-colors sm:rounded-2xl sm:text-3xl md:text-4xl lg:text-5xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isRowSelected
                        ? 'border-blue-700 bg-blue-600 text-white'
                        : 'border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-400 hover:bg-blue-100'
                    }`}
                  >
                    <span>{consonant.jamo}</span>
                  </button>

                  {/* 10 Computed Syllable Cells */}
                  {BASIC_VOWELS.map((vowel, colIdx) => {
                    const syllable = composeSyllable(
                      consonant.choseongIndex,
                      vowel.jungseongIndex
                    );
                    const cellKey = `${rowIdx}-${colIdx}`;
                    const isActive = activeCellKey === cellKey;
                    const isColSelected = selectedCol === colIdx;
                    const isIntersection = isRowSelected && isColSelected;

                    let cellTone =
                      'border-slate-200/90 bg-white text-slate-900 hover:border-blue-300 hover:bg-slate-50';
                    if (isActive) {
                      cellTone =
                        'z-30 scale-[1.16] border-amber-500 bg-amber-300 text-slate-950 shadow-lg ring-4 ring-amber-200/90';
                    } else if (isIntersection) {
                      cellTone =
                        'border-emerald-400 bg-emerald-100 text-emerald-950 ring-2 ring-emerald-300';
                    } else if (isRowSelected) {
                      cellTone =
                        'border-blue-300 bg-blue-100/90 text-blue-950 hover:bg-blue-200/80';
                    } else if (isColSelected) {
                      cellTone =
                        'border-orange-300 bg-orange-100/90 text-orange-950 hover:bg-orange-200/80';
                    }

                    return (
                      <button
                        key={cellKey}
                        type="button"
                        role="gridcell"
                        aria-label={`${syllable} 소리 듣기`}
                        onClick={() => handleCellClick(rowIdx, colIdx, syllable)}
                        className={`relative flex aspect-square min-h-[52px] w-full items-center justify-center rounded-xl border-2 font-display text-2xl transition-transform duration-150 ease-out active:scale-95 sm:rounded-2xl sm:text-3xl md:text-4xl lg:text-5xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${cellTone}`}
                      >
                        {syllable}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
