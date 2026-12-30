import React from 'react';
import { FeelingFace } from './FeelingFace';
import { WordIllustration } from './WordIllustration';

/** 앱의 낱말 그림과 같은 선 색이에요. 새 그림도 이 색을 써요. */
const INK = '#334155';
const BLUE = '#3B82F6';
const ORANGE = '#F9703E';
const YELLOW = '#FFC93C';
const VIOLET = '#8B6CF0';

const outline = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** 낱말 그림을 다른 SVG 안에 원하는 크기로 넣어요. */
function Pic({ id, x, y, size, flip }: { id: string; x: number; y: number; size: number; flip?: boolean }) {
  const pic = (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 120 120" overflow="visible">
      <WordIllustration wordId={id} label="" />
    </svg>
  );
  return flip ? <g transform={`translate(${2 * x + size} 0) scale(-1 1)`}>{pic}</g> : pic;
}

/** 굵은 선 하나로 그린 글자 놀이기구 */
function Beam({ d, color, width = 46 }: { d: string; color: string; width?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={width + 8} />
      <path d={d} stroke={color} strokeWidth={width} />
      <path d={d} stroke="#fff" strokeOpacity="0.38" strokeWidth="7" transform="translate(-9 -11)" />
    </g>
  );
}

interface LetterButtonProps {
  label: string;
  active: boolean;
  onTap: () => void;
  children: React.ReactNode;
}

function LetterButton({ label, active, onTap, children }: LetterButtonProps) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTap();
        }
      }}
      className={`letter-ride${active ? ' is-active' : ''}`}
    >
      {children}
    </g>
  );
}

interface PlaygroundSceneProps {
  active: string | null;
  onTap: (label: string, spoken: string) => void;
  className?: string;
}

/** 처음 화면 그림: ㄱ은 미끄럼틀, ㅏ는 기둥, ㅅ은 그네, ㅇ은 굴렁쇠 */
export function PlaygroundScene({ active, onTap, className }: PlaygroundSceneProps) {
  const ride = (label: string, spoken: string, aria: string) => ({
    label: aria,
    active: active === label,
    onTap: () => onTap(label, spoken),
  });

  return (
    <svg viewBox="-20 10 806 430" className={className} role="group" aria-label="글자 놀이기구">
      {/* 바닥 그림자 */}
      <g fill="#E9B454">
        <ellipse cx="40" cy="408" rx="46" ry="9" />
        <ellipse cx="235" cy="410" rx="150" ry="12" />
        <ellipse cx="470" cy="410" rx="62" ry="11" />
        <ellipse cx="665" cy="410" rx="112" ry="12" />
      </g>

      {/* ㅇ 굴렁쇠 */}
      <LetterButton {...ride('ㅇ', '이응', '이응 소리 듣기')}>
        <circle cx="40" cy="358" r="34" fill="none" stroke={INK} strokeWidth="30" />
        <circle cx="40" cy="358" r="34" fill="none" stroke={VIOLET} strokeWidth="22" />
        <path d="M16 340a30 30 0 0 1 16-14" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round" />
        <circle cx="40" cy="358" r="18" fill="transparent" />
      </LetterButton>

      {/* ㄱ 미끄럼틀 */}
      <g {...outline} fill="none">
        <path d="M322 128V404M366 128V404" strokeWidth="13" />
        <path d="M322 128V404M366 128V404" stroke="#fff" strokeWidth="6" />
        <path d="M322 190H366M322 238H366M322 286H366M322 334H366M322 380H366" strokeWidth="11" />
        <path d="M322 190H366M322 238H366M322 286H366M322 334H366M322 380H366" stroke={YELLOW} strokeWidth="5" />
      </g>
      <LetterButton {...ride('ㄱ', '기역', '기역 소리 듣기')}>
        <Beam d="M150 142H318C318 262 268 352 122 382" color={BLUE} width={50} />
      </LetterButton>

      {/* 미끄럼틀을 타는 토끼 */}
      <g className="ride-slide">
        <path d="M206 330c-6-30 6-52 28-52s32 18 26 44Z" fill="#FF8FA3" {...outline} />
        <path d="M208 326l-30 16M224 332l-28 20" {...outline} strokeWidth="13" fill="none" />
        <path d="M208 326l-30 16M224 332l-28 20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <Pic id="l3-tokki" x={180} y={190} size={104} />
      </g>

      {/* 위에서 기다리는 곰 */}
      <g>
        <path d="M172 118c-4-30 8-44 26-44s30 14 26 44Z" fill={YELLOW} {...outline} />
        <Pic id="l2-gom" x={156} y={12} size={84} />
      </g>

      {/* 곰의 말풍선: 가 */}
      <LetterButton {...ride('가', '가', '가 소리 듣기')}>
        <path d="M44 42h72a20 20 0 0 1 20 20v8l20 8-20 10v10a20 20 0 0 1-20 20H44a20 20 0 0 1-20-20V62a20 20 0 0 1 20-20Z" fill="#fff" {...outline} />
        <text x="80" y="101" textAnchor="middle" fontSize="58" fill={INK} className="font-display">
          가
        </text>
      </LetterButton>

      {/* ㅏ 기둥 */}
      <LetterButton {...ride('ㅏ', '아', '아 소리 듣기')}>
        <Beam d="M448 84V384M448 226H528" color={ORANGE} width={48} />
      </LetterButton>
      <Pic id="l3-daramjwi" x={478} y={122} size={88} />

      {/* ㅅ 그네 */}
      <LetterButton {...ride('ㅅ', '시옷', '시옷 소리 듣기')}>
        <Beam d="M666 120C664 230 630 320 578 382M665 168C672 262 704 332 754 382" color={YELLOW} width={46} />
      </LetterButton>
      <g className="ride-swing">
        <path d="M666 178L634 350M666 178L698 350" {...outline} strokeWidth="5" fill="none" />
        <path d="M646 348c-4-32 4-48 20-48s24 16 20 48Z" fill="#5EC8E5" {...outline} />
        <rect x="626" y="346" width="80" height="14" rx="7" fill="#fff" {...outline} />
        <path d="M654 360v18M678 360v18" {...outline} strokeWidth="11" />
        <Pic id="l3-goyangi" x={619} y={222} size={94} />
      </g>
    </svg>
  );
}

