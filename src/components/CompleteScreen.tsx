import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Home, RotateCcw, Star } from 'lucide-react';
import { LearningLevel } from '../types/app';
import { playFanfareSound, speakKorean, stopSpeaking } from '../utils/audio';

interface CompleteScreenProps {
  level: LearningLevel;
  earnedStars: number;
  totalStars: number;
  isAudioMuted: boolean;
  onRetry: () => void;
  onNextLevel: () => void;
  onGoHome: () => void;
}

const LEVEL_NAMES: Record<LearningLevel, string> = {
  1: '1단계 자음·모음 친해지기',
  2: '2단계 글자 조립하기',
  3: '3단계 낱말 퀴즈',
  4: '4단계 받침 찾기',
};

const PRAISE_MESSAGES: Record<LearningLevel, { title: string; subtitle: string; spoken: string }> = {
  1: {
    title: '참 잘했어요!',
    subtitle: '자음과 모음을 반듯하게 따라 썼어요.',
    spoken: '참 잘했어요! 1단계를 모두 완료했어요!',
  },
  2: {
    title: '글자 조립 박사님!',
    subtitle: '자음, 모음, 받침을 척척 합쳤어요.',
    spoken: '대단해요! 글자 조립을 모두 해냈어요!',
  },
  3: {
    title: '최고의 한글 왕!',
    subtitle: '소리를 듣고 낱말을 모두 정확하게 맞혔어요.',
    spoken: '축하해요! 한글 퀴즈를 모두 맞혔어요!',
  },
  4: {
    title: '받침 박사님!',
    subtitle: '그림과 소리를 듣고 받침을 척척 찾아냈어요.',
    spoken: '정말 대단해요! 받침 찾기를 모두 완료했어요!',
  },
};

export function CompleteScreen({
  level,
  earnedStars,
  totalStars,
  isAudioMuted,
  onRetry,
  onNextLevel,
  onGoHome,
}: CompleteScreenProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const praise = PRAISE_MESSAGES[level];
  const hasNextLevel = level < 4;

  useEffect(() => {
    playFanfareSound(isAudioMuted);
    const speakTimer = window.setTimeout(() => {
      speakKorean(praise.spoken, { muted: isAudioMuted, rate: 0.9 });
    }, 450);

    return () => {
      window.clearTimeout(speakTimer);
      stopSpeaking();
    };
  }, [isAudioMuted, praise.spoken]);

  return (
    <div className="flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#FBFBF8] px-4 py-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex w-full max-w-lg flex-col items-center gap-4 rounded-3xl border-2 border-amber-200 bg-white p-6 text-center card-tactile sm:gap-5 sm:p-8"
      >
        <p className="text-xs font-bold text-amber-600 sm:text-sm">
          {LEVEL_NAMES[level]} 완료
        </p>

        {/* Praise Sticker Medallion with resilient SVG fallback */}
        <motion.div
          initial={{ scale: 0.7, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.1 }}
          className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border-4 border-amber-300 bg-amber-50 shadow-md sm:h-44 sm:w-44"
        >
          {!imgFailed ? (
            <img
              src={`${import.meta.env.BASE_URL}src/assets/images/praise_sticker_star_1795155565721.jpg`}
              alt="황금 별을 든 병아리 칭찬 스티커"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-1 text-amber-500">
              <Star className="h-16 w-16 fill-amber-400 text-amber-500" />
              <span className="font-display text-lg text-amber-700">칭찬 스티커</span>
            </div>
          )}
        </motion.div>

        <div>
          <h1 className="font-display text-3xl text-slate-900 sm:text-4xl">{praise.title}</h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">{praise.subtitle}</p>
        </div>

        {/* Earned Stars Row */}
        <div className="flex flex-col items-center gap-2 rounded-2xl bg-amber-50/70 px-6 py-3.5 w-full">
          <div className="flex items-center justify-center gap-2" aria-label={`이번 학습에서 별 ${earnedStars}개 획득`}>
            {Array.from({ length: earnedStars }).map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.18 + idx * 0.08, type: 'spring', stiffness: 420, damping: 18 }}
              >
                <Star className="h-8 w-8 fill-amber-400 text-amber-500 sm:h-9 sm:w-9" />
              </motion.div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 sm:text-sm">
            <span className="text-amber-700 tabular-nums">이번에 얻은 별 +{earnedStars}개</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="tabular-nums">누적 별 {totalStars}개</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-display text-lg text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <RotateCcw className="h-5 w-5" />
            <span>다시 하기</span>
          </button>

          {hasNextLevel ? (
            <button
              type="button"
              onClick={onNextLevel}
              className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-display text-lg text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>다음 단계</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoHome}
              className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 font-display text-lg text-white transition-colors hover:bg-emerald-700 btn-tactile-emerald whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <Home className="h-5 w-5" />
              <span>처음으로</span>
            </button>
          )}
        </div>

        {hasNextLevel && (
          <button
            type="button"
            onClick={onGoHome}
            className="min-h-[44px] px-4 text-sm font-medium text-slate-500 underline-offset-4 hover:text-slate-800 hover:underline whitespace-nowrap"
          >
            단계 선택으로 돌아가기
          </button>
        )}
      </motion.div>
    </div>
  );
}
