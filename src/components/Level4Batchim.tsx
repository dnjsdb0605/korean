import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import { AlertCircle, CheckCircle2, Eye, Volume2 } from 'lucide-react';
import {
  BatchimPuzzle,
  batchimSuccessText,
  batchimWrongText,
  getWordById,
  shuffleArray,
} from '../data/hangulData';
import {
  playCorrectSound,
  playPopSound,
  playWrongSound,
  speakKorean,
  stopSpeaking,
  unlockAudio,
} from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface Level4BatchimProps {
  puzzle: BatchimPuzzle;
  isAudioMuted: boolean;
  onSuccess: () => void;
}

const IDLE_TEXT = '알맞은 받침 블록을 빈칸으로 끌어다 놓거나 터치하세요';
const SOUND_DIFF_IDLE_TEXT = '소리와 쓰는 글자가 달라요. 글자 모양을 잘 보세요';
const PEEK_DURATION_MS = 2000;
const NORMAL_ADVANCE_MS = 1250;
const SOUND_DIFF_ADVANCE_MS = 3200;

/** Removes the final consonant (종성/받침) from a Hangul syllable character */
function stripBatchim(syllable: string): string {
  const code = syllable.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return syllable;
  const jong = (code - 0xac00) % 28;
  return String.fromCharCode(code - jong);
}

