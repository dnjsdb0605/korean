import React from 'react';

interface OppositeIllustrationProps {
  id: string;
  side: 'left' | 'right';
  className?: string;
}

const STROKE = '#334155';

function renderOppositeIllustration(id: string, side: 'left' | 'right'): React.ReactNode {
  const isLeft = side === 'left';

  switch (id) {
    case 'size': // 크다 / 작다 — 같은 땅 위의 큰 공 vs 작은 공
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="20" fill="#F0F9FF" />
          <path d="M6 94 H114 V96 C114 105 107 112 98 112 H22 C13 112 6 105 6 96 Z" fill="#BBF7D0" />
          {isLeft ? (
            <g>
              <ellipse cx="60" cy="97" rx="30" ry="5.5" fill="#86EFAC" />
              <circle cx="60" cy="56" r="39" fill="#FFFFFF" stroke={STROKE} strokeWidth="3.2" />
              <polygon points="60,40 74,50 69,66 51,66 46,50" fill="#2563EB" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="60" y1="40" x2="60" y2="18" stroke={STROKE} strokeWidth="2.6" />
              <line x1="74" y1="50" x2="96" y2="42" stroke={STROKE} strokeWidth="2.6" />
              <line x1="69" y1="66" x2="84" y2="86" stroke={STROKE} strokeWidth="2.6" />
              <line x1="51" y1="66" x2="36" y2="86" stroke={STROKE} strokeWidth="2.6" />
              <line x1="46" y1="50" x2="24" y2="42" stroke={STROKE} strokeWidth="2.6" />
            </g>
          ) : (
            <g>
              <ellipse cx="60" cy="97" rx="11" ry="3.5" fill="#86EFAC" />
              <circle cx="60" cy="83" r="13" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.8" />
              <polygon points="60,77 65,81 63,87 57,87 55,81" fill="#2563EB" />
              <line x1="60" y1="77" x2="60" y2="70" stroke={STROKE} strokeWidth="1.8" />
              <line x1="65" y1="81" x2="72" y2="78" stroke={STROKE} strokeWidth="1.8" />
              <line x1="63" y1="87" x2="68" y2="93" stroke={STROKE} strokeWidth="1.8" />
              <line x1="57" y1="87" x2="52" y2="93" stroke={STROKE} strokeWidth="1.8" />
              <line x1="55" y1="81" x2="48" y2="78" stroke={STROKE} strokeWidth="1.8" />
            </g>
          )}
        </g>
      );

    case 'length': // 길다 / 짧다 — 같은 책상 위의 긴 연필 vs 짧은 연필
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="20" fill="#FEFCE8" />
          <line x1="12" y1="78" x2="108" y2="78" stroke="#D97706" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          {isLeft ? (
            <g>
              {/* Long yellow pencil */}
              <rect x="10" y="49" width="12" height="22" rx="4" fill="#F472B6" stroke={STROKE} strokeWidth="2.8" />
              <rect x="20" y="49" width="8" height="22" fill="#CBD5E1" stroke={STROKE} strokeWidth="2.6" />
              <rect x="28" y="49" width="60" height="22" fill="#FACC15" stroke={STROKE} strokeWidth="2.8" />
              <line x1="28" y1="56" x2="88" y2="56" stroke="#EAB308" strokeWidth="2.4" />
              <line x1="28" y1="64" x2="88" y2="64" stroke="#EAB308" strokeWidth="2.4" />
              <polygon points="88,49 110,60 88,71" fill="#FDE68A" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              <polygon points="101,55.5 110,60 101,64.5" fill={STROKE} />
            </g>
          ) : (
            <g>
              {/* Short stubby yellow pencil */}
              <rect x="36" y="49" width="12" height="22" rx="4" fill="#F472B6" stroke={STROKE} strokeWidth="2.8" />
              <rect x="46" y="49" width="7" height="22" fill="#CBD5E1" stroke={STROKE} strokeWidth="2.6" />
              <rect x="53" y="49" width="15" height="22" fill="#FACC15" stroke={STROKE} strokeWidth="2.8" />
              <line x1="53" y1="56" x2="68" y2="56" stroke="#EAB308" strokeWidth="2.4" />
              <line x1="53" y1="64" x2="68" y2="64" stroke="#EAB308" strokeWidth="2.4" />
              <polygon points="68,49 88,60 68,71" fill="#FDE68A" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              <polygon points="80,55.5 88,60 80,64.5" fill={STROKE} />
            </g>
          )}
        </g>
      );

    case 'amount': // 많다 / 적다 — 같은 접시 위의 사과 6개 vs 사과 1개
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="20" fill="#FFF7ED" />
          {/* Same ceramic dish */}
          <path
            d="M16 84 H104 C100 98 84 104 60 104 C36 104 20 98 16 84 Z"
            fill="#FDE68A"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {isLeft ? (
            <g>
              {/* 6 apples piled high */}
              {[
                [36, 74],
                [60, 74],
                [84, 74],
                [48, 54],
                [72, 54],
                [60, 34],
              ].map(([cx, cy], idx) => (
                <g key={idx}>
                  <path d={`M${cx} ${cy - 12} Q${cx + 2} ${cy - 18} ${cx + 5} ${cy - 18}`} fill="none" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
                  <path d={`M${cx + 2} ${cy - 13} Q${cx + 9} ${cy - 19} ${cx + 12} ${cy - 13} Q${cx + 6} ${cy - 10} ${cx + 2} ${cy - 13} Z`} fill="#22C55E" />
                  <circle cx={cx} cy={cy} r="13" fill="#EF4444" stroke={STROKE} strokeWidth="2.6" />
                  <circle cx={cx - 4} cy={cy - 4} r="2.6" fill="#FCA5A5" opacity="0.8" />
                </g>
              ))}
            </g>
          ) : (
            <g>
              {/* Single apple on the exact same dish */}
              <path d="M60 62 Q62 56 65 56" fill="none" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M62 61 Q69 55 72 61 Q66 64 62 61 Z" fill="#22C55E" />
              <circle cx="60" cy="74" r="13" fill="#EF4444" stroke={STROKE} strokeWidth="2.6" />
              <circle cx="56" cy="70" r="2.6" fill="#FCA5A5" opacity="0.8" />
            </g>
          )}
        </g>
      );

    case 'height': // 높다 / 낮다 — 같은 하늘 아래 높은 산 vs 낮은 언덕
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="20" fill="#DBEAFE" />
          <circle cx="92" cy="28" r="9.5" fill="#FACC15" stroke="#F59E0B" strokeWidth="2" />
          {isLeft ? (
            <g>
              {/* Small cloud beside tall peak */}
              <path d="M22 38 H44 C47 38 49 36 49 33 C49 30 47 28 44 28 C43 24 39 22 35 22 C31 22 28 24 27 28 C23 28 20 31 20 34 C20 36 21 38 22 38 Z" fill="#FFFFFF" />
              {/* Towering mountain reaching top */}
              <polygon points="10,104 58,18 106,104" fill="#22C55E" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
              <polygon points="58,18 45,42 54,37 60,44 66,37 71,42" fill="#FFFFFF" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
            </g>
          ) : (
            <g>
              {/* Wide open sky with cloud high above low hill */}
              <path d="M22 38 H44 C47 38 49 36 49 33 C49 30 47 28 44 28 C43 24 39 22 35 22 C31 22 28 24 27 28 C23 28 20 31 20 34 C20 36 21 38 22 38 Z" fill="#FFFFFF" />
              {/* Very low gentle green hill */}
              <path
                d="M10 104 Q60 66 110 104 Z"
                fill="#22C55E"
                stroke={STROKE}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            </g>
          )}
          <rect x="6" y="100" width="108" height="12" rx="6" fill="#86EFAC" />
        </g>
      );

    case 'weight': // 무겁다 / 가볍다 — 같은 저울 위의 무거운 돌 vs 가벼운 깃털
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="20" fill="#F8FAFC" />
          {/* Scale stem & pan (pressed low for heavy stone, raised high for feather) */}
          <rect
            x="55"
            y={isLeft ? '54' : '40'}
            width="10"
            height={isLeft ? '16' : '30'}
            fill="#94A3B8"
            stroke={STROKE}
            strokeWidth="2.6"
          />
          <path
            d={isLeft ? 'M26 50 H94 L88 58 H32 Z' : 'M26 38 H94 L88 46 H32 Z'}
            fill="#F59E0B"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Scale base & circular dial */}
          <rect x="24" y="66" width="72" height="38" rx="10" fill="#38BDF8" stroke={STROKE} strokeWidth="3" />
          <circle cx="60" cy="85" r="14" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.6" />
          {/* Dial tick marks */}
          <line x1="60" y1="73" x2="60" y2="76" stroke={STROKE} strokeWidth="2" />
          <line x1="48" y1="85" x2="51" y2="85" stroke={STROKE} strokeWidth="2" />
          <line x1="69" y1="85" x2="72" y2="85" stroke={STROKE} strokeWidth="2" />
          {/* Red dial needle: heavy -> far right, light -> far left */}
          <line
            x1="60"
            y1="85"
            x2={isLeft ? '70' : '50'}
            y2={isLeft ? '81' : '81'}
            stroke="#EF4444"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="60" cy="85" r="2.8" fill={STROKE} />
          {isLeft ? (
            <g>
              {/* Big heavy dark-gray boulder */}
              <path
                d="M32 49 C29 34 38 18 58 17 C78 16 90 30 88 49 Z"
                fill="#64748B"
                stroke={STROKE}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path d="M44 28 L52 34 M68 25 L75 33" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
              {/* Downward weight lines */}
              <line x1="20" y1="42" x2="20" y2="54" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="100" y1="42" x2="100" y2="54" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              {/* Light airy sky-blue/white feather */}
              <path
                d="M34 33 C42 18 68 13 84 19 C78 30 62 36 44 35 Z"
                fill="#BAE6FD"
                stroke={STROKE}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path d="M30 35 Q56 26 82 20" fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          )}
        </g>
      );

    case 'door': // 열다 / 닫다 — 같은 문틀의 열린 문 vs 닫힌 문
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="20" fill="#FEF3C7" />
          {/* Floor */}
          <path d="M6 94 H114 V96 C114 105 107 112 98 112 H22 C13 112 6 105 6 96 Z" fill="#FDE68A" />
          {/* Door frame */}
          <rect x="30" y="16" width="60" height="80" rx="4" fill="#78350F" stroke={STROKE} strokeWidth="3" />
          {isLeft ? (
            <g>
              {/* Bright sunny outdoor view through open doorway */}
              <rect x="36" y="22" width="48" height="74" fill="#7DD3FC" />
              <circle cx="72" cy="36" r="7" fill="#FACC15" />
              <path d="M36 96 Q58 76 84 88 V96 Z" fill="#4ADE80" />
              {/* Wooden door swung wide open inward */}
              <polygon
                points="36,22 61,30 61,90 36,96"
                fill="#F59E0B"
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <circle cx="55" cy="60" r="3.4" fill="#FEF08A" stroke={STROKE} strokeWidth="1.8" />
            </g>
          ) : (
            <g>
              {/* Closed wooden door flush in frame */}
              <rect x="36" y="22" width="48" height="74" fill="#F59E0B" stroke={STROKE} strokeWidth="2.8" />
              <rect x="43" y="30" width="34" height="22" rx="3" fill="#D97706" stroke="#92400E" strokeWidth="2" />
              <rect x="43" y="60" width="34" height="26" rx="3" fill="#D97706" stroke="#92400E" strokeWidth="2" />
              <circle cx="76" cy="58" r="4.2" fill="#FEF08A" stroke={STROKE} strokeWidth="2" />
            </g>
          )}
        </g>
      );

    case 'heat': // 뜨겁다 / 차갑다 — 같은 컵의 김 나는 뜨거운 컵 vs 얼음 든 차가운 컵
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="20" fill={isLeft ? '#FFF1F2' : '#EFF6FF'} />
          <ellipse cx="56" cy="99" rx="32" ry="6" fill={isLeft ? '#FECDD3' : '#BFDBFE'} />
          {/* Same mug handle */}
          <path
            d="M78 52 H88 C97 52 100 59 100 67 C100 75 97 82 88 82 H78"
            fill="none"
            stroke={STROKE}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M78 52 H88 C97 52 100 59 100 67 C100 75 97 82 88 82 H78"
            fill="none"
            stroke={isLeft ? '#EF4444' : '#38BDF8'}
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          {isLeft ? (
            <g>
              {/* Rising hot red-orange steam waves */}
              <path d="M40 38 Q35 28 41 18" fill="none" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M54 35 Q49 24 55 14" fill="none" stroke="#F97316" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M68 38 Q63 28 69 18" fill="none" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
              {/* Hot red mug */}
              <path
                d="M26 44 H82 V86 C82 94 73 98 54 98 C35 98 26 94 26 86 Z"
                fill="#EF4444"
                stroke={STROKE}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <ellipse cx="54" cy="44" rx="28" ry="7" fill="#7C2D12" stroke={STROKE} strokeWidth="3" />
            </g>
          ) : (
            <g>
              {/* Floating snowflakes / cold sparkles */}
              <g stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round">
                <line x1="22" y1="22" x2="22" y2="34" />
                <line x1="16" y1="28" x2="28" y2="28" />
                <line x1="94" y1="20" x2="94" y2="32" />
                <line x1="88" y1="26" x2="100" y2="26" />
              </g>
              {/* Cold ice cubes peeking out top */}
              <rect x="36" y="27" width="16" height="16" rx="3" transform="rotate(-10 44 35)" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.4" />
              <rect x="55" y="25" width="16" height="16" rx="3" transform="rotate(12 63 33)" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" />
              {/* Cold sky-blue mug */}
              <path
                d="M26 44 H82 V86 C82 94 73 98 54 98 C35 98 26 94 26 86 Z"
                fill="#38BDF8"
                stroke={STROKE}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <ellipse cx="54" cy="44" rx="28" ry="7" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
              {/* Frosty condensation drops on side */}
              <circle cx="38" cy="68" r="2.6" fill="#E0F2FE" />
              <circle cx="48" cy="78" r="2.4" fill="#E0F2FE" />
              <circle cx="67" cy="70" r="2.6" fill="#E0F2FE" />
            </g>
          )}
        </g>
      );

    case 'light': // 밝다 / 어둡다 — 같은 방의 밝은 방(불 켜짐+해) vs 어두운 방(불 꺼짐+달)
      return (
        <g>
          {/* Room wall */}
          <rect
            x="6"
            y="8"
            width="108"
            height="104"
            rx="20"
            fill={isLeft ? '#FEF9C3' : '#1E293B'}
            stroke={STROKE}
            strokeWidth="2.6"
          />
          {/* Floor */}
          <path
            d="M6 88 H114 V96 C114 105 107 112 98 112 H22 C13 112 6 105 6 96 Z"
            fill={isLeft ? '#FDE68A' : '#0F172A'}
          />
          {/* Window on left wall */}
          <rect
            x="18"
            y="44"
            width="34"
            height="32"
            rx="4"
            fill={isLeft ? '#7DD3FC' : '#0F172A'}
            stroke={isLeft ? STROKE : '#64748B'}
            strokeWidth="2.6"
          />
          {isLeft ? (
            <circle cx="35" cy="56" r="7" fill="#FACC15" />
          ) : (
            <g>
              <path d="M39 51 C33 52 29 57 30 63 C31 68 36 70 41 69 C36 68 34 63 35 58 C36 55 37 52 39 51 Z" fill="#FDE047" />
              <circle cx="25" cy="52" r="1.5" fill="#FEF08A" />
              <circle cx="45" cy="55" r="1.5" fill="#FEF08A" />
            </g>
          )}
          <line x1="35" y1="44" x2="35" y2="76" stroke={isLeft ? STROKE : '#64748B'} strokeWidth="2" />
          <line x1="18" y1="60" x2="52" y2="60" stroke={isLeft ? STROKE : '#64748B'} strokeWidth="2" />
          {/* Hanging ceiling lamp on right-center */}
          <line x1="78" y1="8" x2="78" y2="26" stroke={isLeft ? STROKE : '#94A3B8'} strokeWidth="3" />
          {isLeft && (
            <g stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round">
              <line x1="78" y1="54" x2="78" y2="66" />
              <line x1="63" y1="48" x2="55" y2="57" />
              <line x1="93" y1="48" x2="101" y2="57" />
            </g>
          )}
          <circle
            cx="78"
            cy="42"
            r="7"
            fill={isLeft ? '#FDE047' : '#475569'}
            stroke={isLeft ? STROKE : '#64748B'}
            strokeWidth="2.2"
          />
          <path
            d="M62 40 L70 25 H86 L94 40 Z"
            fill={isLeft ? '#FACC15' : '#475569'}
            stroke={isLeft ? STROKE : '#94A3B8'}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Small rug on floor */}
          <ellipse cx="78" cy="99" rx="22" ry="6" fill={isLeft ? '#FB923C' : '#334155'} />
        </g>
      );

    case 'width': // 넓다 / 좁다 — 같은 들판의 넓은 도로 vs 좁은 오솔길
      return (
        <g>
          {/* Sky & green meadow */}
          <rect x="6" y="8" width="108" height="104" rx="20" fill="#BAE6FD" />
          <path d="M6 38 H114 V96 C114 105 107 112 98 112 H22 C13 112 6 105 6 96 Z" fill="#4ADE80" />
          {isLeft ? (
            <g>
              {/* Wide highway road */}
              <polygon points="42,38 78,38 106,112 14,112" fill="#64748B" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              <line x1="60" y1="44" x2="60" y2="56" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="60" y1="65" x2="60" y2="80" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
              <line x1="60" y1="90" x2="60" y2="106" stroke="#FDE047" strokeWidth="4.5" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              {/* Narrow footpath surrounded by bushes */}
              <polygon points="56,38 64,38 71,112 49,112" fill="#94A3B8" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
              {/* Bushes framing the narrow path */}
              <circle cx="28" cy="64" r="14" fill="#16A34A" stroke={STROKE} strokeWidth="2.4" />
              <circle cx="92" cy="64" r="14" fill="#16A34A" stroke={STROKE} strokeWidth="2.4" />
              <circle cx="26" cy="92" r="15" fill="#22C55E" stroke={STROKE} strokeWidth="2.4" />
              <circle cx="94" cy="92" r="15" fill="#22C55E" stroke={STROKE} strokeWidth="2.4" />
            </g>
          )}
        </g>
      );

    case 'speed': // 빠르다 / 느리다 — 같은 트랙의 달리는 토끼 vs 기어가는 거북이
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="20" fill="#EFF6FF" />
          {/* Running track ground */}
          <path d="M6 82 H114 V96 C114 105 107 112 98 112 H22 C13 112 6 105 6 96 Z" fill="#FDBA74" />
          <line x1="12" y1="96" x2="108" y2="96" stroke="#FFFFFF" strokeWidth="2.8" strokeDasharray="8 6" strokeLinecap="round" />
          {isLeft ? (
            <g>
              {/* Speed wind lines behind running rabbit */}
              <line x1="12" y1="44" x2="34" y2="44" stroke="#38BDF8" strokeWidth="3.6" strokeLinecap="round" />
              <line x1="16" y1="58" x2="38" y2="58" stroke="#0EA5E9" strokeWidth="3.6" strokeLinecap="round" />
              <line x1="12" y1="72" x2="32" y2="72" stroke="#38BDF8" strokeWidth="3.6" strokeLinecap="round" />
              {/* Leaping white bunny running right */}
              <circle cx="43" cy="63" r="6" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.6" />
              {/* Two long swept-back bunny ears anchored behind the head */}
              <ellipse cx="71" cy="31" rx="16" ry="4.8" transform="rotate(28 71 31)" fill="#F8FAFC" stroke={STROKE} strokeWidth="2.8" />
              <ellipse cx="70" cy="31" rx="10" ry="2.2" transform="rotate(28 70 31)" fill="#FECDD3" />
              <ellipse cx="70" cy="38" rx="16" ry="5" transform="rotate(14 70 38)" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.8" />
              <ellipse cx="69" cy="38" rx="10" ry="2.4" transform="rotate(14 69 38)" fill="#FDA4AF" />
              {/* Stretched leaping body & legs */}
              <ellipse cx="66" cy="62" rx="21" ry="13" transform="rotate(-10 66 62)" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
              <ellipse cx="48" cy="76" rx="11" ry="4.5" transform="rotate(-26 48 76)" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.8" />
              <ellipse cx="89" cy="69" rx="11" ry="4.5" transform="rotate(18 89 69)" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.8" />
              {/* Bunny head (drawn after ears so ear bases tuck behind the head) */}
              <circle cx="88" cy="48" r="13" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
              <circle cx="92" cy="46" r="2.6" fill={STROKE} />
              <circle cx="100" cy="49" r="2.2" fill="#FB7185" />
            </g>
          ) : (
            <g>
              {/* Tiny slow crawl dots behind turtle */}
              <circle cx="19" cy="84" r="2.5" fill="#94A3B8" />
              <circle cx="29" cy="84" r="2.5" fill="#94A3B8" />
              {/* Crawling green turtle */}
              <rect x="44" y="76" width="10" height="12" rx="4" fill="#4ADE80" stroke={STROKE} strokeWidth="2.6" />
              <rect x="70" y="76" width="10" height="12" rx="4" fill="#4ADE80" stroke={STROKE} strokeWidth="2.6" />
              {/* Head stretching forward slowly */}
              <path d="M80 71 Q90 66 95 66" fill="none" stroke="#4ADE80" strokeWidth="9" strokeLinecap="round" />
              <circle cx="96" cy="64" r="10.5" fill="#4ADE80" stroke={STROKE} strokeWidth="3" />
              <circle cx="99" cy="62" r="2.4" fill={STROKE} />
              {/* Domed turtle shell */}
              <path
                d="M38 78 C38 54 50 44 63 44 C76 44 86 54 86 78 Z"
                fill="#16A34A"
                stroke={STROKE}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <polygon points="56,56 68,56 72,68 62,74 52,68" fill="#15803D" stroke="#BBF7D0" strokeWidth="2" strokeLinejoin="round" />
            </g>
          )}
        </g>
      );

    default:
      return (
        <g>
          <rect x="10" y="10" width="100" height="100" rx="20" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="3" />
        </g>
      );
  }
}

export function OppositeIllustration({
  id,
  side,
  className = 'h-24 w-24',
}: OppositeIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={side === 'left' ? '왼쪽 그림' : '오른쪽 그림'}
      className={`shrink-0 select-none ${className}`}
    >
      {renderOppositeIllustration(id, side)}
    </svg>
  );
}
