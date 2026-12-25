import { useMemo, useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import {
  HANGUL_WORDS,
  JAMO_STROKE_DATA,
  SENTENCE_PUZZLES,
} from '../data/hangulData';
import { playPopSound, unlockAudio } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface WorksheetPrintProps {
  isAudioMuted: boolean;
  onGoHome: () => void;
  initialCategory?: WorksheetCategory;
  backLabel?: string;
}

export type WorksheetCategory =
  | 'consonants'
  | 'vowels'
  | 'level2'
  | 'level3'
  | 'sentences';

interface WorksheetItem {
  id: string;
  word: string;
}

interface GridCellData {
  char: string;
  tone: 'dark' | 'light' | 'empty';
  spaceMark?: boolean;
}

const JAMO_PER_PAGE = 10;
const WORDS_PER_PAGE = 5;
const SENTENCES_PER_PAGE = 3;
const JAMO_COLS = 8;
const WORD_COLS = 7;
const SENTENCE_COLS = 10;
const SENTENCE_ROWS = 4;

const CATEGORY_OPTIONS: { id: WorksheetCategory; label: string }[] = [
  { id: 'consonants', label: '자음' },
  { id: 'vowels', label: '모음' },
  { id: 'level2', label: '2단계 낱말' },
  { id: 'level3', label: '3단계 낱말' },
  { id: 'sentences', label: '문장' },
];

const CATEGORY_ITEMS: Record<WorksheetCategory, WorksheetItem[]> = {
  consonants: HANGUL_WORDS.filter(
    (item) => item.level === 1 && JAMO_STROKE_DATA[item.word]?.category === '자음'
  ).map((item) => ({ id: item.id, word: item.word })),
  vowels: HANGUL_WORDS.filter(
    (item) => item.level === 1 && JAMO_STROKE_DATA[item.word]?.category === '모음'
  ).map((item) => ({ id: item.id, word: item.word })),
  level2: HANGUL_WORDS.filter((item) => item.level === 2).map((item) => ({
    id: item.id,
    word: item.word,
  })),
  level3: HANGUL_WORDS.filter((item) => item.level === 3).map((item) => ({
    id: item.id,
    word: item.word,
  })),
  sentences: SENTENCE_PUZZLES.map((puzzle) => ({
    id: puzzle.wordId,
    word: puzzle.parts.join(' '),
  })),
};

function getItemsPerPage(category: WorksheetCategory): number {
  if (category === 'consonants' || category === 'vowels') {
    return JAMO_PER_PAGE;
  }
  if (category === 'sentences') {
    return SENTENCES_PER_PAGE;
  }
  return WORDS_PER_PAGE;
}

function createInitialSelections(): Record<WorksheetCategory, string[]> {
  return {
    consonants: CATEGORY_ITEMS.consonants.slice(0, JAMO_PER_PAGE).map((item) => item.id),
    vowels: CATEGORY_ITEMS.vowels.slice(0, JAMO_PER_PAGE).map((item) => item.id),
    level2: CATEGORY_ITEMS.level2.slice(0, WORDS_PER_PAGE).map((item) => item.id),
    level3: CATEGORY_ITEMS.level3.slice(0, WORDS_PER_PAGE).map((item) => item.id),
    sentences: CATEGORY_ITEMS.sentences
      .slice(0, SENTENCES_PER_PAGE)
      .map((item) => item.id),
  };
}

function chunkItems<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    pages.push(items.slice(i, i + size));
  }
  return pages;
}

function buildJamoRowCells(char: string): GridCellData[] {
  const cells: GridCellData[] = [];
  for (let i = 0; i < JAMO_COLS; i++) {
    if (i === 0) {
      cells.push({ char, tone: 'dark' });
    } else if (i <= 3) {
      cells.push({ char, tone: 'light' });
    } else {
      cells.push({ char: '', tone: 'empty' });
    }
  }
  return cells;
}

