export type LearningLevel = 1 | 2 | 3 | 4;

export type ScreenView = 'home' | 'play' | 'complete' | 'chart' | 'match' | 'dictation' | 'cards' | 'mimetic' | 'sentence';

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