function Block({ x, y, size, color, edge, text, tilt = 0 }: { x: number; y: number; size: number; color: string; edge: string; text: string; tilt?: number }) {
  return (
    <g transform={`rotate(${tilt} ${x + size / 2} ${y + size / 2})`}>
      <rect x={x} y={y + 7} width={size} height={size} rx={size * 0.2} fill={edge} {...outline} strokeWidth="3.5" />
      <rect x={x} y={y} width={size} height={size} rx={size * 0.2} fill={color} {...outline} strokeWidth="3.5" />
      <text x={x + size / 2} y={y + size * 0.76} textAnchor="middle" fontSize={size * 0.72} fill="#fff" className="font-display">
        {text}
      </text>
    </g>
  );
}

/** 학습 단계 카드 그림 */
export function StageArt({ level, className }: { level: 1 | 2 | 3 | 4; className?: string }) {
  return (
    <svg viewBox="0 0 200 130" className={className} aria-hidden="true">
      {level === 1 && (
        <>
          <rect x="34" y="12" width="112" height="112" rx="12" fill="#fff" {...outline} strokeWidth="3.5" />
          <path d="M90 14V122M36 68H144" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5 6" />
          <path d="M60 42H118V100" fill="none" stroke="#D3E3FB" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M60 42H118V66" fill="none" stroke={BLUE} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(236 34) scale(-1 1)">
            <Pic id="l3-yeonpil" x={28} y={18} size={92} />
          </g>
        </>
      )}
      {level === 2 && (
        <>
          <Block x={16} y={30} size={72} color={BLUE} edge="#1D4ED8" text="ㄱ" tilt={-7} />
          <Block x={108} y={34} size={72} color={ORANGE} edge="#C2410C" text="ㅏ" tilt={8} />
        </>
      )}
      {level === 3 && (
        <>
          <rect x="20" y="24" width="88" height="98" rx="14" fill="#fff" {...outline} strokeWidth="3.5" />
          <Pic id="l3-namu" x={26} y={32} size={76} />
          <path d="M122 14h56a14 14 0 0 1 14 14v30a14 14 0 0 1-14 14h-42l-14 14V72a14 14 0 0 1-14-14V28a14 14 0 0 1 14-14Z" fill={INK} />
          <text x="150" y="55" textAnchor="middle" fontSize="34" fill="#fff" className="font-display">
            나무
          </text>
        </>
      )}
      {level === 4 && (
        <>
          <rect x="58" y="8" width="84" height="116" rx="16" fill="#fff" {...outline} strokeWidth="3.5" />
          <text x="100" y="62" textAnchor="middle" fontSize="52" fill={INK} className="font-display">
            바
          </text>
          <rect x="72" y="76" width="56" height="38" rx="9" fill="#EDE8FF" stroke={VIOLET} strokeWidth="3" strokeDasharray="6 5" />
          <Block x={126} y={60} size={50} color={VIOLET} edge="#5B3FC4" text="ㄷ" tilt={12} />
        </>
      )}
    </svg>
  );
}

