import { LearningLevel, WordItem } from '../types/app';

export type Point2D = [number, number];

export interface JamoStrokeInfo {
  jamo: string;
  name: string;
  spokenText: string;
  category: '자음' | '모음';
  sampleWord: string;
  strokes: Point2D[][];
}

export interface AssemblySlot {
  value: string | null; // null represents the blank slot [ ? ]
  role: '초성' | '중성' | '종성';
}

export interface AssemblyPuzzleConfig {
  wordId: string;
  targetSyllable: string;
  highlightIndex: number; // Which syllable index in WordItem.word is being assembled
  slots: AssemblySlot[];
  correctJamo: string;
  choices: string[]; // 4 jamo tiles
}

export interface BatchimPuzzle {
  wordId: string;
  syllableIndex: number;
  answer: string;
  choices: string[];
  /** 쓰는 글자와 소리가 다른 받침일 때만 써요 (숲 → 숩) */
  sound?: string;
  /** 보기 중에서 answer와 소리가 같은 받침 (숲의 ㅂ) */
  sameSound?: string;
}

function createCircleStroke(cx: number, cy: number, r: number, steps = 16): Point2D[] {
  const pts: Point2D[] = [];
  // Counter-clockwise from top (12 o'clock) — standard Korean ㅇ stroke order
  for (let i = 0; i <= steps; i++) {
    const angle = -Math.PI / 2 - (i / steps) * Math.PI * 2;
    pts.push([
      Number((cx + Math.cos(angle) * r).toFixed(3)),
      Number((cy + Math.sin(angle) * r).toFixed(3)),
    ]);
  }
  return pts;
}

/**
 * 초등 1·2학년 낱말과 자모. 1단계 자모, 2단계 글자 조립, 3단계 낱말 퀴즈, 4단계 받침에만 나오는 낱말
 */
