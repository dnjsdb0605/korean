import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Home,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  getWordById,
  shuffleArray,
  SPELLING_PUZZLES,
  SpellingPuzzle,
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
import { WordIllustration } from './WordIllustration';

interface SpellingGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

const QUESTIONS_PER_ROUND = 5;

function pickRoundPuzzles(): SpellingPuzzle[] {
  return shuffleArray(SPELLING_PUZZLES).slice(0, QUESTIONS_PER_ROUND);
}

export function SpellingGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: SpellingGameProps) {
  const [roundPuzzles, setRoundPuzzles] = useState<SpellingPuzzle[]>(() => pickRoundPuzzles());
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
    () => (currentPuzzle ? shuffleArray([currentPuzzle.answer, currentPuzzle.wrong]) : []),
    [currentPuzzle, roundKey, questionIndex]
  );

  const wordLabel = useMemo(() => {
    if (!currentPuzzle) return '';
    return getWordById(currentPuzzle.wordId)?.word ?? '';
  }, [currentPuzzle]);

  const sentenceParts = useMemo(() => {
    if (!currentPuzzle) return ['', ''];
    const parts = currentPuzzle.sentence.split('___');
    return [parts[0] ?? '', parts[1] ?? ''];
  }, [currentPuzzle]);

  const completedSentence = useMemo(() => {
    if (!currentPuzzle) return '';
    return currentPuzzle.sentence.replace('___', currentPuzzle.answer);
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

  // Reset per-question state and announce prompt when a new question appears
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
        speakKorean('바르게 쓴 낱말을 골라 보세요', {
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

  const handleListenSentence = useCallback(() => {
    if (!completedSentence) return;
    unlockAudio();
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    speakKorean(completedSentence, {
      muted: isAudioMuted,
      rate: 0.84,
    });
  }, [completedSentence, isAudioMuted]);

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

      if (choice === currentPuzzle.answer) {
        setIsSolved(true);
        setShakingChoice(null);
        setFeedbackMsg('정답이에요!');
        playCorrectSound(isAudioMuted);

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
        }, 3000);
      } else {
        playWrongSound(isAudioMuted);
        setShakingChoice(choice);
        setFeedbackMsg('소리 나는 대로 쓴 글자예요. 받침을 살려 볼까요?');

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
      completedSentence,
      currentPuzzle,
      isAudioMuted,
      isRoundComplete,
      isSolved,
      onComplete,
      questionIndex,
    ]
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FBFBF8]">
      {/* Compact Top Bar */}
      <header className="mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 px-3 py-2.5 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={() => {
            clearAllTimers();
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
          <h1 className="font-display text-xl leading-tight text-slate-900 whitespace-nowrap sm:text-2xl">
            바르게 쓰기
          </h1>
          <div
            className="mt-0.5 flex items-center gap-1.5"
            aria-label={`진행 ${Math.min(questionIndex + 1, QUESTIONS_PER_ROUND)} / ${QUESTIONS_PER_ROUND}`}
          >
            {Array.from({ length: QUESTIONS_PER_ROUND }).map((_, idx) => {
              const isCompleted = isRoundComplete || idx < questionIndex;
              const isCurrent = !isRoundComplete && idx === questionIndex;
              return (
                <Star
                  key={idx}
                  className={`h-4 w-4 transition-colors ${
                    isCompleted
                      ? 'fill-amber-400 text-amber-500'
                      : isCurrent
                      ? 'fill-rose-100 text-rose-600'
                      : 'fill-slate-100 text-slate-300'
                  }`}
                  aria-hidden="true"
                />
              );
            })}
            <span className="ml-1 text-xs font-bold text-slate-500 tabular-nums sm:text-sm">
              {isRoundComplete ? QUESTIONS_PER_ROUND : questionIndex + 1}/{QUESTIONS_PER_ROUND}
            </span>
          </div>
        </div>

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
      </header>

      {/* Main Single-Viewport Stage */}
      <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center overflow-hidden px-4 py-3 sm:px-6 sm:py-5">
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
                바르게 쓰기 완료!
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
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-display text-xl text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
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
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-display text-xl text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Home className="h-5 w-5 shrink-0" />
                  <span>처음으로</span>
                </button>
              </div>
            </motion.section>
          ) : (
            currentPuzzle && (
              <motion.section
                key={`${roundKey}-${currentPuzzle.wordId}-${questionIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full min-h-0 w-full flex-col items-center justify-between gap-2.5 py-1 sm:justify-center sm:gap-5"
              >
                {/* Illustration, Fill-in-the-Blank Sentence & Listen Button Card */}
                <div className="flex w-full max-w-lg flex-col items-center justify-center gap-2.5 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3.5 text-center card-tactile sm:gap-4 sm:px-7 sm:py-5">
                  <WordIllustration
                    wordId={currentPuzzle.wordId}
                    label={wordLabel}
                    className="h-24 w-24 sm:h-32 sm:w-32"
                  />

                  <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 font-display text-2xl leading-snug text-slate-900 sm:text-3xl">
                    {sentenceParts[0] && <span>{sentenceParts[0]}</span>}
                    <span
                      className={`inline-flex min-w-[82px] items-center justify-center rounded-xl border-2 px-3 py-1 transition-colors sm:min-w-[100px] ${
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
                          {currentPuzzle.answer}
                        </motion.span>
                      ) : (
                        <span aria-label="빈칸">?</span>
                      )}
                    </span>
                    {sentenceParts[1] && <span>{sentenceParts[1]}</span>}
                  </p>

                  <button
                    type="button"
                    onClick={handleListenSentence}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-base"
                  >
                    <Volume2 className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                    <span>문장 듣기</span>
                  </button>
                </div>

                {/* Feedback Line */}
                <div
                  className="flex min-h-[54px] flex-col items-center justify-center gap-0.5 text-center"
                  aria-live="polite"
                >
                  {isSolved ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-600 sm:text-lg">
                        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{feedbackMsg}</span>
                      </span>
                      <p className="text-sm font-bold text-slate-700 sm:text-base">
                        소리: [{currentPuzzle.wrong}] → 글자:{' '}
                        <span className="text-emerald-700">{currentPuzzle.answer}</span>
                      </p>
                    </>
                  ) : feedbackMsg ? (
                    <span className="text-sm font-bold text-amber-700 sm:text-base">
                      {feedbackMsg}
                    </span>
                  ) : (
                    <span className="text-sm font-medium text-slate-500">
                      바르게 쓴 낱말을 골라 보세요
                    </span>
                  )}
                </div>

                {/* 2 Word Choice Cards */}
                <div
                  className="grid w-full max-w-lg grid-cols-2 gap-3 sm:gap-4"
                  aria-label="바르게 쓴 낱말 보기"
                >
                  {choices.map((choice) => {
                    const isCorrectChoice = isSolved && choice === currentPuzzle.answer;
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
                        className={`flex min-h-[72px] items-center justify-center rounded-2xl border-2 px-4 py-4 font-display text-3xl transition-colors whitespace-nowrap sm:min-h-[88px] sm:text-4xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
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
