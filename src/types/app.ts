export type LearningLevel = 1 | 2 | 3 | 4;

export type ScreenView =
  | 'home'
  | 'play'
  | 'complete'
  | 'chart'
  | 'match'
  | 'dictation'
  | 'cards'
  | 'mimetic'
  | 'sentence'
  | 'spelling'
  | 'opposite'
  | 'counter'
  | 'honorific'
  | 'punctuation'
  | 'reading'
  | 'initial'
  | 'blend'
  | 'time'
  | 'feeling'
  | 'confusing'
  | 'chain'
  | 'worksheet'
  | 'sheets'
  | 'quizSheet'
  | 'grade2Sheet'
  | 'readingSheet'
  | 'records';

export type ActivityKey =
  | 'l1'
  | 'l2'
  | 'l3'
  | 'l4'
  | 'match'
  | 'dictation'
  | 'mimetic'
  | 'sentence'
  | 'spelling'
  | 'opposite'
  | 'counter'
  | 'honorific'
  | 'punctuation'
  | 'reading'
  | 'initial'
  | 'blend'
  | 'time'
  | 'feeling'
  | 'confusing'
  | 'chain';

export interface ActivityRecords {
  stars: Record<ActivityKey, number>;
  rounds: Record<ActivityKey, number>;
  todayDate: string;
  todayRounds: number;
}

export interface WordItem {
  id: string;
  level: LearningLevel;
  word: string;
  jamo: string[];
  emoji: string;
  hintText: string;
}

export interface ClearedLevelsMap {
  1: boolean;
  2: boolean;
  3: boolean;
  4: boolean;
}

export interface AppState {
  currentLevel: LearningLevel;
  questionIndex: number; // 0 ~ 4
  stars: number;
  isAudioMuted: boolean;
}
