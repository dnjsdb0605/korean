import React, { useState } from 'react';
import { ClipboardList, FileText, Play, Printer, Star, Table2, Volume2, VolumeX } from 'lucide-react';
import { ClearedLevelsMap, LearningLevel } from '../types/app';
import { playPopSound, speakKorean, unlockAudio } from '../utils/audio';
import { GameArt, GameArtName, PlaygroundScene, StageArt } from './PlaygroundArt';

interface HomeScreenProps {
  stars: number;
  clearedLevels: ClearedLevelsMap;
  bestMatchSeconds: number | null;
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onStartLevel: (level: LearningLevel) => void;
  onOpenChart: () => void;
  onOpenMatch: () => void;
  onOpenDictation: () => void;
  onOpenCards: () => void;
  onOpenWorksheet: () => void;
  onOpenSheets: () => void;
  onOpenMimetic: () => void;
  onOpenSentence: () => void;
  onOpenSpelling: () => void;
  onOpenOpposite: () => void;
  onOpenCounter: () => void;
  onOpenHonorific: () => void;
  onOpenPunctuation: () => void;
  onOpenReading: () => void;
  onOpenInitial: () => void;
  onOpenBlend: () => void;
  onOpenTime: () => void;
  onOpenFeeling: () => void;
  onOpenConfusing: () => void;
  onOpenChain: () => void;
  onOpenRecords: () => void;
}

const LEVELS: LearningLevel[] = [1, 2, 3, 4];

const STAGES: Record<LearningLevel, { title: string; description: string }> = {
  1: { title: '자음·모음 따라 쓰기', description: '소리를 듣고 순서대로 따라 써요' },
  2: { title: '글자 조립하기', description: '자음과 모음 블록을 합쳐요' },
  3: { title: '낱말 퀴즈', description: '들리는 낱말을 찾아요' },
  4: { title: '받침 찾기', description: '글자 아래 받침을 놓아요' },
};

