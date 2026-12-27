import {
  COUNTER_PUZZLES,
  HONORIFIC_PUZZLES,
  OPPOSITE_PUZZLES,
  PUNCTUATION_PUZZLES,
  READING_PUZZLES,
  ReadingPuzzle,
  SPELLING_PUZZLES,
  TIME_PUZZLES,
  shuffleArray,
} from './hangulData';

export type Grade2Kind = 'spelling' | 'opposite' | 'counter' | 'honorific' | 'punctuation' | 'time';
/** 'mix'는 여섯 놀이의 문제를 고루 섞은 것 */
export type Grade2Set = 'mix' | Grade2Kind;

export interface Grade2Item {
  id: string;
  kind: Grade2Kind;
  /** 그림. 반대말은 oppositeId로 그림 두 장을 그려요 */
  wordId?: string;
  oppositeId?: string;
  /** 빈칸(___)이 하나 있는 문장 */
  sentence: string;
  answer: string;
  choices: string[];
}

export const GRADE2_KINDS: Grade2Kind[] = ['spelling', 'opposite', 'counter', 'honorific', 'punctuation', 'time'];

const MARKS = ['.', '?', '!'];

/** 놀이에 나오는 문제를 그대로 종이 문제로 바꿔요 */
const ALL_ITEMS: Record<Grade2Kind, Grade2Item[]> = {
  spelling: SPELLING_PUZZLES.map((p) => ({
    id: `spelling-${p.wordId}`,
    kind: 'spelling',
    wordId: p.wordId,
    sentence: p.sentence,
    answer: p.answer,
    choices: [p.answer, p.wrong],
  })),
  opposite: OPPOSITE_PUZZLES.map((p) => ({
    id: `opposite-${p.id}`,
    kind: 'opposite',
    oppositeId: p.id,
    sentence: `${p.left} ↔ ___`,
    answer: p.right,
    choices: p.choices,
  })),
  counter: COUNTER_PUZZLES.map((p) => ({
    id: `counter-${p.wordId}`,
    kind: 'counter',
    wordId: p.wordId,
    sentence: p.sentence,
    answer: p.answer,
    choices: p.choices,
  })),
  honorific: HONORIFIC_PUZZLES.map((p) => ({
    id: `honorific-${p.id}`,
    kind: 'honorific',
    wordId: p.wordId,
    sentence: p.sentence,
    answer: p.polite,
    choices: [p.plain, p.polite],
  })),
  punctuation: PUNCTUATION_PUZZLES.map((p) => ({
    id: `punctuation-${p.id}`,
    kind: 'punctuation',
    wordId: p.wordId,
    sentence: `${p.sentence} ___`,
    answer: p.mark,
    choices: MARKS,
  })),
  time: TIME_PUZZLES.map((p) => ({
    id: `time-${p.id}`,
    kind: 'time',
    wordId: p.wordId,
    sentence: p.sentence,
    answer: p.answer,
    choices: p.choices,
  })),
};

/** 문장 부호는 언제나 마침표, 물음표, 느낌표 차례로 보여 줘요 */
const withShuffledChoices = (item: Grade2Item): Grade2Item =>
  item.kind === 'punctuation' ? item : { ...item, choices: shuffleArray(item.choices) };

/** 문장 부호는 세 가지가 고루 나오게 부호별로 번갈아 뽑아요 */
function shuffledPool(kind: Grade2Kind): Grade2Item[] {
  const pool = shuffleArray(ALL_ITEMS[kind]);
  if (kind !== 'punctuation') return pool;
  const byMark = shuffleArray(MARKS).map((mark) => pool.filter((item) => item.answer === mark));
  const longest = Math.max(...byMark.map((list) => list.length));
  return Array.from({ length: longest }, (_, i) => byMark.flatMap((list) => list.slice(i, i + 1))).flat();
}

/** count문제를 골라요. 'mix'는 8문제마다 여섯 놀이가 모두 나와요 */
export function buildGrade2Items(set: Grade2Set, count: number): Grade2Item[] {
  if (set !== 'mix') return shuffleArray(shuffledPool(set).slice(0, count)).map(withShuffledChoices);

  const pools = Object.fromEntries(GRADE2_KINDS.map((kind) => [kind, shuffledPool(kind)])) as Record<
    Grade2Kind,
    Grade2Item[]
  >;
  // 한 쪽에 두 번 나오는 놀이도 돌아가며 정해요
  const extras = shuffleArray(GRADE2_KINDS);
  const items: Grade2Item[] = [];
  for (let page = 0; items.length < count; page++) {
    const kinds = [...GRADE2_KINDS, extras[(page * 2) % 6], extras[(page * 2 + 1) % 6]];
    const usedPics = new Set<string>();
    const picked = kinds.map((kind) => {
      const pool = pools[kind];
      // 한 쪽에 같은 그림이 두 번 나오지 않게 골라요. 없으면 맨 앞 문제를 써요
      const at = Math.max(0, pool.findIndex((item) => !usedPics.has(item.wordId ?? item.id)));
      const [item] = pool.splice(at, 1);
      usedPics.add(item.wordId ?? item.id);
      return item;
    });
    items.push(...shuffleArray(picked));
  }
  return items.slice(0, count).map(withShuffledChoices);
}

/** 짧은 글을 count편 골라요. '누가·언제·어디·무엇·왜' 물음이 고루 나와요 */
export function buildReadingItems(count: number): ReadingPuzzle[] {
  const kinds = shuffleArray([...new Set(READING_PUZZLES.map((p) => p.kind))]);
  const pools = kinds.map((kind) => shuffleArray(READING_PUZZLES.filter((p) => p.kind === kind)));
  const picked: ReadingPuzzle[] = [];
  while (picked.length < count && pools.some((pool) => pool.length > 0)) {
    for (const pool of pools) {
      const puzzle = pool.pop();
      if (puzzle && picked.length < count) picked.push(puzzle);
    }
  }
  return picked.map((puzzle) => ({ ...puzzle, choices: shuffleArray(puzzle.choices) }));
}
