import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star } from 'lucide-react';
import {
  OPPOSITE_PUZZLES,
  OppositePuzzle,
  pickFresh,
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
import { OppositeIllustration } from './OppositeIllustration';

interface OppositeGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

const QUESTIONS_PER_ROUND = 5;

function pickRoundPuzzles(): OppositePuzzle[] {
  return pickFresh('opposite', OPPOSITE_PUZZLES, (puzzle) => puzzle.id, QUESTIONS_PER_ROUND);
}

export function OppositeGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: OppositeGameProps) {
  const [roundPuzzles, setRoundPuzzles] = useState<OppositePuzzle[]>(() => pickRoundPuzzles());
  const [roundKey, setRoundKey] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [shakingChoice, setShakingChoice] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [isRoundComplete, setIsRoundComplete] = useState<boolean>(false);

  const speakTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  const currentPuzzle = roundPuzzles[questionIndex];

  const choices = useMemo(
    () => (currentPuzzle ? shuffleArray(currentPuzzle.choices) : []),
    [currentPuzzle, roundKey, questionIndex]
  );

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

  // Reset per-question state and announce prompt without spoiling the answer
  useEffect(() => {
    if (isRoundComplete || !currentPuzzle) return;

    setIsSolved(false);
    setShakingChoice(null);
    setFeedbackMsg('');

    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }

    if (!isAudioMuted) {
      speakTimerRef.current = window.setTimeout(() => {
        speakKorean('알맞은 반대말을 골라 보세요', {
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
    setRoundPuzzles(pickRoundPuzzles());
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

      if (choice === currentPuzzle.right) {
        setIsSolved(true);
        setShakingChoice(null);
        setFeedbackMsg('정답이에요!');
        playCorrectSound(isAudioMuted);

        if (speakTimerRef.current !== null) {
          window.clearTimeout(speakTimerRef.current);
        }
        speakTimerRef.current = window.setTimeout(() => {
          speakKorean(`${currentPuzzle.left}, ${currentPuzzle.right}`, {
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
        }, 2400);
      } else {
        playWrongSound(isAudioMuted);
        setShakingChoice(choice);
        setFeedbackMsg('두 그림을 다시 견주어 볼까요?');

        if (shakeTimerRef.current !== null) {
          window.clearTimeout(shakeTimerRef.current);
        }
        shakeTimerRef.current = window.setTimeout(() => {
          setShakingChoice((prev) => (prev === choice ? null : prev));
          shakeTimerRef.current = null;
        }, 460);
      }
    },
    [
      currentPuzzle,
      isAudioMuted,
      isRoundComplete,
      isSolved,
      onComplete,
      questionIndex,
    ]
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-opposite">
      {/* Compact Top Bar */}
      <PlayHeader
        title="반대말 짝"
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
      <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center overflow-hidden px-3 py-3 sm:px-6 sm:py-5">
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
                반대말 짝 완료!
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
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-display text-xl text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap "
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
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-display text-xl text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap "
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
                className="play flex h-full min-h-0 w-full flex-col items-center justify-center gap-5 py-1"
              >
                {/* Side-by-Side Opposite Picture Pair Card */}
                <div className="grid w-full max-w-xl grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-3xl border-2 border-slate-200 bg-white px-3 py-4 text-center card-tactile sm:gap-4 sm:px-6 sm:py-6">
                  {/* Left Picture + Given Word */}
                  <div className="flex flex-col items-center gap-2.5 sm:gap-3">
                    <OppositeIllustration
                      id={currentPuzzle.id}
                      side="left"
                      className="h-32 w-32 sm:h-36 sm:w-36"
                    />
                    <span className="inline-flex min-h-[44px] min-w-[78px] items-center justify-center rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1 font-display text-2xl text-slate-900 whitespace-nowrap sm:min-h-[52px] sm:min-w-[104px] sm:text-3xl">
                      {currentPuzzle.left}
                    </span>
                  </div>

                  {/* Opposite Divider Arrow */}
                  <span
                    className="font-display text-2xl text-slate-400 select-none sm:text-3xl"
                    aria-hidden="true"
                  >
                    ↔
                  </span>

                  {/* Right Picture + Blank Box */}
                  <div className="flex flex-col items-center gap-2.5 sm:gap-3">
                    <OppositeIllustration
                      id={currentPuzzle.id}
                      side="right"
                      className="h-32 w-32 sm:h-36 sm:w-36"
                    />
                    <span
                      className={`inline-flex min-h-[44px] min-w-[78px] items-center justify-center rounded-xl border-2 px-3 py-1 font-display text-2xl transition-colors whitespace-nowrap sm:min-h-[52px] sm:min-w-[104px] sm:text-3xl ${
                        isSolved
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                          : 'border-dashed border-blue-400 bg-blue-50/70 text-blue-400'
                      }`}
                    >
                      {isSolved ? (
                        <motion.span
                          initial={{ scale: 0.75, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        >
                          {currentPuzzle.right}
                        </motion.span>
                      ) : (
                        <span aria-label="빈칸">?</span>
                      )}
                    </span>
                  </div>
                </div>

                {/* Feedback Line */}
                <div
                  className="say flex min-h-[54px] flex-col items-center justify-center gap-0.5 text-center"
                  aria-live="polite"
                >
                  {isSolved ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-600 sm:text-lg">
                        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{feedbackMsg}</span>
                      </span>
                      <p className="font-display text-xl text-slate-900 sm:text-2xl">
                        {currentPuzzle.left} ↔{' '}
                        <span className="text-emerald-700">{currentPuzzle.right}</span>
                      </p>
                    </>
                  ) : feedbackMsg ? (
                    <span className="text-sm font-bold text-amber-700 sm:text-base">
                      {feedbackMsg}
                    </span>
                  ) : (
                    <span className="text-base font-medium text-slate-500">
                      오른쪽 그림에 알맞은 반대말을 골라 보세요
                    </span>
                  )}
                </div>

                {/* 3 Opposite Word Choice Cards */}
                <div
                  className="grid w-full max-w-xl grid-cols-3 gap-2 sm:gap-3.5"
                  aria-label="반대말 보기"
                >
                  {choices.map((choice) => {
                    const isCorrectChoice = isSolved && choice === currentPuzzle.right;
                    const isShaking = shakingChoice === choice;

                    return (
                      <motion.button
                        key={choice}
                        type="button"
                        disabled={isSolved}
                        whileTap={!isSolved ? { scale: 0.95 } : undefined}
                        animate={
                          isShaking
                            ? { x: [0, -7, 7, -5, 5, 0] }
                            : { x: 0 }
                        }
                        transition={{ duration: 0.36 }}
                        onClick={() => handleChoiceTap(choice)}
                        className={`flex min-h-[66px] items-center justify-center rounded-2xl border-2 px-2 py-3 font-display text-2xl transition-colors whitespace-nowrap sm:min-h-[80px] sm:px-4 sm:text-3xl  ${
                          isCorrectChoice
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : isShaking
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : isSolved
                            ? 'border-slate-200 bg-slate-50 text-slate-400 opacity-60'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-blue-400 hover:bg-blue-50/60 btn-tactile-slate'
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