export const HANGUL_WORDS: WordItem[] = [
  // ===== Level 1: 자음·모음 친해지기 (40 items) =====
  { id: 'l1-giyeok', level: 1, word: 'ㄱ', jamo: ['ㄱ'], emoji: '🦒', hintText: '기린의 ㄱ' },
  { id: 'l1-nieun', level: 1, word: 'ㄴ', jamo: ['ㄴ'], emoji: '🦋', hintText: '나비의 ㄴ' },
  { id: 'l1-digeut', level: 1, word: 'ㄷ', jamo: ['ㄷ'], emoji: '🐿️', hintText: '다람쥐의 ㄷ' },
  { id: 'l1-rieul', level: 1, word: 'ㄹ', jamo: ['ㄹ'], emoji: '📻', hintText: '라디오의 ㄹ' },
  { id: 'l1-mieum', level: 1, word: 'ㅁ', jamo: ['ㅁ'], emoji: '🧢', hintText: '모자의 ㅁ' },
  { id: 'l1-bieup', level: 1, word: 'ㅂ', jamo: ['ㅂ'], emoji: '🍌', hintText: '바나나의 ㅂ' },
  { id: 'l1-siot', level: 1, word: 'ㅅ', jamo: ['ㅅ'], emoji: '🍎', hintText: '사과의 ㅅ' },
  { id: 'l1-ieung', level: 1, word: 'ㅇ', jamo: ['ㅇ'], emoji: '🦆', hintText: '오리의 ㅇ' },
  { id: 'l1-jieut', level: 1, word: 'ㅈ', jamo: ['ㅈ'], emoji: '🚗', hintText: '자동차의 ㅈ' },
  { id: 'l1-chieut', level: 1, word: 'ㅊ', jamo: ['ㅊ'], emoji: '🧀', hintText: '치즈의 ㅊ' },
  { id: 'l1-kieuk', level: 1, word: 'ㅋ', jamo: ['ㅋ'], emoji: '🐘', hintText: '코끼리의 ㅋ' },
  { id: 'l1-tieut', level: 1, word: 'ㅌ', jamo: ['ㅌ'], emoji: '🍅', hintText: '토마토의 ㅌ' },
  { id: 'l1-pieup', level: 1, word: 'ㅍ', jamo: ['ㅍ'], emoji: '🍇', hintText: '포도의 ㅍ' },
  { id: 'l1-hieut', level: 1, word: 'ㅎ', jamo: ['ㅎ'], emoji: '🐯', hintText: '호랑이의 ㅎ' },
  { id: 'l1-ssanggiyeok', level: 1, word: 'ㄲ', jamo: ['ㄲ'], emoji: '🌸', hintText: '꽃의 ㄲ' },
  { id: 'l1-ssangdigeut', level: 1, word: 'ㄸ', jamo: ['ㄸ'], emoji: '🍓', hintText: '딸기의 ㄸ' },
  { id: 'l1-ssangbieup', level: 1, word: 'ㅃ', jamo: ['ㅃ'], emoji: '🍞', hintText: '빵의 ㅃ' },
  { id: 'l1-ssangsiot', level: 1, word: 'ㅆ', jamo: ['ㅆ'], emoji: '🌱', hintText: '씨앗의 ㅆ' },
  { id: 'l1-ssangjieut', level: 1, word: 'ㅉ', jamo: ['ㅉ'], emoji: '🍜', hintText: '짜장면의 ㅉ' },
  { id: 'l1-a', level: 1, word: 'ㅏ', jamo: ['ㅏ'], emoji: '👶', hintText: '아기의 ㅏ' },
  { id: 'l1-ya', level: 1, word: 'ㅑ', jamo: ['ㅑ'], emoji: '⚾', hintText: '야구의 ㅑ' },
  { id: 'l1-eo', level: 1, word: 'ㅓ', jamo: ['ㅓ'], emoji: '🤱', hintText: '어머니의 ㅓ' },
  { id: 'l1-yeo', level: 1, word: 'ㅕ', jamo: ['ㅕ'], emoji: '🦊', hintText: '여우의 ㅕ' },
  { id: 'l1-o', level: 1, word: 'ㅗ', jamo: ['ㅗ'], emoji: '🥒', hintText: '오이의 ㅗ' },
  { id: 'l1-yo', level: 1, word: 'ㅛ', jamo: ['ㅛ'], emoji: '🪀', hintText: '요요의 ㅛ' },
  { id: 'l1-u', level: 1, word: 'ㅜ', jamo: ['ㅜ'], emoji: '🥛', hintText: '우유의 ㅜ' },
  { id: 'l1-yu', level: 1, word: 'ㅠ', jamo: ['ㅠ'], emoji: '👻', hintText: '유령의 ㅠ' },
  { id: 'l1-eu', level: 1, word: 'ㅡ', jamo: ['ㅡ'], emoji: '🖼️', hintText: '그림의 ㅡ' },
  { id: 'l1-i', level: 1, word: 'ㅣ', jamo: ['ㅣ'], emoji: '🦷', hintText: '이빨의 ㅣ' },
  { id: 'l1-ae', level: 1, word: 'ㅐ', jamo: ['ㅐ'], emoji: '🐜', hintText: '개미의 ㅐ' },
  { id: 'l1-e', level: 1, word: 'ㅔ', jamo: ['ㅔ'], emoji: '🦀', hintText: '게의 ㅔ' },
  { id: 'l1-wa', level: 1, word: 'ㅘ', jamo: ['ㅘ'], emoji: '🍪', hintText: '과자의 ㅘ' },
  { id: 'l1-wo', level: 1, word: 'ㅝ', jamo: ['ㅝ'], emoji: '🐒', hintText: '원숭이의 ㅝ' },
  { id: 'l1-oe', level: 1, word: 'ㅚ', jamo: ['ㅚ'], emoji: '👽', hintText: '외계인의 ㅚ' },
  { id: 'l1-wi', level: 1, word: 'ㅟ', jamo: ['ㅟ'], emoji: '👂', hintText: '귀의 ㅟ' },
  { id: 'l1-ui', level: 1, word: 'ㅢ', jamo: ['ㅢ'], emoji: '🪑', hintText: '의자의 ㅢ' },
  { id: 'l1-yae', level: 1, word: 'ㅒ', jamo: ['ㅒ'], emoji: '💬', hintText: '얘기의 ㅒ' },
  { id: 'l1-ye', level: 1, word: 'ㅖ', jamo: ['ㅖ'], emoji: '🥚', hintText: '계란의 ㅖ' },
  { id: 'l1-wae', level: 1, word: 'ㅙ', jamo: ['ㅙ'], emoji: '🐷', hintText: '돼지의 ㅙ' },
  { id: 'l1-we', level: 1, word: 'ㅞ', jamo: ['ㅞ'], emoji: '👰', hintText: '웨딩드레스의 ㅞ' },

  // ===== Level 2: 글자 조립하기 (31 items, CV + 받침) =====
  { id: 'l2-sagwa', level: 2, word: '사과', jamo: ['ㅅ', 'ㅏ'], emoji: '🍎', hintText: '빨갛고 아삭아삭 맛있는 과일' },
  { id: 'l2-nabi', level: 2, word: '나비', jamo: ['ㄴ', 'ㅏ'], emoji: '🦋', hintText: '예쁜 날개로 팔랑팔랑 날아요' },
  { id: 'l2-ori', level: 2, word: '오리', jamo: ['ㅇ', 'ㅗ'], emoji: '🦆', hintText: '연못에서 꽥꽥 헤엄쳐요' },
  { id: 'l2-podo', level: 2, word: '포도', jamo: ['ㅍ', 'ㅗ'], emoji: '🍇', hintText: '보라색 알갱이가 송이송이' },
  { id: 'l2-gorae', level: 2, word: '고래', jamo: ['ㄱ', 'ㅗ'], emoji: '🐳', hintText: '넓은 바다에 사는 커다란 동물' },
  { id: 'l2-dubu', level: 2, word: '두부', jamo: ['ㄷ', 'ㅜ'], emoji: '🧈', hintText: '하얗고 부드러운 콩 음식' },
  { id: 'l2-moja', level: 2, word: '모자', jamo: ['ㅁ', 'ㅗ'], emoji: '🧢', hintText: '햇볕을 가릴 때 머리에 써요' },
  { id: 'l2-banana', level: 2, word: '바나나', jamo: ['ㅂ', 'ㅏ'], emoji: '🍌', hintText: '노랗고 길쭉한 달콤한 과일' },
  { id: 'l2-haneul', level: 2, word: '하늘', jamo: ['ㅎ', 'ㅏ'], emoji: '🌤️', hintText: '파랗고 드높은 구름 위 세상' },
  { id: 'l2-gom', level: 2, word: '곰', jamo: ['ㄱ', 'ㅗ', 'ㅁ'], emoji: '🐻', hintText: '숲속에 사는 듬직한 동물' },
  { id: 'l2-san', level: 2, word: '산', jamo: ['ㅅ', 'ㅏ', 'ㄴ'], emoji: '⛰️', hintText: '나무가 가득하고 높이 솟아 있어요' },
  { id: 'l2-byeol', level: 2, word: '별', jamo: ['ㅂ', 'ㅕ', 'ㄹ'], emoji: '⭐', hintText: '밤하늘에서 반짝반짝 빛나요' },
  { id: 'l2-dal', level: 2, word: '달', jamo: ['ㄷ', 'ㅏ', 'ㄹ'], emoji: '🌙', hintText: '밤하늘에 둥글게 떠 있어요' },
  { id: 'l2-gong', level: 2, word: '공', jamo: ['ㄱ', 'ㅗ', 'ㅇ'], emoji: '⚽', hintText: '통통 튀기며 차고 놀아요' },
  { id: 'l2-gicha', level: 2, word: '기차', jamo: ['ㄱ', 'ㅣ'], emoji: '🚂', hintText: '칙칙폭폭 철길 위를 길게 달려요' },
  { id: 'l2-geomi', level: 2, word: '거미', jamo: ['ㄱ', 'ㅓ'], emoji: '🕷️', hintText: '다리 여덟 개로 동그란 줄을 쳐요' },
  { id: 'l2-hama', level: 2, word: '하마', jamo: ['ㅁ', 'ㅏ'], emoji: '🦛', hintText: '강가에서 큰 입을 아 벌려요' },
  { id: 'l2-pija', level: 2, word: '피자', jamo: ['ㅍ', 'ㅣ'], emoji: '🍕', hintText: '치즈가 쭉 늘어나는 동그란 음식이에요' },
  { id: 'l2-chima', level: 2, word: '치마', jamo: ['ㅊ', 'ㅣ'], emoji: '👗', hintText: '허리에 입고 빙글빙글 돌아요' },
  { id: 'l2-uyu', level: 2, word: '우유', jamo: ['ㅇ', 'ㅠ'], emoji: '🥛', hintText: '하얗고 고소해서 마시면 쑥쑥 커요' },
  { id: 'l2-chaek', level: 2, word: '책', jamo: ['ㅊ', 'ㅐ', 'ㄱ'], emoji: '📖', hintText: '재미있는 이야기가 가득 담긴 종이 묶음이에요' },
  { id: 'l2-mun', level: 2, word: '문', jamo: ['ㅁ', 'ㅜ', 'ㄴ'], emoji: '🚪', hintText: '손잡이를 돌려 열고 닫으며 방에 들어가요' },
  { id: 'l2-nun', level: 2, word: '눈', jamo: ['ㄴ', 'ㅜ', 'ㄴ'], emoji: '❄️', hintText: '겨울 하늘에서 하얗게 펄펄 내려와요' },
  { id: 'l2-bap', level: 2, word: '밥', jamo: ['ㅂ', 'ㅏ', 'ㅂ'], emoji: '🍚', hintText: '따뜻하고 하얀 쌀을 숟가락으로 떠먹어요' },
  { id: 'l2-mul', level: 2, word: '물', jamo: ['ㅁ', 'ㅜ', 'ㄹ'], emoji: '💧', hintText: '목이 마를 때 컵에 따라 꿀꺽꿀꺽 마셔요' },
  { id: 'l2-gyul', level: 2, word: '귤', jamo: ['ㄱ', 'ㅠ', 'ㄹ'], emoji: '🍊', hintText: '주황색 껍질을 까서 먹는 새콤달콤한 겨울 과일이에요' },
  { id: 'l2-baem', level: 2, word: '뱀', jamo: ['ㅂ', 'ㅐ', 'ㅁ'], emoji: '🐍', hintText: '다리가 없고 몸이 길어서 스르르 기어가요' },
  { id: 'l2-keop', level: 2, word: '컵', jamo: ['ㅋ', 'ㅓ', 'ㅂ'], emoji: '☕', hintText: '물이나 우유를 따라 마실 때 써요' },
  { id: 'l2-jip', level: 2, word: '집', jamo: ['ㅈ', 'ㅣ', 'ㅂ'], emoji: '🏠', hintText: '우리 가족이 함께 사는 곳이에요' },
  { id: 'l2-ot', level: 2, word: '옷', jamo: ['ㅇ', 'ㅗ', 'ㅅ'], emoji: '👕', hintText: '아침에 갈아입고 학교에 가요' },
  { id: 'l2-bit', level: 2, word: '빗', jamo: ['ㅂ', 'ㅣ', 'ㅅ'], emoji: '🪮', hintText: '헝클어진 머리를 가지런히 정리해요' },

  // ===== Level 3: 낱말 맞추기 퀴즈 (48 items) =====
  { id: 'l3-namu', level: 3, word: '나무', jamo: ['ㄴ', 'ㅏ', 'ㅁ', 'ㅜ'], emoji: '🌳', hintText: '초록 잎이 무성하게 자라요' },
  { id: 'l3-gureum', level: 3, word: '구름', jamo: ['ㄱ', 'ㅜ', 'ㄹ', 'ㅡ', 'ㅁ'], emoji: '☁️', hintText: '하늘에 둥실둥실 떠다녀요' },
  { id: 'l3-subak', level: 3, word: '수박', jamo: ['ㅅ', 'ㅜ', 'ㅂ', 'ㅏ', 'ㄱ'], emoji: '🍉', hintText: '여름에 먹는 시원하고 빨간 과일' },
  { id: 'l3-tokki', level: 3, word: '토끼', jamo: ['ㅌ', 'ㅗ', 'ㄲ', 'ㅣ'], emoji: '🐰', hintText: '긴 귀를 쫑긋하며 깡충 뛰어요' },
  { id: 'l3-horangi', level: 3, word: '호랑이', jamo: ['ㅎ', 'ㅗ', 'ㄹ', 'ㅏ', 'ㅇ', 'ㅇ', 'ㅣ'], emoji: '🐯', hintText: '어흥! 줄무늬가 멋진 동물' },
  { id: 'l3-usan', level: 3, word: '우산', jamo: ['ㅇ', 'ㅜ', 'ㅅ', 'ㅏ', 'ㄴ'], emoji: '☂️', hintText: '비가 내릴 때 펼쳐서 써요' },
  { id: 'l3-jadongcha', level: 3, word: '자동차', jamo: ['ㅈ', 'ㅏ', 'ㄷ', 'ㅗ', 'ㅇ', 'ㅊ', 'ㅏ'], emoji: '🚗', hintText: '부릉부릉 도로 위를 달려요' },
  { id: 'l3-yeonpil', level: 3, word: '연필', jamo: ['ㅇ', 'ㅕ', 'ㄴ', 'ㅍ', 'ㅣ', 'ㄹ'], emoji: '✏️', hintText: '공책에 글씨를 또박또박 써요' },
  { id: 'l3-chaekgabang', level: 3, word: '책가방', jamo: ['ㅊ', 'ㅐ', 'ㄱ', 'ㄱ', 'ㅏ', 'ㅂ', 'ㅏ', 'ㅇ'], emoji: '🎒', hintText: '학교에 갈 때 어깨에 메요' },
  { id: 'l3-mujigae', level: 3, word: '무지개', jamo: ['ㅁ', 'ㅜ', 'ㅈ', 'ㅣ', 'ㄱ', 'ㅐ'], emoji: '🌈', hintText: '비 온 뒤 하늘에 뜨는 일곱 색깔 다리' },
  { id: 'l3-ttalgi', level: 3, word: '딸기', jamo: ['ㄸ', 'ㅏ', 'ㄹ', 'ㄱ', 'ㅣ'], emoji: '🍓', hintText: '작은 씨가 콕콕 박힌 새콤달콤 과일' },
  { id: 'l3-geobugi', level: 3, word: '거북이', jamo: ['ㄱ', 'ㅓ', 'ㅂ', 'ㅜ', 'ㄱ', 'ㅇ', 'ㅣ'], emoji: '🐢', hintText: '등껍질을 지고 천천히 걸어요' },
  { id: 'l3-bihaenggi', level: 3, word: '비행기', jamo: ['ㅂ', 'ㅣ', 'ㅎ', 'ㅐ', 'ㅇ', 'ㄱ', 'ㅣ'], emoji: '✈️', hintText: '구름 위로 슝 날아가는 탈것' },
  { id: 'l3-haebaragi', level: 3, word: '해바라기', jamo: ['ㅎ', 'ㅐ', 'ㅂ', 'ㅏ', 'ㄹ', 'ㅏ', 'ㄱ', 'ㅣ'], emoji: '🌻', hintText: '해님을 바라보며 활짝 피는 노란 꽃' },
  { id: 'l3-hakgyo', level: 3, word: '학교', jamo: ['ㅎ', 'ㅏ', 'ㄱ', 'ㄱ', 'ㅛ'], emoji: '🏫', hintText: '선생님과 친구들을 만나 공부하는 곳이에요' },
  { id: 'l3-chingu', level: 3, word: '친구', jamo: ['ㅊ', 'ㅣ', 'ㄴ', 'ㄱ', 'ㅜ'], emoji: '🧑‍🤝‍🧑', hintText: '사이좋게 손잡고 함께 노는 짝꿍이에요' },
  { id: 'l3-uija', level: 3, word: '의자', jamo: ['ㅇ', 'ㅢ', 'ㅈ', 'ㅏ'], emoji: '🪑', hintText: '교실에서 바르게 앉을 때 써요' },
  { id: 'l3-chilpan', level: 3, word: '칠판', jamo: ['ㅊ', 'ㅣ', 'ㄹ', 'ㅍ', 'ㅏ', 'ㄴ'], emoji: '🟩', hintText: '선생님이 분필로 글씨를 쓰는 초록 판이에요' },
  { id: 'l3-gongchaek', level: 3, word: '공책', jamo: ['ㄱ', 'ㅗ', 'ㅇ', 'ㅊ', 'ㅐ', 'ㄱ'], emoji: '📓', hintText: '연필로 글씨와 숙제를 적어요' },
  { id: 'l3-jiugae', level: 3, word: '지우개', jamo: ['ㅈ', 'ㅣ', 'ㅇ', 'ㅜ', 'ㄱ', 'ㅐ'], emoji: '🧽', hintText: '틀린 연필 글씨를 깨끗이 지워요' },
  { id: 'l3-eomma', level: 3, word: '엄마', jamo: ['ㅇ', 'ㅓ', 'ㅁ', 'ㅁ', 'ㅏ'], emoji: '👩', hintText: '나를 사랑으로 돌봐 주시는 분이에요' },
  { id: 'l3-appa', level: 3, word: '아빠', jamo: ['ㅇ', 'ㅏ', 'ㅃ', 'ㅏ'], emoji: '👨', hintText: '우리 가족을 든든하게 지켜 주시는 분이에요' },
  { id: 'l3-halmeoni', level: 3, word: '할머니', jamo: ['ㅎ', 'ㅏ', 'ㄹ', 'ㅁ', 'ㅓ', 'ㄴ', 'ㅣ'], emoji: '👵', hintText: '하얀 머리에 안경을 쓰신 다정한 어른이에요' },
  { id: 'l3-dongsaeng', level: 3, word: '동생', jamo: ['ㄷ', 'ㅗ', 'ㅇ', 'ㅅ', 'ㅐ', 'ㅇ'], emoji: '🧒', hintText: '나보다 나이가 어리고 귀여운 가족이에요' },
  { id: 'l3-songarak', level: 3, word: '손가락', jamo: ['ㅅ', 'ㅗ', 'ㄴ', 'ㄱ', 'ㅏ', 'ㄹ', 'ㅏ', 'ㄱ'], emoji: '☝️', hintText: '한쪽에 다섯 개씩 있어 물건을 잡거나 가리켜요' },
  { id: 'l3-bal', level: 3, word: '발', jamo: ['ㅂ', 'ㅏ', 'ㄹ'], emoji: '🦶', hintText: '다리 맨 아래에 있어 걸을 때 땅을 디뎌요' },
  { id: 'l3-gangaji', level: 3, word: '강아지', jamo: ['ㄱ', 'ㅏ', 'ㅇ', 'ㅇ', 'ㅏ', 'ㅈ', 'ㅣ'], emoji: '🐶', hintText: '꼬리를 살랑살랑 흔들며 반겨 줘요' },
  { id: 'l3-goyangi', level: 3, word: '고양이', jamo: ['ㄱ', 'ㅗ', 'ㅇ', 'ㅑ', 'ㅇ', 'ㅇ', 'ㅣ'], emoji: '🐱', hintText: '수염이 길고 살금살금 걸어요' },
  { id: 'l3-saja', level: 3, word: '사자', jamo: ['ㅅ', 'ㅏ', 'ㅈ', 'ㅏ'], emoji: '🦁', hintText: '얼굴 둘레에 갈기가 멋지게 나 있어요' },
  { id: 'l3-girin', level: 3, word: '기린', jamo: ['ㄱ', 'ㅣ', 'ㄹ', 'ㅣ', 'ㄴ'], emoji: '🦒', hintText: '목이 아주 길어서 높은 나뭇잎을 먹어요' },
  { id: 'l3-penggwin', level: 3, word: '펭귄', jamo: ['ㅍ', 'ㅔ', 'ㅇ', 'ㄱ', 'ㅟ', 'ㄴ'], emoji: '🐧', hintText: '추운 곳에 살고 뒤뚱뒤뚱 걸어요' },
  { id: 'l3-daramjwi', level: 3, word: '다람쥐', jamo: ['ㄷ', 'ㅏ', 'ㄹ', 'ㅏ', 'ㅁ', 'ㅈ', 'ㅟ'], emoji: '🐿️', hintText: '볼에 도토리를 가득 넣어요' },
  { id: 'l3-janggap', level: 3, word: '장갑', jamo: ['ㅈ', 'ㅏ', 'ㅇ', 'ㄱ', 'ㅏ', 'ㅂ'], emoji: '🧤', hintText: '추운 겨울에 손을 따뜻하게 해 줘요' },
  { id: 'l3-beoseot', level: 3, word: '버섯', jamo: ['ㅂ', 'ㅓ', 'ㅅ', 'ㅓ', 'ㅅ'], emoji: '🍄', hintText: '숲속에서 우산처럼 생긴 모양으로 자라요' },
  { id: 'l3-robot', level: 3, word: '로봇', jamo: ['ㄹ', 'ㅗ', 'ㅂ', 'ㅗ', 'ㅅ'], emoji: '🤖', hintText: '사람처럼 움직이는 똑똑한 기계예요' },
  { id: 'l3-gimbap', level: 3, word: '김밥', jamo: ['ㄱ', 'ㅣ', 'ㅁ', 'ㅂ', 'ㅏ', 'ㅂ'], emoji: '🍙', hintText: '소풍 갈 때 싸 가요. 김으로 돌돌 말아요' },
  { id: 'l3-gimchi', level: 3, word: '김치', jamo: ['ㄱ', 'ㅣ', 'ㅁ', 'ㅊ', 'ㅣ'], emoji: '🥬', hintText: '배추로 만든 빨갛고 매운 반찬이에요' },
  { id: 'l3-ppang', level: 3, word: '빵', jamo: ['ㅃ', 'ㅏ', 'ㅇ'], emoji: '🍞', hintText: '밀가루를 부풀려 폭신하게 구워요' },
  { id: 'l3-tteok', level: 3, word: '떡', jamo: ['ㄸ', 'ㅓ', 'ㄱ'], emoji: '🍡', hintText: '쌀로 만들어 쫄깃해요. 추석에 많이 먹어요' },
  { id: 'l3-dalgyal', level: 3, word: '달걀', jamo: ['ㄷ', 'ㅏ', 'ㄹ', 'ㄱ', 'ㅑ', 'ㄹ'], emoji: '🥚', hintText: '닭이 낳아요. 깨면 노른자가 나와요' },
  { id: 'l3-gaemi', level: 3, word: '개미', jamo: ['ㄱ', 'ㅐ', 'ㅁ', 'ㅣ'], emoji: '🐜', hintText: '몸이 아주 작고 줄을 지어 기어가요' },
  { id: 'l3-gwaja', level: 3, word: '과자', jamo: ['ㄱ', 'ㅘ', 'ㅈ', 'ㅏ'], emoji: '🍪', hintText: '바삭바삭하고 달콤한 간식이에요' },
  { id: 'l3-yeou', level: 3, word: '여우', jamo: ['ㅇ', 'ㅕ', 'ㅇ', 'ㅜ'], emoji: '🦊', hintText: '귀와 입이 뾰족하고 꼬리털이 풍성해요' },
  { id: 'l3-kokkiri', level: 3, word: '코끼리', jamo: ['ㅋ', 'ㅗ', 'ㄲ', 'ㅣ', 'ㄹ', 'ㅣ'], emoji: '🐘', hintText: '몸집이 크고 긴 코로 물을 뿜어요' },
  { id: 'l3-tomato', level: 3, word: '토마토', jamo: ['ㅌ', 'ㅗ', 'ㅁ', 'ㅏ', 'ㅌ', 'ㅗ'], emoji: '🍅', hintText: '빨갛고 동그란 채소예요. 케첩을 만들어요' },
  { id: 'l3-dwaeji', level: 3, word: '돼지', jamo: ['ㄷ', 'ㅙ', 'ㅈ', 'ㅣ'], emoji: '🐷', hintText: '코가 납작하고 꿀꿀 소리를 내요' },
  { id: 'l3-wonsungi', level: 3, word: '원숭이', jamo: ['ㅇ', 'ㅝ', 'ㄴ', 'ㅅ', 'ㅜ', 'ㅇ', 'ㅇ', 'ㅣ'], emoji: '🐒', hintText: '나무를 잘 타고 바나나를 좋아해요' },
  { id: 'l3-chijeu', level: 3, word: '치즈', jamo: ['ㅊ', 'ㅣ', 'ㅈ', 'ㅡ'], emoji: '🧀', hintText: '우유로 만들어요. 피자에 넣으면 쭉 늘어나요' },

  // ===== Level 4: 받침 찾기에만 나오는 낱말 (소리와 글자가 다른 받침, 8 items) =====
  { id: 'l4-kkot', level: 4, word: '꽃', jamo: ['ㄲ', 'ㅗ', 'ㅊ'], emoji: '🌷', hintText: '봄에 활짝 피고 향기가 좋아요' },
  { id: 'l4-ip', level: 4, word: '잎', jamo: ['ㅇ', 'ㅣ', 'ㅍ'], emoji: '🌿', hintText: '나뭇가지에 초록색으로 돋아나요' },
  { id: 'l4-sup', level: 4, word: '숲', jamo: ['ㅅ', 'ㅜ', 'ㅍ'], emoji: '🌲', hintText: '나무가 아주 많이 모여 있어요' },
  { id: 'l4-bueok', level: 4, word: '부엌', jamo: ['ㅂ', 'ㅜ', 'ㅇ', 'ㅓ', 'ㅋ'], emoji: '🍳', hintText: '음식을 만들고 설거지하는 곳이에요' },
  { id: 'l4-sot', level: 4, word: '솥', jamo: ['ㅅ', 'ㅗ', 'ㅌ'], emoji: '🍲', hintText: '밥을 짓고 국을 끓일 때 써요' },
  { id: 'l4-bat', level: 4, word: '밭', jamo: ['ㅂ', 'ㅏ', 'ㅌ'], emoji: '🥬', hintText: '배추와 무를 심어 기르는 땅이에요' },
  { id: 'l4-sutgarak', level: 4, word: '숟가락', jamo: ['ㅅ', 'ㅜ', 'ㄷ', 'ㄱ', 'ㅏ', 'ㄹ', 'ㅏ', 'ㄱ'], emoji: '🥄', hintText: '밥이나 국을 떠서 먹을 때 써요' },
  { id: 'l4-jeotso', level: 4, word: '젖소', jamo: ['ㅈ', 'ㅓ', 'ㅈ', 'ㅅ', 'ㅗ'], emoji: '🐄', hintText: '얼룩무늬가 있고 우유를 줘요' },
];

