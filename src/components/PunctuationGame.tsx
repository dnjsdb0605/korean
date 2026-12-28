import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star } from 'lucide-react';
import {
  PUNCTUATION_PUZZLES,
  PunctuationMark,
  PunctuationPuzzle,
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

interface PunctuationGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

const QUESTIONS_PER_ROUND = 5;

const MARK_OPTIONS: { mark: PunctuationMark; name: string; explanation: string }[] = [
  { mark: '.', name: '마침표', explanation: '마침표: 설명하는 문장 끝에 써요' },
  { mark: '?', name: '물음표', explanation: '물음표: 묻는 문장 끝에 써요' },
  { mark: '!', name: '느낌표', explanation: '느낌표: 느낌을 나타내는 문장 끝에 써요' },
];

const MARK_INFO: Record<PunctuationMark, { name: string; explanation: string }> = {
  '.': { name: '마침표', explanation: '마침표: 설명하는 문장 끝에 써요' },
  '?': { name: '물음표', explanation: '물음표: 묻는 문장 끝에 써요' },
  '!': { name: '느낌표', explanation: '느낌표: 느낌을 나타내는 문장 끝에 써요' },
};

function pickRoundPuzzles(): PunctuationPuzzle[] {
  const requiredMarks: PunctuationMark[] = ['.', '?', '!'];
  const pool = shuffleFresh('punctuation', PUNCTUATION_PUZZLES, (puzzle) => puzzle.id);
  const guaranteed = requiredMarks.map((mark) => {
    return pool.filter((puzzle) => puzzle.mark === mark)[0];
  });
  const pickedIds = new Set(guaranteed.map((puzzle) => puzzle.id));
  const extras = pool.filter((puzzle) => !pickedIds.has(puzzle.id)).slice(0, QUESTIONS_PER_ROUND - guaranteed.length);

  return rememberRound('punctuation', shuffleArray([...guaranteed, ...extras]), (puzzle) => puzzle.id);
}

export function PunctuationGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: PunctuationGameProps) {
  const [roundPuzzles, setRoundPuzzles] = useState<PunctuationPuzzle[]>(() => pickRoundPuzzles());
  const [roundKey, setRoundKey] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [shakingMark, setShakingMark] = useState<PunctuationMark | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [isRoundComplete, setIsRoundComplete] = useState<boolean>(false);

  const speakTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  const currentPuzzle = roundPuzzles[questionIndex];

  const wordLabel = useMemo(() => {
    if (!currentPuzzle) return '';
    return getWordById(currentPuzzle.wordId)?.word ?? '';
  }, [currentPuzzle]);

  const { leadingText, lastWord } = useMemo(() => {
    if (!currentPuzzle) return { leadingText: '', lastWord: '' };
    const trimmed = currentPuzzle.sentence.trim();
    const lastSpaceIdx = trimmed.lastIndexOf(' ');
    if (lastSpaceIdx === -1) {
      return { leadingText: '', lastWord: trimmed };
    }
    return {
      leadingText: trimmed.slice(0, lastSpaceIdx),
      lastWord: trimmed.slice(lastSpaceIdx + 1),
    };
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

  // Reset per-question state and announce only the prompt (never read sentence or answer beforehand)
  useEffect(() => {
    if (isRoundComplete || !currentPuzzle) return;

    setIsSolved(false);
    setShakingMark(null);
    setFeedbackMsg('');

    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }

    if (!isAudioMuted) {
      speakTimerRef.current = window.setTimeout(() => {
        speakKorean('문장 끝에 어울리는 부호를 골라 보세요', {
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
    setShakingMark(null);
    setFeedbackMsg('');
    setIsRoundComplete(false);
  }, [clearAllTimers, isAudioMuted]);

  const handleChoiceTap = useCallback(
    (choiceMark: PunctuationMark) => {
      if (isSolved || isRoundComplete || !currentPuzzle) return;

      unlockAudio();

      if (choiceMark === currentPuzzle.mark) {
        setIsSolved(true);
        setShakingMark(null);
        setFeedbackMsg('정답이에요!');
        playCorrectSound(isAudioMuted);

        const markName = MARK_INFO[currentPuzzle.mark].name;
        const spokenResult = `${markName}. ${currentPuzzle.sentence}${currentPuzzle.mark}`;

        if (speakTimerRef.current !== null) {
          window.clearTimeout(speakTimerRef.current);
        }
        speakTimerRef.current = window.setTimeout(() => {
          speakKorean(spokenResult, {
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
        setShakingMark(choiceMark);
        setFeedbackMsg('문장을 소리 내어 읽어 볼까요?');

        if (shakeTimerRef.current !== null) {
          window.clearTimeout(shakeTimerRef.current);
        }
        shakeTimerRef.current = window.setTimeout(() => {
          setShakingMark((prev) => (prev === choiceMark ? null : prev));
          shakeTimerRef.current = null;
        }, 460);
      }
    },
    [currentPuzzle, isAudioMuted, isRoundComplete, isSolved, onComplete, questionIndex]
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-punctuation">
      {/* Compact Top Bar */}
      <PlayHeader
        title="문장 부호"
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
                문장 부호 완료!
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
                className="play flex h-full min-h-0 w-full flex-col items-center justify-center gap-5 py-1"
              >
                {/* Illustration & Sentence with Trailing Blank Box */}
                <div className="flex w-full max-w-xl flex-col items-center justify-center gap-3 rounded-3xl border-2 border-slate-200 bg-white px-4 py-4 text-center card-tactile sm:gap-4 sm:px-7 sm:py-6">
                  <WordIllustration
                    wordId={currentPuzzle.wordId}
                    label={wordLabel}
                    className="game-pic"
                  />

                  <p className="font-display text-2xl leading-relaxed text-slate-900 sm:text-3xl">
                    {leadingText && <span>{leadingText} </span>}
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <span>{lastWord}</span>
                      <span
                        aria-label={isSolved ? MARK_INFO[currentPuzzle.mark].name : '빈칸'}
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition-colors sm:h-12 sm:w-12 ${
                          isSolved
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                            : 'border-dashed border-blue-400 bg-blue-50/70'
                        }`}
                      >
                        {isSolved && (
                          <motion.span
                            initial={{ scale: 0.75, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                            className={
                              currentPuzzle.mark === '.'
                                ? 'font-sans text-5xl font-black leading-none -translate-y-2'
                                : 'font-display text-3xl leading-none sm:text-4xl'
                            }
                          >
                            {currentPuzzle.mark}
                          </motion.span>
                        )}
                      </span>
                    </span>
                  </p>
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
                      <p className="font-display text-base text-slate-900 sm:text-xl">
                        {MARK_INFO[currentPuzzle.mark].explanation}
                      </p>
                    </>
                  ) : feedbackMsg ? (
                    <span className="text-sm font-bold text-amber-700 sm:text-base">
                      {feedbackMsg}
                    </span>
                  ) : (
                    <span className="text-base font-medium text-slate-500">
                      문장 끝에 어울리는 부호를 골라 보세요
                    </span>
                  )}
                </div>

                {/* 3 Punctuation Mark Choice Buttons (Fixed Order: 마침표, 물음표, 느낌표) */}
                <div
                  className="grid w-full max-w-xl grid-cols-3 gap-2.5 sm:gap-3.5"
                  aria-label="문장 부호 보기"
                >
                  {MARK_OPTIONS.map((opt) => {
                    const isCorrectChoice = isSolved && opt.mark === currentPuzzle.mark;
                    const isShaking = shakingMark === opt.mark;

                    return (
                      <motion.button
                        key={opt.mark}
                        type="button"
                        aria-label={opt.name}
                        disabled={isSolved}
                        whileTap={!isSolved ? { scale: 0.95 } : undefined}
                        animate={
                          isShaking
                            ? { x: [0, -7, 7, -5, 5, 0] }
                            : { x: 0 }
                        }
                        transition={{ duration: 0.36 }}
                        onClick={() => handleChoiceTap(opt.mark)}
                        className={`flex min-h-[96px] flex-col items-center justify-center gap-1 rounded-2xl border-2 px-2 py-3 transition-colors whitespace-nowrap sm:min-h-[112px] sm:gap-1.5 sm:px-3 ${
                          isCorrectChoice
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : isShaking
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : isSolved
                            ? 'border-slate-200 bg-slate-50 text-slate-400 opacity-60'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-blue-400 hover:bg-blue-50/60 btn-tactile-slate'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-12 items-center justify-center sm:h-14"
                        >
                          <span
                            className={
                              opt.mark === '.'
                                ? 'font-sans text-[64px] font-black leading-none -translate-y-2.5'
                                : 'font-display text-5xl leading-none'
                            }
                          >
                            {opt.mark}
                          </span>
                        </span>
                        <span className="text-base font-bold leading-tight sm:text-lg">
                          {opt.name}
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
