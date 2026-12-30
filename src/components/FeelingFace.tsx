import React from 'react';
import { FeelingWord } from '../data/feeling';

const STROKE = '#334155';
const SKIN = '#FED7AA';
const BLUSH = '#FDA4AF';

const line = { fill: 'none', stroke: STROKE, strokeWidth: 3.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const shape = { stroke: STROKE, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** 눈썹·눈·입과 둘레의 작은 표시. 얼굴 가운데는 (60, 66)이에요 */
const FACES: Record<FeelingWord, { hair: 'short' | 'bob'; tint: string; blush?: string; face: React.ReactNode }> = {
  기뻐요: {
    hair: 'bob',
    tint: '#FEF3C7',
    face: (
      <>
        <path d="M38 63 Q45 53 52 63 M68 63 Q75 53 82 63" {...line} />
        <path d="M44 74 H76 C76 88 69 94 60 94 C51 94 44 88 44 74 Z" fill="#B91C1C" {...shape} />
        <path d="M51 90 C54 84 66 84 69 90 C66 94 54 94 51 90 Z" fill="#FB7185" />
        <path d="M12 26 V38 M6 32 H18 M106 20 V34 M99 27 H113" {...line} stroke="#F59E0B" strokeWidth="4" />
      </>
    ),
  },
  슬퍼요: {
    hair: 'short',
    tint: '#DBEAFE',
    face: (
      <>
        <path d="M38 55 L51 49 M82 55 L69 49" {...line} />
        <path d="M39 65 Q45 70 51 65 M69 65 Q75 70 81 65" {...line} />
        <path d="M49 89 Q60 78 71 89" {...line} />
        <path d="M43 71 C37 80 37 88 43 88 C49 88 49 80 43 71 Z M77 71 C71 80 71 88 77 88 C83 88 83 80 77 71 Z" fill="#60A5FA" {...shape} strokeWidth="2.4" />
      </>
    ),
  },
  무서워요: {
    hair: 'bob',
    tint: '#E0E7FF',
    face: (
      <>
        <path d="M37 55 L49 50 M83 55 L71 50" {...line} />
        <circle cx="46" cy="64" r="8" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="74" cy="64" r="8" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="46" cy="64" r="2.4" fill={STROKE} />
        <circle cx="74" cy="64" r="2.4" fill={STROKE} />
        <path d="M46 84 L51 79 L56 84 L60 79 L65 84 L70 79 L74 84" {...line} />
        <path d="M10 60 Q5 66 10 72 Q15 78 10 84 M110 60 Q115 66 110 72 Q105 78 110 84" {...line} stroke="#6366F1" />
      </>
    ),
  },
  화나요: {
    hair: 'short',
    tint: '#FEE2E2',
    blush: '#F87171',
    face: (
      <>
        <path d="M36 52 L52 60 M84 52 L68 60" {...line} strokeWidth="4.6" />
        <circle cx="46" cy="67" r="3.8" fill={STROKE} />
        <circle cx="74" cy="67" r="3.8" fill={STROKE} />
        <path d="M46 90 C46 78 74 78 74 90 Z" fill="#fff" {...shape} />
        <path d="M55 81.5 V90 M65 81.5 V90" {...line} strokeWidth="2.4" />
        <path d="M4 44 C-2 36 6 28 12 32 C14 24 25 28 21 36 C26 42 18 48 13 45 C11 49 6 48 4 44 Z M116 44 C122 36 114 28 108 32 C106 24 95 28 99 36 C94 42 102 48 107 45 C109 49 114 48 116 44 Z" fill="#fff" {...shape} strokeWidth="2.6" />
      </>
    ),
  },
  놀랐어요: {
    hair: 'bob',
    tint: '#FFEDD5',
    face: (
      <>
        <path d="M38 51 Q45 45 52 50 M82 51 Q75 45 68 50" {...line} />
        <circle cx="45" cy="65" r="8.4" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="75" cy="65" r="8.4" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="45" cy="65" r="4" fill={STROKE} />
        <circle cx="75" cy="65" r="4" fill={STROKE} />
        <ellipse cx="60" cy="87" rx="8" ry="10" fill="#B91C1C" {...shape} />
        <path d="M14 40 L5 34 M18 26 L11 16 M106 40 L115 34 M102 26 L109 16" {...line} stroke="#F97316" strokeWidth="4.4" />
      </>
    ),
  },
  부끄러워요: {
    hair: 'short',
    tint: '#FFE4E6',
    blush: '#FB7185',
    face: (
      <>
        <path d="M38 55 L49 51 M82 55 L71 51" {...line} />
        <path d="M39 63 Q45 67 51 63 M69 63 Q75 67 81 63" {...line} />
        <path d="M53 81 Q57 77 60 81 Q63 85 67 81" {...line} />
        <path d="M22 118 C20 104 20 92 24 84 C28 73 44 70 47 78 C50 88 40 92 40 118 Z M98 118 C100 104 100 92 96 84 C92 73 76 70 73 78 C70 88 80 92 80 118 Z" fill={SKIN} {...shape} />
        <path d="M32 77 L34 87 M39 75 L40 85 M88 77 L86 87 M81 75 L80 85" {...line} strokeWidth="2.4" />
      </>
    ),
  },
  심심해요: {
    hair: 'bob',
    tint: '#E2E8F0',
    face: (
      <>
        <path d="M38 63 H52 M68 63 H82" {...line} />
        <path d="M40 63 A6 6 0 0 0 51 63 Z M70 63 A6 6 0 0 0 81 63 Z" fill={STROKE} />
        <path d="M53 85 H67" {...line} />
        <path d="M78 112 C74 100 74 90 80 84 C88 78 98 82 97 92 C96 100 95 106 96 112 Z" fill={SKIN} {...shape} />
        <path d="M84 84 L85 93 M91 84 L91 93" {...line} strokeWidth="2.4" />
        <circle cx="88" cy="16" r="3.4" fill={STROKE} />
        <circle cx="98" cy="16" r="3.4" fill={STROKE} />
        <circle cx="108" cy="16" r="3.4" fill={STROKE} />
      </>
    ),
  },
  고마워요: {
    hair: 'short',
    tint: '#DCFCE7',
    face: (
      <>
        <path d="M39 63 Q46 55 52 63 M68 63 Q74 55 81 63" {...line} />
        <path d="M50 76 Q60 86 70 76" {...line} />
        <path d="M60 86 C66 94 70 102 70 112 H50 C50 102 54 94 60 86 Z" fill={SKIN} {...shape} />
        <path d="M60 88 V112" {...line} strokeWidth="2.6" />
        <path d="M104 36 C92 28 92 16 100 16 C103 16 104 19 104 21 C104 19 106 16 109 16 C117 16 116 28 104 36 Z" fill="#F43F5E" {...shape} strokeWidth="2.6" />
      </>
    ),
  },
  미안해요: {
    hair: 'bob',
    tint: '#E0F2FE',
    face: (
      <>
        <path d="M38 57 L50 52 M82 57 L70 52" {...line} />
        <circle cx="46" cy="66" r="3.8" fill={STROKE} />
        <circle cx="74" cy="66" r="3.8" fill={STROKE} />
        <path d="M53 82 Q60 76 67 82" {...line} />
        <path d="M60 86 C66 94 70 102 70 112 H50 C50 102 54 94 60 86 Z" fill={SKIN} {...shape} />
        <path d="M60 88 V112" {...line} strokeWidth="2.6" />
        <path d="M92 36 C86 45 86 52 92 52 C98 52 98 45 92 36 Z" fill="#60A5FA" {...shape} strokeWidth="2.4" />
      </>
    ),
  },
  부러워요: {
    hair: 'short',
    tint: '#F3E8FF',
    face: (
      <>
        <path d="M38 54 L51 51 M82 54 L69 51" {...line} />
        <circle cx="46" cy="65" r="7.4" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="74" cy="65" r="7.4" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="49.5" cy="62.5" r="3.6" fill={STROKE} />
        <circle cx="77.5" cy="62.5" r="3.6" fill={STROKE} />
        <path d="M54 86 Q60 81 66 86" {...line} />
        <circle cx="92" cy="40" r="2.6" fill="#fff" {...shape} strokeWidth="2.2" />
        <path d="M78 20 C74 10 84 2 92 6 C98 -1 112 1 113 9 C121 12 120 25 112 27 C106 33 94 33 90 29 C84 31 77 27 78 20 Z" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="91" cy="20" r="4.6" fill="none" stroke="#7C3AED" strokeWidth="2.6" />
        <circle cx="106" cy="20" r="4.6" fill="none" stroke="#7C3AED" strokeWidth="2.6" />
        <path d="M91 20 L95 12 H103 L106 20 M95 12 L99 20 L103 12 M93 10 H97 M103 12 L102 8 H105" fill="none" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  떨려요: {
    hair: 'bob',
    tint: '#FCE7F3',
    face: (
      <>
        <path d="M38 56 L50 52 M82 56 L70 52" {...line} />
        <circle cx="46" cy="64" r="4.2" fill={STROKE} />
        <circle cx="74" cy="64" r="4.2" fill={STROKE} />
        <path d="M48 80 Q51 76 54 80 T60 80 T66 80 T72 80" {...line} />
        <path d="M60 115 C44 105 42 92 51 91 C56 90 59 94 60 97 C61 94 64 90 69 91 C78 92 76 105 60 115 Z" fill="#F43F5E" {...shape} />
        <path d="M40 94 Q35 101 40 108 M80 94 Q85 101 80 108 M31 91 Q24 101 31 111 M89 91 Q96 101 89 111" {...line} stroke="#E11D48" />
      </>
    ),
  },
  궁금해요: {
    hair: 'short',
    tint: '#CCFBF1',
    face: (
      <>
        <path d="M38 54 Q44 50 51 53 M69 49 Q76 44 82 50" {...line} />
        <circle cx="46" cy="64" r="7.4" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="74" cy="64" r="7.4" fill="#fff" {...shape} strokeWidth="2.6" />
        <circle cx="48.5" cy="61" r="3.8" fill={STROKE} />
        <circle cx="76.5" cy="61" r="3.8" fill={STROKE} />
        <ellipse cx="60" cy="84" rx="4.6" ry="5" fill="#B91C1C" {...shape} strokeWidth="2.8" />
        <path d="M96 15 C97 6 112 6 112 15 C112 21 104 21 104 28" {...line} stroke="#0F766E" strokeWidth="5.4" />
        <circle cx="104" cy="37" r="3.4" fill="#0F766E" />
      </>
    ),
  },
};

/** 마음마다 다른 얼굴 그림 */
export function FeelingFace({ word, className }: { word: FeelingWord; className?: string }) {
  const { hair, tint, blush = BLUSH, face } = FACES[word];
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="마음이 드러난 얼굴 그림" className={`shrink-0 select-none ${className ?? ''}`}>
      <rect x="2" y="2" width="116" height="116" rx="26" fill={tint} />
      {hair === 'bob' && <path d="M20 62 C16 30 38 18 60 18 C82 18 104 30 100 62 C101 76 100 88 94 94 H26 C20 88 19 76 20 62 Z" fill="#7C2D12" {...shape} />}
      <circle cx="23" cy="69" r="7" fill={SKIN} {...shape} opacity={hair === 'bob' ? 0 : 1} />
      <circle cx="97" cy="69" r="7" fill={SKIN} {...shape} opacity={hair === 'bob' ? 0 : 1} />
      <circle cx="60" cy="66" r="37" fill={SKIN} {...shape} />
      <ellipse cx="38" cy="77" rx="6.4" ry="4.4" fill={blush} />
      <ellipse cx="82" cy="77" rx="6.4" ry="4.4" fill={blush} />
      {hair === 'bob' ? (
        <path d="M23 60 C24 36 40 25 60 25 C80 25 96 36 97 60 C90 52 84 44 80 35 C68 40 36 41 23 60 Z" fill="#7C2D12" {...shape} />
      ) : (
        <path d="M22 62 C20 36 38 22 60 22 C82 22 100 36 98 62 C95 53 92 47 88 41 L79 42 L73 36 L64 42 L56 36 L46 42 L37 39 C30 45 25 53 22 62 Z" fill="#44403C" {...shape} />
      )}
      {face}
    </svg>
  );
}