export type GameArtName = 'match' | 'dictation' | 'mimetic' | 'sentence' | 'spelling' | 'opposite' | 'counter' | 'honorific' | 'punctuation' | 'reading' | 'initial' | 'blend' | 'time' | 'chain' | 'feeling' | 'confusing';

/** '더 놀기' 그림 */
export function GameArt({ name, className }: { name: GameArtName; className?: string }) {
  const thin = { ...outline, strokeWidth: 3 };
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden="true">
      {name === 'match' && (
        <>
          <g transform="rotate(-9 38 50)">
            <rect x="12" y="16" width="50" height="66" rx="9" fill="#fff" {...thin} />
            <Pic id="l2-sagwa" x={16} y={28} size={42} />
          </g>
          <g transform="rotate(9 82 50)">
            <rect x="60" y="16" width="50" height="66" rx="9" fill="#fff" {...thin} />
            <Pic id="l2-sagwa" x={64} y={28} size={42} />
          </g>
        </>
      )}
      {name === 'dictation' && (
        <>
          <path d="M26 58V48a34 34 0 0 1 68 0v10" fill="none" {...thin} strokeWidth="11" />
          <path d="M26 58V48a34 34 0 0 1 68 0v10" fill="none" stroke="#fff" strokeWidth="5" />
          <rect x="16" y="48" width="20" height="34" rx="9" fill={ORANGE} {...thin} />
          <rect x="84" y="48" width="20" height="34" rx="9" fill={ORANGE} {...thin} />
          <text x="60" y="76" textAnchor="middle" fontSize="40" fill={INK} className="font-display">
            가
          </text>
        </>
      )}
      {name === 'mimetic' && (
        <>
          <Pic id="l3-gangaji" x={2} y={26} size={68} />
          <path d="M62 8h42a11 11 0 0 1 11 11v16a11 11 0 0 1-11 11H78L66 56V46h-4a11 11 0 0 1-11-11V19A11 11 0 0 1 62 8Z" fill="#fff" {...thin} />
          <text x="83" y="35" textAnchor="middle" fontSize="23" fill={INK} className="font-display">
            멍멍
          </text>
        </>
      )}
      {name === 'sentence' && (
        <>
          <rect x="8" y="14" width="66" height="32" rx="9" fill="#fff" {...thin} />
          <text x="41" y="38" textAnchor="middle" fontSize="22" fill={INK} className="font-display">
            나비가
          </text>
          <rect x="34" y="52" width="78" height="32" rx="9" fill={YELLOW} {...thin} />
          <text x="73" y="76" textAnchor="middle" fontSize="22" fill={INK} className="font-display">
            날아요
          </text>
        </>
      )}
      {name === 'spelling' && (
        <>
          <rect x="14" y="10" width="66" height="76" rx="9" fill="#fff" {...thin} />
          <text x="47" y="65" textAnchor="middle" fontSize="48" fill={INK} className="font-display">
            꽃
          </text>
          <circle cx="47" cy="48" r="28" fill="none" stroke="#E5383B" strokeWidth="4" />
          <Pic id="l3-yeonpil" x={62} y={34} size={56} />
        </>
      )}
      {name === 'opposite' && (
        <>
          <Pic id="l2-gom" x={2} y={10} size={78} />
          <Pic id="l2-gom" x={78} y={50} size={36} />
        </>
      )}
      {name === 'counter' && (
        <>
          <rect x="20" y="62" width="82" height="22" rx="6" fill={BLUE} {...thin} />
          <rect x="28" y="39" width="70" height="22" rx="6" fill={YELLOW} {...thin} />
          <rect x="18" y="16" width="74" height="22" rx="6" fill={ORANGE} {...thin} />
          <path d="M84 16v22M90 39v22M94 62v22" {...thin} />
        </>
      )}
      {name === 'honorific' && (
        <>
          <Pic id="l3-halmeoni" x={0} y={18} size={78} />
          <path d="M66 6h40a11 11 0 0 1 11 11v16a11 11 0 0 1-11 11H82L70 54V44h-4a11 11 0 0 1-11-11V17A11 11 0 0 1 66 6Z" fill="#fff" {...thin} />
          <text x="86" y="33" textAnchor="middle" fontSize="23" fill={INK} className="font-display">진지</text>
        </>
      )}
      {name === 'punctuation' && (
        <>
          <rect x="4" y="30" width="34" height="46" rx="9" fill={BLUE} {...thin} />
          <rect x="82" y="30" width="34" height="46" rx="9" fill={ORANGE} {...thin} />
          <rect x="41" y="14" width="38" height="62" rx="10" fill="#fff" {...thin} />
          <circle cx="21" cy="62" r="5" fill="#fff" />
          <text x="60" y="59" textAnchor="middle" fontSize="42" fill={INK} className="font-display">?</text>
          <text x="99" y="64" textAnchor="middle" fontSize="32" fill="#fff" className="font-display">!</text>
        </>
      )}
      {name === 'reading' && (
        <>
          <path d="M60 26 C48 16 26 15 8 21 V78 C26 72 48 73 60 83 C72 73 94 72 112 78 V21 C94 15 72 16 60 26 Z" fill="#fff" {...thin} />
          <path d="M60 26V83" {...thin} />
          <path d="M19 34C29 32 40 33 49 37M19 47C29 45 40 46 49 50M19 60C26 58 33 59 39 60" fill="none" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
          <text x="86" y="62" textAnchor="middle" fontSize="40" fill={ORANGE} className="font-display">?</text>
        </>
      )}
      {name === 'initial' && (
        <>
          <rect x="4" y="25" width="50" height="50" rx="12" fill={BLUE} {...thin} />
          <text x="29" y="65" textAnchor="middle" fontSize="40" fill="#fff" className="font-display">ㄱ</text>
          <Pic id="l2-gicha" x={56} y={18} size={64} />
        </>
      )}
      {name === 'blend' && (
        <>
          <Block x={6} y={24} size={42} color={BLUE} edge="#1D4ED8" text="ㄱ" tilt={-5} />
          <path d="M54 48h12M60 42v12" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <Block x={72} y={24} size={42} color={ORANGE} edge="#C2410C" text="ㅏ" tilt={5} />
        </>
      )}
      {name === 'chain' && (
        <>
          <path d="M55 64h12" {...thin} strokeWidth="5" />
          <path d="M13 26V12h14v14" fill={ORANGE} {...thin} />
          <rect x="4" y="26" width="52" height="46" rx="9" fill="#fff" {...thin} />
          <rect x="66" y="26" width="50" height="46" rx="9" fill={YELLOW} {...thin} />
          <text x="30" y="58" textAnchor="middle" fontSize="23" fill={INK} className="font-display">
            나<tspan fill="#d5361b">비</tspan>
          </text>
          <text x="91" y="58" textAnchor="middle" fontSize="23" className="font-display">
            <tspan fill="#d5361b">비</tspan>
            <tspan fill={INK}>?</tspan>
          </text>
          {[17, 43, 78, 104].map((x) => (
            <circle key={x} cx={x} cy="77" r="7.5" fill={INK} />
          ))}
          {[17, 43, 78, 104].map((x) => (
            <circle key={x} cx={x} cy="77" r="2.6" fill="#fff" />
          ))}
        </>
      )}
      {name === 'time' && (
        <>
          <rect x="4" y="24" width="48" height="54" rx="9" fill="#fff" {...thin} />
          <path d="M13 24h30a9 9 0 0 1 9 9v6H4v-6a9 9 0 0 1 9-9Z" fill={BLUE} {...thin} />
          <text x="28" y="65" textAnchor="middle" fontSize="19" fill={INK} className="font-display">어제</text>
          <rect x="68" y="14" width="48" height="54" rx="9" fill="#fff" {...thin} />
          <path d="M77 14h30a9 9 0 0 1 9 9v6H68v-6a9 9 0 0 1 9-9Z" fill={ORANGE} {...thin} />
          <text x="92" y="55" textAnchor="middle" fontSize="19" fill={INK} className="font-display">내일</text>
          <path d="M55 74Q60 79 65 72" fill="none" {...thin} />
          <path d="M61 71L66 72L64 77" fill="none" {...thin} />
        </>
      )}
      {name === 'feeling' && (
        <>
          <svg x="2" y="8" width="62" height="62" overflow="visible">
            <FeelingFace word="기뻐요" />
          </svg>
          <svg x="56" y="28" width="62" height="62" overflow="visible">
            <FeelingFace word="슬퍼요" />
          </svg>
        </>
      )}
      {name === 'confusing' && (
        <>
          <rect x="4" y="10" width="58" height="42" rx="10" fill="#fff" {...thin} />
          <text x="33" y="40" textAnchor="middle" fontSize="25" fill={INK} className="font-display">메다</text>
          <rect x="58" y="46" width="58" height="42" rx="10" fill={YELLOW} {...thin} />
          <text x="87" y="76" textAnchor="middle" fontSize="25" fill={INK} className="font-display">매다</text>
          <path d="M81 13C81 3 98 3 98 12C98 19 89.5 18 89.5 25" fill="none" {...thin} stroke="#7A35A8" strokeWidth="5" />
          <circle cx="89.5" cy="35" r="3.2" fill="#7A35A8" />
        </>
      )}
    </svg>
  );
}
