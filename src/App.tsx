import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Star, Volume2, VolumeX } from 'lucide-react';
import { CompleteScreen } from './components/CompleteScreen';
import { CounterGame } from './components/CounterGame';
import { DictationGame } from './components/DictationGame';
import { GanadaChart } from './components/GanadaChart';
import { HomeScreen } from './components/HomeScreen';
import { Level1Tracing } from './components/Level1Tracing';
import { Level2Assembly } from './components/Level2Assembly';
import { Level3Quiz } from './components/Level3Quiz';
import { Level4Batchim } from './components/Level4Batchim';
import { MatchingGame } from './components/MatchingGame';
import { MimeticGame } from './components/MimeticGame';
import { MyRecords } from './components/MyRecords';
import { OppositeGame } from './components/OppositeGame';
import { SentenceGame } from './components/SentenceGame';
import { SpellingGame } from './components/SpellingGame';
import { StarBurst } from './components/StarBurst';
import { WordCardPrint } from './components/WordCardPrint';
import { WorksheetPrint } from './components/WorksheetPrint';
import { BatchimPuzzle, pickRandomBatchimPuzzles, pickRandomQuestions } from './data/hangulData';
import {
  ActivityKey,
  ActivityRecords,
  AppState,
  ClearedLevelsMap,
  LearningLevel,
  ScreenView,
  WordItem,
} from './types/app';
import { stopSpeaking, unlockAudio } from './utils/audio';
import {
  createEmptyRecords,
  getTodayDateString,
  loadProgress,
  saveProgress,
} from './utils/storage';

const QUESTIONS_PER_SET = 5;

const STAGE_TITLES: Record<LearningLevel, string> = {
  1: '1단계 · 자음·모음 따라 쓰기',
  2: '2단계 · 글자 조립하기',
  3: '3단계 · 낱말 퀴즈',
  4: '4단계 · 받침 찾기',
};

function getLevelActivityKey(level: LearningLevel): ActivityKey {
  return `l${level}` as ActivityKey;
}

function recordRoundCompletion(
  prev: ActivityRecords,
  key: ActivityKey,
  addStar: boolean
): ActivityRecords {
  const today = getTodayDateString();
  const nextTodayRounds = prev.todayDate === today ? prev.todayRounds + 1 : 1;
  return {
    stars: addStar
      ? { ...prev.stars, [key]: prev.stars[key] + 1 }
      : prev.stars,
    rounds: {
      ...prev.rounds,
      [key]: prev.rounds[key] + 1,
    },
    todayDate: today,
    todayRounds: nextTodayRounds,
  };
}

