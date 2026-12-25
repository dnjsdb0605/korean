import {
  ASSEMBLY_CONFIGS,
  BATCHIM_PUZZLES,
  HANGUL_WORDS,
  INITIAL_PUZZLES,
  getWordById,
  shuffleArray,
} from './hangulData';

export type QuizStage = 1 | 2 | 3 | 4;

export interface QuizItem {
  stage: QuizStage;
  wordId: string;
  word: string;
  answer: string;
  choices: string[];
  slots?: (string | null)[];
  targetIndex?: number;
  baseSyllable?: string;
}

const CHOSEONG = [
  'ㄱ',
  'ㄲ',
  'ㄴ',
  'ㄷ',
  'ㄸ',
  'ㄹ',
  'ㅁ',
  'ㅂ',
  'ㅃ',
  'ㅅ',
  'ㅆ',
  'ㅇ',
  'ㅈ',
  'ㅉ',
  'ㅊ',
  'ㅋ',
  'ㅌ',
  'ㅍ',
  'ㅎ',
];

const BASIC_CONSONANTS = [
  'ㄱ',
  'ㄴ',
  'ㄷ',
  'ㄹ',
  'ㅁ',
  'ㅂ',
  'ㅅ',
  'ㅇ',
  'ㅈ',
  'ㅊ',
  'ㅋ',
  'ㅌ',
  'ㅍ',
  'ㅎ',
];

const SIMILAR_CONSONANT_PAIR: Record<string, string> = {
  ㄱ: 'ㅋ',
  ㅋ: 'ㄱ',
  ㄷ: 'ㅌ',
  ㅌ: 'ㄷ',
  ㅂ: 'ㅍ',
  ㅍ: 'ㅂ',
  ㅈ: 'ㅊ',
  ㅊ: 'ㅈ',
};

const PERSON_WORDS = new Set(['엄마', '아빠', '할머니', '동생', '친구']);

function getFirstConsonant(word: string): string {
  const first = word.charAt(0);
  const code = first.charCodeAt(0) - 0xac00;
  if (code >= 0 && code <= 11171) {
    return CHOSEONG[Math.floor(code / 588)];
  }
  return first;
}

function stripBatchim(syllable: string): string {
  const code = syllable.charCodeAt(0) - 0xac00;
  if (code >= 0 && code <= 11171) {
    return String.fromCharCode(0xac00 + code - (code % 28));
  }
  return syllable;
}

function takeUniqueByWordId<T>(
  items: T[],
  getWordId: (item: T) => string,
  count: number
): T[] {
  const picked: T[] = [];
  const seen = new Set<string>();
  for (const item of shuffleArray(items)) {
    const id = getWordId(item);
    if (seen.has(id)) continue;
    seen.add(id);
    picked.push(item);
    if (picked.length >= count) break;
  }
  return picked;
}

function buildStage1Items(count: number): QuizItem[] {
  const picked = takeUniqueByWordId(
    INITIAL_PUZZLES,
    (puzzle) => puzzle.answerId,
    count
  );

  return picked.map((puzzle) => {
    const wordItem = getWordById(puzzle.answerId);
    const word = wordItem?.word ?? '';
    const answer = puzzle.jamo;

    const wrongs: string[] = [];
    for (const wrongId of puzzle.wrongIds) {
      const wrongWord = getWordById(wrongId)?.word ?? '';
      if (!wrongWord) continue;
      const consonant = getFirstConsonant(wrongWord);
      if (consonant && consonant !== answer && !wrongs.includes(consonant)) {
        wrongs.push(consonant);
      }
      if (wrongs.length >= 2) break;
    }

    if (wrongs.length < 2) {
      const similar = SIMILAR_CONSONANT_PAIR[answer];
      const candidates = shuffleArray(
        BASIC_CONSONANTS.filter(
          (c) => c !== answer && c !== similar && !wrongs.includes(c)
        )
      );
      for (const candidate of candidates) {
        wrongs.push(candidate);
        if (wrongs.length >= 2) break;
      }
    }

    return {
      stage: 1,
      wordId: puzzle.answerId,
      word,
      answer,
      choices: shuffleArray([answer, wrongs[0], wrongs[1]]),
    };
  });
}

function buildStage2Items(count: number): QuizItem[] {
  const picked = takeUniqueByWordId(
    Object.values(ASSEMBLY_CONFIGS),
    (config) => config.wordId,
    count
  );

  return picked.map((config) => {
    const word = getWordById(config.wordId)?.word ?? '';
    return {
      stage: 2,
      wordId: config.wordId,
      word,
      answer: config.correctJamo,
      choices: [...config.choices],
      slots: config.slots.map((slot) => slot.value),
      targetIndex: config.highlightIndex,
    };
  });
}

function buildStage3Items(count: number): QuizItem[] {
  const level3Words = HANGUL_WORDS.filter((item) => item.level === 3);
  const picked = takeUniqueByWordId(level3Words, (item) => item.id, count);

  return picked.map((target) => {
    const isPerson = PERSON_WORDS.has(target.word);
    const eligible = level3Words.filter(
      (item) =>
        item.id !== target.id && (!isPerson || !PERSON_WORDS.has(item.word))
    );

    const sameLength = shuffleArray(
      eligible.filter((item) => item.word.length === target.word.length)
    );
    const diffLength = shuffleArray(
      eligible.filter((item) => item.word.length !== target.word.length)
    );
    const distractors = [...sameLength, ...diffLength].slice(0, 2);

    return {
      stage: 3,
      wordId: target.id,
      word: target.word,
      answer: target.word,
      choices: shuffleArray([
        target.word,
        ...distractors.map((item) => item.word),
      ]),
    };
  });
}

function buildStage4Items(count: number): QuizItem[] {
  const picked = takeUniqueByWordId(
    BATCHIM_PUZZLES,
    (puzzle) => puzzle.wordId,
    count
  );

  return picked.map((puzzle) => {
    const word = getWordById(puzzle.wordId)?.word ?? '';
    const chars = Array.from(word);
    const targetChar = chars[puzzle.syllableIndex] ?? '';
    return {
      stage: 4,
      wordId: puzzle.wordId,
      word,
      answer: puzzle.answer,
      choices: [...puzzle.choices],
      targetIndex: puzzle.syllableIndex,
      baseSyllable: stripBatchim(targetChar),
    };
  });
}

export function buildQuizItems(stage: QuizStage, count: number): QuizItem[] {
  switch (stage) {
    case 1:
      return buildStage1Items(count);
    case 2:
      return buildStage2Items(count);
    case 3:
      return buildStage3Items(count);
    case 4:
      return buildStage4Items(count);
  }
}