function buildWordGridCells(word: string): GridCellData[] {
  const chars = Array.from(word);
  const len = chars.length;
  const row1: GridCellData[] = Array.from({ length: WORD_COLS }, () => ({
    char: '',
    tone: 'empty',
  }));
  const row2: GridCellData[] = Array.from({ length: WORD_COLS }, () => ({
    char: '',
    tone: 'empty',
  }));

  if (len > 0 && len <= WORD_COLS) {
    // Row 1: dark word once, then light whole word as many times as fits
    for (let i = 0; i < len; i++) {
      row1[i] = { char: chars[i], tone: 'dark' };
    }
    let offset = len;
    while (offset + len <= WORD_COLS) {
      for (let i = 0; i < len; i++) {
        row1[offset + i] = { char: chars[i], tone: 'light' };
      }
      offset += len;
    }

    // Row 2: light word once, remaining cells empty
    for (let i = 0; i < len; i++) {
      row2[i] = { char: chars[i], tone: 'light' };
    }
  }

  return [...row1, ...row2];
}

function buildSentenceGridCells(sentence: string): GridCellData[] {
  const cells: GridCellData[] = Array.from(
    { length: SENTENCE_COLS * SENTENCE_ROWS },
    () => ({ char: '', tone: 'empty' })
  );

  const words = sentence.trim().split(/\s+/).filter(Boolean);
  let row = 0;
  let col = 0;

  for (let wIdx = 0; wIdx < words.length; wIdx++) {
    const chars = Array.from(words[wIdx]);
    if (wIdx > 0 && col > 0) {
      if (col + 1 + chars.length <= SENTENCE_COLS) {
        cells[row * SENTENCE_COLS + col] = {
          char: '',
          tone: 'empty',
          spaceMark: true,
        };
        col += 1;
      } else {
        if (col < SENTENCE_COLS && row < SENTENCE_ROWS) {
          cells[row * SENTENCE_COLS + col] = {
            char: '',
            tone: 'empty',
            spaceMark: true,
          };
        }
        row += 1;
        col = 0;
      }
    }

    if (row >= SENTENCE_ROWS) break;

    for (const ch of chars) {
      if (col >= SENTENCE_COLS) {
        row += 1;
        col = 0;
      }
      if (row >= SENTENCE_ROWS) break;
      cells[row * SENTENCE_COLS + col] = { char: ch, tone: 'light' };
      col += 1;
    }
  }

  return cells;
}

type CellVariant = 'consonant' | 'vowel' | 'word' | 'sentence';