export const JAMO_STROKE_DATA: Record<string, JamoStrokeInfo> = {
  ㄱ: {
    jamo: 'ㄱ',
    name: '기역',
    spokenText: '기역. 기린의 기역',
    category: '자음',
    sampleWord: '기린',
    strokes: [
      [
        [0.22, 0.25],
        [0.76, 0.25],
        [0.76, 0.78],
      ],
    ],
  },
  ㄴ: {
    jamo: 'ㄴ',
    name: '니은',
    spokenText: '니은. 나비의 니은',
    category: '자음',
    sampleWord: '나비',
    strokes: [
      [
        [0.26, 0.23],
        [0.26, 0.76],
        [0.78, 0.76],
      ],
    ],
  },
  ㄷ: {
    jamo: 'ㄷ',
    name: '디귿',
    spokenText: '디귿. 다람쥐의 디귿',
    category: '자음',
    sampleWord: '다람쥐',
    strokes: [
      [
        [0.24, 0.25],
        [0.76, 0.25],
      ],
      [
        [0.24, 0.25],
        [0.24, 0.76],
        [0.78, 0.76],
      ],
    ],
  },
  ㄹ: {
    jamo: 'ㄹ',
    name: '리을',
    spokenText: '리을. 라디오의 리을',
    category: '자음',
    sampleWord: '라디오',
    strokes: [
      [
        [0.24, 0.22],
        [0.76, 0.22],
        [0.76, 0.5],
      ],
      [
        [0.24, 0.5],
        [0.76, 0.5],
      ],
      [
        [0.24, 0.5],
        [0.24, 0.78],
        [0.78, 0.78],
      ],
    ],
  },
  ㅁ: {
    jamo: 'ㅁ',
    name: '미음',
    spokenText: '미음. 모자의 미음',
    category: '자음',
    sampleWord: '모자',
    strokes: [
      [
        [0.25, 0.24],
        [0.25, 0.76],
      ],
      [
        [0.25, 0.24],
        [0.75, 0.24],
        [0.75, 0.76],
      ],
      [
        [0.25, 0.76],
        [0.75, 0.76],
      ],
    ],
  },
  ㅂ: {
    jamo: 'ㅂ',
    name: '비읍',
    spokenText: '비읍. 바나나의 비읍',
    category: '자음',
    sampleWord: '바나나',
    strokes: [
      [
        [0.26, 0.2],
        [0.26, 0.78],
      ],
      [
        [0.74, 0.2],
        [0.74, 0.78],
      ],
      [
        [0.26, 0.5],
        [0.74, 0.5],
      ],
      [
        [0.26, 0.78],
        [0.74, 0.78],
      ],
    ],
  },
  ㅅ: {
    jamo: 'ㅅ',
    name: '시옷',
    spokenText: '시옷. 사과의 시옷',
    category: '자음',
    sampleWord: '사과',
    strokes: [
      [
        [0.5, 0.2],
        [0.44, 0.48],
        [0.22, 0.8],
      ],
      [
        [0.47, 0.44],
        [0.78, 0.8],
      ],
    ],
  },
  ㅇ: {
    jamo: 'ㅇ',
    name: '이응',
    spokenText: '이응. 오리의 이응',
    category: '자음',
    sampleWord: '오리',
    strokes: [createCircleStroke(0.5, 0.5, 0.27)],
  },
  ㅈ: {
    jamo: 'ㅈ',
    name: '지읒',
    spokenText: '지읒. 자동차의 지읒',
    category: '자음',
    sampleWord: '자동차',
    strokes: [
      [
        [0.24, 0.25],
        [0.76, 0.25],
        [0.48, 0.54],
        [0.22, 0.8],
      ],
      [
        [0.5, 0.5],
        [0.78, 0.8],
      ],
    ],
  },
  ㅊ: {
    jamo: 'ㅊ',
    name: '치읓',
    spokenText: '치읓. 치즈의 치읓',
    category: '자음',
    sampleWord: '치즈',
    strokes: [
      [
        [0.41, 0.16],
        [0.59, 0.16],
      ],
      [
        [0.24, 0.31],
        [0.76, 0.31],
        [0.48, 0.58],
        [0.22, 0.82],
      ],
      [
        [0.5, 0.54],
        [0.78, 0.82],
      ],
    ],
  },
  ㅋ: {
    jamo: 'ㅋ',
    name: '키읔',
    spokenText: '키읔. 코끼리의 키읔',
    category: '자음',
    sampleWord: '코끼리',
    strokes: [
      [
        [0.22, 0.25],
        [0.76, 0.25],
        [0.76, 0.78],
      ],
      [
        [0.24, 0.52],
        [0.76, 0.52],
      ],
    ],
  },
  ㅌ: {
    jamo: 'ㅌ',
    name: '티읕',
    spokenText: '티읕. 토마토의 티읕',
    category: '자음',
    sampleWord: '토마토',
    strokes: [
      [
        [0.24, 0.24],
        [0.76, 0.24],
      ],
      [
        [0.24, 0.5],
        [0.74, 0.5],
      ],
      [
        [0.24, 0.24],
        [0.24, 0.76],
        [0.78, 0.76],
      ],
    ],
  },
  ㅍ: {
    jamo: 'ㅍ',
    name: '피읖',
    spokenText: '피읖. 포도의 피읖',
    category: '자음',
    sampleWord: '포도',
    strokes: [
      [
        [0.22, 0.24],
        [0.78, 0.24],
      ],
      [
        [0.38, 0.24],
        [0.38, 0.76],
      ],
      [
        [0.62, 0.24],
        [0.62, 0.76],
      ],
      [
        [0.22, 0.76],
        [0.78, 0.76],
      ],
    ],
  },
  ㅎ: {
    jamo: 'ㅎ',
    name: '히읗',
    spokenText: '히읗. 호랑이의 히읗',
    category: '자음',
    sampleWord: '호랑이',
    strokes: [
      [
        [0.41, 0.16],
        [0.59, 0.16],
      ],
      [
        [0.22, 0.3],
        [0.78, 0.3],
      ],
      createCircleStroke(0.5, 0.62, 0.2),
    ],
  },
  ㄲ: {
    jamo: 'ㄲ',
    name: '쌍기역',
    spokenText: '쌍기역. 꽃의 쌍기역',
    category: '자음',
    sampleWord: '꽃',
    strokes: [
      [
        [0.14, 0.25],
        [0.44, 0.25],
        [0.44, 0.78],
      ],
      [
        [0.56, 0.25],
        [0.86, 0.25],
        [0.86, 0.78],
      ],
    ],
  },
  ㄸ: {
    jamo: 'ㄸ',
    name: '쌍디귿',
    spokenText: '쌍디귿. 딸기의 쌍디귿',
    category: '자음',
    sampleWord: '딸기',
    strokes: [
      [
        [0.14, 0.25],
        [0.44, 0.25],
      ],
      [
        [0.14, 0.25],
        [0.14, 0.76],
        [0.45, 0.76],
      ],
      [
        [0.55, 0.25],
        [0.85, 0.25],
      ],
      [
        [0.55, 0.25],
        [0.55, 0.76],
        [0.86, 0.76],
      ],
    ],
  },
  ㅃ: {
    jamo: 'ㅃ',
    name: '쌍비읍',
    spokenText: '쌍비읍. 빵의 쌍비읍',
    category: '자음',
    sampleWord: '빵',
    strokes: [
      [
        [0.15, 0.2],
        [0.15, 0.78],
      ],
      [
        [0.43, 0.2],
        [0.43, 0.78],
      ],
      [
        [0.15, 0.5],
        [0.43, 0.5],
      ],
      [
        [0.15, 0.78],
        [0.43, 0.78],
      ],
      [
        [0.57, 0.2],
        [0.57, 0.78],
      ],
      [
        [0.85, 0.2],
        [0.85, 0.78],
      ],
      [
        [0.57, 0.5],
        [0.85, 0.5],
      ],
      [
        [0.57, 0.78],
        [0.85, 0.78],
      ],
    ],
  },
  ㅆ: {
    jamo: 'ㅆ',
    name: '쌍시옷',
    spokenText: '쌍시옷. 씨앗의 쌍시옷',
    category: '자음',
    sampleWord: '씨앗',
    strokes: [
      [
        [0.29, 0.2],
        [0.26, 0.48],
        [0.13, 0.8],
      ],
      [
        [0.28, 0.44],
        [0.45, 0.8],
      ],
      [
        [0.71, 0.2],
        [0.68, 0.48],
        [0.55, 0.8],
      ],
      [
        [0.7, 0.44],
        [0.87, 0.8],
      ],
    ],
  },
  ㅉ: {
    jamo: 'ㅉ',
    name: '쌍지읒',
    spokenText: '쌍지읒. 짜장면의 쌍지읒',
    category: '자음',
    sampleWord: '짜장면',
    strokes: [
      [
        [0.14, 0.25],
        [0.44, 0.25],
        [0.28, 0.54],
        [0.13, 0.8],
      ],
      [
        [0.29, 0.5],
        [0.45, 0.8],
      ],
      [
        [0.56, 0.25],
        [0.86, 0.25],
        [0.7, 0.54],
        [0.55, 0.8],
      ],
      [
        [0.71, 0.5],
        [0.87, 0.8],
      ],
    ],
  },
  ㅏ: {
    jamo: 'ㅏ',
    name: '아',
    spokenText: '아. 아기의 아',
    category: '모음',
    sampleWord: '아기',
    strokes: [
      [
        [0.42, 0.16],
        [0.42, 0.84],
      ],
      [
        [0.42, 0.5],
        [0.74, 0.5],
      ],
    ],
  },
  ㅑ: {
    jamo: 'ㅑ',
    name: '야',
    spokenText: '야. 야구의 야',
    category: '모음',
    sampleWord: '야구',
    strokes: [
      [
        [0.42, 0.16],
        [0.42, 0.84],
      ],
      [
        [0.42, 0.39],
        [0.74, 0.39],
      ],
      [
        [0.42, 0.61],
        [0.74, 0.61],
      ],
    ],
  },
  ㅓ: {
    jamo: 'ㅓ',
    name: '어',
    spokenText: '어. 어머니의 어',
    category: '모음',
    sampleWord: '어머니',
    strokes: [
      [
        [0.26, 0.5],
        [0.58, 0.5],
      ],
      [
        [0.58, 0.16],
        [0.58, 0.84],
      ],
    ],
  },
  ㅕ: {
    jamo: 'ㅕ',
    name: '여',
    spokenText: '여. 여우의 여',
    category: '모음',
    sampleWord: '여우',
    strokes: [
      [
        [0.26, 0.39],
        [0.58, 0.39],
      ],
      [
        [0.26, 0.61],
        [0.58, 0.61],
      ],
      [
        [0.58, 0.16],
        [0.58, 0.84],
      ],
    ],
  },
  ㅗ: {
    jamo: 'ㅗ',
    name: '오',
    spokenText: '오. 오이의 오',
    category: '모음',
    sampleWord: '오이',
    strokes: [
      [
        [0.5, 0.26],
        [0.5, 0.6],
      ],
      [
        [0.18, 0.6],
        [0.82, 0.6],
      ],
    ],
  },
  ㅛ: {
    jamo: 'ㅛ',
    name: '요',
    spokenText: '요. 요요의 요',
    category: '모음',
    sampleWord: '요요',
    strokes: [
      [
        [0.38, 0.26],
        [0.38, 0.6],
      ],
      [
        [0.62, 0.26],
        [0.62, 0.6],
      ],
      [
        [0.18, 0.6],
        [0.82, 0.6],
      ],
    ],
  },
  ㅜ: {
    jamo: 'ㅜ',
    name: '우',
    spokenText: '우. 우유의 우',
    category: '모음',
    sampleWord: '우유',
    strokes: [
      [
        [0.18, 0.4],
        [0.82, 0.4],
      ],
      [
        [0.5, 0.4],
        [0.5, 0.76],
      ],
    ],
  },
  ㅠ: {
    jamo: 'ㅠ',
    name: '유',
    spokenText: '유. 유령의 유',
    category: '모음',
    sampleWord: '유령',
    strokes: [
      [
        [0.18, 0.4],
        [0.82, 0.4],
      ],
      [
        [0.38, 0.4],
        [0.38, 0.76],
      ],
      [
        [0.62, 0.4],
        [0.62, 0.76],
      ],
    ],
  },
  ㅡ: {
    jamo: 'ㅡ',
    name: '으',
    spokenText: '으. 그림의 으',
    category: '모음',
    sampleWord: '그림',
    strokes: [
      [
        [0.18, 0.5],
        [0.82, 0.5],
      ],
    ],
  },
  ㅣ: {
    jamo: 'ㅣ',
    name: '이',
    spokenText: '이. 이빨의 이',
    category: '모음',
    sampleWord: '이빨',
    strokes: [
      [
        [0.5, 0.16],
        [0.5, 0.84],
      ],
    ],
  },
  ㅐ: {
    jamo: 'ㅐ',
    name: '애',
    spokenText: '애. 개미의 애',
    category: '모음',
    sampleWord: '개미',
    strokes: [
      [
        [0.34, 0.16],
        [0.34, 0.84],
      ],
      [
        [0.34, 0.5],
        [0.66, 0.5],
      ],
      [
        [0.66, 0.16],
        [0.66, 0.84],
      ],
    ],
  },
  ㅔ: {
    jamo: 'ㅔ',
    name: '에',
    spokenText: '에. 게의 에. 애와 소리가 비슷해요',
    category: '모음',
    sampleWord: '게',
    strokes: [
      [
        [0.22, 0.5],
        [0.5, 0.5],
      ],
      [
        [0.5, 0.16],
        [0.5, 0.84],
      ],
      [
        [0.76, 0.16],
        [0.76, 0.84],
      ],
    ],
  },
  ㅘ: {
    jamo: 'ㅘ',
    name: '와',
    spokenText: '와. 과자의 와',
    category: '모음',
    sampleWord: '과자',
    strokes: [
      [
        [0.36, 0.4],
        [0.36, 0.62],
      ],
      [
        [0.12, 0.66],
        [0.6, 0.66],
      ],
      [
        [0.72, 0.14],
        [0.72, 0.86],
      ],
      [
        [0.72, 0.48],
        [0.9, 0.48],
      ],
    ],
  },
  ㅝ: {
    jamo: 'ㅝ',
    name: '워',
    spokenText: '워. 원숭이의 워',
    category: '모음',
    sampleWord: '원숭이',
    strokes: [
      [
        [0.1, 0.42],
        [0.58, 0.42],
      ],
      [
        [0.34, 0.42],
        [0.34, 0.72],
      ],
      [
        [0.6, 0.52],
        [0.76, 0.52],
      ],
      [
        [0.76, 0.14],
        [0.76, 0.86],
      ],
    ],
  },
  ㅚ: {
    jamo: 'ㅚ',
    name: '외',
    spokenText: '외. 외계인의 외',
    category: '모음',
    sampleWord: '외계인',
    strokes: [
      [
        [0.38, 0.4],
        [0.38, 0.62],
      ],
      [
        [0.12, 0.66],
        [0.64, 0.66],
      ],
      [
        [0.76, 0.14],
        [0.76, 0.86],
      ],
    ],
  },
  ㅟ: {
    jamo: 'ㅟ',
    name: '위',
    spokenText: '위. 귀의 위',
    category: '모음',
    sampleWord: '귀',
    strokes: [
      [
        [0.12, 0.42],
        [0.64, 0.42],
      ],
      [
        [0.38, 0.42],
        [0.38, 0.72],
      ],
      [
        [0.76, 0.14],
        [0.76, 0.86],
      ],
    ],
  },
  ㅢ: {
    jamo: 'ㅢ',
    name: '의',
    spokenText: '의. 의자의 의',
    category: '모음',
    sampleWord: '의자',
    strokes: [
      [
        [0.12, 0.6],
        [0.64, 0.6],
      ],
      [
        [0.76, 0.14],
        [0.76, 0.86],
      ],
    ],
  },
  ㅒ: {
    jamo: 'ㅒ',
    name: '얘',
    spokenText: '얘. 얘기의 얘',
    category: '모음',
    sampleWord: '얘기',
    strokes: [
      [
        [0.34, 0.16],
        [0.34, 0.84],
      ],
      [
        [0.34, 0.39],
        [0.66, 0.39],
      ],
      [
        [0.34, 0.61],
        [0.66, 0.61],
      ],
      [
        [0.66, 0.16],
        [0.66, 0.84],
      ],
    ],
  },
  ㅖ: {
    jamo: 'ㅖ',
    name: '예',
    spokenText: '예. 계란의 예. 얘와 소리가 비슷해요',
    category: '모음',
    sampleWord: '계란',
    strokes: [
      [
        [0.22, 0.39],
        [0.5, 0.39],
      ],
      [
        [0.22, 0.61],
        [0.5, 0.61],
      ],
      [
        [0.5, 0.16],
        [0.5, 0.84],
      ],
      [
        [0.76, 0.16],
        [0.76, 0.84],
      ],
    ],
  },
  ㅙ: {
    jamo: 'ㅙ',
    name: '왜',
    spokenText: '왜. 돼지의 왜',
    category: '모음',
    sampleWord: '돼지',
    strokes: [
      [
        [0.3, 0.4],
        [0.3, 0.62],
      ],
      [
        [0.08, 0.66],
        [0.52, 0.66],
      ],
      [
        [0.62, 0.14],
        [0.62, 0.86],
      ],
      [
        [0.62, 0.48],
        [0.86, 0.48],
      ],
      [
        [0.86, 0.14],
        [0.86, 0.86],
      ],
    ],
  },
  ㅞ: {
    jamo: 'ㅞ',
    name: '웨',
    spokenText: '웨. 웨딩드레스의 웨. 왜와 소리가 비슷해요',
    category: '모음',
    sampleWord: '웨딩드레스',
    strokes: [
      [
        [0.06, 0.4],
        [0.5, 0.4],
      ],
      [
        [0.28, 0.4],
        [0.28, 0.72],
      ],
      [
        [0.46, 0.55],
        [0.66, 0.55],
      ],
      [
        [0.66, 0.14],
        [0.66, 0.86],
      ],
      [
        [0.88, 0.14],
        [0.88, 0.86],
      ],
    ],
  },
};

