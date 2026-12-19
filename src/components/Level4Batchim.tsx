import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, PanInfo } from 'motion/react';
import { AlertCircle, CheckCircle2, Volume2 } from 'lucide-react';
import { BatchimPuzzle, getWordById, shuffleArray } from '../data/hangulData';
import { playCorrectSound, playPopSound, playWrongSound, speakKorean, stopSpeaking } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface Level4BatchimProps {
  puzzle: BatchimPuzzle;
  isAudioMuted: boolean;
  onSuccess: () => void;
}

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

  const dropZoneRef = useRef<HTMLDivElement | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  const [isOverDropZone, setIsOverDropZone] = useState<boolean>(false);
  const [solved, setSolved] = useState<boolean>(false);
  const [wrongJamo, setWrongJamo] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'idle' | 'error' | 'success'; text: string }>({
    type: 'idle',
    text: '알맞은 받침 블록을 빈칸으로 끌어다 놓거나 터치하세요',
  });
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [visualPulse, setVisualPulse] = useState<boolean>(false);

  const word = wordItem?.word ?? '';
  const hintText = wordItem?.hintText ?? '';
  const wordChars = useMemo(() => Array.from(word), [word]);
  const targetSyllable = wordChars[puzzle.syllableIndex] ?? '';
  const baseSyllable = stripBatchim(targetSyllable);

  const triggerSpeak = useCallback(
    (text: string) => {
      speakKorean(text, {
        muted: isAudioMuted,
        rate: 0.85,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onVisualFallback: () => {
          setVisualPulse(true);
          window.setTimeout(() => setVisualPulse(false), 700);
        },
      });
    },
    [isAudioMuted]
  );

  useEffect(() => {
    setSolved(false);
    setWrongJamo(null);
    setIsOverDropZone(false);
    setFeedback({
      type: 'idle',
      text: '알맞은 받침 블록을 빈칸으로 끌어다 놓거나 터치하세요',
    });

    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    const speakTimer = window.setTimeout(() => {
      if (word) {
        triggerSpeak(word);
      }
    }, 240);

    return () => {
      window.clearTimeout(speakTimer);
      stopSpeaking();
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, [puzzle.wordId, puzzle.syllableIndex, word, triggerSpeak]);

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

    if (chosenJamo === puzzle.answer) {
      setSolved(true);
      setWrongJamo(null);
      setFeedback({
        type: 'success',
        text: `정답이에요! '${targetSyllable}' 글자가 완성되었어요`,
      });
      playCorrectSound(isAudioMuted);
      window.setTimeout(() => {
        triggerSpeak(word);
      }, 220);

      advanceTimerRef.current = window.setTimeout(() => {
        onSuccess();
      }, 1250);
    } else {
      setWrongJamo(chosenJamo);
      setFeedback({
        type: 'error',
        text: `'${chosenJamo}' 말고 다른 받침을 골라볼까요?`,
      });
      playWrongSound(isAudioMuted);
      window.setTimeout(() => {
        setWrongJamo((prev) => (prev === chosenJamo ? null : prev));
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
    <div className="flex h-full min-h-0 w-full max-w-2xl flex-col items-center justify-between gap-3 py-1">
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
            <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
              {hintText}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => triggerSpeak(word)}
          className="flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600 btn-tactile-orange whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:px-4"
          aria-label="낱말 소리 듣기"
        >
          <Volume2 className={`h-5 w-5 ${isSpeaking ? 'animate-bounce' : ''}`} />
          <span className="hidden sm:inline">소리 듣기</span>
        </button>
      </div>

      {/* Center Word Syllable Board */}
      <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-3 py-4 card-tactile sm:px-6">
        <div className="mb-3 text-xs font-medium text-slate-500 sm:mb-5 sm:text-sm">
          소리를 잘 듣고 빠진 받침을 채워 낱말을 완성해요
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          {wordChars.map((ch, idx) => {
            const isTarget = idx === puzzle.syllableIndex;

            if (!isTarget) {
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-slate-200 bg-slate-50 font-display text-4xl text-slate-800 sm:h-20 sm:w-20 sm:text-5xl">
                    {ch}
                  </div>
                  <span className="text-[11px] font-medium text-transparent select-none" aria-hidden="true">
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
                    className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-emerald-500 bg-emerald-600 font-display text-4xl text-white shadow-md sm:h-20 sm:w-20 sm:text-5xl"
                  >
                    {targetSyllable}
                  </motion.div>
                  <span className="text-[11px] font-bold text-emerald-600">완성!</span>
                </div>
              );
            }

            return (
              <div
                key={idx}
                className="flex items-center gap-1.5 rounded-2xl border-2 border-orange-200 bg-orange-50/50 px-2.5 py-2 sm:gap-2.5 sm:px-3.5 sm:py-2.5"
              >
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-orange-200 bg-white font-display text-3xl text-orange-700 sm:h-16 sm:w-16 sm:text-4xl">
                    {baseSyllable}
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">글자</span>
                </div>

                <span className="mb-4 font-display text-xl text-orange-400 sm:text-2xl" aria-hidden="true">
                  +
                </span>

                <div className="flex flex-col items-center gap-1">
                  <motion.div
                    ref={dropZoneRef}
                    animate={isOverDropZone ? { scale: 1.08 } : { scale: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border-3 font-display text-3xl transition-colors sm:h-16 sm:w-16 sm:text-4xl ${
                      isOverDropZone
                        ? 'border-orange-500 bg-orange-100 text-orange-600 shadow-md'
                        : 'border-dashed border-orange-300 bg-white text-orange-400'
                    }`}
                    aria-label="빈 받침 칸"
                  >
                    ?
                  </motion.div>
                  <span className="text-[11px] font-bold text-orange-600">받침</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline accessible state message (color + icon + text) */}
        <div
          className={`mt-4 flex items-center gap-1.5 text-center text-sm font-medium ${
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
      <div className="w-full shrink-0 rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-3 sm:px-5 sm:py-4">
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
                  className={`flex min-h-[64px] w-full max-w-[96px] cursor-grab select-none items-center justify-center rounded-2xl border-2 bg-white font-display text-3xl shadow-sm active:cursor-grabbing sm:min-h-[76px] sm:text-4xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                    isWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-600'
                      : 'border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-400'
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
