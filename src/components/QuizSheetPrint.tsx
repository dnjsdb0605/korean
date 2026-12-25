import { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Printer, Shuffle } from 'lucide-react';
import { QuizItem, QuizStage, buildQuizItems } from '../data/quizSheet';
import { playPopSound, unlockAudio } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface QuizSheetPrintProps {
  isAudioMuted: boolean;
  stage: QuizStage;
  onGoHome: () => void;
  backLabel?: string;
}

const ITEMS_PER_PAGE = 8;
const COUNT_OPTIONS = [8, 16, 24] as const;

const STAGE_GUIDE: Record<QuizStage, string> = {
  1: '그림을 보고 첫 자음에 ○⁠표 해요',
  2: '빠진 자음이나 모음을 써넣어요',
  3: '그림에 알맞은 낱말에 ○⁠표 해요',
  4: '빠진 받침을 써넣어요',
};

function chunkItems<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    pages.push(items.slice(i, i + size));
  }
  return pages;
}

function QuizCellContent({
  item,
  number,
  isAnswerKey,
}: {
  item: QuizItem;
  number: number;
  isAnswerKey: boolean;
}) {
  const wordChars = Array.from(item.word);

  return (
    <article className="quiz-cell relative flex min-h-[156px] flex-col justify-center rounded-xl border border-slate-300 bg-white px-3 py-3 font-sans text-slate-900 sm:min-h-[188px] sm:px-3.5 sm:py-3.5">
      <span className="quiz-num absolute top-2 left-2.5 font-sans text-xs font-bold leading-none text-slate-700 tabular-nums sm:text-sm">
        {number}
      </span>

      {item.stage === 1 && (
        <div className="quiz-s1 flex h-full w-full items-center justify-between gap-2 pl-4 sm:gap-3">
          <div className="quiz-s1-pic flex h-24 w-24 shrink-0 items-center justify-center sm:h-20 sm:w-20 lg:h-28 lg:w-28">
            <WordIllustration
              wordId={item.wordId}
              label={item.word}
              className="h-full w-full"
            />
          </div>
          <div className="quiz-s1-choices flex min-w-0 flex-1 items-center justify-around gap-1">
            {item.choices.map((choice, idx) => {
              const isCorrect = isAnswerKey && choice === item.answer;
              return (
                <span
                  key={`${choice}-${idx}`}
                  className={`quiz-s1-choice inline-flex aspect-square min-w-0 max-w-14 flex-1 items-center justify-center rounded-full font-sans text-3xl font-bold leading-none sm:text-2xl lg:text-4xl ${
                    isCorrect
                      ? 'quiz-choice-correct border-2 border-[#d92d20] text-[#d92d20]'
                      : 'text-slate-900'
                  }`}
                >
                  {choice}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {item.stage === 2 && (
        <div className="quiz-s2 flex h-full w-full flex-col justify-center gap-2.5 pt-2 sm:gap-3">
          <div className="quiz-s2-top flex items-center justify-center gap-3 pl-4 sm:gap-4">
            <div className="quiz-s2-pic flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24">
              <WordIllustration
                wordId={item.wordId}
                label={item.word}
                className="h-full w-full"
              />
            </div>
            <div className="quiz-choice-box flex flex-col items-start gap-1">
              <span className="quiz-choice-label text-xs font-bold text-slate-600 sm:text-sm">
                보기
              </span>
              <div className="quiz-choice-row flex items-center gap-2 sm:gap-2.5">
                {item.choices.map((choice, idx) => (
                  <span
                    key={`${choice}-${idx}`}
                    className="quiz-choice-item font-sans text-xl font-bold leading-none text-slate-900 sm:text-2xl"
                  >
                    {choice}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="quiz-s2-bottom flex items-center justify-center gap-1.5 sm:gap-2">
            <div className="quiz-box-group flex items-center gap-1">
              {(item.slots ?? []).map((slot, idx) => {
                const isBlank = slot === null;
                return (
                  <span
                    key={`slot-${idx}`}
                    className={`quiz-box inline-flex h-10 w-10 items-center justify-center rounded-md font-sans text-xl font-bold leading-none sm:h-11 sm:w-11 sm:text-2xl ${
                      isBlank
                        ? 'quiz-box-blank border-[1.5px] border-dashed border-slate-500'
                        : 'quiz-box-solid border border-slate-400 text-slate-900'
                    }`}
                  >
                    {isBlank ? (
                      isAnswerKey ? (
                        <span className="quiz-answer-text font-bold text-[#d92d20]">
                          {item.answer}
                        </span>
                      ) : null
                    ) : (
                      slot
                    )}
                  </span>
                );
              })}
            </div>

            <span
              className="quiz-arrow font-sans text-lg font-bold text-slate-700 sm:text-xl"
              aria-hidden="true"
            >
              →
            </span>

            <div className="quiz-box-group flex items-center gap-1">
              {wordChars.map((ch, idx) => {
                const isTarget = idx === item.targetIndex;
                return (
                  <span
                    key={`word-${idx}`}
                    className={`quiz-box inline-flex h-10 w-10 items-center justify-center rounded-md font-sans text-xl font-bold leading-none sm:h-11 sm:w-11 sm:text-2xl ${
                      isTarget
                        ? 'quiz-box-blank border-[1.5px] border-dashed border-slate-500'
                        : 'quiz-box-solid border border-slate-400 text-slate-900'
                    }`}
                  >
                    {isTarget ? (
                      isAnswerKey ? (
                        <span className="quiz-answer-text font-bold text-[#d92d20]">
                          {ch}
                        </span>
                      ) : null
                    ) : (
                      ch
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {item.stage === 3 && (
        <div className="quiz-s3 flex h-full w-full items-center justify-between gap-3 pl-4 sm:gap-4">
          <div className="quiz-s3-pic flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32">
            <WordIllustration
              wordId={item.wordId}
              label={item.word}
              className="h-full w-full"
            />
          </div>
          <div className="quiz-s3-choices flex flex-1 flex-col items-center justify-center gap-2.5 sm:gap-3">
            {item.choices.map((choice, idx) => {
              const isCorrect = isAnswerKey && choice === item.answer;
              return (
                <span
                  key={`${choice}-${idx}`}
                  className={`quiz-s3-choice inline-flex items-center justify-center rounded-full px-3 py-1 font-sans text-2xl font-bold leading-none whitespace-nowrap sm:text-3xl ${
                    isCorrect
                      ? 'quiz-choice-correct border-2 border-[#d92d20] text-[#d92d20]'
                      : 'text-slate-900'
                  }`}
                >
                  {choice}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {item.stage === 4 && (
        <div className="quiz-s4 flex h-full w-full flex-col justify-center gap-2 pt-2 sm:gap-2.5">
          <div className="quiz-s4-top flex items-center justify-center gap-3 pl-4 sm:gap-4">
            <div className="quiz-s4-pic flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24">
              <WordIllustration
                wordId={item.wordId}
                label={item.word}
                className="h-full w-full"
              />
            </div>
            <div className="quiz-choice-box flex flex-col items-start gap-1">
              <span className="quiz-choice-label text-xs font-bold text-slate-600 sm:text-sm">
                보기
              </span>
              <div className="quiz-choice-row flex items-center gap-2 sm:gap-2.5">
                {item.choices.map((choice, idx) => (
                  <span
                    key={`${choice}-${idx}`}
                    className="quiz-choice-item font-sans text-xl font-bold leading-none text-slate-900 sm:text-2xl"
                  >
                    {choice}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="quiz-s4-bottom flex items-start justify-center gap-1.5 sm:gap-2">
            {wordChars.map((ch, idx) => {
              const isTarget = idx === item.targetIndex;
              if (!isTarget) {
                return (
                  <span
                    key={`s4-${idx}`}
                    className="quiz-box quiz-box-solid inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-400 font-sans text-xl font-bold leading-none text-slate-900 sm:h-11 sm:w-11 sm:text-2xl"
                  >
                    {ch}
                  </span>
                );
              }

              return (
                <div
                  key={`s4-${idx}`}
                  className="quiz-s4-target flex flex-col items-center"
                >
                  <span className="quiz-box quiz-box-solid inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-400 font-sans text-xl font-bold leading-none text-slate-900 sm:h-11 sm:w-11 sm:text-2xl">
                    {item.baseSyllable}
                  </span>
                  <span className="quiz-batchim-blank mt-0.5 inline-flex h-8 w-10 items-center justify-center rounded-md border-[1.5px] border-dashed border-slate-500 font-sans text-lg font-bold leading-none sm:h-9 sm:w-11 sm:text-xl">
                    {isAnswerKey ? (
                      <span className="quiz-answer-text font-bold text-[#d92d20]">
                        {item.answer}
                      </span>
                    ) : null}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </article>
  );
}

export function QuizSheetPrint({
  isAudioMuted,
  stage,
  onGoHome,
  backLabel = '처음으로',
}: QuizSheetPrintProps) {
  const [count, setCount] = useState<number>(8);
  const [items, setItems] = useState<QuizItem[]>(() => buildQuizItems(stage, 8));
  const [showAnswerKey, setShowAnswerKey] = useState<boolean>(false);

  const pages = useMemo(() => chunkItems(items, ITEMS_PER_PAGE), [items]);

  const handleChangeCount = (nextCount: number) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setCount(nextCount);
    setItems(buildQuizItems(stage, nextCount));
  };

  const handleShuffle = () => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setItems(buildQuizItems(stage, count));
  };

  const handleToggleAnswerKey = () => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setShowAnswerKey((prev) => !prev);
  };

  const handlePrint = () => {
    unlockAudio();
    playPopSound(isAudioMuted);
    window.print();
  };

  const subtitle = showAnswerKey
    ? `${count}문제 · A4 ${pages.length}쪽 + 정답 ${pages.length}쪽`
    : `${count}문제 · A4 ${pages.length}쪽`;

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
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{backLabel}</span>
          </button>

          <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-1.5 text-center sm:px-2">
            <h1 className="font-display text-base leading-tight text-slate-900 whitespace-nowrap sm:text-2xl md:text-3xl">
              {stage}단계 문제 학습지
            </h1>
            <p className="text-xs font-medium text-slate-500 tabular-nums sm:text-sm">
              {subtitle}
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

        {/* Toolbar */}
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 px-3 py-2.5 sm:px-6 sm:py-3">
          <div
            role="group"
            aria-label="문제 수 고르기"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
          >
            {COUNT_OPTIONS.map((opt) => {
              const isActive = count === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleChangeCount(opt)}
                  className={`min-h-[44px] rounded-lg px-3.5 py-2 text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt}문제
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>새로 섞기</span>
            </button>

            <button
              type="button"
              aria-pressed={showAnswerKey}
              onClick={handleToggleAnswerKey}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                showAnswerKey
                  ? 'border-blue-600 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>정답지도 함께</span>
            </button>
          </div>
        </div>
      </header>

      {/* Preview & Printable A4 Sheets */}
      <main className="print-scroll-area min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6">
        <div className="mx-auto flex w-full max-w-[820px] flex-col gap-6 print:max-w-none print:gap-0">
          {pages.map((pageItems, pageIdx) => (
            <section
              key={`q-${stage}-${pageIdx}`}
              className="quiz-sheet rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-6"
              aria-label={`${stage}단계 문제 학습지 ${pageIdx + 1}쪽`}
            >
              <div className="no-print mb-2 flex items-center justify-between text-xs font-semibold text-slate-400 tabular-nums">
                <span>A4 {pageIdx + 1}쪽</span>
                <span>{pageItems.length}문제</span>
              </div>

              <div className="worksheet-page-header mb-3 flex items-end justify-between gap-2 border-b border-slate-300 pb-2 sm:mb-4">
                <span className="font-sans text-sm font-bold text-slate-900 sm:text-lg print:text-[12.5pt]">
                  {stage}단계 · {STAGE_GUIDE[stage]}
                </span>
                <span className="shrink-0 font-sans text-sm font-medium text-slate-800 sm:text-base print:text-[11.5pt]">
                  이름: ________
                </span>
              </div>

              <div className="quiz-grid grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                {pageItems.map((item, idx) => (
                  <QuizCellContent
                    key={`q-${item.wordId}-${idx}`}
                    item={item}
                    number={pageIdx * ITEMS_PER_PAGE + idx + 1}
                    isAnswerKey={false}
                  />
                ))}
              </div>
            </section>
          ))}

          {showAnswerKey &&
            pages.map((pageItems, pageIdx) => (
              <section
                key={`a-${stage}-${pageIdx}`}
                className="quiz-sheet rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-6"
                aria-label={`${stage}단계 문제 학습지 정답 ${pageIdx + 1}쪽`}
              >
                <div className="no-print mb-2 flex items-center justify-between text-xs font-semibold text-[#d92d20] tabular-nums">
                  <span>정답 {pageIdx + 1}쪽</span>
                  <span>{pageItems.length}문제</span>
                </div>

                <div className="worksheet-page-header mb-3 flex items-end justify-between gap-2 border-b border-slate-300 pb-2 sm:mb-4">
                  <span className="font-sans text-sm font-bold text-slate-900 sm:text-lg print:text-[12.5pt]">
                    {stage}단계 · {STAGE_GUIDE[stage]}
                  </span>
                  <span className="shrink-0 font-sans text-sm font-bold text-[#d92d20] sm:text-base print:text-[12pt]">
                    정답
                  </span>
                </div>

                <div className="quiz-grid grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                  {pageItems.map((item, idx) => (
                    <QuizCellContent
                      key={`a-${item.wordId}-${idx}`}
                      item={item}
                      number={pageIdx * ITEMS_PER_PAGE + idx + 1}
                      isAnswerKey={true}
                    />
                  ))}
                </div>
              </section>
            ))}
        </div>
      </main>
    </div>
  );
}
