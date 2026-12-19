import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Clock,
  Home,
  RotateCcw,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { HANGUL_WORDS, shuffleArray } from '../data/hangulData';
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

interface MatchingGameProps {
  bestMatchSeconds: number | null;
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: (elapsedSeconds: number) => void;
  onGoHome: () => void;
}

interface MatchCard {
  cardId: string;
  wordId: string;
  word: string;
  type: 'picture' | 'word';
}

interface CompletionResult {
  seconds: number;
  isNewRecord: boolean;
}

const TOTAL_PAIRS = 6;
const MISMATCH_DELAY_MS = 1000;
const COMPLETE_DELAY_MS = 650;

function createShuffledDeck(): MatchCard[] {
  const pool = HANGUL_WORDS.filter((item) => item.level === 2 || item.level === 3);
  const picked = shuffleArray(pool).slice(0, TOTAL_PAIRS);
  const cards: MatchCard[] = [];

  for (const item of picked) {
    cards.push({
      cardId: `${item.id}-picture`,
      wordId: item.id,
      word: item.word,
      type: 'picture',
    });
    cards.push({
      cardId: `${item.id}-word`,
      wordId: item.id,
      word: item.word,
      type: 'word',
    });
  }

  return shuffleArray(cards);
}

export function MatchingGame({
  bestMatchSeconds,
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: MatchingGameProps) {
  const [cards, setCards] = useState<MatchCard[]>(() => createShuffledDeck());
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedWordIds, setMatchedWordIds] = useState<string[]>([]);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [isMismatch, setIsMismatch] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [completionResult, setCompletionResult] = useState<CompletionResult | null>(null);

  const mismatchTimerRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);

  const clearTimers = useCallback(() => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      stopSpeaking();
    };
  }, [clearTimers]);

  // Live 1-second timer while playing
  useEffect(() => {
    if (isFinished) return;

    const intervalId = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        elapsedRef.current = next;
        return next;
      });
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isFinished]);

  const handleRestart = useCallback(() => {
    unlockAudio();
    stopSpeaking();
    clearTimers();
    playPopSound(isAudioMuted);
    setCards(createShuffledDeck());
    setFlippedIds([]);
    setMatchedWordIds([]);
    setIsLocked(false);
    setIsMismatch(false);
    elapsedRef.current = 0;
    setElapsedSeconds(0);
    setIsFinished(false);
    setCompletionResult(null);
  }, [clearTimers, isAudioMuted]);

  const handleCardTap = useCallback(
    (card: MatchCard) => {
      if (isLocked || isFinished) return;
      if (matchedWordIds.includes(card.wordId)) return;
      if (flippedIds.includes(card.cardId)) return;

      unlockAudio();
      playPopSound(isAudioMuted);

      if (flippedIds.length === 0) {
        setFlippedIds([card.cardId]);
        return;
      }

      const firstCard = cards.find((c) => c.cardId === flippedIds[0]);
      if (!firstCard || firstCard.cardId === card.cardId) {
        return;
      }

      const nextFlipped = [firstCard.cardId, card.cardId];
      setFlippedIds(nextFlipped);

      const isMatch = firstCard.wordId === card.wordId && firstCard.type !== card.type;

      if (isMatch) {
        const nextMatched = [...matchedWordIds, card.wordId];
        setMatchedWordIds(nextMatched);
        setFlippedIds([]);
        playCorrectSound(isAudioMuted);
        speakKorean(card.word, { muted: isAudioMuted, rate: 0.85 });

        if (nextMatched.length === TOTAL_PAIRS) {
          const finalSeconds = elapsedRef.current;
          const isNewRecord =
            bestMatchSeconds === null || finalSeconds < bestMatchSeconds;

          setIsFinished(true);
          setIsLocked(true);

          finishTimerRef.current = window.setTimeout(() => {
            onComplete(finalSeconds);
            setCompletionResult({
              seconds: finalSeconds,
              isNewRecord,
            });
            playFanfareSound(isAudioMuted);
            finishTimerRef.current = null;
          }, COMPLETE_DELAY_MS);
        }
      } else {
        setIsLocked(true);
        setIsMismatch(true);
        playWrongSound(isAudioMuted);

        mismatchTimerRef.current = window.setTimeout(() => {
          setFlippedIds([]);
          setIsMismatch(false);
          setIsLocked(false);
          mismatchTimerRef.current = null;
        }, MISMATCH_DELAY_MS);
      }
    },
    [
      bestMatchSeconds,
      cards,
      flippedIds,
      isAudioMuted,
      isFinished,
      isLocked,
      matchedWordIds,
      onComplete,
    ]
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FBFBF8]">
      {/* Compact Game Top Bar */}
      <header className="mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 px-3 py-2.5 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={() => {
            clearTimers();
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
            짝 맞추기
          </h1>
          <div className="mt-0.5 flex items-center gap-2 text-xs font-bold text-slate-600 sm:text-sm">
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {elapsedSeconds}초
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="tabular-nums text-emerald-700">
              찾은 짝 {matchedWordIds.length}/{TOTAL_PAIRS}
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

      {/* Main Game Stage — fits all 12 cards cleanly in 100dvh */}
      <main className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 items-center justify-center overflow-hidden p-3 sm:p-5">
        {completionResult ? (
          <motion.section
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full max-w-md flex-col items-center rounded-3xl border-2 border-slate-200 bg-white p-6 text-center card-tactile sm:p-8"
            aria-live="polite"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-50 text-amber-500">
              {completionResult.isNewRecord ? (
                <Trophy className="h-11 w-11 text-amber-500" aria-hidden="true" />
              ) : (
                <Star className="h-11 w-11 fill-amber-400 text-amber-500" aria-hidden="true" />
              )}
            </div>

            {completionResult.isNewRecord && (
              <p className="mt-4 font-display text-xl text-amber-600 sm:text-2xl">
                새 기록!
              </p>
            )}

            <h2 className="mt-2 font-display text-3xl text-slate-900 tabular-nums sm:text-4xl">
              다 찾았어요! {completionResult.seconds}초
            </h2>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-base font-bold text-amber-600">
              <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
              <span>별 1개를 받았어요</span>
            </div>

            {bestMatchSeconds !== null && !completionResult.isNewRecord && (
              <p className="mt-1.5 text-sm font-medium text-slate-500 tabular-nums">
                최고 기록 · {bestMatchSeconds}초
              </p>
            )}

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
                  clearTimers();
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
          <div
            className="grid h-full max-h-[660px] w-full grid-cols-3 grid-rows-4 gap-2.5 sm:grid-cols-4 sm:grid-rows-3 sm:gap-3.5"
            aria-label="낱말 카드 12장"
          >
            {cards.map((card) => {
              const isMatched = matchedWordIds.includes(card.wordId);
              const isFlipped = flippedIds.includes(card.cardId);
              const isRevealed = isMatched || isFlipped;
              const isCurrentMismatch = isMismatch && isFlipped;

              const wordSizeClass =
                card.word.length >= 4
                  ? 'text-xl sm:text-2xl md:text-3xl'
                  : card.word.length === 3
                  ? 'text-2xl sm:text-3xl md:text-4xl'
                  : 'text-3xl sm:text-4xl md:text-5xl';

              return (
                <motion.button
                  key={card.cardId}
                  type="button"
                  whileTap={!isRevealed && !isLocked ? { scale: 0.96 } : undefined}
                  onClick={() => handleCardTap(card)}
                  disabled={isMatched || isLocked}
                  aria-pressed={isRevealed}
                  aria-label={
                    isRevealed
                      ? card.type === 'picture'
                        ? `${card.word} 그림 카드${isMatched ? ' (짝 맞춤)' : ''}`
                        : `${card.word} 글자 카드${isMatched ? ' (짝 맞춤)' : ''}`
                      : '뒤집힌 카드'
                  }
                  className={`relative flex h-full min-h-[72px] w-full items-center justify-center rounded-2xl border-2 p-2 transition-colors sm:rounded-3xl sm:p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isMatched
                      ? 'border-emerald-400 bg-emerald-50/75'
                      : isCurrentMismatch
                      ? 'border-rose-300 bg-rose-50/80'
                      : isFlipped
                      ? card.type === 'picture'
                        ? 'border-blue-400 bg-white shadow-sm'
                        : 'border-orange-400 bg-white shadow-sm'
                      : 'border-blue-200 bg-blue-50/90 hover:border-blue-400 hover:bg-blue-100/70 card-tactile'
                  } ${isLocked && !isRevealed ? 'cursor-default' : ''}`}
                >
                  {isRevealed ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="flex h-full w-full items-center justify-center"
                    >
                      {card.type === 'picture' ? (
                        <WordIllustration
                          wordId={card.wordId}
                          label={card.word}
                          className="h-[78%] w-[78%] max-h-24 max-w-24 sm:max-h-32 sm:max-w-32"
                        />
                      ) : (
                        <span
                          className={`font-display leading-none tracking-tight text-slate-900 whitespace-nowrap ${wordSizeClass}`}
                        >
                          {card.word}
                        </span>
                      )}

                      {isMatched && (
                        <span
                          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white sm:right-2.5 sm:top-2.5"
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                      )}
                    </motion.div>
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center rounded-xl border border-dashed border-blue-200/90 bg-white/45 sm:rounded-2xl"
                      aria-hidden="true"
                    >
                      <span className="font-display text-3xl text-blue-300 sm:text-4xl">
                        ?
                      </span>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
