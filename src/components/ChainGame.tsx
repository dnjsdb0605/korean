import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star, Volume2 } from 'lucide-react';
import { WordTrain, getWordById, pickWordTrains, shuffleArray } from '../data/hangulData';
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

interface ChainGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

const QUESTIONS_PER_ROUND = 5;

interface ChainQuestion {
  train: WordTrain;
  /** 이 기차에서 몇 번째 칸을 찾는지 (1부터) */
  carIndex: number;
}

function makeRound(): ChainQuestion[] {
  return pickWordTrains(QUESTIONS_PER_ROUND).flatMap((train) =>
    train.wordIds.slice(1).map((_, i) => ({ train, carIndex: i + 1 }))
  );
}

const wordOf = (wordId: string) => getWordById(wordId)?.word ?? '';
const lastSyllable = (word: string) => word.slice(-1);

/** 받침 번호 (0이면 받침 없음, 8이면 ㄹ) */
function batchimIndex(text: string): number {
  const code = text.charCodeAt(text.length - 1) - 0xac00;
  return code >= 0 && code <= 11171 ? code % 28 : 0;
}
const withRo = (syllable: string) => {
  const b = batchimIndex(syllable);
  return `‘${syllable}’${b === 0 || b === 8 ? '로' : '으로'}`;
};
const withYeyo = (word: string) => `${word}${batchimIndex(word) === 0 ? '예요' : '이에요'}`;

