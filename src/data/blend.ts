import { INITIAL_NAMES, getWordById, rememberRound, shuffleArray, shuffleFresh } from './hangulData';
import { BASIC_VOWELS } from './ganada';

/** 글자 더하기: 'vowel'은 ㄱ + ㅗ = 고, 'batchim'은 고 + ㅁ = 곰 */
export interface BlendPuzzle {
  kind: 'vowel' | 'batchim';
  base: string;
  add: string;
  answer: string;
  /** 모음이나 자음, 받침이 하나씩 다른 글자 3개 */
  wrongs: string[];
  /** 맞힌 뒤에 보여 줄 그림. 'vowel'은 답으로 시작하는 낱말, 'batchim'은 답과 똑같은 낱말 */
  wordId: string;
}

export const BLEND_PUZZLES: BlendPuzzle[] = [
  { kind: 'vowel', base: 'ㄱ', add: 'ㅗ', answer: '고', wrongs: ['구', '가', '노'], wordId: 'l3-goyangi' },
  { kind: 'vowel', base: 'ㄴ', add: 'ㅏ', answer: '나', wrongs: ['너', '노', '다'], wordId: 'l2-nabi' },
  { kind: 'vowel', base: 'ㅇ', add: 'ㅗ', answer: '오', wrongs: ['우', '아', '호'], wordId: 'l2-ori' },
  { kind: 'vowel', base: 'ㅍ', add: 'ㅗ', answer: '포', wrongs: ['푸', '파', '보'], wordId: 'l2-podo' },
  { kind: 'vowel', base: 'ㄷ', add: 'ㅜ', answer: '두', wrongs: ['도', '디', '무'], wordId: 'l2-dubu' },
  { kind: 'vowel', base: 'ㅁ', add: 'ㅗ', answer: '모', wrongs: ['무', '마', '소'], wordId: 'l2-moja' },
  { kind: 'vowel', base: 'ㅂ', add: 'ㅏ', answer: '바', wrongs: ['버', '보', '사'], wordId: 'l2-banana' },
  { kind: 'vowel', base: 'ㅎ', add: 'ㅏ', answer: '하', wrongs: ['허', '호', '아'], wordId: 'l2-hama' },
  { kind: 'vowel', base: 'ㄱ', add: 'ㅣ', answer: '기', wrongs: ['가', '그', '이'], wordId: 'l2-gicha' },
  { kind: 'vowel', base: 'ㄱ', add: 'ㅓ', answer: '거', wrongs: ['가', '고', '서'], wordId: 'l2-geomi' },
  { kind: 'vowel', base: 'ㅍ', add: 'ㅣ', answer: '피', wrongs: ['파', '푸', '비'], wordId: 'l2-pija' },
  { kind: 'vowel', base: 'ㅊ', add: 'ㅣ', answer: '치', wrongs: ['차', '추', '지'], wordId: 'l2-chima' },
  { kind: 'vowel', base: 'ㅇ', add: 'ㅜ', answer: '우', wrongs: ['오', '어', '주'], wordId: 'l2-uyu' },
  { kind: 'vowel', base: 'ㄱ', add: 'ㅜ', answer: '구', wrongs: ['고', '거', '누'], wordId: 'l3-gureum' },
  { kind: 'vowel', base: 'ㅅ', add: 'ㅜ', answer: '수', wrongs: ['소', '서', '주'], wordId: 'l3-subak' },
  { kind: 'vowel', base: 'ㅌ', add: 'ㅗ', answer: '토', wrongs: ['투', '타', '도'], wordId: 'l3-tokki' },
  { kind: 'vowel', base: 'ㅎ', add: 'ㅗ', answer: '호', wrongs: ['후', '하', '모'], wordId: 'l3-horangi' },
  { kind: 'vowel', base: 'ㅈ', add: 'ㅏ', answer: '자', wrongs: ['저', '조', '차'], wordId: 'l3-jadongcha' },
  { kind: 'vowel', base: 'ㅁ', add: 'ㅜ', answer: '무', wrongs: ['모', '머', '구'], wordId: 'l3-mujigae' },
  { kind: 'vowel', base: 'ㅂ', add: 'ㅣ', answer: '비', wrongs: ['바', '부', '미'], wordId: 'l3-bihaenggi' },
  { kind: 'vowel', base: 'ㅈ', add: 'ㅣ', answer: '지', wrongs: ['자', '주', '시'], wordId: 'l3-jiugae' },
  { kind: 'vowel', base: 'ㅇ', add: 'ㅏ', answer: '아', wrongs: ['어', '오', '나'], wordId: 'l3-appa' },
  { kind: 'vowel', base: 'ㄷ', add: 'ㅏ', answer: '다', wrongs: ['더', '도', '가'], wordId: 'l3-daramjwi' },
  { kind: 'vowel', base: 'ㅂ', add: 'ㅓ', answer: '버', wrongs: ['바', '보', '저'], wordId: 'l3-beoseot' },
  { kind: 'vowel', base: 'ㄹ', add: 'ㅗ', answer: '로', wrongs: ['루', '라', '모'], wordId: 'l3-robot' },
  { kind: 'vowel', base: 'ㅇ', add: 'ㅕ', answer: '여', wrongs: ['야', '요', '혀'], wordId: 'l3-yeou' },
  { kind: 'vowel', base: 'ㅋ', add: 'ㅗ', answer: '코', wrongs: ['쿠', '카', '고'], wordId: 'l3-kokkiri' },
  { kind: 'vowel', base: 'ㅅ', add: 'ㅏ', answer: '사', wrongs: ['서', '소', '자'], wordId: 'l2-sagwa' },
  { kind: 'batchim', base: '고', add: 'ㅁ', answer: '곰', wrongs: ['공', '곤', '감'], wordId: 'l2-gom' },
  { kind: 'batchim', base: '사', add: 'ㄴ', answer: '산', wrongs: ['삼', '살', '손'], wordId: 'l2-san' },
  { kind: 'batchim', base: '벼', add: 'ㄹ', answer: '별', wrongs: ['변', '병', '벌'], wordId: 'l2-byeol' },
  { kind: 'batchim', base: '다', add: 'ㄹ', answer: '달', wrongs: ['단', '답', '돌'], wordId: 'l2-dal' },
  { kind: 'batchim', base: '고', add: 'ㅇ', answer: '공', wrongs: ['곰', '곡', '강'], wordId: 'l2-gong' },
  { kind: 'batchim', base: '채', add: 'ㄱ', answer: '책', wrongs: ['챙', '챈', '척'], wordId: 'l2-chaek' },
  { kind: 'batchim', base: '무', add: 'ㄴ', answer: '문', wrongs: ['물', '뭉', '만'], wordId: 'l2-mun' },
  { kind: 'batchim', base: '누', add: 'ㄴ', answer: '눈', wrongs: ['눌', '눕', '논'], wordId: 'l2-nun' },
  { kind: 'batchim', base: '바', add: 'ㅂ', answer: '밥', wrongs: ['밤', '박', '법'], wordId: 'l2-bap' },
  { kind: 'batchim', base: '무', add: 'ㄹ', answer: '물', wrongs: ['문', '묵', '말'], wordId: 'l2-mul' },
  { kind: 'batchim', base: '규', add: 'ㄹ', answer: '귤', wrongs: ['균', '귬', '굴'], wordId: 'l2-gyul' },
  { kind: 'batchim', base: '배', add: 'ㅁ', answer: '뱀', wrongs: ['백', '밴', '범'], wordId: 'l2-baem' },
  { kind: 'batchim', base: '커', add: 'ㅂ', answer: '컵', wrongs: ['컴', '컨', '콥'], wordId: 'l2-keop' },
  { kind: 'batchim', base: '지', add: 'ㅂ', answer: '집', wrongs: ['짐', '징', '잡'], wordId: 'l2-jip' },
  { kind: 'batchim', base: '오', add: 'ㅅ', answer: '옷', wrongs: ['온', '옹', '웃'], wordId: 'l2-ot' },
  { kind: 'batchim', base: '비', add: 'ㅅ', answer: '빗', wrongs: ['빈', '빙', '벗'], wordId: 'l2-bit' },
  { kind: 'batchim', base: '바', add: 'ㄹ', answer: '발', wrongs: ['반', '밤', '벌'], wordId: 'l3-bal' },
  { kind: 'batchim', base: '빠', add: 'ㅇ', answer: '빵', wrongs: ['빤', '빰', '뻥'], wordId: 'l3-ppang' },
  { kind: 'batchim', base: '떠', add: 'ㄱ', answer: '떡', wrongs: ['떵', '떤', '딱'], wordId: 'l3-tteok' },
];

