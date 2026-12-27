import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star, Volume2 } from 'lucide-react';
import {
  BlendPuzzle,
  blendChoices,
  blendHelpText,
  blendPromptSpeech,
  blendRewardText,
  pickBlendRound,
} from '../data/blend';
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

interface BlendGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

const QUESTIONS_PER_ROUND = 5;

export function BlendGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: BlendGameProps) {
  const [roundPuzzles, setRoundPuzzles] = useState<BlendPuzzle[]>(() => pickBlendRound());
  const [roundKey, setRoundKey] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [isSolved, setIsSolved] = useState<boolean>(false);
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

  const currentPuzzle = roundPuzzles[questionIndex];

  const choices = useMemo(
    () => (currentPuzzle ? blendChoices(currentPuzzle) : []),
    [currentPuzzle, roundKey, questionIndex]
  );

  const rewardText = useMemo(
    () => (currentPuzzle ? blendRewardText(currentPuzzle) : ''),
    [currentPuzzle]
  );

  const promptText =
    currentPuzzle?.kind === 'batchim'
      ? '받침을 더하면 무슨 글자일까요?'
      : '두 글자를 더하면 무슨 글자일까요?';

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

  // 새 문제로 넘어갈 때 상태를 비우고 문제 소리를 읽어 줘요
  useEffect(() => {
    if (isRoundComplete || !currentPuzzle) return;

    setIsSolved(false);
    setShakingChoice(null);
    setFeedbackMsg('');

    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }

    if (!isMutedRef.current) {
      const speech = blendPromptSpeech(currentPuzzle);
      speakTimerRef.current = window.setTimeout(() => {
        speakKorean(speech, {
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

  const handleListenPrompt = useCallback(() => {
    if (!currentPuzzle) return;
    unlockAudio();
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    speakKorean(blendPromptSpeech(currentPuzzle), {
      muted: isAudioMuted,
      rate: 0.86,
    });
  }, [currentPuzzle, isAudioMuted]);

  const handleRestart = useCallback(() => {
    unlockAudio();
    stopSpeaking();
    clearAllTimers();
    playPopSound(isAudioMuted);
    setRoundPuzzles(pickBlendRound());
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
          speakKorean(rewardText, {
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
        }, 3000);
      } else {
        playWrongSound(isAudioMuted);
        setShakingChoice(choice);
        setFeedbackMsg(blendHelpText(choice));

        if (speakTimerRef.current !== null) {
          window.clearTimeout(speakTimerRef.current);
        }
        const spokenHelp = blendHelpText(choice, true);
        speakTimerRef.current = window.setTimeout(() => {
          speakKorean(spokenHelp, {
            muted: isMutedRef.current,
            rate: 0.84,
          });
          speakTimerRef.current = null;
        }, 220);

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
      rewardText,
    ]
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-blend">
      {/* Compact Top Bar */}
      <PlayHeader
        title="글자 더하기"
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
      <main className="blend-main mx-auto flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center overflow-hidden px-3 py-2 sm:px-6 sm:py-4">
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
                글자 더하기 완료!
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
                key={`${roundKey}-${currentPuzzle.answer}-${questionIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="blend-stage flex h-full min-h-0 w-full flex-col items-center justify-center gap-2.5 sm:gap-4"
              >
                {/* Question Card */}
                <div className="blend-card flex w-full max-w-xl flex-col items-center justify-center gap-2 rounded-3xl border-2 border-slate-200 bg-white px-3 py-3 text-center card-tactile sm:gap-3 sm:px-6 sm:py-5">
                  {/* Equation + Pre-reserved Reward Area */}
                  <div className="blend-top">
                    <div
                      className="blend-eq flex items-center justify-center select-none"
                      aria-label={
                        currentPuzzle.kind === 'batchim'
                          ? `${currentPuzzle.base} 더하기 받침 ${currentPuzzle.add}는 무엇일까요`
                          : `${currentPuzzle.base} 더하기 ${currentPuzzle.add}는 무엇일까요`
                      }
                    >
                      {/* Base Block */}
                      <motion.div
                        animate={isSolved ? { x: 8, scale: 0.95 } : { x: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                        className="jamo jamo-c blend-block flex items-center justify-center font-display leading-none"
                        aria-hidden="true"
                      >
                        {currentPuzzle.base}
                      </motion.div>

                      <span className="blend-op font-display text-slate-400" aria-hidden="true">
                        +
                      </span>

                      {/* Add Block (Vowel or Batchim with small '받침' label above) */}
                      <motion.div
                        animate={isSolved ? { x: -8, scale: 0.95 } : { x: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                        className="relative flex flex-col items-center"
                      >
                        {currentPuzzle.kind === 'batchim' && (
                          <span className="blend-batchim-label pointer-events-none absolute -top-4.5 left-1/2 -translate-x-1/2 text-xs font-bold leading-none text-violet-700 whitespace-nowrap sm:-top-5">
                            받침
                          </span>
                        )}
                        <div
                          className={`jamo ${
                            currentPuzzle.kind === 'batchim' ? 'jamo-b' : 'jamo-v'
                          } blend-block flex items-center justify-center font-display leading-none`}
                          aria-hidden="true"
                        >
                          {currentPuzzle.add}
                        </div>
                      </motion.div>

                      <span className="blend-op font-display text-slate-400" aria-hidden="true">
                        =
                      </span>

                      {/* Answer / Question-Mark Slot */}
                      <motion.div
                        animate={isSolved ? { scale: [0.92, 1.08, 1] } : { scale: 1 }}
                        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                        className={`blend-answer flex items-center justify-center font-sans font-bold leading-none transition-colors ${
                          isSolved
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : 'border-dashed border-slate-400 bg-slate-50 text-slate-400'
                        }`}
                        aria-live="polite"
                      >
                        {isSolved ? currentPuzzle.answer : '?'}
                      </motion.div>
                    </div>

                    {/* Pre-allocated Reward Slot (Empty before solved so layout never shifts) */}
                    <div className="blend-reward" aria-live="polite">
                      {isSolved && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.86 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="flex items-center justify-center gap-2.5 sm:gap-3"
                        >
                          <WordIllustration
                            wordId={currentPuzzle.wordId}
                            label=""
                            className="blend-pic shrink-0"
                          />
                          <span className="blend-reward-text font-display text-slate-900 whitespace-nowrap">
                            {rewardText}
                          </span>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Prompt Text & Listen Button */}
                  <div className="blend-meta">
                    <p className="blend-prompt font-display leading-snug text-slate-900">
                      {promptText}
                    </p>

                    <button
                      type="button"
                      onClick={handleListenPrompt}
                      className="flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap sm:text-base"
                    >
                      <Volume2 className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                      <span>소리 듣기</span>
                    </button>
                  </div>
                </div>

                {/* Feedback Line */}
                <div
                  className="blend-say say flex min-h-[40px] items-center justify-center text-center sm:min-h-[44px]"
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
                    <span className="text-sm font-medium text-slate-700 sm:text-base">
                      알맞은 글자를 눌러 보세요
                    </span>
                  )}
                </div>

                {/* 4 Letter Choice Buttons (2x2 < 640px, 4 in a row >= 640px) */}
                <div
                  className="grid w-full max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5"
                  aria-label="글자 보기"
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
                        className={`blend-choice flex items-center justify-center rounded-2xl border-2 font-sans font-bold leading-none transition-colors ${
                          isCorrectChoice
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : isShaking
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : isSolved
                            ? 'border-slate-200 bg-slate-50 text-slate-400 opacity-75'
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
