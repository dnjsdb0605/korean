import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Printer, Star } from 'lucide-react';
import { PlayHeader } from './components/PlayHeader';
import { BlendGame } from './components/BlendGame';
import { CompleteScreen } from './components/CompleteScreen';
import { ConfusingGame } from './components/ConfusingGame';
import { CounterGame } from './components/CounterGame';
import { DictationGame } from './components/DictationGame';
import { FeelingGame } from './components/FeelingGame';
import { GanadaChart } from './components/GanadaChart';
import { HomeScreen } from './components/HomeScreen';
import { HonorificGame } from './components/HonorificGame';
import { InitialGame } from './components/InitialGame';
import { Level1Tracing } from './components/Level1Tracing';
import { Level2Assembly } from './components/Level2Assembly';
import { Level3Quiz } from './components/Level3Quiz';
import { Level4Batchim } from './components/Level4Batchim';
import { MatchingGame } from './components/MatchingGame';
import { MimeticGame } from './components/MimeticGame';
import { MyRecords } from './components/MyRecords';
import { OppositeGame } from './components/OppositeGame';
import { PunctuationGame } from './components/PunctuationGame';
import { QuizSheetPrint } from './components/QuizSheetPrint';
import { Grade2SheetPrint, ReadingSheetPrint } from './components/Grade2SheetPrint';
import { ReadingGame } from './components/ReadingGame';
import { SentenceGame } from './components/SentenceGame';
import { SheetMenu, SheetTarget } from './components/SheetMenu';
import { SpellingGame } from './components/SpellingGame';
import { StarBurst } from './components/StarBurst';
import { TimeGame } from './components/TimeGame';
import { ChainGame } from './components/ChainGame';
import { CardScope, WordCardPrint } from './components/WordCardPrint';
import { WorksheetCategory, WorksheetPrint } from './components/WorksheetPrint';
import { BatchimPuzzle, pickRandomBatchimPuzzles, pickRandomQuestions } from './data/hangulData';
import { QuizStage } from './data/quizSheet';
import {
  ActivityKey,
  ActivityRecords,
  AppState,
  ClearedLevelsMap,
  LearningLevel,
  ScreenView,
  WordItem,
} from './types/app';
import { playPopSound, stopSpeaking, unlockAudio } from './utils/audio';
import {
  createEmptyRecords,
  getTodayDateString,
  loadProgress,
  saveProgress,
} from './utils/storage';

const QUESTIONS_PER_SET = 5;

