import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star } from 'lucide-react';
import {
  TIME_PUZZLES,
  TimePuzzle,
  TimeWord,
  getWordById,
  shuffleArray,
} from '../data/hangulData';
import {
  playCorrectSound,
  playFanfareSound,
  playPopSound,
  playWrongSound,
  speakKorean,
  stopSpeaking,
  unlockAudio,
} from '../utils/audio';
import { PlayHeader } from './PlayHeader';
import { WordIllustration } from './WordIllustration';

interface TimeGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

interface RoundTimeQuestion {
  puzzle: TimePuzzle;
  shuffledChoices: string[];
}

const QUESTIONS_PER_ROUND = 5;

const TIME_STRIP: { key: TimePuzzle['time']; label: string }[] = [
  { key: '어제', label: '지나간 일' },
  { key: '지금', label: '지금 하는 일' },
  { key: '내일', label: '앞으로 할 일' },
];

const SOLVED_EXPLANATION: Record<TimePuzzle['time'], string> = {
  어제: '어제는 지나간 날이에요',
  지금: '지금 하고 있는 일이에요',
  내일: '내일은 아직 오지 않은 날이에요',
};

const WRONG_HELP: Record<TimeWord, string> = {
  어제: '어제는 지나간 날이에요',
  지금: '지금은 바로 이때예요',
  내일: '내일은 아직 오지 않은 날이에요',
  그저께: '그저께는 어제의 전날이에요',
  모레: '모레는 내일의 다음 날이에요',
};

function pickRoundQuestions(): RoundTimeQuestion[] {
  const verbPast = shuffleArray(
    TIME_PUZZLES.filter((p) => p.kind === 'verb' && p.time === '어제')
  )[0];
  const verbFuture = shuffleArray(
    TIME_PUZZLES.filter((p) => p.kind === 'verb' && p.time === '내일')
  )[0];
  const timeNow = shuffleArray(
    TIME_PUZZLES.filter((p) => p.kind === 'time' && p.time === '지금')
  )[0];
  const timePastOrFuture = shuffleArray(
    TIME_PUZZLES.filter(
      (p) => p.kind === 'time' && (p.time === '어제' || p.time === '내일')
    )
  )[0];

  const guaranteed = [verbPast, verbFuture, timeNow, timePastOrFuture];
  const pickedIds = new Set(guaranteed.map((p) => p.id));
  const extra = shuffleArray(
    TIME_PUZZLES.filter((p) => !pickedIds.has(p.id))
  )[0];

  return shuffleArray([...guaranteed, extra]).map((puzzle) => ({
    puzzle,
    shuffledChoices: shuffleArray(puzzle.choices),
  }));
}

