/** 헷갈리는 말(2학년): 모양이나 소리가 비슷하지만 뜻이 다른 두 말 중에서 문장에 맞는 말을 골라요 */
import { rememberRound, shuffleFresh } from './hangulData';

export interface ConfusingPuzzle {
  id: string;
  /** 짝 이름. 짝마다 두 문제가 있고 답이 서로 달라요 */
  pair: string;
  /** WordIllustration 그림 */
  wordId: string;
  /** 그림 이름 */
  label: string;
  /** 빈칸(___)이 하나 있는 문장. 마침표는 빼고 써요 */
  sentence: string;
  answer: string;
  wrong: string;
  /** 두 말을 언제 쓰는지. 고른 뒤에 버튼 안에 보여 줘요 */
  answerWhen: string;
  wrongWhen: string;
}

/** 짝 하나로 두 문제를 만들어요: [첫째 말, 쓰는 때], [둘째 말, 쓰는 때] */
function makePair(
  pair: string,
  [firstWhen, secondWhen]: [string, string],
  first: [wordId: string, label: string, sentence: string, answer: string, wrong: string],
  second: [wordId: string, label: string, sentence: string, answer: string, wrong: string]
): ConfusingPuzzle[] {
  const build = (row: typeof first, suffix: string, answerWhen: string, wrongWhen: string): ConfusingPuzzle => {
    const [wordId, label, sentence, answer, wrong] = row;
    return { id: `${pair}-${suffix}`, pair, wordId, label, sentence, answer, wrong, answerWhen, wrongWhen };
  };
  return [build(first, 'a', firstWhen, secondWhen), build(second, 'b', secondWhen, firstWhen)];
}

export const CONFUSING_PUZZLES: ConfusingPuzzle[] = [
  // 가르치다 / 가리키다
  ...makePair(
    'teach',
    ['모르는 것을 알려 줄 때', '손가락으로 콕 집어 보일 때'],
    ['l3-chilpan', '칠판', '선생님이 한글을 ___', '가르쳐요', '가리켜요'],
    ['l3-songarak', '손가락', '손가락으로 하늘을 ___', '가리켜요', '가르쳐요']
  ),
  // 잃어버리다 / 잊어버리다
  ...makePair(
    'lose',
    ['물건이 없어졌을 때', '기억이 나지 않을 때'],
    ['l3-janggap', '장갑', '놀이터에서 장갑을 ___', '잃어버렸어요', '잊어버렸어요'],
    ['l3-chingu', '친구', '새 친구의 이름을 ___', '잊어버렸어요', '잃어버렸어요']
  ),
  // 다르다 / 틀리다
  ...makePair(
    'differ',
    ['서로 같지 않을 때', '답이 맞지 않을 때'],
    ['l3-dongsaeng', '동생', '나와 동생은 나이가 ___', '달라요', '틀려요'],
    ['l3-yeonpil', '연필', '받아쓰기를 한 개 ___', '틀렸어요', '달랐어요']
  ),
  // 작다 / 적다
  ...makePair(
    'small',
    ['크기가 크지 않을 때', '수나 양이 많지 않을 때'],
    ['l3-gaemi', '개미', '개미는 몸집이 ___', '작아요', '적어요'],
    ['l2-bap', '밥', '그릇에 담긴 밥의 양이 ___', '적어요', '작아요']
  ),
  // 맞히다 / 맞추다
  ...makePair(
    'match',
    ['알맞은 답을 찾아냈을 때', '떨어진 것을 이어 붙일 때'],
    ['cf-quiz', '수수께끼', '수수께끼의 답을 ___', '맞혔어요', '맞췄어요'],
    ['cf-puzzle', '퍼즐', '흩어진 퍼즐 조각을 ___', '맞췄어요', '맞혔어요']
  ),
  // 붙이다 / 부치다
  ...makePair(
    'stick',
    ['떨어지지 않게 할 때', '편지나 짐을 보낼 때'],
    ['l3-gongchaek', '공책', '공책에 이름표를 ___', '붙여요', '부쳐요'],
    ['cf-letter', '편지', '우체국에서 편지를 ___', '부쳐요', '붙여요']
  ),
  // 낳다 / 낫다
  ...makePair(
    'birth',
    ['새끼나 알이 나올 때', '아픈 것이 없어졌을 때'],
    ['sp-dak', '닭', '닭이 달걀을 ___', '낳았어요', '나았어요'],
    ['cf-cold', '감기', '아팠던 감기가 다 ___', '나았어요', '낳았어요']
  ),
  // 메다 / 매다
  ...makePair(
    'tie',
    ['어깨에 걸칠 때', '끈을 묶을 때'],
    ['l3-chaekgabang', '책가방', '어깨에 책가방을 ___', '메요', '매요'],
    ['cf-shoe', '운동화', '풀린 신발 끈을 ___', '매요', '메요']
  ),
];

/** 한 판 5문제. 다섯 짝이 모두 다르고, 방금 푼 문제는 뒤로 미뤄요 */
export function pickConfusingRound(count = 5): ConfusingPuzzle[] {
  const picked: ConfusingPuzzle[] = [];
  for (const puzzle of shuffleFresh('confusing', CONFUSING_PUZZLES, (p) => p.id)) {
    if (picked.length < count && !picked.some((p) => p.pair === puzzle.pair)) picked.push(puzzle);
  }
  return rememberRound('confusing', picked, (p) => p.id);
}