function WorksheetCell({
  cell,
  variant,
}: {
  cell: GridCellData;
  variant: CellVariant;
}) {
  const sizeClass =
    variant === 'consonant'
      ? 'worksheet-cell-char-consonant text-[34px] sm:text-[50px] md:text-[67px]'
      : variant === 'vowel'
      ? 'text-2xl sm:text-4xl md:text-[48px]'
      : variant === 'sentence'
      ? 'text-base sm:text-3xl md:text-[38px]'
      : 'text-xl sm:text-4xl md:text-[46px]';

  const isPeriod = variant === 'sentence' && cell.char === '.';

  return (
    <div className="worksheet-cell relative flex aspect-square items-center justify-center border-r border-b border-slate-400 bg-white select-none">
      <span
        aria-hidden="true"
        className="worksheet-guide-h pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-slate-200"
      />
      <span
        aria-hidden="true"
        className="worksheet-guide-v pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-slate-200"
      />
      {cell.char && (
        <span
          className={`worksheet-cell-char z-10 font-sans font-medium leading-none ${
            isPeriod
              ? 'worksheet-cell-period absolute bottom-[12%] left-[18%]'
              : 'relative'
          } ${sizeClass} ${
            cell.tone === 'dark'
              ? 'worksheet-cell-char-dark text-slate-900'
              : 'worksheet-cell-char-light text-[#CBD5E1]'
          }`}
        >
          {cell.char}
        </span>
      )}
      {cell.spaceMark && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 14"
          fill="none"
          className="worksheet-space-mark pointer-events-none absolute bottom-[10%] left-1/2 z-10 h-auto w-[35%] -translate-x-1/2"
        >
          <path
            d="M3 3L12 11L21 3"
            stroke="#7fb0e8"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

export function WorksheetPrint({
  isAudioMuted,
  onGoHome,
  initialCategory,
  backLabel = '처음으로',
}: WorksheetPrintProps) {
  const [category, setCategory] = useState<WorksheetCategory>(
    initialCategory ?? 'consonants'
  );
  const [selectedIdsByCategory, setSelectedIdsByCategory] = useState<
    Record<WorksheetCategory, string[]>
  >(() => createInitialSelections());

  const currentPool = CATEGORY_ITEMS[category];
  const isJamoCategory = category === 'consonants' || category === 'vowels';
  const isSentenceCategory = category === 'sentences';
  const itemsPerPage = getItemsPerPage(category);

  const selectedIdSet = useMemo(
    () => new Set(selectedIdsByCategory[category]),
    [selectedIdsByCategory, category]
  );

  const selectedItems = useMemo(
    () => currentPool.filter((item) => selectedIdSet.has(item.id)),
    [currentPool, selectedIdSet]
  );

  const pages = useMemo(
    () => chunkItems(selectedItems, itemsPerPage),
    [selectedItems, itemsPerPage]
  );

  const handleSelectCategory = (nextCategory: WorksheetCategory) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setCategory(nextCategory);
  };

  const handleToggleItem = (itemId: string) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setSelectedIdsByCategory((prev) => {
      const current = prev[category];
      const exists = current.includes(itemId);
      const next = exists
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];
      return { ...prev, [category]: next };
    });
  };

  const handleSelectAll = () => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setSelectedIdsByCategory((prev) => ({
      ...prev,
      [category]: currentPool.map((item) => item.id),
    }));
  };

  const handleClearAll = () => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setSelectedIdsByCategory((prev) => ({
      ...prev,
      [category]: [],
    }));
  };

  const handlePrint = () => {
    if (selectedItems.length === 0) return;
    unlockAudio();
    playPopSound(isAudioMuted);
    window.print();
  };

  const isEmpty = selectedItems.length === 0;

  return (
    <div className="print-root flex h-[100dvh] w-full flex-col overflow-hidden zone zone-tool">
      {/* Screen-Only Header & Controls */}
      <header className="no-print shrink-0 bg-[var(--z)]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={onGoHome}
            className="pill"
            aria-label={
              backLabel === '뒤로'
                ? '이전 화면으로 돌아가기'
                : '처음 화면으로 돌아가기'
            }
          >
            <ArrowLeft className="h-5 w-5 shrink-0" />
            <span className="hidden sm:inline">{backLabel}</span>
          </button>

          <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-1.5 text-center sm:px-2">
            <h1 className="font-display text-base leading-tight text-slate-900 whitespace-nowrap sm:text-2xl md:text-3xl">
              따라 쓰기 학습지
            </h1>
            <p className="text-xs font-medium text-slate-500 tabular-nums sm:text-sm">
              {isEmpty
                ? '글자를 골라 주세요'
                : `${selectedItems.length}개 선택 · A4 ${pages.length}쪽`}
            </p>
          </div>

          <button
            type="button"
            disabled={isEmpty}
            onClick={handlePrint}
            className={`flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-lg whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-5 sm:text-xl ${
              isEmpty
                ? 'cursor-not-allowed bg-slate-200 text-slate-400'
                : 'bg-blue-600 text-white hover:bg-blue-700 btn-tactile-blue'
            }`}
          >
            <Printer className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>인쇄하기</span>
          </button>
        </div>

        {/* Category Tabs, Bulk Actions & Scrollable Item Picker */}
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 border-t border-slate-200/60 px-3 py-2.5 sm:gap-2.5 sm:px-6 sm:py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="group"
              aria-label="학습지 종류 고르기"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
            >
              {CATEGORY_OPTIONS.map((opt) => {
                const isActive = category === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(opt.id)}
                    className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[44px] sm:px-3.5 sm:text-sm ${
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

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleSelectAll}
                className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[44px] sm:text-sm"
              >
                모두 고르기
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[44px] sm:text-sm"
              >
                모두 빼기
              </button>
            </div>
          </div>

          {/* Scrollable Item Toggle Buttons (bounded height on mobile) */}
          <div
            role="group"
            aria-label="인쇄할 글자 고르기"
            className="flex max-h-[86px] flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-slate-200/80 bg-white p-2 sm:max-h-[108px]"
          >
            {currentPool.map((item) => {
              const isSelected = selectedIdSet.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleToggleItem(item.id)}
                  className={`min-h-[36px] min-w-[38px] rounded-lg border px-2.5 py-1 font-sans text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-800'
                      : 'border-slate-200 bg-slate-50/70 text-slate-500 hover:border-slate-300 hover:text-slate-800'
                  }`}
                >
                  {item.word}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Preview & Printable A4 Sheets */}
      <main className="print-scroll-area min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6">
        <div className="mx-auto flex w-full max-w-[820px] flex-col gap-6 print:max-w-none print:gap-0">
          {isEmpty ? (
            <div className="no-print flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
              <p className="font-display text-2xl text-slate-700">
                글자를 골라 주세요
              </p>
              <p className="mt-2 text-sm text-slate-500">
                위에서 연습할 글자나 낱말을 눌러 고르거나 &lsquo;모두 고르기&rsquo;를 눌러 주세요.
              </p>
            </div>
          ) : (
            pages.map((pageItems, pageIdx) => (
              <section
                key={`${category}-${pageIdx}`}
                className={`worksheet-sheet rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-6 ${
                  isSentenceCategory ? 'worksheet-sheet-sentence' : ''
                }`}
                aria-label={`따라 쓰기 학습지 ${pageIdx + 1}쪽`}
              >
                <div className="no-print mb-2 flex items-center justify-between text-xs font-semibold text-slate-400 tabular-nums">
                  <span>A4 {pageIdx + 1}쪽</span>
                  <span>
                    {pageItems.length}
                    {isJamoCategory ? '줄' : '개'}
                  </span>
                </div>

                {/* Printable Page Header (on every page) */}
                <div className="worksheet-page-header mb-3 flex items-end justify-between border-b border-slate-300 pb-2 sm:mb-4">
                  <span className="font-sans text-sm font-bold text-slate-900 sm:text-lg print:text-[13pt]">
                    따라 써 보아요
                  </span>
                  <span className="font-sans text-sm font-medium text-slate-800 sm:text-base print:text-[12pt]">
                    이름: ________
                  </span>
                </div>

                {isJamoCategory ? (
                  <div className="worksheet-jamo-list flex flex-col gap-2 sm:gap-2.5">
                    {pageItems.map((item) => {
                      const cells = buildJamoRowCells(item.word);
                      return (
                        <div
                          key={item.id}
                          className="worksheet-jamo-row grid w-full grid-cols-8 border-t border-l border-slate-400"
                        >
                          {cells.map((cell, cellIdx) => (
                            <WorksheetCell
                              key={cellIdx}
                              cell={cell}
                              variant={category === 'consonants' ? 'consonant' : 'vowel'}
                            />
                          ))}
                        </div>
                      );
                    })}
                  </div>
                ) : isSentenceCategory ? (
                  <div className="worksheet-sentence-list flex flex-col gap-4 sm:gap-5">
                    {pageItems.map((item) => {
                      const cells = buildSentenceGridCells(item.word);
                      return (
                        <div
                          key={item.id}
                          className="worksheet-sentence-block flex w-full flex-col gap-1.5 sm:gap-2"
                        >
                          <div className="worksheet-sentence-head flex items-center gap-2 sm:gap-3">
                            <div className="worksheet-sentence-pic flex h-10 w-10 shrink-0 items-center justify-center sm:h-12 sm:w-12">
                              <WordIllustration
                                wordId={item.id}
                                label={item.word}
                                className="h-10 w-10 sm:h-12 sm:w-12 print:h-[14mm] print:w-[14mm]"
                              />
                            </div>
                            <p className="worksheet-sentence-text min-w-0 font-sans text-[13px] font-bold leading-snug text-slate-900 whitespace-nowrap sm:text-xl">
                              {item.word}
                            </p>
                          </div>
                          <div className="worksheet-sentence-grid grid w-full grid-cols-10 border-t border-l border-slate-400">
                            {cells.map((cell, cellIdx) => (
                              <WorksheetCell
                                key={cellIdx}
                                cell={cell}
                                variant="sentence"
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="worksheet-word-list flex flex-col gap-3 sm:gap-4">
                    {pageItems.map((item) => {
                      const cells = buildWordGridCells(item.word);
                      return (
                        <div
                          key={item.id}
                          className="worksheet-word-block flex w-full items-center gap-2 sm:gap-3.5"
                        >
                          <div className="worksheet-word-pic flex h-12 w-12 shrink-0 items-center justify-center sm:h-20 sm:w-20">
                            <WordIllustration
                              wordId={item.id}
                              label={item.word}
                              className="h-12 w-12 sm:h-20 sm:w-20 print:h-[26mm] print:w-[26mm]"
                            />
                          </div>
                          <div className="worksheet-word-grid grid flex-1 grid-cols-7 border-t border-l border-slate-400">
                            {cells.map((cell, cellIdx) => (
                              <WorksheetCell key={cellIdx} cell={cell} variant="word" />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
