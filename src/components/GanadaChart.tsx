import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Eraser, Volume2, VolumeX } from 'lucide-react';
import {
  BASIC_CONSONANTS,
  BASIC_VOWELS,
  BATCHIMS,
  BatchimEntry,
  ConsonantEntry,
  VowelEntry,
  composeSyllable,
} from '../data/ganada';
import { playPopSound, speakKorean, stopSpeaking, unlockAudio } from '../utils/audio';

interface GanadaChartProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onGoHome: () => void;
}

interface ComposedFormula {
  base: string;
  batchim: string;
  composed: string;
}

export function GanadaChart({
  isAudioMuted,
  onToggleMute,
  onGoHome,
}: GanadaChartProps) {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [selectedCol, setSelectedCol] = useState<number | null>(null);
  const [selectedBatchim, setSelectedBatchim] = useState<BatchimEntry | null>(null);
  const [lastFormula, setLastFormula] = useState<ComposedFormula | null>(null);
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

  const handleSelectBatchim = useCallback(
    (batchim: BatchimEntry | null) => {
      unlockAudio();
      playPopSound(isAudioMuted);
      setLastFormula(null);

      if (batchim === null) {
        setSelectedBatchim(null);
        return;
      }

      if (selectedBatchim?.jamo === batchim.jamo) {
        setSelectedBatchim(null);
        return;
      }

      setSelectedBatchim(batchim);
      speakKorean(`${batchim.name} 받침`, { muted: isAudioMuted, rate: 0.85 });
    },
    [isAudioMuted, selectedBatchim]
  );

  const handleCellClick = useCallback(
    (rowIdx: number, colIdx: number, baseSyllable: string, syllable: string) => {
      unlockAudio();
      playPopSound(isAudioMuted);
      speakKorean(syllable, { muted: isAudioMuted, rate: 0.82 });

      if (selectedBatchim !== null) {
        setLastFormula({
          base: baseSyllable,
          batchim: selectedBatchim.jamo,
          composed: syllable,
        });
      }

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
    [isAudioMuted, selectedBatchim]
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

  const isFormulaShown = selectedBatchim !== null && lastFormula !== null;

  const instructionText =
    selectedBatchim === null
      ? '글자를 누르면 소리를 들을 수 있어요'
      : lastFormula !== null
      ? `${lastFormula.base} + ${lastFormula.batchim} = ${lastFormula.composed}`
      : selectedBatchim.sameSoundAs
      ? `받침 ${selectedBatchim.jamo}은 받침 ${selectedBatchim.sameSoundAs}과 소리가 같아요`
      : `받침 ${selectedBatchim.jamo}을 붙였어요. 글자를 눌러 보세요`;

  const instructionToneClass = isFormulaShown
    ? 'font-sans text-[18px] font-bold text-slate-900'
    : 'font-sans text-sm font-semibold text-slate-700 sm:text-base';

  const jongseongIndex = selectedBatchim?.jongseongIndex ?? 0;

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-tool">
      {/* Compact Classroom Top Bar */}
      <header className="flex w-full shrink-0 items-center justify-between gap-2 bg-[var(--z)] px-3 py-2.5 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onGoHome();
          }}
          className="pill"
          aria-label="처음 화면으로 돌아가기"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline">처음으로</span>
        </button>

        <div className="flex min-w-0 flex-1 flex-col items-center justify-center text-center">
          <h1 className="font-display text-xl leading-tight text-slate-900 whitespace-nowrap sm:text-2xl md:text-3xl">
            가나다표
          </h1>
          <p
            aria-live="polite"
            className={`hidden h-7 items-center justify-center leading-none whitespace-nowrap sm:flex ${instructionToneClass}`}
          >
            {instructionText}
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
            className="pill pill-icon"
            aria-label={isAudioMuted ? '소리 켜기' : '소리 끄기'}
            title={isAudioMuted ? '소리 켜기' : '소리 끄기'}
          >
            {isAudioMuted ? (
              <VolumeX className="h-6 w-6 opacity-50" />
            ) : (
              <Volume2 className="h-6 w-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile full-width instruction line (fixed height so chart never shifts) */}
      <p
        aria-live="polite"
        className={`flex h-7 shrink-0 items-center justify-center bg-[var(--z)] px-3 text-center leading-none whitespace-nowrap sm:hidden ${instructionToneClass}`}
      >
        {instructionText}
      </p>

      {/* Batchim Selector Strip (single horizontal row, scrolls independently on narrow screens) */}
      <div className="w-full shrink-0 bg-[var(--z)] px-2 pt-1.5 pb-1 sm:px-4 md:px-6 lg:px-8">
        <div
          role="group"
          aria-label="받침 고르기"
          className="mx-auto flex w-full max-w-[1440px] flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:thin]"
        >
          <span className="hidden shrink-0 pr-1 text-sm font-bold text-slate-700 whitespace-nowrap sm:inline">
            받침
          </span>

          <button
            type="button"
            aria-pressed={selectedBatchim === null}
            aria-label="받침 없음"
            onClick={() => handleSelectBatchim(null)}
            className={`flex h-12 min-w-[64px] shrink-0 items-center justify-center rounded-xl border-2 px-3.5 text-base font-bold whitespace-nowrap transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 cursor-pointer ${
              selectedBatchim === null
                ? 'border-violet-700 bg-violet-600 text-white'
                : 'border-violet-200 bg-white text-violet-700 hover:border-violet-400 hover:bg-violet-50'
            }`}
          >
            없음
          </button>

          {BATCHIMS.map((batchim) => {
            const isSelected = selectedBatchim?.jamo === batchim.jamo;
            return (
              <button
                key={batchim.jamo}
                type="button"
                aria-pressed={isSelected}
                aria-label={`받침 ${batchim.name} 붙이기`}
                onClick={() => handleSelectBatchim(batchim)}
                className={`flex h-12 min-w-[48px] shrink-0 items-center justify-center rounded-xl border-2 font-display text-xl whitespace-nowrap transition-colors active:scale-95 sm:text-2xl lg:flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 cursor-pointer ${
                  isSelected
                    ? 'border-violet-700 bg-violet-600 text-white'
                    : 'border-violet-200 bg-white text-violet-700 hover:border-violet-400 hover:bg-violet-50'
                }`}
              >
                {batchim.jamo}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Bleed Scrollable Interactive Ganada Grid */}
      <main className="min-h-0 flex-1 overflow-auto px-2 pb-6 sm:px-4 md:px-6 lg:px-8">
        <div
          className="mx-auto w-full min-w-[640px] max-w-[1440px]"
          role="grid"
          aria-label="가나다표 자음 14개와 모음 10개 조합표"
        >
          {/* Sticky Top Header Row: Vowels */}
          <div
            role="row"
            className="sticky top-0 z-20 grid grid-cols-11 gap-1.5 bg-[var(--z)] pb-1.5 pt-2 sm:gap-2 sm:pb-2 sm:pt-3"
          >
            {/* Sticky Top-Left Corner Cell */}
            <div
              role="columnheader"
              className="sticky left-0 z-30 flex aspect-square min-h-[52px] flex-col items-center justify-center rounded-xl border border-slate-200/90 bg-slate-100 text-[11px] font-bold leading-tight text-slate-500 shadow-[4px_0_0_0_var(--z)] sm:rounded-2xl sm:text-xs md:text-sm"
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
                    className={`sticky left-0 z-10 flex aspect-square min-h-[52px] w-full flex-col items-center justify-center rounded-xl border-2 font-display text-2xl shadow-[4px_0_0_0_var(--z)] transition-colors sm:rounded-2xl sm:text-3xl md:text-4xl lg:text-5xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isRowSelected
                        ? 'border-blue-700 bg-blue-600 text-white'
                        : 'border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-400 hover:bg-blue-100'
                    }`}
                  >
                    <span>{consonant.jamo}</span>
                  </button>

                  {/* 10 Computed Syllable Cells */}
                  {BASIC_VOWELS.map((vowel, colIdx) => {
                    const baseSyllable = composeSyllable(
                      consonant.choseongIndex,
                      vowel.jungseongIndex
                    );
                    const syllable = composeSyllable(
                      consonant.choseongIndex,
                      vowel.jungseongIndex,
                      jongseongIndex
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

                    const cellFontClass =
                      selectedBatchim !== null
                        ? 'font-sans font-bold'
                        : 'font-display';

                    return (
                      <button
                        key={cellKey}
                        type="button"
                        role="gridcell"
                        aria-label={`${syllable} 소리 듣기`}
                        onClick={() =>
                          handleCellClick(rowIdx, colIdx, baseSyllable, syllable)
                        }
                        className={`relative flex aspect-square min-h-[52px] w-full items-center justify-center rounded-xl border-2 text-2xl transition-transform duration-150 ease-out active:scale-95 sm:rounded-2xl sm:text-3xl md:text-4xl lg:text-5xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${cellFontClass} ${cellTone}`}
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
