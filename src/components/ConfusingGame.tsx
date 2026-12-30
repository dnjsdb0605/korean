import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star } from 'lucide-react';
import { ConfusingPuzzle, pickConfusingRound } from '../data/confusing';
import { shuffleArray } from '../data/hangulData';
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

interface ConfusingGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

interface RoundConfusingQuestion {
  puzzle: ConfusingPuzzle;
  shuffledChoices: string[];
}

const QUESTIONS_PER_ROUND = 5;
const PROMPT_TEXT = '빈칸에 맞는 말을 골라 보세요';

function pickRoundQuestions(): RoundConfusingQuestion[] {
  return pickConfusingRound(QUESTIONS_PER_ROUND).map((puzzle) => ({
    puzzle,
    shuffledChoices: shuffleArray([puzzle.answer, puzzle.wrong]),
  }));
}

export function ConfusingGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: ConfusingGameProps) {
  const [roundQuestions, setRoundQuestions] = useState<RoundConfusingQuestion[]>(() =>
    pickRoundQuestions()
  );
  const [roundKey, setRoundKey] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [revealedChoices, setRevealedChoices] = useState<string[]>([]);
  const [shakingChoice, setShakingChoice] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [isRoundComplete, setIsRoundComplete] = useState<boolean>(false);

  const speakTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const isMutedRef = useRef<boolean>(isAudioMuted);

  useEffect(() => {
    isMutedRef.current = isAudioMuted;
  }, [isAudioMuted]);

  const currentQuestion = roundQuestions[questionIndex];
  const currentPuzzle = currentQuestion?.puzzle;
  const currentChoices = currentQuestion?.shuffledChoices ?? [];

  const { beforeBlank, afterBlank } = useMemo(() => {
    if (!currentPuzzle) return { beforeBlank: '', afterBlank: '' };
    const [before = '', after = ''] = currentPuzzle.sentence.split('___');
    return { beforeBlank: before, afterBlank: after };
  }, [currentPuzzle]);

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

  // 새 문제가 나오면 안내 문구만 소리로 읽어 줘요 (문장이나 답은 먼저 읽지 않아요)
  useEffect(() => {
    if (isRoundComplete || !currentPuzzle) return;

    setIsSolved(false);
    setRevealedChoices([]);
    setShakingChoice(null);
    setFeedbackMsg('');

    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }

    if (!isMutedRef.current) {
      speakTimerRef.current = window.setTimeout(() => {
        speakKorean(PROMPT_TEXT, {
          muted: isMutedRef.current,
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
  }, [currentPuzzle, isRoundComplete, questionIndex, roundKey]);

  const handleRestart = useCallback(() => {
    unlockAudio();
    stopSpeaking();
    clearAllTimers();
    playPopSound(isAudioMuted);
    setRoundQuestions(pickRoundQuestions());
    setRoundKey((prev) => prev + 1);
    setQuestionIndex(0);
    setIsSolved(false);
    setRevealedChoices([]);
    setShakingChoice(null);
    setFeedbackMsg('');
    setIsRoundComplete(false);
  }, [clearAllTimers, isAudioMuted]);

  const handleChoiceTap = useCallback(
    (choice: string) => {
      if (isSolved || isRoundComplete || !currentPuzzle) return;

      unlockAudio();
      setRevealedChoices((prev) => (prev.includes(choice) ? prev : [...prev, choice]));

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
            muted: isMutedRef.current,
            rate: 0.84,
          });
          speakTimerRef.current = null;
        }, 260);

        advanceTimerRef.current = window.setTimeout(() => {
          if (questionIndex + 1 >= QUESTIONS_PER_ROUND) {
            setIsRoundComplete(true);
            onComplete();
            playFanfareSound(isMutedRef.current);
          } else {
            setQuestionIndex((prev) => prev + 1);
          }
          advanceTimerRef.current = null;
        }, 4500);
      } else {
        playWrongSound(isAudioMuted);
        setShakingChoice(choice);
        setFeedbackMsg('뜻을 읽고 다시 골라 보세요');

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
      className={`inline-flex h-[38px] min-w-[82px] items-center justify-center rounded-xl border-2 px-2.5 align-middle transition-colors sm:h-[46px] sm:min-w-[116px] sm:px-3 ${
        isSolved
          ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
          : 'border-dashed border-slate-500 bg-slate-50'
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
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-confusing">
      {/* Compact Top Bar */}
      <PlayHeader
        title="헷갈리는 말"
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
                헷갈리는 말 완료!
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
                className="play flex h-full min-h-0 w-full flex-col items-center justify-center gap-2.5 py-0.5 sm:gap-4"
              >
                {/* White Question Card: WordIllustration + Sentence */}
                <div className="flex w-full max-w-xl flex-col items-center justify-center gap-2.5 rounded-3xl border-2 border-slate-200 bg-white px-3.5 py-3.5 text-center card-tactile sm:gap-3.5 sm:px-6 sm:py-5">
                  <WordIllustration
                    wordId={currentPuzzle.wordId}
                    label={currentPuzzle.label}
                    className="game-pic"
                  />

                  <p className="font-display text-xl leading-snug text-slate-900 sm:text-3xl sm:leading-relaxed">
                    {afterBlank ? (
                      <>
                        {beforeBlank}
                        {blankBox}
                        {afterBlank}.
                      </>
                    ) : (
                      <>
                        {beforeBlank}
                        <span className="whitespace-nowrap">
                          {blankBox}
                          <span>.</span>
                        </span>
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
                    <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-600 sm:text-lg">
                      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{feedbackMsg}</span>
                    </span>
                  ) : feedbackMsg ? (
                    <span className="text-sm font-bold text-amber-700 sm:text-base">
                      {feedbackMsg}
                    </span>
                  ) : (
                    <span className="text-sm font-medium text-slate-500 sm:text-base">
                      {PROMPT_TEXT}
                    </span>
                  )}
                </div>

                {/* 2 Choice Buttons: Always side-by-side (even on mobile), fixed min-height >= 112px */}
                <div
                  className="grid w-full max-w-xl grid-cols-2 gap-2.5 sm:gap-4"
                  aria-label="헷갈리는 말 보기"
                >
                  {currentChoices.map((choice) => {
                    const isAnswer = choice === currentPuzzle.answer;
                    const isCorrectChoice = isSolved && isAnswer;
                    const isShaking = shakingChoice === choice;
                    const showWhen = isSolved || revealedChoices.includes(choice);
                    const whenText = isAnswer
                      ? currentPuzzle.answerWhen
                      : currentPuzzle.wrongWhen;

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
                        className={`flex min-h-[112px] flex-col items-center justify-center gap-1.5 rounded-2xl border-2 px-2.5 py-3 text-center transition-colors sm:min-h-[124px] sm:px-4 ${
                          isCorrectChoice
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : isShaking
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : isSolved
                            ? 'border-slate-200 bg-slate-50 text-slate-700'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50/80 btn-tactile-slate'
                        }`}
                      >
                        <span
                          className={`font-display text-2xl leading-tight whitespace-nowrap transition-transform duration-200 sm:text-3xl ${
                            showWhen ? '' : 'translate-y-[25px]'
                          }`}
                        >
                          {choice}
                        </span>
                        <span
                          aria-hidden={!showWhen}
                          className={`flex min-h-[44px] items-center justify-center text-base font-medium leading-snug text-balance break-keep transition-opacity ${
                            showWhen
                              ? isCorrectChoice
                                ? 'text-emerald-700 opacity-100'
                                : 'text-slate-600 opacity-100'
                              : 'invisible opacity-0'
                          }`}
                        >
                          {whenText}
                        </span>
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