const CONSONANTS = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const VOWELS = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const FINALS = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';

const vowelSound = (vowel: string) => BASIC_VOWELS.find((v) => v.jamo === vowel)?.sound ?? vowel;

/** 문제를 읽어 줄 말. 답은 말하지 않아요 */
export function blendPromptSpeech(puzzle: BlendPuzzle): string {
  return puzzle.kind === 'vowel'
    ? `${INITIAL_NAMES[puzzle.base]}과 ${vowelSound(puzzle.add)}를 더하면 무슨 글자가 될까요?`
    : `${puzzle.base}에 받침 ${INITIAL_NAMES[puzzle.add]}을 더하면 무슨 글자가 될까요?`;
}

/** 맞힌 뒤에 보여 주고 읽어 줄 말: '고양이의 고' 또는 '곰' */
export function blendRewardText(puzzle: BlendPuzzle): string {
  const word = getWordById(puzzle.wordId)?.word ?? puzzle.answer;
  return puzzle.kind === 'vowel' ? `${word}의 ${puzzle.answer}` : word;
}

/** 틀린 글자를 골랐을 때, 그 글자가 어떻게 만들어졌는지 알려 줘요. spoken이면 자음과 모음을 이름으로 바꿔 소리 내기 좋게 해요 */
export function blendHelpText(choice: string, spoken = false): string {
  const code = choice.charCodeAt(0) - 0xac00;
  const final = code % 28;
  if (final === 0) {
    const consonant = CONSONANTS[Math.floor(code / 588)];
    const vowel = VOWELS[Math.floor((code % 588) / 28)];
    return `‘${choice}’는 ${spoken ? INITIAL_NAMES[consonant] : consonant}과 ${spoken ? vowelSound(vowel) : vowel}를 더한 글자예요`;
  }
  return `‘${choice}’은 ${String.fromCharCode(0xac00 + code - final)}에 받침 ${spoken ? INITIAL_NAMES[FINALS[final]] : FINALS[final]}을 더한 글자예요`;
}

/** 한 판 5문제: 자음과 모음 더하기 3문제 뒤에 받침 더하기 2문제. 방금 푼 문제는 피해요 */
export function pickBlendRound(): BlendPuzzle[] {
  const idOf = (puzzle: BlendPuzzle) => puzzle.answer;
  const pool = shuffleFresh('blend', BLEND_PUZZLES, idOf);
  const vowels: BlendPuzzle[] = [];
  for (const puzzle of pool) {
    // 한 판에 같은 자음이나 같은 모음이 두 번 나오지 않게 해요
    if (puzzle.kind !== 'vowel' || vowels.some((v) => v.base === puzzle.base || v.add === puzzle.add)) continue;
    vowels.push(puzzle);
    if (vowels.length === 3) break;
  }
  const batchims = pool.filter((puzzle) => puzzle.kind === 'batchim').slice(0, 2);
  return rememberRound('blend', [...vowels, ...batchims], idOf);
}

/** 보기 4개를 섞어요 */
export const blendChoices = (puzzle: BlendPuzzle): string[] => shuffleArray([puzzle.answer, ...puzzle.wrongs]);
