import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, CheckCircle2, HelpCircle, XCircle, Eye, EyeOff } from 'lucide-react';
import { buildQuizChoices } from '../data/hangulData';
import { WordItem } from '../types/app';
import { playCorrectSound, playWrongSound, speakKorean, stopSpeaking } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface Level3QuizProps {
  item: WordItem;
  isAudioMuted: boolean;
  hidePictures: boolean;
  onToggleHidePictures: () => void;
  onSuccess: () => void;
}

export function Level3Quiz({
  item,
  isAudioMuted,
  hidePictures,
  onToggleHidePictures,
  onSuccess,
}: Level3QuizProps) {
  const choices = useMemo(() => buildQuizChoices(item), [item]);
  const advanceTimerRef = useRef<number | null>(null);

  const [solved, setSolved] = useState<boolean>(false);
  const [wrongIds, setWrongIds] = useState<Set<string>>(new Set());
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [ttsFallbackActive, setTtsFallbackActive] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const triggerSpeak = useCallback(() => {
    speakKorean(item.word, {
      muted: isAudioMuted,
      rate: 0.82,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onVisualFallback: () => {
        setTtsFallbackActive(true);
        setShowHint(true);
      },
    });
  }, [isAudioMuted, item.word]);

  useEffect(() => {
    setSolved(false);
    setWrongIds(new Set());
    setShakingId(null);
    setTtsFallbackActive(false);
    setShowHint(false);

    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    const speakTimer = window.setTimeout(() => {
      triggerSpeak();
    }, 260);

    return () => {
      window.clearTimeout(speakTimer);
      stopSpeaking();
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, [item.id, triggerSpeak]);

  const handleSelect = (choice: WordItem) => {
    if (solved) return;

    if (choice.id === item.id) {
      setSolved(true);
      playCorrectSound(isAudioMuted);
      window.setTimeout(() => {
        speakKorean(`${item.word}! 정답이에요!`, {
          muted: isAudioMuted,
          rate: 0.9,
        });
      }, 220);

      advanceTimerRef.current = window.setTimeout(() => {
        onSuccess();
      }, 1200);
    } else {
      setWrongIds((prev) => new Set(prev).add(choice.id));
      setShakingId(choice.id);
      playWrongSound(isAudioMuted);
      window.setTimeout(() => {
        setShakingId((prev) => (prev === choice.id ? null : prev));
      }, 480);
    }
  };

  return (
    <div className="flex h-full min-h-0 w-full max-w-3xl flex-col items-center justify-between gap-3 py-1 sm:gap-5">
      {/* Top Audio Prompt Card */}
      <div className="flex w-full shrink-0 flex-col items-center gap-2.5 rounded-3xl border border-slate-200 bg-white px-5 py-4 text-center card-tactile sm:gap-3 sm:py-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <motion.button
            type="button"
            onClick={triggerSpeak}
            whileTap={{ scale: 0.95 }}
            animate={isSpeaking || ttsFallbackActive ? { scale: [1, 1.06, 1] } : { scale: 1 }}
            transition={{ duration: 0.45 }}
            className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-emerald-600 px-6 py-2.5 font-display text-xl text-white transition-colors hover:bg-emerald-700 btn-tactile-emerald whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:text-2xl"
            aria-label="낱말 소리 다시 듣기"
          >
            <Volume2 className={`h-6 w-6 ${isSpeaking ? 'animate-bounce' : ''}`} />
            <span>소리 듣기</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <HelpCircle className="h-4 w-4 text-amber-500" />
            <span>{showHint ? '힌트 숨기기' : '힌트 보기'}</span>
          </button>

          <button
            type="button"
            aria-pressed={hidePictures}
            onClick={onToggleHidePictures}
            className={`flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl border px-4 py-2.5 text-sm font-bold transition-colors btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              hidePictures
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {hidePictures ? (
              <Eye className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            ) : (
              <EyeOff className="h-4 w-4 text-slate-500" aria-hidden="true" />
            )}
            <span>{hidePictures ? '그림 보이기' : '그림 숨기기'}</span>
          </button>
        </div>

        {/* Visual emphasis for TTS unsupported / muted mode, or clear prompt */}
        {ttsFallbackActive || isAudioMuted ? (
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-1"
          >
            <p className="text-xs font-medium text-slate-500">
              {isAudioMuted ? '소리 꺼짐 상태예요 · 아래 힌트를 보고 찾아보세요' : '힌트를 읽고 알맞은 낱말을 찾아보세요'}
            </p>
            <p className="font-display text-lg text-emerald-700 sm:text-xl">“{item.hintText}”</p>
          </motion.div>
        ) : showHint ? (
          <p className="text-sm font-bold text-emerald-700 sm:text-base">힌트: {item.hintText}</p>
        ) : (
          <p className="text-sm font-medium text-slate-600">
            {hidePictures
              ? '소리를 잘 듣고 알맞은 낱말 카드를 터치하세요'
              : '소리를 잘 듣고 알맞은 그림·낱말 카드를 터치하세요'}
          </p>
        )}
      </div>

      {/* 3 Picture & Word Choice Cards */}
      <div className="grid min-h-0 w-full flex-1 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {choices.map((choice) => {
          const isCorrectCard = solved && choice.id === item.id;
          const isTriedWrong = wrongIds.has(choice.id);
          const isShaking = shakingId === choice.id;
          const showIllustration = !hidePictures || isCorrectCard;

          return (
            <motion.button
              key={`${item.id}-${choice.id}`}
              type="button"
              onClick={() => handleSelect(choice)}
              disabled={solved}
              whileHover={!solved && !isTriedWrong ? { y: -3 } : undefined}
              whileTap={!solved ? { scale: 0.97 } : undefined}
              animate={
                isShaking
                  ? { x: [0, -8, 8, -6, 6, 0] }
                  : isCorrectCard
                  ? { scale: [1, 1.04, 1] }
                  : { x: 0, scale: 1 }
              }
              transition={{ duration: 0.36 }}
              className={`relative flex min-h-[96px] rounded-3xl border-2 px-4 py-3 transition-colors card-tactile sm:flex-col sm:justify-center sm:gap-3 sm:p-5 sm:text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                showIllustration
                  ? 'flex-row items-center justify-between gap-4 text-left'
                  : 'flex-col items-center justify-center gap-2 text-center'
              } ${
                isCorrectCard
                  ? 'border-emerald-500 bg-emerald-50'
                  : isTriedWrong
                  ? 'border-slate-200 bg-slate-100/70 opacity-55'
                  : 'border-slate-200 bg-white hover:border-emerald-400'
              }`}
            >
              {showIllustration ? (
                <div className="flex items-center gap-4 sm:flex-col sm:gap-3">
                  <motion.div
                    initial={hidePictures && isCorrectCard ? { scale: 0.72, opacity: 0 } : false}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-slate-50/90 p-1.5 sm:h-32 sm:w-32 sm:p-2.5 md:h-36 md:w-36"
                  >
                    <WordIllustration
                      wordId={choice.id}
                      label={choice.word}
                      className="h-full w-full"
                    />
                  </motion.div>
                  <span className="font-display text-3xl text-slate-900 sm:text-4xl">
                    {choice.word}
                  </span>
                </div>
              ) : (
                <span className="font-display text-4xl text-slate-900 sm:text-5xl">
                  {choice.word}
                </span>
              )}

              {isCorrectCard && (
                <div className="flex items-center gap-1 text-sm font-bold text-emerald-700 sm:mt-1">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>정답!</span>
                </div>
              )}

              {isTriedWrong && !isCorrectCard && (
                <div className="flex items-center gap-1 text-xs font-bold text-slate-500 sm:mt-1">
                  <XCircle className="h-4 w-4" />
                  <span>다시 찾아봐요</span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