export function Level4Batchim({ puzzle, isAudioMuted, onSuccess }: Level4BatchimProps) {
  const wordItem = useMemo(() => getWordById(puzzle.wordId), [puzzle.wordId]);
  const shuffledChoices = useMemo(() => shuffleArray(puzzle.choices), [puzzle]);
  const hasDiffSound = Boolean(puzzle.sound);

  const dropZoneRef = useRef<HTMLDivElement | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const peekTimerRef = useRef<number | null>(null);
  const peekNudgeTimerRef = useRef<number | null>(null);
  const speakFeedbackTimerRef = useRef<number | null>(null);
  const wrongTimerRef = useRef<number | null>(null);
  const visualPulseTimerRef = useRef<number | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const isMutedRef = useRef<boolean>(isAudioMuted);

  useEffect(() => {
    isMutedRef.current = isAudioMuted;
  }, [isAudioMuted]);

  const [isOverDropZone, setIsOverDropZone] = useState<boolean>(false);
  const [solved, setSolved] = useState<boolean>(false);
  const [wrongJamo, setWrongJamo] = useState<string | null>(null);
  const [isPeeking, setIsPeeking] = useState<boolean>(false);
  const [nudgePeekBtn, setNudgePeekBtn] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ type: 'idle' | 'error' | 'success'; text: string }>({
    type: 'idle',
    text: hasDiffSound ? SOUND_DIFF_IDLE_TEXT : IDLE_TEXT,
  });
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [visualPulse, setVisualPulse] = useState<boolean>(false);

  const word = wordItem?.word ?? '';
  const hintText = wordItem?.hintText ?? '';
  const wordChars = useMemo(() => Array.from(word), [word]);
  const targetSyllable = wordChars[puzzle.syllableIndex] ?? '';
  const baseSyllable = stripBatchim(targetSyllable);

  const clearAllTimers = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
    if (peekNudgeTimerRef.current !== null) {
      window.clearTimeout(peekNudgeTimerRef.current);
      peekNudgeTimerRef.current = null;
    }
    if (speakFeedbackTimerRef.current !== null) {
      window.clearTimeout(speakFeedbackTimerRef.current);
      speakFeedbackTimerRef.current = null;
    }
    if (wrongTimerRef.current !== null) {
      window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = null;
    }
    if (visualPulseTimerRef.current !== null) {
      window.clearTimeout(visualPulseTimerRef.current);
      visualPulseTimerRef.current = null;
    }
  }, []);

  const triggerSpeak = useCallback((text: string) => {
    speakKorean(text, {
      muted: isMutedRef.current,
      rate: 0.85,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onVisualFallback: () => {
        setVisualPulse(true);
        if (visualPulseTimerRef.current !== null) {
          window.clearTimeout(visualPulseTimerRef.current);
        }
        visualPulseTimerRef.current = window.setTimeout(() => {
          setVisualPulse(false);
          visualPulseTimerRef.current = null;
        }, 700);
      },
    });
  }, []);

  const hidePeek = useCallback(() => {
    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
    setIsPeeking(false);
  }, []);

  const handlePeekShape = useCallback(() => {
    if (solved || !hasDiffSound) return;

    unlockAudio();
    if (peekNudgeTimerRef.current !== null) {
      window.clearTimeout(peekNudgeTimerRef.current);
      peekNudgeTimerRef.current = null;
    }
    setNudgePeekBtn(false);
    setIsPeeking(true);

    if (word) {
      triggerSpeak(word);
    }

    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
    }
    peekTimerRef.current = window.setTimeout(() => {
      setIsPeeking(false);
      peekTimerRef.current = null;
    }, PEEK_DURATION_MS);
  }, [hasDiffSound, solved, triggerSpeak, word]);

  useEffect(() => {
    clearAllTimers();
    setSolved(false);
    setWrongJamo(null);
    setIsOverDropZone(false);
    setIsPeeking(false);
    setNudgePeekBtn(false);
    setFeedback({
      type: 'idle',
      text: hasDiffSound ? SOUND_DIFF_IDLE_TEXT : IDLE_TEXT,
    });

    const speakTimer = window.setTimeout(() => {
      if (word) {
        triggerSpeak(word);
      }
    }, 240);

    return () => {
      window.clearTimeout(speakTimer);
      clearAllTimers();
      stopSpeaking();
    };
  }, [puzzle.wordId, puzzle.syllableIndex, word, hasDiffSound, triggerSpeak, clearAllTimers]);

  const isPointInDropZone = (clientX: number, clientY: number): boolean => {
    const el = dropZoneRef.current;
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const pad = 28;
    return (
      clientX >= rect.left - pad &&
      clientX <= rect.right + pad &&
      clientY >= rect.top - pad &&
      clientY <= rect.bottom + pad
    );
  };

  const evaluateChoice = (chosenJamo: string) => {
    if (solved) return;

    if (isPeeking) {
      hidePeek();
    }

    if (chosenJamo === puzzle.answer) {
      if (peekNudgeTimerRef.current !== null) {
        window.clearTimeout(peekNudgeTimerRef.current);
        peekNudgeTimerRef.current = null;
      }
      setNudgePeekBtn(false);
      setSolved(true);
      setWrongJamo(null);
      setFeedback({
        type: 'success',
        text: batchimSuccessText(puzzle),
      });
      playCorrectSound(isAudioMuted);

      if (speakFeedbackTimerRef.current !== null) {
        window.clearTimeout(speakFeedbackTimerRef.current);
      }
      speakFeedbackTimerRef.current = window.setTimeout(() => {
        triggerSpeak(word);
        speakFeedbackTimerRef.current = null;
      }, 220);

      advanceTimerRef.current = window.setTimeout(() => {
        advanceTimerRef.current = null;
        onSuccess();
      }, hasDiffSound ? SOUND_DIFF_ADVANCE_MS : NORMAL_ADVANCE_MS);
    } else {
      setWrongJamo(chosenJamo);
      setFeedback({
        type: 'error',
        text: batchimWrongText(puzzle, chosenJamo),
      });
      playWrongSound(isAudioMuted);

      if (hasDiffSound && chosenJamo === puzzle.sameSound) {
        if (peekNudgeTimerRef.current !== null) {
          window.clearTimeout(peekNudgeTimerRef.current);
        }
        setNudgePeekBtn(true);
        peekNudgeTimerRef.current = window.setTimeout(() => {
          setNudgePeekBtn(false);
          peekNudgeTimerRef.current = null;
        }, 560);
      }

      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current);
      }
      wrongTimerRef.current = window.setTimeout(() => {
        setWrongJamo((prev) => (prev === chosenJamo ? null : prev));
        wrongTimerRef.current = null;
      }, 520);
    }
  };

  const handleDrag = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (solved) return;
    setIsOverDropZone(isPointInDropZone(info.point.x, info.point.y));
  };

  const handleDragEnd = (
    chosenJamo: string,
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setIsOverDropZone(false);
    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);

    if (solved) return;
    if (isPointInDropZone(info.point.x, info.point.y)) {
      evaluateChoice(chosenJamo);
    } else {
      playPopSound(isAudioMuted);
    }
  };

  return (
    <div className="jamo-stage flex h-full min-h-0 w-full max-w-2xl flex-col items-center justify-between gap-3 py-1">
      {/* Top Picture & Listen Card (never reveals the answer word before solving) */}
      <div className="flex w-full shrink-0 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 card-tactile sm:px-6 sm:py-4">
        <div className="flex items-center gap-3.5 sm:gap-5">
          <motion.div
            animate={visualPulse || isSpeaking ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 0.45 }}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-50 p-1.5 sm:h-20 sm:w-20 sm:p-2"
          >
            <WordIllustration
              wordId={puzzle.wordId}
              label={solved ? word : '낱말'}
              className="h-full w-full"
            />
          </motion.div>
          <div className="min-w-0">
            {solved ? (
              <motion.p
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-display text-3xl text-emerald-600 sm:text-4xl"
              >
                {word}
              </motion.p>
            ) : (
              <p className="font-display text-xl text-slate-800 sm:text-2xl">
                어떤 받침이 들어갈까요?
              </p>
            )}
            <p className="mt-0.5 text-sm font-medium text-slate-500 sm:text-base">
              {hintText}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            unlockAudio();
            triggerSpeak(word);
          }}
          className="flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600 btn-tactile-orange whitespace-nowrap sm:px-4"
          aria-label="낱말 소리 듣기"
        >
          <Volume2 className={`h-5 w-5 ${isSpeaking ? 'animate-bounce' : ''}`} />
          <span className="hidden sm:inline">소리 듣기</span>
        </button>
      </div>

      {/* Center Word Syllable Board */}
      <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-3 py-4 card-tactile sm:px-6">
        {/* 소리와 글자가 다른 문제는 아래 안내 한 줄만 써요. 낮은 화면에서도 버튼이 들어가게요 */}
        {!hasDiffSound && (
          <div className="mb-3 text-center text-sm font-medium text-slate-500 sm:mb-5">
            소리를 잘 듣고 빠진 받침을 채워 낱말을 완성해요
          </div>
        )}

        <div className="l4-board">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            {wordChars.map((ch, idx) => {
              const isTarget = idx === puzzle.syllableIndex;

              if (!isTarget) {
                return (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <div className="tile flex items-center justify-center bg-slate-100 font-display text-slate-800">
                      {ch}
                    </div>
                    <span className="text-sm font-medium text-transparent select-none" aria-hidden="true">
                      글자
                    </span>
                  </div>
                );
              }

              if (solved) {
                return (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ scale: 0.85 }}
                      animate={{ scale: [0.85, 1.16, 1], rotate: [0, -4, 4, 0] }}
                      transition={{ duration: 0.45 }}
                      className="tile flex items-center justify-center bg-emerald-600 font-display text-white"
                    >
                      {targetSyllable}
                    </motion.div>
                    <span className="text-sm font-bold text-emerald-600">완성!</span>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  className="relative flex items-center gap-1.5 rounded-3xl bg-violet-100 px-2.5 py-2 sm:gap-2.5 sm:px-3.5 sm:py-2.5"
                >
                  <div className="flex flex-col items-center gap-1">
                    <div className="tile flex items-center justify-center bg-white font-display text-slate-900">
                      {baseSyllable}
                    </div>
                    <span className="text-sm font-medium text-slate-400">글자</span>
                  </div>

                  <span className="tile-op self-start font-display text-violet-500" aria-hidden="true">
                    +
                  </span>

                  <div className="flex flex-col items-center gap-1">
                    <motion.div
                      ref={dropZoneRef}
                      animate={isOverDropZone ? { scale: 1.08 } : { scale: 1 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className={`tile flex items-center justify-center border-3 font-display transition-colors ${
                        isOverDropZone
                          ? 'border-violet-600 bg-violet-200 text-violet-700'
                          : 'border-dashed border-violet-400 bg-white text-violet-500'
                      }`}
                      aria-label="빈 받침 칸"
                    >
                      ?
                    </motion.div>
                    <span className="text-sm font-bold text-violet-700">받침</span>
                  </div>

                  {/* Peek Overlay: covers [글자 + 받침] box without moving any layout */}
                  <AnimatePresence>
                    {hasDiffSound && isPeeking && (
                      <motion.div
                        key="peek-overlay"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none l4-peek absolute inset-0 z-10 flex items-center justify-center rounded-3xl text-white"
                        aria-live="polite"
                      >
                        <span className="l4-peek-char font-display select-none">
                          {targetSyllable}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Peek Shape Button (only for puzzles where sound differs from spelling) */}
          {hasDiffSound && (
            <motion.button
              type="button"
              onClick={handlePeekShape}
              disabled={solved}
              tabIndex={solved ? -1 : 0}
              aria-hidden={solved}
              animate={
                nudgePeekBtn
                  ? { scale: [1, 1.12, 0.97, 1.07, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className={`flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2 text-sm font-bold transition-colors btn-tactile-slate whitespace-nowrap sm:px-5 sm:text-base ${
                solved
                  ? 'invisible pointer-events-none'
                  : nudgePeekBtn || isPeeking
                  ? 'border-violet-500 bg-violet-100 text-violet-900'
                  : 'border-violet-300 bg-violet-50 text-violet-800 hover:bg-violet-100'
              }`}
            >
              <Eye className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>글자 모양 보기</span>
            </motion.button>
          )}
        </div>

        {/* Inline accessible state message (color + icon + text) */}
        <div
          className={`mt-4 flex items-center justify-center gap-1.5 text-center text-sm font-medium ${
            feedback.type === 'success'
              ? 'text-emerald-700'
              : feedback.type === 'error'
              ? 'text-rose-600'
              : 'text-slate-600'
          }`}
          aria-live="polite"
        >
          {feedback.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          {feedback.type === 'error' && <AlertCircle className="h-4 w-4 shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      </div>

      {/* Bottom Draggable Batchim Blocks Dock */}
      <div className="w-full shrink-0 rounded-3xl bg-white/45 px-3 py-3 sm:px-5 sm:py-4">
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
          {shuffledChoices.map((jamo) => {
            const isWrong = wrongJamo === jamo;
            const isUsedCorrect = solved && jamo === puzzle.answer;

            return (
              <div key={`${puzzle.wordId}-${puzzle.syllableIndex}-${jamo}`} className="flex items-center justify-center">
                <motion.button
                  type="button"
                  drag={!solved}
                  dragSnapToOrigin
                  dragElastic={0.18}
                  dragTransition={{ bounceStiffness: 480, bounceDamping: 26 }}
                  whileHover={!solved ? { scale: 1.05 } : undefined}
                  whileTap={!solved ? { scale: 0.96 } : undefined}
                  whileDrag={{ scale: 1.14, zIndex: 40, boxShadow: '0 14px 28px rgba(15,23,42,0.16)' }}
                  animate={
                    isWrong
                      ? { x: [0, -8, 8, -6, 6, 0] }
                      : isUsedCorrect
                      ? { opacity: 0.35, scale: 0.92 }
                      : { x: 0, opacity: 1, scale: 1 }
                  }
                  transition={{ duration: 0.36 }}
                  onDragStart={() => {
                    isDraggingRef.current = true;
                  }}
                  onDrag={handleDrag}
                  onDragEnd={(event, info) => handleDragEnd(jamo, event, info)}
                  onClick={() => {
                    if (!isDraggingRef.current && !solved) {
                      evaluateChoice(jamo);
                    }
                  }}
                  style={{ touchAction: 'none' }}
                  disabled={solved}
                  className={`flex min-h-[64px] w-full max-w-[112px] cursor-grab select-none items-center justify-center rounded-2xl font-display text-4xl active:cursor-grabbing sm:min-h-[84px] sm:text-5xl ${
                    isWrong
                      ? 'jamo jamo-wrong'
                      : 'jamo jamo-c'
                  }`}
                  aria-label={`${jamo} 받침 블록`}
                >
                  {jamo}
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
