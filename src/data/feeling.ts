/** 마음을 나타내는 말(2학년): 짧은 글을 읽고 '나는 ___.'에 어울리는 말을 골라요 */
import { rememberRound, shuffleFresh } from './hangulData';

export type FeelingWord =
  | '기뻐요'
  | '슬퍼요'
  | '무서워요'
  | '화나요'
  | '놀랐어요'
  | '부끄러워요'
  | '심심해요'
  | '고마워요'
  | '미안해요'
  | '부러워요'
  | '떨려요'
  | '궁금해요';

/** 언제 쓰는 말인지. '‘기뻐요’는 좋은 일이 생겼을 때 써요'처럼 보여 줘요 */
export const FEELING_WHEN: Record<FeelingWord, string> = {
  기뻐요: '좋은 일이 생겼을 때',
  슬퍼요: '눈물이 날 만큼 마음이 아플 때',
  무서워요: '겁이 날 때',
  화나요: '싫은 일을 당했을 때',
  놀랐어요: '갑자기 깜짝 놀랄 일이 생겼을 때',
  부끄러워요: '창피해서 숨고 싶을 때',
  심심해요: '할 일이 없을 때',
  고마워요: '누가 나를 도와주었을 때',
  미안해요: '내가 잘못했을 때',
  부러워요: '나도 갖고 싶을 때',
  떨려요: '가슴이 두근두근할 때',
  궁금해요: '모르는 것을 알고 싶을 때',
};

export interface FeelingPuzzle {
  id: string;
  /** 무슨 일이 있었는지 알려 주는 문장 (마침표까지) */
  story: string;
  answer: FeelingWord;
  /** 다른 보기 2개. 이 일에 함께 어울릴 수 있는 말은 넣지 않아요 */
  wrongs: [FeelingWord, FeelingWord];
}

export const FEELING_PUZZLES: FeelingPuzzle[] = [
  { id: 'present', story: '갖고 싶던 생일 선물을 받았어요.', answer: '기뻐요', wrongs: ['화나요', '무서워요'] },
  { id: 'race', story: '달리기에서 일 등을 했어요.', answer: '기뻐요', wrongs: ['슬퍼요', '부끄러워요'] },
  { id: 'moving', story: '친한 친구가 멀리 이사를 갔어요.', answer: '슬퍼요', wrongs: ['기뻐요', '고마워요'] },
  { id: 'fish', story: '키우던 물고기가 하늘나라로 갔어요.', answer: '슬퍼요', wrongs: ['기뻐요', '궁금해요'] },
  { id: 'night', story: '깜깜한 밤에 이상한 소리가 들려요.', answer: '무서워요', wrongs: ['고마워요', '부러워요'] },
  { id: 'monster', story: '꿈에서 커다란 괴물이 쫓아왔어요.', answer: '무서워요', wrongs: ['심심해요', '미안해요'] },
  { id: 'torn', story: '동생이 내 그림을 일부러 찢었어요.', answer: '화나요', wrongs: ['고마워요', '심심해요'] },
  { id: 'teasing', story: '친구가 자꾸 나를 놀려요.', answer: '화나요', wrongs: ['기뻐요', '궁금해요'] },
  { id: 'balloon', story: '풍선이 갑자기 펑 터졌어요.', answer: '놀랐어요', wrongs: ['심심해요', '부러워요'] },
  { id: 'door', story: '동생이 문 뒤에서 왁 하고 튀어나왔어요.', answer: '놀랐어요', wrongs: ['고마워요', '미안해요'] },
  { id: 'fart', story: '친구들 앞에서 방귀를 뀌었어요.', answer: '부끄러워요', wrongs: ['부러워요', '고마워요'] },
  { id: 'pajama', story: '잠옷 바지를 입고 학교에 갔어요.', answer: '부끄러워요', wrongs: ['궁금해요', '고마워요'] },
  { id: 'alone', story: '같이 놀 사람도 없고 할 일도 없어요.', answer: '심심해요', wrongs: ['미안해요', '놀랐어요'] },
  { id: 'umbrella', story: '비 오는 날 친구가 우산을 씌워 주었어요.', answer: '고마워요', wrongs: ['무서워요', '궁금해요'] },
  { id: 'carry', story: '친구가 무거운 짐을 들어 주었어요.', answer: '고마워요', wrongs: ['화나요', '떨려요'] },
  { id: 'cup', story: '내가 친구의 컵을 깨뜨렸어요.', answer: '미안해요', wrongs: ['심심해요', '부러워요'] },
  { id: 'promise', story: '내가 친구와 한 약속을 어겼어요.', answer: '미안해요', wrongs: ['고마워요', '기뻐요'] },
  { id: 'bike', story: '나도 갖고 싶은 자전거를 친구가 샀어요.', answer: '부러워요', wrongs: ['미안해요', '무서워요'] },
  { id: 'stage', story: '이제 곧 무대에 올라가 노래를 불러요.', answer: '떨려요', wrongs: ['심심해요', '화나요'] },
  { id: 'box', story: '선물 상자에 무엇이 들어 있을까요?', answer: '궁금해요', wrongs: ['미안해요', '화나요'] },
];

/** 한 판 5문제. 다섯 마음이 모두 다르고, 방금 푼 문제는 뒤로 미뤄요 */
export function pickFeelingRound(count = 5): FeelingPuzzle[] {
  const picked: FeelingPuzzle[] = [];
  for (const puzzle of shuffleFresh('feeling', FEELING_PUZZLES, (p) => p.id)) {
    if (picked.length < count && !picked.some((p) => p.answer === puzzle.answer)) picked.push(puzzle);
  }
  return rememberRound('feeling', picked, (p) => p.id);
}

/** 고른 말을 언제 쓰는지 알려 주는 도움말 */
export function feelingHelpText(word: FeelingWord): string {
  return `‘${word}’는 ${FEELING_WHEN[word]} 써요`;
}