const STAGE_TITLES: Record<LearningLevel, string> = {
  1: '따라 쓰기',
  2: '글자 조립하기',
  3: '낱말 퀴즈',
  4: '받침 찾기',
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
  const [sheetFirstStage, setSheetFirstStage] = useState<QuizStage | null>(null);
  const [sheetReturnTo, setSheetReturnTo] = useState<'home' | 'play'>('home');
  const [sheetFromMenu, setSheetFromMenu] = useState<boolean>(false);
  const [quizSheetStage, setQuizSheetStage] = useState<QuizStage>(1);
  const [worksheetInitialCategory, setWorksheetInitialCategory] = useState<
    WorksheetCategory | undefined
  >(undefined);
  const [cardInitialScope, setCardInitialScope] = useState<
    CardScope | undefined
  >(undefined);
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
    setSheetFromMenu(false);
    setCardInitialScope(undefined);
    setScreen('cards');
  }, [clearQuestionAdvanceTimer]);

  const handleOpenWorksheet = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setSheetFromMenu(false);
    setWorksheetInitialCategory(undefined);
    setScreen('worksheet');
  }, [clearQuestionAdvanceTimer]);

  const handleOpenSheetsFromHome = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setSheetFirstStage(null);
    setSheetReturnTo('home');
    setScreen('sheets');
  }, [clearQuestionAdvanceTimer]);

  const handleOpenSheetsFromPlay = useCallback(() => {
    if (questionAdvanceTimerRef.current !== null) return;
    unlockAudio();
    playPopSound(appState.isAudioMuted);
    stopSpeaking();
    setShowStarBurst(false);
    setSheetFirstStage(appState.currentLevel);
    setSheetReturnTo('play');
    setScreen('sheets');
  }, [appState.currentLevel, appState.isAudioMuted]);

  const handleBackFromSheets = useCallback(() => {
    stopSpeaking();
    setScreen(sheetReturnTo === 'play' ? 'play' : 'home');
  }, [sheetReturnTo]);

  const handleBackToSheets = useCallback(() => {
    stopSpeaking();
    setScreen('sheets');
  }, []);

  const handleOpenSheetTarget = useCallback((target: SheetTarget) => {
    stopSpeaking();
    setSheetFromMenu(true);
    if (target.kind === 'quiz') {
      setQuizSheetStage(target.stage);
      setScreen('quizSheet');
    } else if (target.kind === 'grade2' || target.kind === 'reading') {
      setScreen(target.kind === 'grade2' ? 'grade2Sheet' : 'readingSheet');
    } else if (target.kind === 'worksheet') {
      setWorksheetInitialCategory(target.category);
      setScreen('worksheet');
    } else {
      setCardInitialScope(target.scope);
      setScreen('cards');
    }
  }, []);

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

  const handleOpenHonorific = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('honorific');
  }, [clearQuestionAdvanceTimer]);

  const handleHonorificComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'honorific', true));
  }, []);

  const handleOpenPunctuation = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('punctuation');
  }, [clearQuestionAdvanceTimer]);

  const handlePunctuationComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'punctuation', true));
  }, []);

  const handleOpenReading = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('reading');
  }, [clearQuestionAdvanceTimer]);

  const handleReadingComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'reading', true));
  }, []);

  const handleOpenInitial = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('initial');
  }, [clearQuestionAdvanceTimer]);

  const handleInitialComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'initial', true));
  }, []);

  const handleOpenTime = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('time');
  }, [clearQuestionAdvanceTimer]);

  const handleTimeComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'time', true));
  }, []);

  const handleOpenFeeling = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('feeling');
  }, [clearQuestionAdvanceTimer]);

  const handleFeelingComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'feeling', true));
  }, []);

  const handleOpenConfusing = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('confusing');
  }, [clearQuestionAdvanceTimer]);

  const handleConfusingComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'confusing', true));
  }, []);

  const handleOpenChain = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('chain');
  }, [clearQuestionAdvanceTimer]);

  const handleChainComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'chain', true));
  }, []);

  const handleOpenBlend = useCallback(() => {
    clearQuestionAdvanceTimer();
    unlockAudio();
    stopSpeaking();
    setShowStarBurst(false);
    setScreen('blend');
  }, [clearQuestionAdvanceTimer]);

  const handleBlendComplete = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      stars: prev.stars + 1,
    }));
    setRecords((prev) => recordRoundCompletion(prev, 'blend', true));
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
        onOpenSheets={handleOpenSheetsFromHome}
        onOpenMimetic={handleOpenMimetic}
        onOpenSentence={handleOpenSentence}
        onOpenSpelling={handleOpenSpelling}
        onOpenOpposite={handleOpenOpposite}
        onOpenCounter={handleOpenCounter}
        onOpenHonorific={handleOpenHonorific}
        onOpenPunctuation={handleOpenPunctuation}
        onOpenReading={handleOpenReading}
        onOpenInitial={handleOpenInitial}
        onOpenBlend={handleOpenBlend}
        onOpenTime={handleOpenTime}
        onOpenFeeling={handleOpenFeeling}
        onOpenConfusing={handleOpenConfusing}
        onOpenChain={handleOpenChain}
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

  if (screen === 'sheets') {
    return (
      <SheetMenu
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        firstStage={sheetFirstStage}
        onGoBack={handleBackFromSheets}
        onOpen={handleOpenSheetTarget}
      />
    );
  }

  if (screen === 'quizSheet') {
    return (
      <QuizSheetPrint
        key={quizSheetStage}
        isAudioMuted={appState.isAudioMuted}
        stage={quizSheetStage}
        backLabel="뒤로"
        onGoHome={handleBackToSheets}
      />
    );
  }

  if (screen === 'grade2Sheet') {
    return <Grade2SheetPrint isAudioMuted={appState.isAudioMuted} onGoBack={handleBackToSheets} />;
  }

  if (screen === 'readingSheet') {
    return <ReadingSheetPrint isAudioMuted={appState.isAudioMuted} onGoBack={handleBackToSheets} />;
  }

  if (screen === 'cards') {
    return (
      <WordCardPrint
        key={cardInitialScope ?? 'default'}
        isAudioMuted={appState.isAudioMuted}
        initialScope={cardInitialScope}
        backLabel={sheetFromMenu ? '뒤로' : '처음으로'}
        onGoHome={sheetFromMenu ? handleBackToSheets : handleGoHome}
      />
    );
  }

  if (screen === 'worksheet') {
    return (
      <WorksheetPrint
        key={worksheetInitialCategory ?? 'default'}
        isAudioMuted={appState.isAudioMuted}
        initialCategory={worksheetInitialCategory}
        backLabel={sheetFromMenu ? '뒤로' : '처음으로'}
        onGoHome={sheetFromMenu ? handleBackToSheets : handleGoHome}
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

  if (screen === 'honorific') {
    return (
      <HonorificGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleHonorificComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'punctuation') {
    return (
      <PunctuationGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handlePunctuationComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'reading') {
    return (
      <ReadingGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleReadingComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'initial') {
    return (
      <InitialGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleInitialComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'time') {
    return (
      <TimeGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleTimeComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'feeling') {
    return (
      <FeelingGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleFeelingComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'confusing') {
    return (
      <ConfusingGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleConfusingComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'chain') {
    return (
      <ChainGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleChainComplete}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'blend') {
    return (
      <BlendGame
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        onComplete={handleBlendComplete}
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
    <div className={`zone zone-l${appState.currentLevel} flex h-[100dvh] w-full flex-col overflow-hidden`}>
      {/* Compact Learning Top Bar (<= 64px height to respect mobile sticky budget) */}
      <PlayHeader
        title={STAGE_TITLES[appState.currentLevel]}
        onHome={handleGoHome}
        done={appState.questionIndex}
        total={QUESTIONS_PER_SET}
        isAudioMuted={appState.isAudioMuted}
        onToggleMute={handleToggleMute}
        extra={
          <>
            <span
              className="hidden items-center gap-1 text-base font-bold sm:flex"
              role="img"
              aria-label={`모은 별 ${appState.stars}개`}
            >
              <Star className="h-5 w-5 fill-[#FFC93C] text-[#B77900]" aria-hidden="true" />
              <span className="tabular-nums">{appState.stars}</span>
            </span>
            <span className="hidden sm:inline-flex">
              <button
                type="button"
                onClick={handleOpenSheetsFromPlay}
                className="pill"
                aria-label={`${appState.currentLevel}단계 학습지 열기`}
              >
                <Printer className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>학습지</span>
              </button>
            </span>
          </>
        }
      />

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
