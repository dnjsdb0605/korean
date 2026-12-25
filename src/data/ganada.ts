export interface ConsonantEntry {
  jamo: string;
  name: string;
  choseongIndex: number;
}

export interface VowelEntry {
  jamo: string;
  sound: string;
  jungseongIndex: number;
}

export interface BatchimEntry {
  jamo: string;
  name: string;
  jongseongIndex: number;
  sameSoundAs?: string;
}

export const BASIC_CONSONANTS: ConsonantEntry[] = [
  { jamo: 'ㄱ', name: '기역', choseongIndex: 0 },
  { jamo: 'ㄴ', name: '니은', choseongIndex: 2 },
  { jamo: 'ㄷ', name: '디귿', choseongIndex: 3 },
  { jamo: 'ㄹ', name: '리을', choseongIndex: 5 },
  { jamo: 'ㅁ', name: '미음', choseongIndex: 6 },
  { jamo: 'ㅂ', name: '비읍', choseongIndex: 7 },
  { jamo: 'ㅅ', name: '시옷', choseongIndex: 9 },
  { jamo: 'ㅇ', name: '이응', choseongIndex: 11 },
  { jamo: 'ㅈ', name: '지읒', choseongIndex: 12 },
  { jamo: 'ㅊ', name: '치읓', choseongIndex: 14 },
  { jamo: 'ㅋ', name: '키읔', choseongIndex: 15 },
  { jamo: 'ㅌ', name: '티읕', choseongIndex: 16 },
  { jamo: 'ㅍ', name: '피읖', choseongIndex: 17 },
  { jamo: 'ㅎ', name: '히읗', choseongIndex: 18 },
];

export const BASIC_VOWELS: VowelEntry[] = [
  { jamo: 'ㅏ', sound: '아', jungseongIndex: 0 },
  { jamo: 'ㅑ', sound: '야', jungseongIndex: 2 },
  { jamo: 'ㅓ', sound: '어', jungseongIndex: 4 },
  { jamo: 'ㅕ', sound: '여', jungseongIndex: 6 },
  { jamo: 'ㅗ', sound: '오', jungseongIndex: 8 },
  { jamo: 'ㅛ', sound: '요', jungseongIndex: 12 },
  { jamo: 'ㅜ', sound: '우', jungseongIndex: 13 },
  { jamo: 'ㅠ', sound: '유', jungseongIndex: 17 },
  { jamo: 'ㅡ', sound: '으', jungseongIndex: 18 },
  { jamo: 'ㅣ', sound: '이', jungseongIndex: 20 },
];

export const BATCHIMS: BatchimEntry[] = [
  { jamo: 'ㄱ', name: '기역', jongseongIndex: 1 },
  { jamo: 'ㄴ', name: '니은', jongseongIndex: 4 },
  { jamo: 'ㄷ', name: '디귿', jongseongIndex: 7 },
  { jamo: 'ㄹ', name: '리을', jongseongIndex: 8 },
  { jamo: 'ㅁ', name: '미음', jongseongIndex: 16 },
  { jamo: 'ㅂ', name: '비읍', jongseongIndex: 17 },
  { jamo: 'ㅅ', name: '시옷', jongseongIndex: 19, sameSoundAs: 'ㄷ' },
  { jamo: 'ㅇ', name: '이응', jongseongIndex: 21 },
  { jamo: 'ㅈ', name: '지읒', jongseongIndex: 22, sameSoundAs: 'ㄷ' },
  { jamo: 'ㅊ', name: '치읓', jongseongIndex: 23, sameSoundAs: 'ㄷ' },
  { jamo: 'ㅋ', name: '키읔', jongseongIndex: 24, sameSoundAs: 'ㄱ' },
  { jamo: 'ㅌ', name: '티읕', jongseongIndex: 25, sameSoundAs: 'ㄷ' },
  { jamo: 'ㅍ', name: '피읖', jongseongIndex: 26, sameSoundAs: 'ㅂ' },
  { jamo: 'ㅎ', name: '히읗', jongseongIndex: 27, sameSoundAs: 'ㄷ' },
];

const HANGUL_BASE_CODE = 0xac00;
const JUNGSEONG_COUNT = 21;
const JONGSEONG_COUNT = 28;

export function composeSyllable(
  choseongIndex: number,
  jungseongIndex: number,
  jongseongIndex = 0
): string {
  const codePoint =
    HANGUL_BASE_CODE +
    choseongIndex * JUNGSEONG_COUNT * JONGSEONG_COUNT +
    jungseongIndex * JONGSEONG_COUNT +
    jongseongIndex;
  return String.fromCharCode(codePoint);
}