export const ASSEMBLY_CONFIGS: Record<string, AssemblyPuzzleConfig> = {
  'l2-sagwa': {
    wordId: 'l2-sagwa',
    targetSyllable: '사',
    highlightIndex: 0,
    slots: [
      { value: 'ㅅ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅏ',
    choices: ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ'],
  },
  'l2-nabi': {
    wordId: 'l2-nabi',
    targetSyllable: '나',
    highlightIndex: 0,
    slots: [
      { value: null, role: '초성' },
      { value: 'ㅏ', role: '중성' },
    ],
    correctJamo: 'ㄴ',
    choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅅ'],
  },
  'l2-ori': {
    wordId: 'l2-ori',
    targetSyllable: '오',
    highlightIndex: 0,
    slots: [
      { value: 'ㅇ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅗ',
    choices: ['ㅏ', 'ㅗ', 'ㅜ', 'ㅣ'],
  },
  'l2-podo': {
    wordId: 'l2-podo',
    targetSyllable: '포',
    highlightIndex: 0,
    slots: [
      { value: 'ㅍ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅗ',
    choices: ['ㅓ', 'ㅗ', 'ㅜ', 'ㅡ'],
  },
  'l2-gorae': {
    wordId: 'l2-gorae',
    targetSyllable: '고',
    highlightIndex: 0,
    slots: [
      { value: 'ㄱ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅗ',
    choices: ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ'],
  },
  'l2-dubu': {
    wordId: 'l2-dubu',
    targetSyllable: '두',
    highlightIndex: 0,
    slots: [
      { value: 'ㄷ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅜ',
    choices: ['ㅏ', 'ㅗ', 'ㅜ', 'ㅣ'],
  },
  'l2-moja': {
    wordId: 'l2-moja',
    targetSyllable: '모',
    highlightIndex: 0,
    slots: [
      { value: null, role: '초성' },
      { value: 'ㅗ', role: '중성' },
    ],
    correctJamo: 'ㅁ',
    choices: ['ㄴ', 'ㄷ', 'ㅁ', 'ㅂ'],
  },
  'l2-banana': {
    wordId: 'l2-banana',
    targetSyllable: '바',
    highlightIndex: 0,
    slots: [
      { value: 'ㅂ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅏ',
    choices: ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ'],
  },
  'l2-haneul': {
    wordId: 'l2-haneul',
    targetSyllable: '하',
    highlightIndex: 0,
    slots: [
      { value: null, role: '초성' },
      { value: 'ㅏ', role: '중성' },
    ],
    correctJamo: 'ㅎ',
    choices: ['ㄱ', 'ㅅ', 'ㅈ', 'ㅎ'],
  },
  'l2-gom': {
    wordId: 'l2-gom',
    targetSyllable: '곰',
    highlightIndex: 0,
    slots: [
      { value: 'ㄱ', role: '초성' },
      { value: 'ㅗ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㅁ',
    choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'],
  },
  'l2-san': {
    wordId: 'l2-san',
    targetSyllable: '산',
    highlightIndex: 0,
    slots: [
      { value: 'ㅅ', role: '초성' },
      { value: 'ㅏ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㄴ',
    choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅂ'],
  },
  'l2-byeol': {
    wordId: 'l2-byeol',
    targetSyllable: '별',
    highlightIndex: 0,
    slots: [
      { value: 'ㅂ', role: '초성' },
      { value: 'ㅕ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㄹ',
    choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'],
  },
  'l2-dal': {
    wordId: 'l2-dal',
    targetSyllable: '달',
    highlightIndex: 0,
    slots: [
      { value: 'ㄷ', role: '초성' },
      { value: 'ㅏ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㄹ',
    choices: ['ㄱ', 'ㄴ', 'ㄹ', 'ㅁ'],
  },
  'l2-gong': {
    wordId: 'l2-gong',
    targetSyllable: '공',
    highlightIndex: 0,
    slots: [
      { value: 'ㄱ', role: '초성' },
      { value: 'ㅗ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㅇ',
    choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'],
  },
  'l2-gicha': {
    wordId: 'l2-gicha',
    targetSyllable: '기',
    highlightIndex: 0,
    slots: [
      { value: 'ㄱ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅣ',
    choices: ['ㅣ', 'ㅏ', 'ㅓ', 'ㅡ'],
  },
  'l2-geomi': {
    wordId: 'l2-geomi',
    targetSyllable: '거',
    highlightIndex: 0,
    slots: [
      { value: 'ㄱ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅓ',
    choices: ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ'],
  },
  'l2-hama': {
    wordId: 'l2-hama',
    targetSyllable: '마',
    highlightIndex: 1,
    slots: [
      { value: null, role: '초성' },
      { value: 'ㅏ', role: '중성' },
    ],
    correctJamo: 'ㅁ',
    choices: ['ㄴ', 'ㅁ', 'ㅂ', 'ㅇ'],
  },
  'l2-pija': {
    wordId: 'l2-pija',
    targetSyllable: '피',
    highlightIndex: 0,
    slots: [
      { value: null, role: '초성' },
      { value: 'ㅣ', role: '중성' },
    ],
    correctJamo: 'ㅍ',
    choices: ['ㅂ', 'ㅍ', 'ㅌ', 'ㅋ'],
  },
  'l2-chima': {
    wordId: 'l2-chima',
    targetSyllable: '치',
    highlightIndex: 0,
    slots: [
      { value: null, role: '초성' },
      { value: 'ㅣ', role: '중성' },
    ],
    correctJamo: 'ㅊ',
    choices: ['ㅈ', 'ㅊ', 'ㅅ', 'ㅎ'],
  },
  'l2-uyu': {
    wordId: 'l2-uyu',
    targetSyllable: '유',
    highlightIndex: 1,
    slots: [
      { value: 'ㅇ', role: '초성' },
      { value: null, role: '중성' },
    ],
    correctJamo: 'ㅠ',
    choices: ['ㅜ', 'ㅠ', 'ㅗ', 'ㅛ'],
  },
  'l2-chaek': {
    wordId: 'l2-chaek',
    targetSyllable: '책',
    highlightIndex: 0,
    slots: [
      { value: 'ㅊ', role: '초성' },
      { value: 'ㅐ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㄱ',
    choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅇ'],
  },
  'l2-mun': {
    wordId: 'l2-mun',
    targetSyllable: '문',
    highlightIndex: 0,
    slots: [
      { value: null, role: '초성' },
      { value: 'ㅜ', role: '중성' },
      { value: 'ㄴ', role: '종성' },
    ],
    correctJamo: 'ㅁ',
    choices: ['ㄴ', 'ㅁ', 'ㅂ', 'ㅇ'],
  },
  'l2-nun': {
    wordId: 'l2-nun',
    targetSyllable: '눈',
    highlightIndex: 0,
    slots: [
      { value: 'ㄴ', role: '초성' },
      { value: null, role: '중성' },
      { value: 'ㄴ', role: '종성' },
    ],
    correctJamo: 'ㅜ',
    choices: ['ㅏ', 'ㅗ', 'ㅜ', 'ㅡ'],
  },
  'l2-bap': {
    wordId: 'l2-bap',
    targetSyllable: '밥',
    highlightIndex: 0,
    slots: [
      { value: 'ㅂ', role: '초성' },
      { value: 'ㅏ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㅂ',
    choices: ['ㄱ', 'ㄴ', 'ㅂ', 'ㅅ'],
  },
  'l2-mul': {
    wordId: 'l2-mul',
    targetSyllable: '물',
    highlightIndex: 0,
    slots: [
      { value: 'ㅁ', role: '초성' },
      { value: 'ㅜ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㄹ',
    choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'],
  },
  'l2-gyul': {
    wordId: 'l2-gyul',
    targetSyllable: '귤',
    highlightIndex: 0,
    slots: [
      { value: 'ㄱ', role: '초성' },
      { value: null, role: '중성' },
      { value: 'ㄹ', role: '종성' },
    ],
    correctJamo: 'ㅠ',
    choices: ['ㅜ', 'ㅠ', 'ㅗ', 'ㅛ'],
  },
  'l2-baem': {
    wordId: 'l2-baem',
    targetSyllable: '뱀',
    highlightIndex: 0,
    slots: [
      { value: 'ㅂ', role: '초성' },
      { value: 'ㅐ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㅁ',
    choices: ['ㄱ', 'ㅁ', 'ㅇ', 'ㄹ'],
  },
  'l2-keop': {
    wordId: 'l2-keop',
    targetSyllable: '컵',
    highlightIndex: 0,
    slots: [
      { value: null, role: '초성' },
      { value: 'ㅓ', role: '중성' },
      { value: 'ㅂ', role: '종성' },
    ],
    correctJamo: 'ㅋ',
    choices: ['ㅋ', 'ㄱ', 'ㅁ', 'ㅎ'],
  },
  'l2-jip': {
    wordId: 'l2-jip',
    targetSyllable: '집',
    highlightIndex: 0,
    slots: [
      { value: 'ㅈ', role: '초성' },
      { value: 'ㅣ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㅂ',
    choices: ['ㄱ', 'ㄴ', 'ㅂ', 'ㅇ'],
  },
  'l2-ot': {
    wordId: 'l2-ot',
    targetSyllable: '옷',
    highlightIndex: 0,
    slots: [
      { value: 'ㅇ', role: '초성' },
      { value: 'ㅗ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㅅ',
    choices: ['ㄱ', 'ㅁ', 'ㅅ', 'ㄹ'],
  },
  'l2-bit': {
    wordId: 'l2-bit',
    targetSyllable: '빗',
    highlightIndex: 0,
    slots: [
      { value: 'ㅂ', role: '초성' },
      { value: 'ㅣ', role: '중성' },
      { value: null, role: '종성' },
    ],
    correctJamo: 'ㅅ',
    choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅅ'],
  },
};

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** 놀이마다 바로 앞 판에 나온 문제. 화면을 새로 열면 잊어요(저장하지 않아요) */
const lastRoundIds = new Map<string, Set<string>>();

/** 섞되, 바로 앞 판에 나온 문제는 맨 뒤로 보내요. 앞에서부터 고르면 방금 푼 문제가 또 나오지 않아요 */
export function shuffleFresh<T>(game: string, items: T[], idOf: (item: T) => string): T[] {
  const last = lastRoundIds.get(game);
  const shuffled = shuffleArray(items);
  if (!last) return shuffled;
  return [...shuffled.filter((item) => !last.has(idOf(item))), ...shuffled.filter((item) => last.has(idOf(item)))];
}

/** 이번 판에 고른 문제를 기억해 둬요. 고른 문제를 그대로 돌려줘요 */
export function rememberRound<T>(game: string, picked: T[], idOf: (item: T) => string): T[] {
  lastRoundIds.set(game, new Set(picked.map(idOf)));
  return picked;
}

/** 방금 푼 문제를 피해 count개를 골라요. 남은 문제가 모자라면 앞 판 문제로 채워요 */
export function pickFresh<T>(game: string, items: T[], idOf: (item: T) => string, count = 5): T[] {
  return rememberRound(game, shuffleFresh(game, items, idOf).slice(0, count), idOf);
}

export function pickRandomQuestions(level: LearningLevel, count = 5): WordItem[] {
  const pool = HANGUL_WORDS.filter((item) => item.level === level);
  return pickFresh(`level${level}`, pool, (item) => item.id, count);
}

export function buildQuizChoices(target: WordItem): WordItem[] {
  const distractors = shuffleArray(
    HANGUL_WORDS.filter((item) => item.level === 3 && item.id !== target.id)
  ).slice(0, 2);
  return shuffleArray([target, ...distractors]);
}

export const BATCHIM_PUZZLES: BatchimPuzzle[] = [
  { wordId: 'l2-gom', syllableIndex: 0, answer: 'ㅁ', choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅇ'] },
  { wordId: 'l2-san', syllableIndex: 0, answer: 'ㄴ', choices: ['ㄱ', 'ㄴ', 'ㄹ', 'ㅅ'] },
  { wordId: 'l2-byeol', syllableIndex: 0, answer: 'ㄹ', choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅂ'] },
  { wordId: 'l2-dal', syllableIndex: 0, answer: 'ㄹ', choices: ['ㄱ', 'ㄹ', 'ㅅ', 'ㅇ'] },
  { wordId: 'l2-gong', syllableIndex: 0, answer: 'ㅇ', choices: ['ㄴ', 'ㅁ', 'ㅂ', 'ㅇ'] },
  { wordId: 'l2-haneul', syllableIndex: 1, answer: 'ㄹ', choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅅ'] },
  { wordId: 'l3-subak', syllableIndex: 1, answer: 'ㄱ', choices: ['ㄱ', 'ㄴ', 'ㅂ', 'ㅇ'] },
  { wordId: 'l3-gureum', syllableIndex: 1, answer: 'ㅁ', choices: ['ㄱ', 'ㄹ', 'ㅁ', 'ㅂ'] },
  { wordId: 'l3-usan', syllableIndex: 1, answer: 'ㄴ', choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'] },
  { wordId: 'l3-yeonpil', syllableIndex: 0, answer: 'ㄴ', choices: ['ㄱ', 'ㄴ', 'ㄹ', 'ㅇ'] },
  { wordId: 'l3-ttalgi', syllableIndex: 0, answer: 'ㄹ', choices: ['ㄴ', 'ㄹ', 'ㅂ', 'ㅅ'] },
  { wordId: 'l3-horangi', syllableIndex: 1, answer: 'ㅇ', choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅇ'] },
  { wordId: 'l3-jadongcha', syllableIndex: 1, answer: 'ㅇ', choices: ['ㄱ', 'ㄹ', 'ㅅ', 'ㅇ'] },
  { wordId: 'l3-chaekgabang', syllableIndex: 2, answer: 'ㅇ', choices: ['ㄴ', 'ㅁ', 'ㅂ', 'ㅇ'] },
  { wordId: 'l3-hakgyo', syllableIndex: 0, answer: 'ㄱ', choices: ['ㄱ', 'ㄴ', 'ㄹ', 'ㅅ'] },
  { wordId: 'l3-chingu', syllableIndex: 0, answer: 'ㄴ', choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅂ'] },
  { wordId: 'l3-chilpan', syllableIndex: 0, answer: 'ㄹ', choices: ['ㄱ', 'ㄹ', 'ㅁ', 'ㅅ'] },
  { wordId: 'l3-gongchaek', syllableIndex: 0, answer: 'ㅇ', choices: ['ㄴ', 'ㄹ', 'ㅂ', 'ㅇ'] },
  { wordId: 'l2-chaek', syllableIndex: 0, answer: 'ㄱ', choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅇ'] },
  { wordId: 'l2-mun', syllableIndex: 0, answer: 'ㄴ', choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'] },
  { wordId: 'l2-nun', syllableIndex: 0, answer: 'ㄴ', choices: ['ㄱ', 'ㄴ', 'ㄹ', 'ㅂ'] },
  { wordId: 'l2-bap', syllableIndex: 0, answer: 'ㅂ', choices: ['ㄱ', 'ㄴ', 'ㅂ', 'ㅅ'] },
  { wordId: 'l2-mul', syllableIndex: 0, answer: 'ㄹ', choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'] },
  { wordId: 'l2-gyul', syllableIndex: 0, answer: 'ㄹ', choices: ['ㄱ', 'ㄹ', 'ㅂ', 'ㅇ'] },
  { wordId: 'l2-baem', syllableIndex: 0, answer: 'ㅁ', choices: ['ㄱ', 'ㄹ', 'ㅁ', 'ㅇ'] },
  { wordId: 'l3-eomma', syllableIndex: 0, answer: 'ㅁ', choices: ['ㄴ', 'ㄹ', 'ㅁ', 'ㅂ'] },
  { wordId: 'l2-keop', syllableIndex: 0, answer: 'ㅂ', choices: ['ㄱ', 'ㄴ', 'ㅂ', 'ㅇ'] },
  { wordId: 'l2-jip', syllableIndex: 0, answer: 'ㅂ', choices: ['ㄱ', 'ㄴ', 'ㅂ', 'ㅇ'] },
  { wordId: 'l3-janggap', syllableIndex: 1, answer: 'ㅂ', choices: ['ㄴ', 'ㄹ', 'ㅂ', 'ㅅ'] },
  { wordId: 'l2-ot', syllableIndex: 0, answer: 'ㅅ', choices: ['ㄱ', 'ㄹ', 'ㅁ', 'ㅅ'] },
  { wordId: 'l2-bit', syllableIndex: 0, answer: 'ㅅ', choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅅ'] },
  { wordId: 'l3-beoseot', syllableIndex: 1, answer: 'ㅅ', choices: ['ㄴ', 'ㄹ', 'ㅂ', 'ㅅ'] },
  { wordId: 'l3-robot', syllableIndex: 1, answer: 'ㅅ', choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅅ'] },
  // 쓰는 글자와 소리가 다른 받침: 보기에 소리가 같은 받침(sameSound)이 하나 들어 있어요
  { wordId: 'l4-kkot', syllableIndex: 0, answer: 'ㅊ', choices: ['ㄱ', 'ㅁ', 'ㅅ', 'ㅊ'], sound: '꼳', sameSound: 'ㅅ' },
  { wordId: 'l4-ip', syllableIndex: 0, answer: 'ㅍ', choices: ['ㄴ', 'ㄹ', 'ㅂ', 'ㅍ'], sound: '입', sameSound: 'ㅂ' },
  { wordId: 'l4-sup', syllableIndex: 0, answer: 'ㅍ', choices: ['ㄱ', 'ㄴ', 'ㅂ', 'ㅍ'], sound: '숩', sameSound: 'ㅂ' },
  { wordId: 'l4-bueok', syllableIndex: 1, answer: 'ㅋ', choices: ['ㄱ', 'ㄴ', 'ㅁ', 'ㅋ'], sound: '부억', sameSound: 'ㄱ' },
  { wordId: 'l4-sot', syllableIndex: 0, answer: 'ㅌ', choices: ['ㄱ', 'ㅁ', 'ㅅ', 'ㅌ'], sound: '솓', sameSound: 'ㅅ' },
  { wordId: 'l4-bat', syllableIndex: 0, answer: 'ㅌ', choices: ['ㄴ', 'ㅅ', 'ㅇ', 'ㅌ'], sound: '받', sameSound: 'ㅅ' },
  { wordId: 'l4-sutgarak', syllableIndex: 0, answer: 'ㄷ', choices: ['ㄴ', 'ㄷ', 'ㅅ', 'ㅇ'], sound: '숟까락', sameSound: 'ㅅ' },
  { wordId: 'l4-jeotso', syllableIndex: 0, answer: 'ㅈ', choices: ['ㄱ', 'ㄴ', 'ㅅ', 'ㅈ'], sound: '젇쏘', sameSound: 'ㅅ' },
];

/** 한 판에 나오는 '소리와 글자가 다른 받침' 문제 수. 쉬운 문제를 먼저 풀고 맨 뒤에 나와요 */
const TRICKY_PER_ROUND = 2;

export function pickRandomBatchimPuzzles(count = 5): BatchimPuzzle[] {
  const idOf = (puzzle: BatchimPuzzle) => puzzle.wordId;
  const pool = shuffleFresh('level4', BATCHIM_PUZZLES, idOf);
  const tricky = pool.filter((puzzle) => puzzle.sound).slice(0, Math.min(TRICKY_PER_ROUND, count));
  const easy = pool.filter((puzzle) => !puzzle.sound).slice(0, count - tricky.length);
  return rememberRound('level4', [...easy, ...tricky], idOf);
}

/** 받침이 바뀐 글자를 만들어요 (숲, ㅂ → 숩) */
function withBatchim(syllable: string, jamo: string): string {
  const JONG = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
  const code = syllable.charCodeAt(0) - 0xac00;
  return String.fromCharCode(0xac00 + code - (code % 28) + Math.max(0, JONG.indexOf(jamo)));
}

/** 맞혔을 때 보여 줄 글. 소리와 글자가 다른 받침은 소리도 알려 줘요 */
export function batchimSuccessText(puzzle: BatchimPuzzle): string {
  const syllable = getWordById(puzzle.wordId)?.word[puzzle.syllableIndex] ?? '';
  if (!puzzle.sound) return `정답이에요! '${syllable}' 글자가 완성되었어요`;
  const last = puzzle.sound.charCodeAt(puzzle.sound.length - 1) - 0xac00;
  return `‘${syllable}’의 받침은 ${puzzle.answer}이에요. 소리는 [${puzzle.sound}]${last % 28 ? '이에요' : '예요'}`;
}

/** 틀렸을 때 보여 줄 글. 소리가 같은 받침을 골랐으면 글자 모양을 보라고 알려 줘요 */
export function batchimWrongText(puzzle: BatchimPuzzle, chosen: string): string {
  if (chosen !== puzzle.sameSound) return `'${chosen}' 말고 다른 받침을 골라볼까요?`;
  const syllable = getWordById(puzzle.wordId)?.word[puzzle.syllableIndex] ?? '';
  return `‘${withBatchim(syllable, chosen)}’도 소리는 같아요. 글자 모양을 보고 골라요`;
}

export function getWordById(wordId: string): WordItem | undefined {
  return HANGUL_WORDS.find((item) => item.id === wordId);
}

export interface MimeticPuzzle {
  wordId: string;
  answer: string;
  sentence: string;
}

export const MIMETIC_PUZZLES: MimeticPuzzle[] = [
  { wordId: 'l3-tokki', answer: '깡충깡충', sentence: '토끼가 ___ 뛰어요' },
  { wordId: 'l3-geobugi', answer: '엉금엉금', sentence: '거북이가 ___ 기어가요' },
  { wordId: 'l2-byeol', answer: '반짝반짝', sentence: '밤하늘에 별이 ___ 빛나요' },
  { wordId: 'l2-ori', answer: '꽥꽥', sentence: '오리가 ___ 울어요' },
  { wordId: 'l3-horangi', answer: '어흥', sentence: '호랑이가 ___ 하고 울어요' },
  { wordId: 'l2-gong', answer: '데굴데굴', sentence: '공이 ___ 굴러가요' },
  { wordId: 'l2-nabi', answer: '팔랑팔랑', sentence: '나비가 ___ 날아요' },
  { wordId: 'l2-gicha', answer: '칙칙폭폭', sentence: '기차가 ___ 달려요' },
  { wordId: 'l3-gangaji', answer: '멍멍', sentence: '강아지가 ___ 짖어요' },
  { wordId: 'l3-goyangi', answer: '야옹', sentence: '고양이가 ___ 하고 울어요' },
  { wordId: 'l3-dwaeji', answer: '꿀꿀', sentence: '돼지가 ___ 울어요' },
  { wordId: 'l3-jadongcha', answer: '부릉부릉', sentence: '자동차가 ___ 달려요' },
  { wordId: 'l2-bap', answer: '모락모락', sentence: '밥에서 김이 ___ 나요' },
  { wordId: 'l2-mul', answer: '꿀꺽꿀꺽', sentence: '물을 ___ 마셔요' },
  { wordId: 'l3-gwaja', answer: '바삭바삭', sentence: '과자를 ___ 씹어 먹어요' },
];

export interface SentencePuzzle {
  wordId: string;
  parts: string[];
}

export const SENTENCE_PUZZLES: SentencePuzzle[] = [
  { wordId: 'l3-tokki', parts: ['토끼가', '깡충깡충', '뛰어요.'] },
  { wordId: 'l3-geobugi', parts: ['거북이가', '엉금엉금', '기어가요.'] },
  { wordId: 'l2-nabi', parts: ['나비가', '꽃 위로', '날아요.'] },
  { wordId: 'l2-gicha', parts: ['기차가', '칙칙폭폭', '달려요.'] },
  { wordId: 'l3-usan', parts: ['비가 와서', '우산을', '써요.'] },
  { wordId: 'l2-sagwa', parts: ['나는', '빨간 사과를', '먹어요.'] },
  { wordId: 'l3-chaekgabang', parts: ['나는', '책가방을 메고', '학교에', '가요.'] },
  { wordId: 'l2-gong', parts: ['친구와', '공을', '차요.'] },
  { wordId: 'l3-halmeoni', parts: ['할머니께', '인사를', '드려요.'] },
  { wordId: 'l2-dal', parts: ['밤하늘에', '달이', '떠요.'] },
  { wordId: 'l3-bihaenggi', parts: ['비행기가', '하늘을', '날아요.'] },
  { wordId: 'l2-uyu', parts: ['동생이', '우유를', '마셔요.'] },
];

export interface SpellingPuzzle {
  wordId: string;
  sentence: string;
  answer: string;
  wrong: string;
  /** 낱말 목록에 없는 그림일 때 읽어 줄 그림 이름 */
  label?: string;
  /** 소리가 틀린 보기와 다를 때만 써요 (읽다 → 익따) */
  sound?: string;
}

export const SPELLING_PUZZLES: SpellingPuzzle[] = [
  { wordId: 'l2-chaek', sentence: '___ 두 권 있어요', answer: '책이', wrong: '채기' },
  { wordId: 'l2-mun', sentence: '___ 살살 닫아요', answer: '문을', wrong: '무늘' },
  { wordId: 'l2-nun', sentence: '하얀 ___ 내려요', answer: '눈이', wrong: '누니' },
  { wordId: 'l2-bap', sentence: '___ 맛있게 먹어요', answer: '밥을', wrong: '바블' },
  { wordId: 'l2-gom', sentence: '___ 꿀을 먹어요', answer: '곰이', wrong: '고미' },
  { wordId: 'l2-san', sentence: '가족과 ___ 올라가요', answer: '산에', wrong: '사네' },
  { wordId: 'l2-byeol', sentence: '밤하늘에 ___ 빛나요', answer: '별이', wrong: '벼리' },
  { wordId: 'l3-subak', sentence: '시원한 ___ 먹어요', answer: '수박을', wrong: '수바글' },
  { wordId: 'l3-yeonpil', sentence: '___ 뾰족하게 깎아요', answer: '연필을', wrong: '연피를' },
  { wordId: 'l3-gongchaek', sentence: '___ 글씨를 써요', answer: '공책에', wrong: '공채게' },
  // 겹받침: 소리는 받침 하나만 나지만 글자는 두 개를 써요
  { wordId: 'sp-dak', label: '닭', sentence: '마당에 ___ 한 마리가 있어요', answer: '닭', wrong: '닥' },
  { wordId: 'sp-heuk', label: '흙', sentence: '___ 속에 씨앗을 심어요', answer: '흙', wrong: '흑' },
  { wordId: 'sp-yeodeol', label: '여덟', sentence: '사탕이 ___ 개 있어요', answer: '여덟', wrong: '여덜' },
  { wordId: 'sp-gap', label: '값', sentence: '사과가 ___ 싸고 맛있어요', answer: '값도', wrong: '갑도', sound: '갑또' },
  { wordId: 'sp-ikda', label: '읽다', sentence: '책을 ___ 잠이 들었어요', answer: '읽다', wrong: '익다', sound: '익따' },
];

export interface OppositePuzzle {
  id: string;
  left: string;
  right: string;
  choices: string[];
}

export const OPPOSITE_PUZZLES: OppositePuzzle[] = [
  { id: 'size', left: '크다', right: '작다', choices: ['작다', '길다', '높다'] },
  { id: 'length', left: '길다', right: '짧다', choices: ['짧다', '무겁다', '많다'] },
  { id: 'amount', left: '많다', right: '적다', choices: ['적다', '낮다', '느리다'] },
  { id: 'height', left: '높다', right: '낮다', choices: ['낮다', '가볍다', '좁다'] },
  { id: 'weight', left: '무겁다', right: '가볍다', choices: ['가볍다', '짧다', '닫다'] },
  { id: 'door', left: '열다', right: '닫다', choices: ['닫다', '차갑다', '적다'] },
  { id: 'heat', left: '뜨겁다', right: '차갑다', choices: ['차갑다', '넓다', '낮다'] },
  { id: 'light', left: '밝다', right: '어둡다', choices: ['어둡다', '짧다', '가볍다'] },
  { id: 'width', left: '넓다', right: '좁다', choices: ['좁다', '차갑다', '느리다'] },
  { id: 'speed', left: '빠르다', right: '느리다', choices: ['느리다', '어둡다', '많다'] },
];

export interface CounterPuzzle {
  wordId: string;
  sentence: string;
  answer: string;
  choices: string[];
}

export const COUNTER_PUZZLES: CounterPuzzle[] = [
  { wordId: 'l2-chaek', sentence: '책이 한 ___ 있어요', answer: '권', choices: ['권', '마리', '그루'] },
  { wordId: 'l3-yeonpil', sentence: '연필이 한 ___ 있어요', answer: '자루', choices: ['자루', '대', '명'] },
  { wordId: 'l3-gangaji', sentence: '강아지가 한 ___ 있어요', answer: '마리', choices: ['마리', '권', '채'] },
  { wordId: 'l3-namu', sentence: '나무가 한 ___ 있어요', answer: '그루', choices: ['그루', '명', '잔'] },
  { wordId: 'l3-jadongcha', sentence: '자동차가 한 ___ 지나가요', answer: '대', choices: ['대', '벌', '마리'] },
  { wordId: 'l2-ot', sentence: '옷을 한 ___ 샀어요', answer: '벌', choices: ['벌', '그릇', '대'] },
  { wordId: 'l2-bap', sentence: '밥을 한 ___ 먹어요', answer: '그릇', choices: ['그릇', '자루', '그루'] },
  { wordId: 'l2-mul', sentence: '물을 한 ___ 마셔요', answer: '잔', choices: ['잔', '채', '권'] },
  { wordId: 'l2-jip', sentence: '집이 한 ___ 있어요', answer: '채', choices: ['채', '벌', '자루'] },
  { wordId: 'l3-dongsaeng', sentence: '동생이 한 ___ 있어요', answer: '명', choices: ['명', '그릇', '벌'] },
  { wordId: 'l3-haebaragi', sentence: '해바라기가 한 ___ 피었어요', answer: '송이', choices: ['송이', '마리', '잔'] },
  { wordId: 'l3-janggap', sentence: '장갑을 한 ___ 샀어요', answer: '켤레', choices: ['켤레', '그루', '권'] },
  { wordId: 'l3-halmeoni', sentence: '할머니 한 ___이 계세요', answer: '분', choices: ['분', '잔', '벌'] },
  { wordId: 'l2-dubu', sentence: '두부를 한 ___ 샀어요', answer: '모', choices: ['모', '자루', '명'] },
  { wordId: 'l2-pija', sentence: '피자를 한 ___ 먹었어요', answer: '조각', choices: ['조각', '채', '송이'] },
];

export interface HonorificPuzzle {
  id: string;
  wordId: string;
  sentence: string;
  plain: string;
  polite: string;
}

export const HONORIFIC_PUZZLES: HonorificPuzzle[] = [
  { id: 'jinji', wordId: 'l3-halmeoni', sentence: '할머니, ___ 드세요', plain: '밥', polite: '진지' },
  { id: 'malsseum', wordId: 'l3-appa', sentence: '아버지 ___ 잘 들어요', plain: '말을', polite: '말씀을' },
  { id: 'seongham', wordId: 'l3-halmeoni', sentence: '할머니, ___ 어떻게 되세요?', plain: '이름이', polite: '성함이' },
  { id: 'yeonse', wordId: 'l3-halmeoni', sentence: '우리 할머니는 ___ 많으세요', plain: '나이가', polite: '연세가' },
  { id: 'saengsin', wordId: 'l3-halmeoni', sentence: '오늘은 할머니 ___', plain: '생일이에요', polite: '생신이에요' },
  { id: 'daek', wordId: 'l3-halmeoni', sentence: '주말에 할머니 ___ 가요', plain: '집에', polite: '댁에' },
  { id: 'deuseyo', wordId: 'l3-eomma', sentence: '어머니께서 사과를 ___', plain: '먹어요', polite: '드세요' },
  { id: 'jumuseyo', wordId: 'l3-appa', sentence: '아버지께서 방에서 ___', plain: '자요', polite: '주무세요' },
  { id: 'gyeseyo', wordId: 'l3-halmeoni', sentence: '할머니께서 집에 ___', plain: '있어요', polite: '계세요' },
  { id: 'deuryeoyo', wordId: 'l3-eomma', sentence: '어머니께 꽃을 ___', plain: '줘요', polite: '드려요' },
];

export type PunctuationMark = '.' | '?' | '!';

export interface PunctuationPuzzle {
  id: string;
  wordId: string;
  sentence: string;
  mark: PunctuationMark;
}

export const PUNCTUATION_PUZZLES: PunctuationPuzzle[] = [
  { id: 'tokki', wordId: 'l3-tokki', sentence: '토끼가 풀을 먹습니다', mark: '.' },
  { id: 'yeonpil', wordId: 'l3-yeonpil', sentence: '책상 위에 연필이 있습니다', mark: '.' },
  { id: 'gicha', wordId: 'l2-gicha', sentence: '기차가 역에 도착했습니다', mark: '.' },
  { id: 'nabi', wordId: 'l2-nabi', sentence: '나비가 꽃에 앉았습니다', mark: '.' },
  { id: 'subak', wordId: 'l3-subak', sentence: '수박을 맛있게 먹었습니다', mark: '.' },
  { id: 'usan', wordId: 'l3-usan', sentence: '이 우산은 누구 거예요', mark: '?' },
  { id: 'girin', wordId: 'l3-girin', sentence: '기린은 왜 목이 길까요', mark: '?' },
  { id: 'gong', wordId: 'l2-gong', sentence: '우리 같이 공놀이할까요', mark: '?' },
  { id: 'ttalgi', wordId: 'l3-ttalgi', sentence: '딸기는 무슨 색인가요', mark: '?' },
  { id: 'moja', wordId: 'l2-moja', sentence: '내 모자를 어디에 두었나요', mark: '?' },
  { id: 'mujigae', wordId: 'l3-mujigae', sentence: '와, 무지개가 정말 예쁘구나', mark: '!' },
  { id: 'bihaenggi', wordId: 'l3-bihaenggi', sentence: '우아, 비행기가 아주 크구나', mark: '!' },
  { id: 'mul', wordId: 'l2-mul', sentence: '앗, 물이 정말 차갑구나', mark: '!' },
  { id: 'gimchi', wordId: 'l3-gimchi', sentence: '앗, 김치가 아주 맵구나', mark: '!' },
  { id: 'goyangi', wordId: 'l3-goyangi', sentence: '와, 고양이가 참 귀엽구나', mark: '!' },
];

export type ReadingKind = '누가' | '언제' | '어디' | '무엇' | '왜';

export interface ReadingPuzzle {
  id: string;
  wordId: string;
  kind: ReadingKind;
  sentences: string[];
  question: string;
  choices: string[];
  answer: string;
  clue: number;
}

export const READING_PUZZLES: ReadingPuzzle[] = [
  { id: 'gangaji', wordId: 'l3-gangaji', kind: '어디', sentences: ['강아지가 공원에 갔어요.', '나무 아래에서 공을 찾았어요.', '공을 물고 집에 왔어요.'], question: '강아지는 어디에서 공을 찾았나요?', choices: ['나무 아래', '집 안', '의자 밑'], answer: '나무 아래', clue: 1 },
  { id: 'tteok', wordId: 'l3-tteok', kind: '누가', sentences: ['나는 동생과 할머니 댁에 갔어요.', '할머니께서 떡을 주셨어요.', '동생과 떡을 나누어 먹었어요.'], question: '떡을 누가 주셨나요?', choices: ['할머니', '동생', '어머니'], answer: '할머니', clue: 1 },
  { id: 'tokki', wordId: 'l3-tokki', kind: '무엇', sentences: ['토끼가 밭에 갔어요.', '당근은 없고 오이가 있었어요.', '토끼는 오이를 맛있게 먹었어요.'], question: '토끼는 무엇을 먹었나요?', choices: ['오이', '당근', '배추'], answer: '오이', clue: 2 },
  { id: 'gicha', wordId: 'l2-gicha', kind: '어디', sentences: ['토요일에 기차를 탔어요.', '창밖으로 높은 산이 보였어요.', '기차는 바다 앞에 멈추었어요.'], question: '기차는 어디에 멈추었나요?', choices: ['바다 앞', '산 위', '학교 앞'], answer: '바다 앞', clue: 2 },
  { id: 'usan', wordId: 'l3-usan', kind: '무엇', sentences: ['아침에 비가 왔어요.', '나는 우산을 쓰고, 동생은 장화를 신었어요.', '우리는 함께 학교에 갔어요.'], question: '동생은 무엇을 신었나요?', choices: ['장화', '운동화', '양말'], answer: '장화', clue: 1 },
  { id: 'gong', wordId: 'l2-gong', kind: '누가', sentences: ['친구들과 공놀이를 했어요.', '민지가 공을 멀리 찼어요.', '준호가 뛰어가서 공을 잡았어요.'], question: '누가 공을 잡았나요?', choices: ['준호', '민지', '선생님'], answer: '준호', clue: 2 },
  { id: 'goyangi', wordId: 'l3-goyangi', kind: '어디', sentences: ['고양이가 보이지 않았어요.', '침대 밑에도 없었어요.', '고양이는 상자 안에서 자고 있었어요.'], question: '고양이는 어디에서 자고 있었나요?', choices: ['상자 안', '침대 밑', '의자 위'], answer: '상자 안', clue: 2 },
  { id: 'sopung', wordId: 'l3-chaekgabang', kind: '무엇', sentences: ['오늘은 소풍날이에요.', '아버지께서 김밥을 싸 주셨어요.', '나는 딸기도 가방에 넣었어요.'], question: '아버지께서 무엇을 싸 주셨나요?', choices: ['김밥', '딸기', '빵'], answer: '김밥', clue: 1 },
  { id: 'chaek', wordId: 'l2-chaek', kind: '누가', sentences: ['우리는 도서관에 갔어요.', '누나는 공룡 책을 골랐어요.', '동생은 동물 책을 골랐어요.'], question: '공룡 책은 누가 골랐나요?', choices: ['누나', '동생', '친구'], answer: '누나', clue: 1 },
  { id: 'daramjwi', wordId: 'l3-daramjwi', kind: '어디', sentences: ['가을이 왔어요.', '다람쥐가 도토리를 많이 모았어요.', '도토리를 나무 구멍 속에 숨겼어요.'], question: '다람쥐는 도토리를 어디에 숨겼나요?', choices: ['나무 구멍 속', '땅속', '바위 밑'], answer: '나무 구멍 속', clue: 2 },
  { id: 'haebaragi', wordId: 'l3-haebaragi', kind: '언제', sentences: ['봄에 해바라기 씨앗을 심었어요.', '날마다 물을 주었어요.', '여름에 노란 꽃이 피었어요.'], question: '노란 꽃은 언제 피었나요?', choices: ['여름', '봄', '겨울'], answer: '여름', clue: 2 },
  { id: 'dal', wordId: 'l2-dal', kind: '언제', sentences: ['낮에 비가 왔어요.', '저녁에 비가 그쳤어요.', '밤에 둥근 달이 떴어요.'], question: '둥근 달은 언제 떴나요?', choices: ['밤', '낮', '저녁'], answer: '밤', clue: 2 },
  { id: 'jiugae', wordId: 'l3-jiugae', kind: '언제', sentences: ['월요일에 지우개를 잃어버렸어요.', '화요일에도 찾지 못했어요.', '수요일에 책상 밑에서 찾았어요.'], question: '지우개를 언제 찾았나요?', choices: ['수요일', '월요일', '화요일'], answer: '수요일', clue: 2 },
  { id: 'uyu', wordId: 'l2-uyu', kind: '언제', sentences: ['민수는 아침에 우유를 마셨어요.', '점심에는 밥을 먹었어요.', '저녁에는 국수를 먹었어요.'], question: '민수는 우유를 언제 마셨나요?', choices: ['아침', '점심', '저녁'], answer: '아침', clue: 0 },
  { id: 'janggap', wordId: 'l3-janggap', kind: '왜', sentences: ['눈이 많이 왔어요.', '나는 손이 시려서 장갑을 꼈어요.', '친구와 눈사람을 만들었어요.'], question: '나는 장갑을 왜 꼈나요?', choices: ['손이 시려서', '비가 와서', '배가 고파서'], answer: '손이 시려서', clue: 1 },
  { id: 'gom', wordId: 'l2-gom', kind: '왜', sentences: ['곰은 하루 종일 걸었어요.', '다리가 아파서 나무 밑에 앉았어요.', '시원한 바람이 불었어요.'], question: '곰은 왜 나무 밑에 앉았나요?', choices: ['다리가 아파서', '배가 고파서', '비가 와서'], answer: '다리가 아파서', clue: 1 },
  { id: 'ppang', wordId: 'l3-ppang', kind: '왜', sentences: ['형이 빵을 만들었어요.', '빵이 뜨거워서 조금 기다렸어요.', '우리는 빵을 맛있게 먹었어요.'], question: '왜 조금 기다렸나요?', choices: ['빵이 뜨거워서', '빵이 작아서', '빵이 없어서'], answer: '빵이 뜨거워서', clue: 1 },
  { id: 'geobugi', wordId: 'l3-geobugi', kind: '왜', sentences: ['거북이는 쉬지 않고 걸었어요.', '토끼는 낮잠을 자서 늦었어요.', '거북이가 먼저 도착했어요.'], question: '토끼는 왜 늦었나요?', choices: ['낮잠을 자서', '길을 잃어서', '다리가 아파서'], answer: '낮잠을 자서', clue: 1 },
  { id: 'gimchi', wordId: 'l3-gimchi', kind: '누가', sentences: ['온 가족이 김치를 담갔어요.', '아버지께서 배추를 씻으셨어요.', '어머니께서 양념을 넣으셨어요.'], question: '누가 배추를 씻으셨나요?', choices: ['아버지', '어머니', '할머니'], answer: '아버지', clue: 1 },
  { id: 'yeonpil', wordId: 'l3-yeonpil', kind: '무엇', sentences: ['미술 시간에 그림을 그렸어요.', '나는 연필로 집을 그렸어요.', '짝은 색연필로 꽃을 그렸어요.'], question: '나는 무엇을 그렸나요?', choices: ['집', '꽃', '나무'], answer: '집', clue: 1 },
];

export interface InitialPuzzle {
  jamo: string;
  answerId: string;
  wrongIds: string[];
}

export const INITIAL_NAMES: Record<string, string> = {
  ㄱ: '기역',
  ㄴ: '니은',
  ㄷ: '디귿',
  ㄹ: '리을',
  ㅁ: '미음',
  ㅂ: '비읍',
  ㅅ: '시옷',
  ㅇ: '이응',
  ㅈ: '지읒',
  ㅊ: '치읓',
  ㅋ: '키읔',
  ㅌ: '티읕',
  ㅍ: '피읖',
  ㅎ: '히읗',
};

export const INITIAL_PUZZLES: InitialPuzzle[] = [
  { jamo: 'ㄱ', answerId: 'l2-gicha', wrongIds: ['l2-nabi', 'l2-moja'] },
  { jamo: 'ㄱ', answerId: 'l2-gom', wrongIds: ['l2-podo', 'l3-usan'] },
  { jamo: 'ㄴ', answerId: 'l2-nabi', wrongIds: ['l2-gorae', 'l2-sagwa'] },
  { jamo: 'ㄴ', answerId: 'l3-namu', wrongIds: ['l3-tokki', 'l2-gong'] },
  { jamo: 'ㄷ', answerId: 'l3-daramjwi', wrongIds: ['l3-haebaragi', 'l3-saja'] },
  { jamo: 'ㄷ', answerId: 'l2-dal', wrongIds: ['l2-ori', 'l2-chima'] },
  { jamo: 'ㄹ', answerId: 'l3-robot', wrongIds: ['l2-nabi', 'l2-banana'] },
  { jamo: 'ㅁ', answerId: 'l2-moja', wrongIds: ['l2-gicha', 'l2-ori'] },
  { jamo: 'ㅁ', answerId: 'l3-mujigae', wrongIds: ['l3-subak', 'l2-pija'] },
  { jamo: 'ㅂ', answerId: 'l2-banana', wrongIds: ['l3-tokki', 'l2-sagwa'] },
  { jamo: 'ㅂ', answerId: 'l3-bihaenggi', wrongIds: ['l3-jadongcha', 'l2-gicha'] },
  { jamo: 'ㅅ', answerId: 'l2-sagwa', wrongIds: ['l2-podo', 'l2-gyul'] },
  { jamo: 'ㅅ', answerId: 'l3-saja', wrongIds: ['l3-horangi', 'l3-girin'] },
  { jamo: 'ㅇ', answerId: 'l2-ori', wrongIds: ['l3-penggwin', 'l2-gorae'] },
  { jamo: 'ㅇ', answerId: 'l2-uyu', wrongIds: ['l2-keop', 'l2-banana'] },
  { jamo: 'ㅈ', answerId: 'l3-jadongcha', wrongIds: ['l2-gicha', 'l3-bihaenggi'] },
  { jamo: 'ㅈ', answerId: 'l3-janggap', wrongIds: ['l2-moja', 'l2-ot'] },
  { jamo: 'ㅊ', answerId: 'l2-chaek', wrongIds: ['l3-yeonpil', 'l2-moja'] },
  { jamo: 'ㅊ', answerId: 'l2-chima', wrongIds: ['l2-ot', 'l2-moja'] },
  { jamo: 'ㅋ', answerId: 'l2-keop', wrongIds: ['l2-uyu', 'l2-bap'] },
  { jamo: 'ㅌ', answerId: 'l3-tokki', wrongIds: ['l3-goyangi', 'l2-hama'] },
  { jamo: 'ㅍ', answerId: 'l2-podo', wrongIds: ['l2-sagwa', 'l2-gyul'] },
  { jamo: 'ㅍ', answerId: 'l3-penggwin', wrongIds: ['l2-ori', 'l2-gorae'] },
  { jamo: 'ㅎ', answerId: 'l2-hama', wrongIds: ['l2-gom', 'l3-saja'] },
  { jamo: 'ㅎ', answerId: 'l3-horangi', wrongIds: ['l3-goyangi', 'l3-girin'] },
];

export type TimeWord = '그저께' | '어제' | '지금' | '내일' | '모레';

export interface TimePuzzle {
  id: string;
  wordId: string;
  kind: 'verb' | 'time';
  time: '어제' | '지금' | '내일';
  sentence: string;
  choices: string[];
  answer: string;
}

export const TIME_PUZZLES: TimePuzzle[] = [
  { id: 'gicha', wordId: 'l2-gicha', kind: 'verb', time: '어제', sentence: '어제 기차를 ___', choices: ['탔어요', '타고 있어요', '탈 거예요'], answer: '탔어요' },
  { id: 'subak', wordId: 'l3-subak', kind: 'verb', time: '어제', sentence: '어제 수박을 ___', choices: ['먹었어요', '먹고 있어요', '먹을 거예요'], answer: '먹었어요' },
  { id: 'janggap', wordId: 'l3-janggap', kind: 'verb', time: '어제', sentence: '어제 장갑을 ___', choices: ['샀어요', '사고 있어요', '살 거예요'], answer: '샀어요' },
  { id: 'hakgyo', wordId: 'l3-hakgyo', kind: 'verb', time: '내일', sentence: '내일 학교에 ___', choices: ['갈 거예요', '갔어요', '가고 있어요'], answer: '갈 거예요' },
  { id: 'horangi', wordId: 'l3-horangi', kind: 'verb', time: '내일', sentence: '내일 호랑이를 ___', choices: ['볼 거예요', '봤어요', '보고 있어요'], answer: '볼 거예요' },
  { id: 'robot', wordId: 'l3-robot', kind: 'verb', time: '내일', sentence: '내일 로봇을 ___', choices: ['만들 거예요', '만들었어요', '만들고 있어요'], answer: '만들 거예요' },
  { id: 'ori', wordId: 'l2-ori', kind: 'time', time: '지금', sentence: '___ 오리가 헤엄치고 있어요', choices: ['지금', '어제', '내일'], answer: '지금' },
  { id: 'tokki', wordId: 'l3-tokki', kind: 'time', time: '지금', sentence: '___ 토끼가 풀을 먹고 있어요', choices: ['지금', '어제', '내일'], answer: '지금' },
  { id: 'dongsaeng', wordId: 'l3-dongsaeng', kind: 'time', time: '지금', sentence: '___ 동생이 그림을 그리고 있어요', choices: ['지금', '어제', '내일'], answer: '지금' },
  { id: 'byeol', wordId: 'l2-byeol', kind: 'time', time: '지금', sentence: '___ 별이 반짝이고 있어요', choices: ['지금', '어제', '내일'], answer: '지금' },
  { id: 'ttalgi', wordId: 'l3-ttalgi', kind: 'time', time: '어제', sentence: '___ 딸기를 땄어요', choices: ['어제', '내일', '모레'], answer: '어제' },
  { id: 'usan', wordId: 'l3-usan', kind: 'time', time: '어제', sentence: '___ 우산을 잃어버렸어요', choices: ['어제', '내일', '모레'], answer: '어제' },
  { id: 'bihaenggi', wordId: 'l3-bihaenggi', kind: 'time', time: '내일', sentence: '___ 비행기를 탈 거예요', choices: ['내일', '어제', '그저께'], answer: '내일' },
  { id: 'chingu', wordId: 'l3-chingu', kind: 'time', time: '내일', sentence: '___ 친구를 만날 거예요', choices: ['내일', '어제', '그저께'], answer: '내일' },
];

/** 끝말잇기: 앞 낱말의 끝 글자로 시작하는 낱말을 이어 만든 기차 */
export interface WordTrain {
  id: string;
  /** 차례로 이어지는 낱말. 첫 낱말은 기관차로 처음부터 보여 줘요 */
  wordIds: string[];
  /** wordIds[i + 1]을 찾을 때 함께 보여 줄 틀린 그림 2장 */
  wrongIds: string[][];
}

export const WORD_TRAINS: WordTrain[] = [
  { id: 'namu', wordIds: ['l2-banana', 'l3-namu', 'l3-mujigae', 'l3-gaemi'], wrongIds: [['l3-beoseot', 'l3-tokki'], ['l2-nabi', 'l3-subak'], ['l2-geomi', 'l3-gureum']] },
  { id: 'nabi', wordIds: ['l2-banana', 'l2-nabi', 'l3-bihaenggi', 'l3-girin'], wrongIds: [['l3-daramjwi', 'l2-moja'], ['l3-namu', 'l3-beoseot'], ['l3-saja', 'l3-kokkiri']] },
  { id: 'gwaja', wordIds: ['l2-sagwa', 'l3-gwaja', 'l3-jadongcha'], wrongIds: [['l3-saja', 'l3-chijeu'], ['l2-gicha', 'l3-yeonpil']] },
  { id: 'usan', wordIds: ['l3-yeou', 'l3-usan', 'l2-san'], wrongIds: [['l3-yeonpil', 'l2-moja'], ['l2-sagwa', 'l3-gureum']] },
  { id: 'jiugae', wordIds: ['l3-dwaeji', 'l3-jiugae', 'l3-gaemi'], wrongIds: [['l3-yeonpil', 'l2-chaek'], ['l2-nabi', 'l3-goyangi']] },
  { id: 'gongchaek', wordIds: ['l2-gong', 'l3-gongchaek', 'l3-chaekgabang'], wrongIds: [['l3-usan', 'l2-bit'], ['l3-chilpan', 'l3-yeonpil']] },
  { id: 'chijeu', wordIds: ['l3-gimchi', 'l3-chijeu'], wrongIds: [['l3-gimbap', 'l2-pija']] },
  { id: 'chima', wordIds: ['l3-gimchi', 'l2-chima'], wrongIds: [['l3-gimbap', 'l2-moja']] },
  { id: 'tokki', wordIds: ['l3-tomato', 'l3-tokki'], wrongIds: [['l2-podo', 'l3-goyangi']] },
  { id: 'dalgyal', wordIds: ['l2-dal', 'l3-dalgyal'], wrongIds: [['l2-byeol', 'l3-tteok']] },
  { id: 'gureum', wordIds: ['l3-chingu', 'l3-gureum'], wrongIds: [['l3-dongsaeng', 'l3-haebaragi']] },
  { id: 'bap', wordIds: ['l3-gimbap', 'l2-bap'], wrongIds: [['l3-gimchi', 'l3-ppang']] },
  { id: 'gicha', wordIds: ['l3-ttalgi', 'l2-gicha'], wrongIds: [['l3-jadongcha', 'l2-dal']] },
  { id: 'girin', wordIds: ['l3-haebaragi', 'l3-girin'], wrongIds: [['l3-horangi', 'l3-beoseot']] },
  { id: 'uyu', wordIds: ['l3-yeou', 'l2-uyu'], wrongIds: [['l3-yeonpil', 'l2-gyul']] },
  { id: 'gangaji', wordIds: ['l3-gangaji', 'l3-jiugae'], wrongIds: [['l3-janggap', 'l3-gongchaek']] },
  { id: 'jadongcha', wordIds: ['l2-moja', 'l3-jadongcha'], wrongIds: [['l3-bihaenggi', 'l2-ot']] },
];

/**
 * 한 판에 쓸 기차를 골라요. 이을 곳이 모두 count곳이 되고, 같은 낱말이 두 번 나오지 않아요.
 * 긴 기차(이을 곳 2곳 넘게)부터 나오고, 기차는 많아야 3대예요.
 */
export function pickWordTrains(count = 5): WordTrain[] {
  const links = (train: WordTrain) => train.wordIds.length - 1;
  const search = (picked: WordTrain[], pool: WordTrain[], left: number): WordTrain[] | null => {
    if (left === 0) return picked;
    if (picked.length === 3) return null;
    for (const train of pool) {
      if (links(train) > left) continue;
      const used = new Set(picked.flatMap((t) => t.wordIds));
      if (train.wordIds.some((id) => used.has(id))) continue;
      const found = search([...picked, train], pool.filter((t) => t !== train), left - links(train));
      if (found) return found;
    }
    return null;
  };
  const trainId = (train: WordTrain) => train.id;
  const shuffled = shuffleFresh('chain', WORD_TRAINS, trainId);
  const last = lastRoundIds.get('chain');
  // 앞 판에 나온 기차를 모두 뺀 채로 먼저 짜 보고, 안 되면 다 넣고 짜요
  for (const pool of [shuffled.filter((t) => !last?.has(t.id)), shuffled]) {
    for (const first of pool.filter((t) => links(t) >= 2)) {
      const found = search([first], pool.filter((t) => t !== first), count - links(first));
      if (found) return rememberRound('chain', [...found].sort((x, y) => links(y) - links(x)), trainId);
    }
  }
  return shuffled.slice(0, 1);
}