export default function App() {
  const [initialProgress] = useState(() => loadProgress());

  const [appState, setAppState] = useState<AppState>({
    currentLevel: 1,
    questionIndex: 0,
    stars: initialProgress.stars,
    isAudioMuted: initialProgress.isAudioMuted,
  });

  const [clearedLevels, setClearedLevels] = useState<ClearedLevelsMap>(
    initialProgress.clearedLevels
  );
  const [bestMatchSeconds, setBestMatchSeconds] = useState<number | null>(
    initialProgress.bestMatchSeconds ?? null
  );
  const [records, setRecords] = useState<ActivityRecords>(
    () => initialProgress.records ?? createEmptyRecords()
  );
  const [hideQuizPictures, setHideQuizPictures] = useState<boolean>(
    initialProgress.hideQuizPictures ?? false
  );
  const [screen, setScreen] = useState<ScreenView>('home');
  const [questions, setQuestions] = useState<WordItem[]>([]);
  const [batchimPuzzles, setBatchimPuzzles] = useState<BatchimPuzzle[]>([]);
  const [showStarBurst, setShowStarBurst] = useState<boolean>(false);
  const questionAdvanceTimerRef = useRef<number | null>(null);

  const clearQuestionAdvanceTimer = useCallback(() => {
    if (questionAdvanceTimerRef.current !== null) {
      window.clearTimeout(questionAdvanceTimerRef.current);
      questionAdvanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearQuestionAdvanceTimer();
    };
  }, [clearQuestionAdvanceTimer]);

  // Persist stars, clearedLevels, mute setting, bestMatchSeconds, activity records, and quiz preference to localStorage
  useEffect(() => {
    saveProgress({
      stars: appState.stars,
      clearedLevels,
      isAudioMuted: appState.isAudioMuted,
      bestMatchSeconds,
      records,
      hideQuizPictures,
    });
  }, [appState.stars, appState.isAudioMuted, clearedLevels, bestMatchSeconds, records, hideQuizPictures]);

  const startLevel = useCallback(
    (level: LearningLevel) => {
      clearQuestionAdvanceTimer();
      unlockAudio();
      stopSpeaking();
    if (level === 4) {
      setBatchimPuzzles(pickRandomBatchimPuzzles(QUESTIONS_PER_SET));
      setQuestions([]);
    } else {
      setQuestions(pickRandomQuestions(level, QUESTIONS_PER_SET));
      setBatchimPuzzles([]);
    }
    setAppState((prev) => ({
      ...prev,
      currentLevel: level,
      questionIndex: 0,
    }));
      setShowStarBurst(false);
      setScreen('play');
    },
    [clearQuestionAdvanceTimer]
  );

  const handleToggleMute = useCallback(() => {
    setAppState((prev) => {
      const nextMuted = !prev.isAudioMuted;
      if (nextMuted) {
        stopSpeaking();
      }
      return { ...prev, isAudioMuted: nextMuted };
    });
  }, []);

  const handleToggleHideQuizPictures = useCallback(() => {
    setHideQuizPictures((prev) => !prev);
  }, []);

  const handleQuestionSuccess = useCallback(() => {
    const currentLevel = appState.currentLevel;
    const currentQuestionIndex = appState.questionIndex;
    const levelKey = getLevelActivityKey(currentLevel);

    clearQuestionAdvanceTimer();
    setShowStarBurst(true);
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => ({
      ...prev,
      stars: {
        ...prev.stars,
        [levelKey]: prev.stars[levelKey] + 1,
      },
    }));

    questionAdvanceTimerRef.current = window.setTimeout(() => {
      questionAdvanceTimerRef.current = null;
      setShowStarBurst(false);
      const nextIndex = currentQuestionIndex + 1;
      if (nextIndex >= QUESTIONS_PER_SET) {
        setClearedLevels((cleared) => ({
          ...cleared,
          [currentLevel]: true,
        }));
        setRecords((prev) => recordRoundCompletion(prev, levelKey, false));
        setScreen('complete');
      } else {
        setAppState((prev) => ({
          ...prev,
          questionIndex: nextIndex,
        }));
      }
    }, 850);
  }, [appState.currentLevel, appState.questionIndex, clearQuestionAdvanceTimer]);

  const handleGoHome = useCallback(() => {
    clearQuestionAdvanceTimer();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('home');
  }, [clearQuestionAdvanceTimer]);

  const handleNextLevel = useCallback(() => {
    const nextLevel = Math.min(4, appState.currentLevel + 1) as LearningLevel;
    startLevel(nextLevel);
  }, [appState.currentLevel, startLevel]);

  const handleOpenChart = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('chart');
  }, [clearQuestionAdvanceTimer]);

  const handleOpenMatch = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('match');
  }, [clearQuestionAdvanceTimer]);

  const handleMatchComplete = useCallback((elapsedSeconds: number) => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setBestMatchSeconds((prev) =>
      prev === null || elapsedSeconds < prev ? elapsedSeconds : prev
    );
    setRecords((prev) => recordRoundCompletion(prev, 'match', true));
  }, []);

  const handleOpenDictation = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('dictation');
  }, [clearQuestionAdvanceTimer]);

  const handleDictationComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'dictation', true));
  }, []);

  const handleOpenCards = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('cards');
  }, [clearQuestionAdvanceTimer]);

  const handleOpenWorksheet = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('worksheet');
  }, [clearQuestionAdvanceTimer]);

  const handleOpenMimetic = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('mimetic');
  }, [clearQuestionAdvanceTimer]);

  const handleMimeticComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'mimetic', true));
  }, []);

  const handleOpenSentence = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('sentence');
  }, [clearQuestionAdvanceTimer]);

  const handleSentenceComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'sentence', true));
  }, []);

  const handleOpenSpelling = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('spelling');
  }, [clearQuestionAdvanceTimer]);

  const handleSpellingComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'spelling', true));
  }, []);

  const handleOpenOpposite = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('opposite');
  }, [clearQuestionAdvanceTimer]);

  const handleOppositeComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'opposite', true));
  }, []);

  const handleOpenCounter = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('counter');
  }, [clearQuestionAdvanceTimer]);

  const handleCounterComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'counter', true));
  }, []);

  const handleOpenRecords = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('records');
  }, [clearQuestionAdvanceTimer]);

  const currentQuestion = questions[appState.questionIndex];
  const currentBatchimPuzzle = batchimPuzzles[appState.questionIndex];

  if (screen === 'home') {
    return (
      <HomeScreen
        stars={appState.stars}
        clearedLevels={clearedLevels}
        bestMatchSeconds={bestMatchSeconds}
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onStartLevel={startLevel}
        onOpenChart={handleOpenChart}
        onOpenMatch={handleOpenMatch}
        onOpenDictation={handleOpenDictation}
        onOpenCards={handleOpenCards}
        onOpenWorksheet={handleOpenWorksheet}
        onOpenMimetic={handleOpenMimetic}
        onOpenSentence={handleOpenSentence}
        onOpenSpelling={handleOpenSpelling}
        onOpenOpposite={handleOpenOpposite}
        onOpenCounter={handleOpenCounter}
        onOpenRecords={handleOpenRecords}
      />
    );
  }

  if (screen === 'records') {
    return (
      <MyRecords
        stars={appState.stars}
        clearedLevels={clearedLevels}
        bestMatchSeconds={bestMatchSeconds}
        records={records}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'chart') {
    return (
      <GanadaChart
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'match') {
    return (
      <MatchingGame
        bestMatchSeconds={bestMatchSeconds}
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleMatchComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'dictation') {
    return (
      <DictationGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleDictationComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'cards') {
    return (
      <WordCardPrint
        isAudioMuted={appState.isAudioMuted}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'worksheet') {
    return (
      <WorksheetPrint
        isAudioMuted={appState.isAudioMuted}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'mimetic') {
    return (
      <MimeticGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleMimeticComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'sentence') {
    return (
      <SentenceGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleSentenceComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'spelling') {
    return (
      <SpellingGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleSpellingComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'opposite') {
    return (
      <OppositeGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleOppositeComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'counter') {
    return (
      <CounterGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleCounterComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'complete') {
    return (
      <CompleteScreen
        level={appState.currentLevel}
        earnedStars={QUESTIONS_PER_SET}
        totalStars={appState.stars}
        isAudioMuted={appState.isAudioMuted}
        onRetry={() => startLevel(appState.currentLevel)}
        onNextLevel={handleNextLevel}
        onGoHome={handleGoHome}
      />
    );
  }

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FBFBF8]">
      {/* Compact Learning Top Bar (<= 64px height to respect mobile sticky budget) */}
      <header className="mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 px-3 py-2.5 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={handleGoHome}
          className="flex h-12 min-w-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label="처음 화면으로 돌아가기"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="hidden sm:inline">처음으로</span>
        </button>

        {/* Center Progress Indicator */}
        <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1">
          <span className="truncate text-xs font-bold text-slate-600 sm:text-sm">
            {STAGE_TITLES[appState.currentLevel]}
          </span>
          <div className="flex items-center gap-1.5" aria-label={`진행도 ${appState.questionIndex + 1} / ${QUESTIONS_PER_SET}`}>
            {Array.from({ length: QUESTIONS_PER_SET }).map((_, idx) => {
              const isCompleted = idx < appState.questionIndex;
              const isCurrent = idx === appState.questionIndex;
              return (
                <div
                  key={idx}
                  className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
                    isCompleted
                      ? 'text-amber-500'
                      : isCurrent
                      ? 'scale-110 text-blue-600'
                      : 'text-slate-300'
                  }`}
                >
                  <Star
                    className={`h-4 w-4 ${
                      isCompleted
                        ? 'fill-amber-400 text-amber-500'
                        : isCurrent
                        ? 'fill-blue-100 text-blue-600'
                        : 'fill-slate-100 text-slate-300'
                    }`}
                  />
                </div>
              );
            })}
            <span className="ml-1 text-xs font-bold text-slate-500 tabular-nums">
              {appState.questionIndex + 1}/{QUESTIONS_PER_SET}
            </span>
          </div>
        </div>

        {/* Right Star Tally + Mute Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="hidden items-center gap-1 text-sm font-bold text-slate-800 sm:flex"
            aria-label={`누적 별 ${appState.stars}개`}
          >
            <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span className="tabular-nums">{appState.stars}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              unlockAudio();
              handleToggleMute();
            }}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label={appState.isAudioMuted ? '소리 켜기' : '소리 끄기'}
            title={appState.isAudioMuted ? '소리 켜기' : '소리 끄기'}
          >
            {appState.isAudioMuted ? (
              <VolumeX className="h-5 w-5 text-slate-400" />
            ) : (
              <Volume2 className="h-5 w-5 text-blue-600" />
            )}
          </button>
        </div>
      </header>

      {/* Main Interactive Learning Stage */}
      <main className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center overflow-hidden px-4 py-3 sm:px-8 sm:py-5">
        <AnimatePresence mode="wait">
          {appState.currentLevel === 4 && currentBatchimPuzzle && (
            <motion.div
              key={`4-${currentBatchimPuzzle.wordId}-${currentBatchimPuzzle.syllableIndex}-${appState.questionIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full min-h-0 w-full items-center justify-center"
            >
              <Level4Batchim
                puzzle={currentBatchimPuzzle}
                isAudioMuted={appState.isAudioMuted}
                onSuccess={handleQuestionSuccess}
              />
            </motion.div>
          )}
          {appState.currentLevel !== 4 && currentQuestion && (
            <motion.div
              key={`${appState.currentLevel}-${currentQuestion.id}-${appState.questionIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full min-h-0 w-full items-center justify-center"
            >
              {appState.currentLevel === 1 && (
                <Level1Tracing
                  item={currentQuestion}
                  isAudioMuted={appState.isAudioMuted}
                  onSuccess={handleQuestionSuccess}
                />
              )}
              {appState.currentLevel === 2 && (
                <Level2Assembly
                  item={currentQuestion}
                  isAudioMuted={appState.isAudioMuted}
                  onSuccess={handleQuestionSuccess}
                />
              )}
              {appState.currentLevel === 3 && (
                <Level3Quiz
                  item={currentQuestion}
                  isAudioMuted={appState.isAudioMuted}
                  hidePictures={hideQuizPictures}
                  onToggleHidePictures={handleToggleHideQuizPictures}
                  onSuccess={handleQuestionSuccess}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <StarBurst visible={showStarBurst} />
    </div>
  );
}
