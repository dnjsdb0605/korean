import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star, Volume2 } from 'lucide-react';
import {
  getWordById,
  SENTENCE_PUZZLES,
  SentencePuzzle,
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
import { WordIllustration } from './WordIllustration';

interface SentenceGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

interface PartTile {
  id: string;
  text: string;
}

const QUESTIONS_PER_ROUND = 5;

function pickRoundPuzzles(): SentencePuzzle[] {
  return pickFresh('sentence', SENTENCE_PUZZLES, (puzzle) => puzzle.wordId, QUESTIONS_PER_ROUND);
}

function buildShuffledTiles(puzzle: SentencePuzzle): PartTile[] {
  const baseTiles: PartTile[] = puzzle.parts.map((text, idx) => ({
    id: `${puzzle.wordId}-${idx}`,
    text,
  }));

  if (baseTiles.length <= 1) return baseTiles;

  let candidate = shuffleArray(baseTiles);
  let attempts = 0;
  while (
    candidate.every((tile, idx) => tile.text === puzzle.parts[idx]) &&
    attempts < 12
  ) {
    candidate = shuffleArray(baseTiles);
    attempts += 1;
  }

  // Guarantee order never matches the answer even on an unlucky shuffle streak
  if (candidate.every((tile, idx) => tile.text === puzzle.parts[idx])) {
    [candidate[0], candidate[1]] = [candidate[1], candidate[0]];
  }

  return candidate;
}

function getBlockFontSize(text: string): string {
  if (text.length >= 7) return 'text-base sm:text-xl';
  if (text.length >= 5) return 'text-lg sm:text-2xl';
  return 'text-xl sm:text-2xl';
}

export function SentenceGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: SentenceGameProps) {
  const [roundPuzzles, setRoundPuzzles] = useState<SentencePuzzle[]>(() => pickRoundPuzzles());
  const [roundKey, setRoundKey] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [filledCount, setFilledCount] = useState<number>(0);
  const [usedTileIds, setUsedTileIds] = useState<string[]>([]);
  const [shakingTileId, setShakingTileId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [isRoundComplete, setIsRoundComplete] = useState<boolean>(false);

  const speakTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  const currentPuzzle = roundPuzzles[questionIndex];

  const tiles = useMemo(
    () => (currentPuzzle ? buildShuffledTiles(currentPuzzle) : []),
    [currentPuzzle, roundKey]
  );

  const wordLabel = useMemo(() => {
    if (!currentPuzzle) return '';
    return getWordById(currentPuzzle.wordId)?.word ?? '';
  }, [currentPuzzle]);

  const fullSentence = useMemo(
    () => (currentPuzzle ? currentPuzzle.parts.join(' ') : ''),
    [currentPuzzle]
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

  // Reset per-question interaction state whenever the question changes
  useEffect(() => {
    if (isRoundComplete || !currentPuzzle) return;

    setFilledCount(0);
    setUsedTileIds([]);
    setShakingTileId(null);
    setFeedbackMsg('');
    setIsSolved(false);

    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }

    if (!isAudioMuted) {
      speakTimerRef.current = window.setTimeout(() => {
        speakKorean('그림을 보고 문장을 만들어 보세요', {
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
    if (!fullSentence) return;
    unlockAudio();
    playPopSound(isAudioMuted);
    speakKorean(fullSentence, { muted: isAudioMuted, rate: 0.84 });
  }, [fullSentence, isAudioMuted]);

  const handleRestart = useCallback(() => {
    unlockAudio();
    stopSpeaking();
    clearAllTimers();
    playPopSound(isAudioMuted);
    setRoundPuzzles(pickRoundPuzzles());
    setRoundKey((prev) => prev + 1);
    setQuestionIndex(0);
    setFilledCount(0);
    setUsedTileIds([]);
    setShakingTileId(null);
    setFeedbackMsg('');
    setIsSolved(false);
    setIsRoundComplete(false);
  }, [clearAllTimers, isAudioMuted]);

  const handleTileTap = useCallback(
    (tile: PartTile) => {
      if (isSolved || isRoundComplete || !currentPuzzle) return;
      if (usedTileIds.includes(tile.id)) return;

      unlockAudio();

      const expectedText = currentPuzzle.parts[filledCount];
      if (tile.text === expectedText) {
        const nextFilledCount = filledCount + 1;
        setUsedTileIds((prev) => [...prev, tile.id]);
        setFilledCount(nextFilledCount);
        setShakingTileId(null);
        setFeedbackMsg('');

        if (nextFilledCount >= currentPuzzle.parts.length) {
          setIsSolved(true);
          setFeedbackMsg('정답이에요!');
          playCorrectSound(isAudioMuted);

          if (speakTimerRef.current !== null) {
            window.clearTimeout(speakTimerRef.current);
          }
          speakTimerRef.current = window.setTimeout(() => {
            speakKorean(`${tile.text} ${fullSentence}`, {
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
          }, 2600);
        } else {
          playPopSound(isAudioMuted);
          speakKorean(tile.text, { muted: isAudioMuted, rate: 0.88 });
        }
      } else {
        playWrongSound(isAudioMuted);
        speakKorean(tile.text, { muted: isAudioMuted, rate: 0.88 });
        setShakingTileId(tile.id);
        setFeedbackMsg('어떤 말이 먼저 올까요?');

        if (shakeTimerRef.current !== null) {
          window.clearTimeout(shakeTimerRef.current);
        }
        shakeTimerRef.current = window.setTimeout(() => {
          setShakingTileId((prev) => (prev === tile.id ? null : prev));
          shakeTimerRef.current = null;
        }, 460);
      }
    },
    [
      currentPuzzle,
      filledCount,
      fullSentence,
      isAudioMuted,
      isRoundComplete,
      isSolved,
      onComplete,
      questionIndex,
      usedTileIds,
    ]
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-sentence">
      {/* Compact Top Bar */}
      <PlayHeader
        title="문장 만들기"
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
                문장 만들기 완료!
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
                key={`${roundKey}-${currentPuzzle.wordId}-${questionIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="play flex h-full min-h-0 w-full flex-col items-center justify-center gap-5 py-1 sm:gap-5"
              >
                {/* Illustration & Listen Helper Card */}
                <div className="flex w-full max-w-xl flex-col items-center justify-center gap-2.5 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3.5 text-center card-tactile sm:gap-3.5 sm:px-6 sm:py-5">
                  <WordIllustration
                    wordId={currentPuzzle.wordId}
                    label={wordLabel}
                    className="game-pic"
                  />

                  <button
                    type="button"
                    onClick={handleListenSentence}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-2 text-sm font-bold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-100/80 whitespace-nowrap  sm:text-base"
                    aria-label="완성 문장 듣기"
                  >
                    <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>문장 듣기</span>
                  </button>
                </div>

                {/* Middle Zone: Sequential Blank Sentence Slots + Feedback */}
                <div className="flex w-full max-w-2xl flex-col items-center gap-2">
                  <div
                    className="flex w-full flex-wrap items-center justify-center gap-2 sm:gap-2.5"
                    aria-label={`문장 빈칸 ${currentPuzzle.parts.length}개 중 ${filledCount}개 채움`}
                  >
                    {currentPuzzle.parts.map((part, idx) => {
                      const isFilled = idx < filledCount;
                      const isNext = !isSolved && idx === filledCount;
                      const textSizeClass = getBlockFontSize(part);

                      return (
                        <div
                          key={`${questionIndex}-slot-${idx}`}
                          className={`flex min-h-[50px] min-w-[74px] items-center justify-center rounded-2xl border-2 px-3 py-2 font-display whitespace-nowrap transition-colors sm:min-h-[58px] sm:min-w-[92px] sm:px-4 ${textSizeClass} ${
                            isSolved
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                              : isFilled
                              ? 'border-blue-400 bg-blue-50 text-blue-800'
                              : isNext
                              ? 'border-dashed border-blue-500 bg-white text-blue-400 ring-4 ring-blue-100'
                              : 'border-dashed border-slate-300 bg-slate-50 text-slate-300'
                          }`}
                        >
                          {isFilled ? (
                            <motion.span
                              initial={{ scale: 0.72, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                              className="whitespace-nowrap"
                            >
                              {part}
                            </motion.span>
                          ) : (
                            <span aria-hidden="true" className="text-lg sm:text-xl">
                              {idx + 1}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div
                    className="say flex min-h-[26px] items-center justify-center gap-1.5 text-center text-sm font-bold sm:text-base"
                    aria-live="polite"
                  >
                    {isSolved ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-600">
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        <span>{feedbackMsg}</span>
                      </span>
                    ) : feedbackMsg ? (
                      <span className="text-amber-600">{feedbackMsg}</span>
                    ) : (
                      <span className="font-medium text-slate-500">
                        그림을 보고 문장을 만들어 보세요
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Zone: Shuffled Phrase Blocks */}
                <div
                  className="flex w-full max-w-2xl flex-wrap items-center justify-center gap-2.5 sm:gap-3"
                  aria-label="문장 블록 고르기"
                >
                  {tiles.map((tile) => {
                    const isUsed = usedTileIds.includes(tile.id);
                    const isShaking = shakingTileId === tile.id;
                    const textSizeClass = getBlockFontSize(tile.text);

                    return (
                      <motion.button
                        key={tile.id}
                        type="button"
                        disabled={isUsed || isSolved}
                        whileTap={!isUsed && !isSolved ? { scale: 0.94 } : undefined}
                        animate={
                          isShaking
                            ? { x: [0, -7, 7, -5, 5, 0] }
                            : { x: 0 }
                        }
                        transition={{ duration: 0.36 }}
                        onClick={() => handleTileTap(tile)}
                        className={`flex min-h-[54px] items-center justify-center rounded-2xl border-2 px-4 py-2.5 font-display whitespace-nowrap transition-colors sm:min-h-[62px] sm:px-5 ${textSizeClass}  ${
                          isUsed
                            ? 'cursor-default border-slate-200 bg-slate-100 text-slate-300 opacity-45'
                            : isShaking
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : 'border-violet-200 bg-white text-slate-900 hover:border-violet-400 hover:bg-violet-50/60 btn-tactile-slate'
                        }`}
                      >
                        {tile.text}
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
