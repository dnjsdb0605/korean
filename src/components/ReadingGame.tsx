import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star, Volume2 } from 'lucide-react';
import {
  READING_PUZZLES,
  ReadingKind,
  ReadingPuzzle,
  getWordById,
  rememberRound,
  shuffleArray,
  shuffleFresh,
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

interface ReadingGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

const QUESTIONS_PER_ROUND = 5;

function pickRoundPuzzles(): ReadingPuzzle[] {
  const requiredKinds: ReadingKind[] = ['누가', '언제', '어디', '무엇', '왜'];
  const pool = shuffleFresh('reading', READING_PUZZLES, (puzzle) => puzzle.id);
  const guaranteed = requiredKinds.map((kind) => {
    return pool.filter((puzzle) => puzzle.kind === kind)[0];
  });
  const pickedIds = new Set(guaranteed.map((puzzle) => puzzle.id));
  const extras = pool.filter((puzzle) => !pickedIds.has(puzzle.id)).slice(0, QUESTIONS_PER_ROUND - guaranteed.length);

  return rememberRound('reading', shuffleArray([...guaranteed, ...extras]), (puzzle) => puzzle.id);
}

export function ReadingGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: ReadingGameProps) {
  const [roundPuzzles, setRoundPuzzles] = useState<ReadingPuzzle[]>(() => pickRoundPuzzles());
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

  const wordLabel = useMemo(() => {
    if (!currentPuzzle) return '';
    return getWordById(currentPuzzle.wordId)?.word ?? '';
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

  // Reset per-question state and announce only the prompt when a new question appears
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
        speakKorean('글을 읽고 물음에 답해 보세요', {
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

  const handleListenPassage = useCallback(() => {
    if (!currentPuzzle) return;
    unlockAudio();
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    const fullText = `${currentPuzzle.sentences.join(' ')} ${currentPuzzle.question}`;
    speakKorean(fullText, {
      muted: isAudioMuted,
      rate: 0.84,
    });
  }, [currentPuzzle, isAudioMuted]);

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

        const clueSentence = currentPuzzle.sentences[currentPuzzle.clue] ?? '';

        if (speakTimerRef.current !== null) {
          window.clearTimeout(speakTimerRef.current);
        }
        speakTimerRef.current = window.setTimeout(() => {
          if (clueSentence) {
            speakKorean(clueSentence, {
              muted: isAudioMuted,
              rate: 0.84,
            });
          }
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
        }, 3800);
      } else {
        playWrongSound(isAudioMuted);
        setShakingChoice(choice);
        setFeedbackMsg('글을 다시 읽어 볼까요?');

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

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-reading">
      {/* Compact Top Bar */}
      <PlayHeader
        title="짧은 글 읽기"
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

      {/* Main Stage (fits 360x600 without scrolling; scrolls vertically on shorter screens) */}
      <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 overflow-y-auto px-3 py-2 sm:px-6 sm:py-4">
        <div className="my-auto flex w-full flex-col items-center">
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
                  짧은 글 읽기 완료!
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
                  className="play flex w-full flex-col items-center justify-center gap-2.5 sm:gap-4"
                >
                  {/* Passage & Question White Card */}
                  <div className="flex w-full max-w-xl flex-col gap-2 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 card-tactile sm:gap-3 sm:px-6 sm:py-4">
                    {/* Top Row: Illustration + Listen Button */}
                    <div className="flex w-full items-center justify-between gap-3">
                      <WordIllustration
                        wordId={currentPuzzle.wordId}
                        label={wordLabel}
                        className="reading-pic shrink-0"
                      />

                      <button
                        type="button"
                        onClick={handleListenPassage}
                        className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap sm:text-base"
                      >
                        <Volume2 className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                        <span>글 듣기</span>
                      </button>
                    </div>

                    {/* 3-Sentence Passage (body font, left-aligned, keep-all) */}
                    <div className="w-full space-y-1 text-left font-sans text-lg font-medium leading-relaxed text-slate-900 break-keep sm:space-y-1.5 sm:text-2xl">
                      {currentPuzzle.sentences.map((sentence, idx) => {
                        const isClueHighlighted = isSolved && idx === currentPuzzle.clue;
                        return (
                          <p key={idx}>
                            <span
                              className={`rounded-md px-1 py-0.5 box-decoration-clone transition-colors ${
                                isClueHighlighted ? 'bg-yellow-200' : 'bg-transparent'
                              }`}
                            >
                              {sentence}
                            </span>
                          </p>
                        );
                      })}
                    </div>

                    <hr className="h-px w-full border-0 bg-slate-200" />

                    {/* Comprehension Question */}
                    <p className="w-full px-1 text-left font-display text-xl leading-snug text-slate-900 break-keep sm:text-2xl">
                      {currentPuzzle.question}
                    </p>
                  </div>

                  {/* Feedback Line */}
                  <div
                    className="say flex min-h-[46px] flex-col items-center justify-center gap-0.5 text-center sm:min-h-[54px]"
                    aria-live="polite"
                  >
                    {isSolved ? (
                      <>
                        <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-600 sm:text-lg">
                          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                          <span>{feedbackMsg}</span>
                        </span>
                        <p className="font-display text-base text-slate-900 sm:text-xl">
                          글에서 답을 찾았어요
                        </p>
                      </>
                    ) : feedbackMsg ? (
                      <span className="text-sm font-bold text-amber-700 sm:text-base">
                        {feedbackMsg}
                      </span>
                    ) : (
                      <span className="text-base font-medium text-slate-500">
                        글을 읽고 물음에 답해 보세요
                      </span>
                    )}
                  </div>

                  {/* 3 Shuffled Choice Buttons */}
                  <div
                    className="grid w-full max-w-xl grid-cols-3 gap-2 sm:gap-3.5"
                    aria-label="정답 보기"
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
                          className={`flex min-h-[64px] items-center justify-center rounded-2xl border-2 px-2 py-2.5 text-center font-display text-lg leading-snug break-keep transition-colors sm:min-h-[76px] sm:px-3 sm:py-3 sm:text-2xl ${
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
        </div>
      </main>
    </div>
  );
}