export function ChainGame({ isAudioMuted, onToggleMute, onComplete, onGoHome }: ChainGameProps) {
  const [round, setRound] = useState<ChainQuestion[]>(makeRound);
  const [roundKey, setRoundKey] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [triedIds, setTriedIds] = useState<string[]>([]);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [helpMsg, setHelpMsg] = useState('');
  const [isRoundComplete, setIsRoundComplete] = useState(false);

  const speakTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  const { train, carIndex } = round[questionIndex];
  const answerId = train.wordIds[carIndex];
  const answerWord = wordOf(answerId);
  const prevWord = wordOf(train.wordIds[carIndex - 1]);
  const link = lastSyllable(prevWord);
  const isLastCar = carIndex === train.wordIds.length - 1;
  const promptSpeech = `${prevWord}. ${withRo(link).replace(/[‘’]/g, '')} 시작하는 그림을 찾아보세요`;

  const choiceIds = useMemo(
    () => shuffleArray([answerId, ...train.wrongIds[carIndex - 1]]),
    [answerId, carIndex, train, roundKey]
  );

  const clearTimers = useCallback(() => {
    for (const ref of [speakTimerRef, advanceTimerRef, shakeTimerRef]) {
      if (ref.current !== null) window.clearTimeout(ref.current);
      ref.current = null;
    }
  }, []);

  useEffect(
    () => () => {
      clearTimers();
      stopSpeaking();
    },
    [clearTimers]
  );

  const speakSoon = useCallback(
    (text: string, delay: number) => {
      if (speakTimerRef.current !== null) window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = window.setTimeout(() => {
        speakKorean(text, { muted: isAudioMuted, rate: 0.84 });
        speakTimerRef.current = null;
      }, delay);
    },
    [isAudioMuted]
  );

  // 새 문제가 나오면 앞 낱말과 물음을 읽어 줘요
  useEffect(() => {
    if (isRoundComplete || isAudioMuted) return;
    speakSoon(promptSpeech, 260);
    return () => {
      if (speakTimerRef.current !== null) window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    };
  }, [questionIndex, roundKey, isRoundComplete, isAudioMuted, promptSpeech, speakSoon]);

  const resetQuestion = () => {
    setIsSolved(false);
    setTriedIds([]);
    setShakingId(null);
    setHelpMsg('');
  };

  const handleRestart = () => {
    unlockAudio();
    stopSpeaking();
    clearTimers();
    playPopSound(isAudioMuted);
    setRound(makeRound());
    setRoundKey((prev) => prev + 1);
    setQuestionIndex(0);
    resetQuestion();
    setIsRoundComplete(false);
  };

  const handleGoHome = () => {
    clearTimers();
    stopSpeaking();
    onGoHome();
  };

  const handleChoice = (wordId: string) => {
    if (isSolved || isRoundComplete) return;
    unlockAudio();

    if (wordId === answerId) {
      setIsSolved(true);
      setShakingId(null);
      playCorrectSound(isAudioMuted);
      speakSoon(isLastCar ? `${prevWord}, ${answerWord}. 기차 완성!` : `${prevWord}, ${answerWord}`, 260);
      advanceTimerRef.current = window.setTimeout(
        () => {
          advanceTimerRef.current = null;
          if (questionIndex + 1 >= QUESTIONS_PER_ROUND) {
            setIsRoundComplete(true);
            onComplete();
            playFanfareSound(isAudioMuted);
          } else {
            resetQuestion();
            setQuestionIndex((prev) => prev + 1);
          }
        },
        isLastCar ? 3000 : 2200
      );
      return;
    }

    const word = wordOf(wordId);
    playWrongSound(isAudioMuted);
    setTriedIds((prev) => (prev.includes(wordId) ? prev : [...prev, wordId]));
    setHelpMsg(`${withYeyo(word)}. ${withRo(word[0])} 시작해요`);
    speakSoon(`${withYeyo(word)}. ${withRo(word[0]).replace(/[‘’]/g, '')} 시작해요`, 220);
    setShakingId(wordId);
    if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = window.setTimeout(() => {
      setShakingId(null);
      shakeTimerRef.current = null;
    }, 460);
  };

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-chain">
      <PlayHeader
        title="끝말잇기"
        onHome={handleGoHome}
        done={isRoundComplete ? QUESTIONS_PER_ROUND : questionIndex}
        total={QUESTIONS_PER_ROUND}
        isAudioMuted={isAudioMuted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 items-center justify-center overflow-hidden px-3 py-2 sm:px-6 sm:py-4">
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
              <h2 className="mt-4 font-display text-3xl text-slate-900 sm:text-4xl">끝말잇기 완료!</h2>
              <p className="mt-2 text-base font-medium text-slate-600">기차 칸 5개를 모두 이었어요</p>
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
                  onClick={handleGoHome}
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-display text-xl text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap"
                >
                  <Home className="h-5 w-5 shrink-0" />
                  <span>처음으로</span>
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key={`${roundKey}-${train.id}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="chain-stage"
            >
              {/* 기차: 맞힐 때마다 칸이 하나씩 채워져요 */}
              <ol
                className="train"
                style={{ '--cars': train.wordIds.length } as React.CSSProperties}
                aria-label="이어진 낱말"
              >
                {train.wordIds.map((id, i) => {
                  const word = wordOf(id);
                  const isFilled = i < carIndex || (i === carIndex && isSolved);
                  const isNext = i === carIndex && !isSolved;
                  const isLinkCar = i === carIndex - 1;
                  return (
                    <li
                      key={id}
                      className={`car ${i === 0 ? 'car-engine' : ''} ${isFilled ? '' : isNext ? 'car-next' : 'car-later'}`}
                      aria-label={isFilled ? word : isNext ? `${withRo(link)} 시작하는 낱말` : '빈칸'}
                    >
                      {isFilled ? (
                        <motion.span
                          initial={i === 0 ? false : { scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                          className="car-body"
                        >
                          <WordIllustration wordId={id} label="" className="car-pic" />
                          <span className="car-word font-display">
                            {/* 이어지는 글자를 두 칸에서 같은 색으로 보여 줘요 */}
                            {word.length > 1 && (
                              <b className={i === carIndex ? 'car-link' : ''}>{word[0]}</b>
                            )}
                            {word.slice(1, -1)}
                            <b className={isLinkCar || (i === carIndex && word.length === 1) ? 'car-link' : ''}>
                              {lastSyllable(word)}
                            </b>
                          </span>
                        </motion.span>
                      ) : (
                        <span className="car-body" aria-hidden="true">
                          {isNext && (
                            <span className="car-hint font-display">
                              <b className="car-link">{link}</b>…
                            </span>
                          )}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <p className="font-display text-2xl leading-tight sm:text-3xl">{withRo(link)} 시작하는 그림을 찾아요</p>
                <button
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    speakSoon(promptSpeech, 0);
                  }}
                  className="pill"
                >
                  <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>소리 듣기</span>
                </button>
              </div>

              <div className="chain-choices" aria-label="그림 보기">
                {choiceIds.map((id, i) => {
                  const word = wordOf(id);
                  const isAnswer = isSolved && id === answerId;
                  const isTried = triedIds.includes(id);
                  return (
                    <motion.button
                      key={`${questionIndex}-${id}`}
                      type="button"
                      aria-label={isSolved || isTried ? word : `그림 ${i + 1}`}
                      disabled={isSolved}
                      whileTap={!isSolved ? { scale: 0.95 } : undefined}
                      animate={shakingId === id ? { x: [0, -7, 7, -5, 5, 0] } : { x: 0 }}
                      transition={{ duration: 0.36 }}
                      onClick={() => handleChoice(id)}
                      className={`chain-choice ${
                        isAnswer
                          ? 'bg-emerald-50 text-emerald-700 ring-4 ring-emerald-500'
                          : isSolved
                          ? 'bg-white opacity-60'
                          : 'bg-white btn-tactile-slate'
                      }`}
                    >
                      <WordIllustration wordId={id} label="" className="chain-pic" />
                      <span className="flex h-7 items-center font-display text-lg leading-none whitespace-nowrap sm:text-xl">
                        {isSolved || isTried ? word : ''}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="say flex min-h-[36px] items-center justify-center text-center" aria-live="polite">
                {isSolved ? (
                  <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-600 sm:text-lg">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    {isLastCar ? '기차 완성!' : `${prevWord} 다음은 ${withYeyo(answerWord)}`}
                  </span>
                ) : helpMsg ? (
                  <span className="text-base font-bold text-amber-700 sm:text-lg">{helpMsg}</span>
                ) : null}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
