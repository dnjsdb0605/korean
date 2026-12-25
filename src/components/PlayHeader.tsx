import React from 'react';
import { ArrowLeft, Star, Volume2, VolumeX } from 'lucide-react';
import { unlockAudio } from '../utils/audio';

interface PlayHeaderProps {
  title: string;
  onHome: () => void;
  /** 왼쪽 돌아가기 버튼 글자 (기본: 처음으로) */
  backLabel?: string;
  /** 다 맞힌 문제 수 */
  done?: number;
  /** 한 판의 문제 수. 있으면 징검다리로 진행을 보여 줘요 */
  total?: number;
  /** 징검다리 대신 보여 줄 짧은 정보 */
  sub?: React.ReactNode;
  isAudioMuted?: boolean;
  onToggleMute?: () => void;
  /** 소리 버튼 앞에 놓을 것 */
  extra?: React.ReactNode;
}

/** 모든 학습·놀이 화면이 함께 쓰는 머리줄 */
export function PlayHeader({ title, onHome, backLabel = '처음으로', done = 0, total, sub, isAudioMuted, onToggleMute, extra }: PlayHeaderProps) {
  return (
    <header className="mx-auto grid w-full max-w-5xl shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-3 sm:px-6 sm:py-4">
      <button
        type="button"
        onClick={onHome}
        className="pill justify-self-start"
        aria-label={backLabel === '뒤로' ? '이전 화면으로 돌아가기' : '처음 화면으로 돌아가기'}
      >
        <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{backLabel}</span>
      </button>

      <div className="flex min-w-0 flex-col items-center gap-1.5 text-center">
        <h1 className="font-display text-xl leading-none whitespace-nowrap sm:text-3xl">{title}</h1>
        {total ? (
          <div
            className="flex items-center gap-1.5 sm:gap-2"
            role="img"
            aria-label={`${total}문제 중 ${Math.min(done + 1, total)}번째`}
          >
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={`stone ${i < done ? 'stone-done' : i === done ? 'stone-now' : ''}`}>
                {i < done ? <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> : i + 1}
              </span>
            ))}
          </div>
        ) : (
          sub
        )}
      </div>

      <div className="flex items-center gap-2 justify-self-end">
        {extra}
        {onToggleMute && (
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              onToggleMute();
            }}
            className="pill pill-icon"
            aria-label={isAudioMuted ? '소리 켜기' : '소리 끄기'}
            title={isAudioMuted ? '소리 켜기' : '소리 끄기'}
          >
            {isAudioMuted ? <VolumeX className="h-6 w-6 opacity-50" /> : <Volume2 className="h-6 w-6" />}
          </button>
        )}
      </div>
    </header>
  );
}
