import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, PanInfo } from 'motion/react';
import { Volume2, CheckCircle2, AlertCircle } from 'lucide-react';
import { ASSEMBLY_CONFIGS, shuffleArray } from '../data/hangulData';
import { WordItem } from '../types/app';
import { playCorrectSound, playPopSound, playWrongSound, speakKorean, stopSpeaking } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface Level2AssemblyProps {
  item: WordItem;
  isAudioMuted: boolean;
  onSuccess: () => void;
}

const CONSONANTS = new Set(['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ']);

function getTileColorClasses(jamo: string): string {
  if (CONSONANTS.has(jamo)) {
    return 'border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-400';
  }
  return 'border-orange-200 bg-orange-50 text-orange-700 hover:border-orange-400';
}

export function Level2Assembly({ item, isAudioMuted, onSuccess }: Level2AssemblyProps) {
  const config = ASSEMBLY_CONFIGS[item.id] ?? ASSEMBLY_CONFIGS['l2-sagwa'];
  const shuffledChoices = useMemo(() => shuffleArray(config.choices), [config]);

  const dropZoneRef = useRef<HTMLDivElement | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  const [isOverDropZone, setIsOverDropZone] = useState<boolean>(false);
  const [solved, setSolved] = useState<boolean>(false);
  const [wrongJamo, setWrongJamo] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'idle' | 'error' | 'success'; text: string }>({
    type: 'idle',
    text: '알맞은 블록을 빈칸으로 끌어다 놓으세요',
  });
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [visualPulse, setVisualPulse] = useState<boolean>(false);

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
      text: '알맞은 블록을 빈칸으로 끌어다 놓거나 터치하세요',
    });

    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    const speakTimer = window.setTimeout(() => {
      triggerSpeak(`${item.word}. ${config.targetSyllable}`);
    }, 240);

    return () => {
      window.clearTimeout(speakTimer);
      stopSpeaking();
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, [item.id, item.word, config.targetSyllable, triggerSpeak]);

  const isPointInDropZone = (clientX: number, clientY: number): boolean => {
    const el = dropZoneRef.current;
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const pad = 28; // Generous hit forgiveness for children's touch drags
    return (
      clientX >= rect.left - pad &&
      clientX <= rect.right + pad &&
      clientY >= rect.top - pad &&
      clientY <= rect.bottom + pad
    );
  };

  const evaluateChoice = (chosenJamo: string) => {
    if (solved) return;

    if (chosenJamo === config.correctJamo) {
      setSolved(true);
      setWrongJamo(null);
      setFeedback({
        type: 'success',
        text: `정답이에요! '${config.targetSyllable}' 글자가 완성되었어요`,
      });
      playCorrectSound(isAudioMuted);
      window.setTimeout(() => {
        triggerSpeak(`${config.targetSyllable}! ${item.word}!`);
      }, 220);

      advanceTimerRef.current = window.setTimeout(() => {
        onSuccess();
      }, 1200);
    } else {
      setWrongJamo(chosenJamo);
      setFeedback({
        type: 'error',
        text: `'${chosenJamo}' 말고 다른 블록을 골라볼까요?`,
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

  const wordChars = Array.from(item.word);
  const hasBatchim = config.slots.length === 3;

  return (
    <div className="flex h-full min-h-0 w-full max-w-2xl flex-col items-center justify-between gap-3 py-1">
      {/* Top Picture & Word Hint Card */}
      <div className="flex w-full shrink-0 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 card-tactile sm:px-6 sm:py-4">
        <div className="flex items-center gap-3.5 sm:gap-5">
          <motion.div
            animate={visualPulse || isSpeaking ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 0.45 }}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-50 p-1.5 sm:h-20 sm:w-20 sm:p-2"
          >
            <WordIllustration wordId={item.id} label={item.word} className="h-full w-full" />
          </motion.div>
          <div className="min-w-0">
            <div className="flex items-baseline gap-1 font-display text-3xl sm:text-4xl">
              {wordChars.map((ch, idx) => (
                <span
                  key={idx}
                  className={
                    idx === config.highlightIndex
                      ? solved
                        ? 'text-emerald-600'
                        : 'text-orange-600 underline decoration-orange-300 decoration-4 underline-offset-4'
                      : 'text-slate-800'
                  }
                >
                  {ch}
                </span>
              ))}
            </div>
            <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
              {item.hintText}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => triggerSpeak(`${item.word}. ${config.targetSyllable}`)}
          className="flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600 btn-tactile-orange whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:px-4"
          aria-label="낱말 소리 듣기"
        >
          <Volume2 className={`h-5 w-5 ${isSpeaking ? 'animate-bounce' : ''}`} />
          <span className="hidden sm:inline">소리 듣기</span>
        </button>
      </div>

      {/* Center Assembly Equation Board */}
      <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-3 py-4 card-tactile sm:px-6">
        <div className="mb-2 text-xs font-medium text-slate-500 sm:mb-4 sm:text-sm">
          {hasBatchim ? '초성 · 중성 · 받침을 합쳐 글자를 만들어요' : '자음과 모음을 합쳐 글자를 만들어요'}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3.5">
          {config.slots.map((slot, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <span className="font-display text-2xl text-slate-400 sm:text-3xl" aria-hidden="true">
                  +
                </span>
              )}

              {slot.value !== null ? (
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 font-display text-3xl sm:h-20 sm:w-20 sm:text-4xl ${getTileColorClasses(
                      slot.value
                    )}`}
                  >
                    {slot.value}
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">{slot.role}</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <motion.div
                    ref={dropZoneRef}
                    animate={
                      solved
                        ? { scale: [1, 1.15, 1] }
                        : isOverDropZone
                        ? { scale: 1.08 }
                        : { scale: 1 }
                    }
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl border-3 font-display text-3xl transition-colors sm:h-20 sm:w-20 sm:text-4xl ${
                      solved
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : isOverDropZone
                        ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-md'
                        : 'border-dashed border-slate-300 bg-slate-50 text-slate-400'
                    }`}
                    aria-label="빈칸 영역"
                  >
                    {solved ? config.correctJamo : '?'}
                  </motion.div>
                  <span className="text-[11px] font-bold text-orange-600">
                    {slot.role === '종성' ? '받침' : slot.role}
                  </span>
                </div>
              )}
            </React.Fragment>
          ))}

          <span className="font-display text-2xl text-slate-400 sm:text-3xl" aria-hidden="true">
            =
          </span>

          {/* Target Assembled Syllable Box */}
          <div className="flex flex-col items-center gap-1">
            <motion.div
              animate={solved ? { scale: [1, 1.2, 1], rotate: [0, -4, 4, 0] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
              className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 font-display text-4xl sm:h-20 sm:w-20 sm:text-5xl ${
                solved
                  ? 'border-emerald-500 bg-emerald-600 text-white shadow-md'
                  : 'border-slate-200 bg-slate-100 text-slate-800'
              }`}
            >
              {config.targetSyllable}
            </motion.div>
            <span className="text-[11px] font-medium text-slate-500">완성 글자</span>
          </div>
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

      {/* Bottom Draggable Jamo Blocks Dock */}
      <div className="w-full shrink-0 rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-3 sm:px-5 sm:py-4">
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
          {shuffledChoices.map((jamo) => {
            const isWrong = wrongJamo === jamo;
            const isUsedCorrect = solved && jamo === config.correctJamo;

            return (
              <div key={`${item.id}-${jamo}`} className="flex items-center justify-center">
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
                      : getTileColorClasses(jamo)
                  }`}
                  aria-label={`${jamo} 블록`}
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
