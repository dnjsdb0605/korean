import { useMemo, useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { HANGUL_WORDS } from '../data/hangulData';
import { WordItem } from '../types/app';
import { playPopSound, unlockAudio } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface WordCardPrintProps {
  isAudioMuted: boolean;
  onGoHome: () => void;
}

type CardScope = 'level2' | 'level3' | 'all';
type CardDisplayMode = 'both' | 'pictureOnly' | 'wordOnly';

const CARDS_PER_PAGE = 8;

function chunkItems<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    pages.push(items.slice(i, i + size));
  }
  return pages;
}

export function WordCardPrint({ isAudioMuted, onGoHome }: WordCardPrintProps) {
  const [scope, setScope] = useState<CardScope>('all');
  const [displayMode, setDisplayMode] = useState<CardDisplayMode>('both');

  const selectedWords = useMemo<WordItem[]>(() => {
    if (scope === 'level2') {
      return HANGUL_WORDS.filter((item) => item.level === 2);
    }
    if (scope === 'level3') {
      return HANGUL_WORDS.filter((item) => item.level === 3);
    }
    return HANGUL_WORDS.filter((item) => item.level === 2 || item.level === 3);
  }, [scope]);

  const pages = useMemo(
    () => chunkItems(selectedWords, CARDS_PER_PAGE),
    [selectedWords]
  );

  const handleSelectScope = (nextScope: CardScope) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setScope(nextScope);
  };

  const handleSelectMode = (nextMode: CardDisplayMode) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setDisplayMode(nextMode);
  };

  const handlePrint = () => {
    unlockAudio();
    playPopSound(isAudioMuted);
    window.print();
  };

  return (
    <div className="print-root flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FBFBF8]">
      {/* Screen-Only Header & Controls */}
      <header className="no-print shrink-0 border-b border-slate-200/80 bg-[#FBFBF8]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={onGoHome}
            className="flex h-12 min-w-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="처음 화면으로 돌아가기"
          >
            <ArrowLeft className="h-5 w-5 shrink-0" />
            <span>처음으로</span>
          </button>

          <div className="flex min-w-0 flex-1 flex-col items-center justify-center text-center">
            <h1 className="font-display text-xl leading-tight text-slate-900 whitespace-nowrap sm:text-2xl md:text-3xl">
              낱말 카드 인쇄
            </h1>
            <p className="text-xs font-medium text-slate-500 tabular-nums sm:text-sm">
              카드 {selectedWords.length}장 · A4 {pages.length}쪽
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 font-display text-lg text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-5 sm:text-xl"
          >
            <Printer className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>인쇄하기</span>
          </button>
        </div>

        {/* Filter & Display Mode Toolbar */}
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2.5 border-t border-slate-200/60 px-3 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* Scope selector (3 buttons) */}
            <div
              role="group"
              aria-label="낱말 범위 고르기"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1"
            >
              {(
                [
                  { id: 'level2', label: '2단계 낱말' },
                  { id: 'level3', label: '3단계 낱말' },
                  { id: 'all', label: '전체' },
                ] as const
              ).map((opt) => {
                const isActive = scope === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectScope(opt.id)}
                    className={`min-h-[48px] rounded-lg px-3.5 py-2 text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Display mode selector (3 buttons) */}
            <div
              role="group"
              aria-label="카드 보기 방식 고르기"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1"
            >
              {(
                [
                  { id: 'both', label: '그림+글자' },
                  { id: 'pictureOnly', label: '그림만' },
                  { id: 'wordOnly', label: '글자만' },
                ] as const
              ).map((opt) => {
                const isActive = displayMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectMode(opt.id)}
                    className={`min-h-[48px] rounded-lg px-3.5 py-2 text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            {displayMode === 'wordOnly'
              ? 'A4 한 장에 8장씩 나와요. 점선을 따라 잘라 쓰세요 · 글자만: 그림 없이 글자를 읽어 보아요'
              : 'A4 한 장에 8장씩 나와요. 점선을 따라 잘라 쓰세요'}
          </p>
        </div>
      </header>

      {/* Preview & Printable A4 Sheets */}
      <main className="print-scroll-area min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-6 sm:py-6">
        <div className="mx-auto flex w-full max-w-[820px] flex-col gap-6 print:max-w-none print:gap-0">
          {pages.map((pageCards, pageIdx) => (
            <section
              key={`${scope}-${pageIdx}`}
              className="print-sheet rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-5"
              aria-label={`인쇄 용지 ${pageIdx + 1}쪽`}
            >
              <div className="no-print mb-2.5 flex items-center justify-between text-xs font-semibold text-slate-400 tabular-nums">
                <span>A4 {pageIdx + 1}쪽</span>
                <span>{pageCards.length}장</span>
              </div>

              <div className="print-sheet-grid grid grid-cols-2 gap-2.5 sm:gap-3.5">
                {pageCards.map((item) => {
                  const isLongWord = item.word.length >= 4;
                  return (
                    <article
                      key={item.id}
                      className="print-card flex min-h-[168px] flex-col items-center justify-between rounded-xl border-2 border-dashed border-slate-300 bg-white px-3 py-3.5 text-center sm:min-h-[215px] sm:px-4 sm:py-5 print:min-h-0 print:px-[4mm] print:py-[4mm]"
                    >
                      {displayMode === 'wordOnly' ? (
                        <div className="flex flex-1 items-center justify-center">
                          <p
                            className={`font-display font-bold leading-none tracking-wide text-slate-900 whitespace-nowrap ${
                              isLongWord
                                ? 'text-4xl print:text-[34pt]'
                                : 'text-5xl print:text-[44pt]'
                            }`}
                          >
                            {item.word}
                          </p>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-1 items-center justify-center">
                            <WordIllustration
                              wordId={item.id}
                              label={item.word}
                              className="h-24 w-24 sm:h-32 sm:w-32 print:h-[38mm] print:w-[38mm]"
                            />
                          </div>

                          {displayMode === 'both' ? (
                            <p
                              className={`mt-2 font-display font-bold leading-none tracking-wide text-slate-900 whitespace-nowrap print:mt-[2mm] ${
                                isLongWord
                                  ? 'text-2xl sm:text-3xl print:text-[24pt]'
                                  : 'text-3xl sm:text-4xl print:text-[28pt]'
                              }`}
                            >
                              {item.word}
                            </p>
                          ) : (
                            <div
                              className="mt-3 flex h-10 w-[76%] items-end justify-center sm:h-12 print:mt-[2mm] print:h-[14mm]"
                              aria-label="글자를 써 보는 빈 줄"
                            >
                              <div className="w-full border-b-2 border-slate-400" />
                            </div>
                          )}
                        </>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