export function HomeScreen({
  stars,
  clearedLevels,
  bestMatchSeconds,
  isAudioMuted,
  onToggleMute,
  onStartLevel,
  onOpenChart,
  onOpenMatch,
  onOpenDictation,
  onOpenCards,
  onOpenWorksheet,
  onOpenSheets,
  onOpenMimetic,
  onOpenSentence,
  onOpenSpelling,
  onOpenOpposite,
  onOpenCounter,
  onOpenHonorific,
  onOpenPunctuation,
  onOpenReading,
  onOpenInitial,
  onOpenBlend,
  onOpenTime,
  onOpenFeeling,
  onOpenConfusing,
  onOpenChain,
  onOpenRecords,
}: HomeScreenProps) {
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  // 아직 안 끝낸 첫 단계를 권해요. 모두 끝냈으면 1단계부터 다시 해요.
  const nextLevel = LEVELS.find((level) => !clearedLevels[level]) ?? 1;

  const tap = (action: () => void) => () => {
    unlockAudio();
    playPopSound(isAudioMuted);
    action();
  };

  const handleLetterTap = (label: string, spoken: string) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setActiveLetter(label);
    speakKorean(spoken, { muted: isAudioMuted, rate: 0.85 });
    window.setTimeout(() => {
      setActiveLetter((prev) => (prev === label ? null : prev));
    }, 420);
  };

  const gameGroups: { grade: string; games: { art: GameArtName; name: string; note?: string; open: () => void }[] }[] = [
    {
      grade: '1학년 놀이',
      games: [
        { art: 'initial', name: '첫 자음 찾기', open: onOpenInitial },
        { art: 'blend', name: '글자 더하기', open: onOpenBlend },
        {
          art: 'match',
          name: '짝 맞추기',
          note: bestMatchSeconds !== null ? `최고 ${bestMatchSeconds}초` : undefined,
          open: onOpenMatch,
        },
        { art: 'dictation', name: '받아쓰기', open: onOpenDictation },
        { art: 'mimetic', name: '흉내 내는 말', open: onOpenMimetic },
        { art: 'chain', name: '끝말잇기', open: onOpenChain },
      ],
    },
    {
      grade: '2학년 놀이',
      games: [
        { art: 'sentence', name: '문장 만들기', open: onOpenSentence },
        { art: 'spelling', name: '바르게 쓰기', open: onOpenSpelling },
        { art: 'opposite', name: '반대말 짝', open: onOpenOpposite },
        { art: 'counter', name: '세는 말', open: onOpenCounter },
        { art: 'honorific', name: '높임말', open: onOpenHonorific },
        { art: 'punctuation', name: '문장 부호', open: onOpenPunctuation },
        { art: 'reading', name: '짧은 글 읽기', open: onOpenReading },
        { art: 'time', name: '어제와 내일', open: onOpenTime },
        { art: 'feeling', name: '마음을 나타내는 말', open: onOpenFeeling },
        { art: 'confusing', name: '헷갈리는 말', open: onOpenConfusing },
      ],
    },
  ];

  const teacherTools = [
    { icon: ClipboardList, name: '단계별 학습지', open: onOpenSheets },
    { icon: Table2, name: '가나다표', open: onOpenChart },
    { icon: Printer, name: '낱말 카드 인쇄', open: onOpenCards },
    { icon: FileText, name: '따라 쓰기 학습지', open: onOpenWorksheet },
  ];

  return (
    <div className="home h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
      {/* 하늘: 이름, 시작 버튼, 글자 놀이기구 */}
      <div className="home-sky">
        <header className="home-wrap flex items-center justify-between gap-3 pt-3 sm:pt-5">
          <button
            type="button"
            onClick={tap(onOpenRecords)}
            className="pill"
            aria-label={`모은 별 ${stars}개, 내 기록 보기`}
          >
            <Star className="h-6 w-6 fill-[#FFC93C] text-[#B77900]" aria-hidden="true" />
            <span className="tabular-nums">{stars}개</span>
            <span className="opacity-40" aria-hidden="true">
              |
            </span>
            <span>내 기록</span>
          </button>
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
        </header>

        <div className="home-wrap home-hero">
          <div className="home-title">
            <h1 className="font-display">한글 놀이터</h1>
            <p>소리와 놀이로 재미있게 한글을 배워요</p>
            <button type="button" onClick={tap(() => onStartLevel(nextLevel))} className="go font-display">
              <Play className="h-6 w-6 fill-current" aria-hidden="true" />
              {nextLevel}단계 시작하기
            </button>
          </div>
          <PlaygroundScene active={activeLetter} onTap={handleLetterTap} className="home-scene" />
        </div>
      </div>

      <main>
        {/* 모래밭: 학습 단계 */}
        <section aria-label="학습 단계 고르기" className="home-sand">
          <ol className="home-wrap stages">
            {LEVELS.map((level) => (
              <li key={level}>
                <button type="button" onClick={tap(() => onStartLevel(level))} className={`stage zone-l${level}`}>
                  <StageArt level={level} className="stage-art" />
                  <span className="stage-step">
                    {level}단계
                    {clearedLevels[level] && (
                      <span className="stage-done">
                        <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                        완료
                      </span>
                    )}
                  </span>
                  <span className="stage-title font-display">{STAGES[level].title}</span>
                  <span className="stage-desc">{STAGES[level].description}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        {/* 더 놀기 */}
        <section aria-label="더 놀기" className="home-more">
          <div className="home-wrap">
            <h2 className="font-display">더 놀기</h2>
            <div className="game-groups">
              {gameGroups.map((group) => (
                <div key={group.grade} style={{ flexGrow: group.games.length }}>
                  <h3>{group.grade}</h3>
                  <ul className="games" style={{ '--n': group.games.length } as React.CSSProperties}>
                    {group.games.map((game) => (
                      <li key={game.art}>
                        <button type="button" onClick={tap(game.open)} className={`game zone-${game.art}`}>
                          <GameArt name={game.art} className="game-art" />
                          <span className="font-display">{game.name}</span>
                          {game.note && <small className="tabular-nums">{game.note}</small>}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 선생님 도구 */}
      <footer className="home-teacher">
        <div className="home-wrap">
          <h2>선생님 도구</h2>
          <div className="teacher-tools">
            {teacherTools.map(({ icon: Icon, name, open }) => (
              <button key={name} type="button" onClick={tap(open)}>
                <Icon className="h-5 w-5" aria-hidden="true" />
                {name}
              </button>
            ))}
          </div>
          <a className="home-privacy" href="https://www.1you.kr/privacy/" target="_blank" rel="noopener">개인정보처리방침</a>
        </div>
      </footer>
    </div>
  );
}