export function TimeGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: TimeGameProps) {
  const [roundQuestions, setRoundQuestions] = useState<RoundTimeQuestion[]>(() =>
    pickRoundQuestions()
  );
  const [roundKey, setRoundKey] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [shakingChoice, setShakingChoice] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [isRoundComplete, setIsRoundComplete] = useState<boolean>(false);

  const speakTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  const currentQuestion = roundQuestions[questionIndex];
  const currentPuzzle = currentQuestion?.puzzle;
  const currentChoices = currentQuestion?.shuffledChoices ?? [];

  const wordLabel = useMemo(() => {
    if (!currentPuzzle) return '';
    return getWordById(currentPuzzle.wordId)?.word ?? '';
  }, [currentPuzzle]);

  const { beforeBlank, afterBlank } = useMemo(() => {
    if (!currentPuzzle) return { beforeBlank: '', afterBlank: '' };
    const [before = '', after = ''] = currentPuzzle.sentence.split('___');
    return { beforeBlank: before, afterBlank: after };
  }, [currentPuzzle]);

  const promptText =
    currentPuzzle?.kind === 'verb'
      ? '빈칸에 어울리는 말을 골라 보세요'
      : '언제 일어난 일일까요?';

  const clearAllTimers = useCallback(() => {
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
      stopSpeaking();
    };
  }, [clearAllTimers]);

  // Reset per-question state and announce only the prompt (never read sentence or answer beforehand)
  useEffect(() => {
    if (isRoundComplete || !currentPuzzle) return;

    setIsSolved(false);
    setShakingChoice(null);
    setFeedbackMsg('');

    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }

    if (!isAudioMuted) {
      const promptToSpeak =
        currentPuzzle.kind === 'verb'
          ? '빈칸에 어울리는 말을 골라 보세요'
          : '언제 일어난 일일까요?';
      speakTimerRef.current = window.setTimeout(() => {
        speakKorean(promptToSpeak, {
          muted: isAudioMuted,
          rate: 0.86,
        });
        speakTimerRef.current = null;
      }, 240);
    }

    return () => {
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }
    };
  }, [currentPuzzle, isAudioMuted, isRoundComplete, questionIndex, roundKey]);

  const handleRestart = useCallback(() => {
    unlockAudio();
    stopSpeaking();
    clearAllTimers();
    playPopSound(isAudioMuted);
    setRoundQuestions(pickRoundQuestions());
    setRoundKey((prev) => prev + 1);
    setQuestionIndex(0);
    setIsSolved(false);
    setShakingChoice(null);
    setFeedbackMsg('');
    setIsRoundComplete(false);
  }, [clearAllTimers, isAudioMuted]);

  const handleChoiceTap = useCallback(
    (choice: string) => {
      if (isSolved || isRoundComplete || !currentPuzzle) return;

      unlockAudio();

      if (choice === currentPuzzle.answer) {
        setIsSolved(true);
        setShakingChoice(null);
        setFeedbackMsg('정답이에요!');
        playCorrectSound(isAudioMuted);

        const completedSentence = `${currentPuzzle.sentence.replace('___', currentPuzzle.answer)}.`;

        if (speakTimerRef.current !== null) {
          window.clearTimeout(speakTimerRef.current);
        }
        speakTimerRef.current = window.setTimeout(() => {
          speakKorean(completedSentence, {
            muted: isAudioMuted,
            rate: 0.84,
          });
          speakTimerRef.current = null;
        }, 260);

        advanceTimerRef.current = window.setTimeout(() => {
          if (questionIndex + 1 >= QUESTIONS_PER_ROUND) {
            setIsRoundComplete(true);
            onComplete();
            playFanfareSound(isAudioMuted);
          } else {
            setQuestionIndex((prev) => prev + 1);
          }
          advanceTimerRef.current = null;
        }, 3200);
      } else {
        playWrongSound(isAudioMuted);
        setShakingChoice(choice);
        const helpKey: TimeWord =
          currentPuzzle.kind === 'verb'
            ? currentPuzzle.time
            : (choice as TimeWord);
        setFeedbackMsg(WRONG_HELP[helpKey] ?? WRONG_HELP[currentPuzzle.time]);

        if (shakeTimerRef.current !== null) {
          window.clearTimeout(shakeTimerRef.current);
        }
        shakeTimerRef.current = window.setTimeout(() => {
          setShakingChoice((prev) => (prev === choice ? null : prev));
          shakeTimerRef.current = null;
        }, 460);
      }
    },
    [currentPuzzle, isAudioMuted, isRoundComplete, isSolved, onComplete, questionIndex]
  );

  const blankBox = (
    <span
      aria-label={isSolved && currentPuzzle ? currentPuzzle.answer : '빈칸'}
      className={`inline-flex min-h-[38px] min-w-[74px] items-center justify-center rounded-xl border-2 px-2.5 align-middle transition-colors sm:min-h-[46px] sm:min-w-[104px] sm:px-3 ${
        isSolved
          ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
          : 'border-dashed border-sky-500 bg-sky-50/70'
      }`}
    >
      {isSolved && currentPuzzle && (
        <motion.span
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="leading-none whitespace-nowrap"
        >
          {currentPuzzle.answer}
        </motion.span>
      )}
    </span>
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-time">
      {/* Compact Top Bar */}
      <PlayHeader
        title="어제와 내일"
        onHome={() => {
          clearAllTimers();
          stopSpeaking();
          onGoHome();
        }}
        done={isRoundComplete ? QUESTIONS_PER_ROUND : questionIndex}
        total={QUESTIONS_PER_ROUND}
        isAudioMuted={isAudioMuted}
        onToggleMute={onToggleMute}
      />

      {/* Main Single-Viewport Stage */}
      <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center overflow-hidden px-3 py-2 sm:px-6 sm:py-4">
        <AnimatePresence mode="wait">
          {isRoundComplete ? (
            <motion.section
              key="complete"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full max-w-md flex-col items-center rounded-3xl border-2 border-slate-200 bg-white p-6 text-center card-tactile sm:p-8"
              aria-live="polite"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-50 text-amber-500">
                <Star className="h-11 w-11 fill-amber-400 text-amber-500" aria-hidden="true" />
              </div>

              <h2 className="mt-4 font-display text-3xl text-slate-900 sm:text-4xl">
                어제와 내일 완료!
              </h2>

              <p className="mt-2 text-base font-medium text-slate-600">
                5문제를 모두 맞혔어요
              </p>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-base font-bold text-amber-600">
                <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
                <span>별 1개를 받았어요</span>
              </div>

              <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-display text-xl text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap"
                >
                  <RotateCcw className="h-5 w-5 shrink-0" />
                  <span>다시 하기</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    clearAllTimers();
                    stopSpeaking();
                    onGoHome();
                  }}
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-display text-xl text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap"
                >
                  <Home className="h-5 w-5 shrink-0" />
                  <span>처음으로</span>
                </button>
              </div>
            </motion.section>
          ) : (
            currentPuzzle && (
              <motion.section
                key={`${roundKey}-${currentPuzzle.id}-${questionIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full min-h-0 w-full flex-col items-center justify-center gap-2.5 py-0.5 sm:gap-4"
              >
                {/* White Question Card: Time Strip + Illustration + Sentence */}
                <div className="flex w-full max-w-xl flex-col items-center justify-center gap-2.5 rounded-3xl border-2 border-slate-200 bg-white px-3.5 py-3 text-center card-tactile sm:gap-3.5 sm:px-6 sm:py-5">
                  {/* Connected 3-Cell Time Strip (non-interactive indicator) */}
                  <div
                    className="grid w-full grid-cols-3 divide-x divide-slate-200/90 overflow-hidden rounded-2xl bg-slate-100"
                    aria-label="시간 흐름"
                  >
                    {TIME_STRIP.map((cell) => {
                      const isHighlighted = isSolved && currentPuzzle.time === cell.key;
                      return (
                        <div
                          key={cell.key}
                          className={`flex items-center justify-center px-1.5 py-1.5 text-sm font-bold whitespace-nowrap transition-colors sm:py-2 sm:text-base ${
                            isHighlighted
                              ? 'bg-[var(--z-deep)] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {cell.label}
                        </div>
                      );
                    })}
                  </div>

                  <WordIllustration
                    wordId={currentPuzzle.wordId}
                    label={wordLabel}
                    className="reading-pic"
                  />

                  <p className="font-display text-xl leading-snug text-slate-900 sm:text-3xl sm:leading-relaxed">
                    {currentPuzzle.kind === 'verb' ? (
                      <>
                        {beforeBlank}
                        <span className="inline-flex items-baseline gap-0.5 whitespace-nowrap">
                          {blankBox}
                          <span>.</span>
                        </span>
                      </>
                    ) : (
                      <>
                        {blankBox}
                        {afterBlank}.
                      </>
                    )}
                  </p>
                </div>

                {/* Feedback Line */}
                <div
                  className="say flex min-h-[48px] flex-col items-center justify-center gap-0.5 text-center sm:min-h-[54px]"
                  aria-live="polite"
                >
                  {isSolved ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-600 sm:text-lg">
                        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{feedbackMsg}</span>
                      </span>
                      <p className="font-display text-base text-slate-900 sm:text-xl">
                        {SOLVED_EXPLANATION[currentPuzzle.time]}
                      </p>
                    </>
                  ) : feedbackMsg ? (
                    <span className="text-sm font-bold text-amber-700 sm:text-base">
                      {feedbackMsg}
                    </span>
                  ) : (
                    <span className="text-sm font-medium text-slate-500 sm:text-base">
                      {promptText}
                    </span>
                  )}
                </div>

                {/* 3 Choice Buttons: 1-col vertical on mobile (<640px), 3-col row on sm+ */}
                <div
                  className="grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3.5"
                  aria-label="알맞은 말 보기"
                >
                  {currentChoices.map((choice) => {
                    const isCorrectChoice = isSolved && choice === currentPuzzle.answer;
                    const isShaking = shakingChoice === choice;

                    return (
                      <motion.button
                        key={choice}
                        type="button"
                        disabled={isSolved}
                        whileTap={!isSolved ? { scale: 0.96 } : undefined}
                        animate={
                          isShaking
                            ? { x: [0, -7, 7, -5, 5, 0] }
                            : { x: 0 }
                        }
                        transition={{ duration: 0.36 }}
                        onClick={() => handleChoiceTap(choice)}
                        className={`flex min-h-[56px] items-center justify-center rounded-2xl border-2 px-3 py-2 font-display text-xl leading-none whitespace-nowrap transition-colors sm:min-h-[72px] sm:px-3 sm:text-2xl ${
                          isCorrectChoice
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : isShaking
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : isSolved
                            ? 'border-slate-200 bg-slate-50 text-slate-400 opacity-60'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-sky-400 hover:bg-sky-50/60 btn-tactile-slate'
                        }`}
                      >
                        {choice}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.section>
            )
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
