import React from 'react';

interface WordIllustrationProps {
  wordId: string;
  label: string;
  className?: string;
}

const STROKE = '#334155';

function renderIllustration(wordId: string): React.ReactNode {
  switch (wordId) {
    // ===== LEVEL 3: 낱말 퀴즈 (48) =====
    case 'l3-namu': // 나무
      return (
        <g>
          <ellipse cx="60" cy="102" rx="34" ry="8" fill="#DCFCE7" />
          <path
            d="M52 100 L54 64 L66 64 L68 100 Z"
            fill="#A16207"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M56 76 L45 64" stroke="#A16207" strokeWidth="5" strokeLinecap="round" />
          <path d="M64 74 L75 63" stroke="#A16207" strokeWidth="5" strokeLinecap="round" />
          <circle cx="40" cy="52" r="20" fill="#22C55E" stroke={STROKE} strokeWidth="3" />
          <circle cx="80" cy="52" r="20" fill="#16A34A" stroke={STROKE} strokeWidth="3" />
          <circle cx="60" cy="34" r="23" fill="#4ADE80" stroke={STROKE} strokeWidth="3" />
          <circle cx="60" cy="54" r="20" fill="#22C55E" />
          <circle cx="48" cy="46" r="4.5" fill="#EF4444" />
          <circle cx="72" cy="49" r="4.5" fill="#EF4444" />
          <circle cx="60" cy="29" r="4.5" fill="#EF4444" />
        </g>
      );

    case 'l3-gureum': // 구름
      return (
        <g>
          <rect x="8" y="14" width="104" height="92" rx="24" fill="#E0F2FE" />
          <path
            d="M34 84 H86 C96 84 103 77 103 68 C103 59 96 52 87 52 C85 38 74 28 60 28 C48 28 38 36 35 47 C25 48 17 56 17 66 C17 76 24 84 34 84 Z"
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="61" r="3" fill={STROKE} />
          <circle cx="72" cy="61" r="3" fill={STROKE} />
          <ellipse cx="42" cy="67" rx="4.5" ry="2.5" fill="#FDA4AF" />
          <ellipse cx="78" cy="67" rx="4.5" ry="2.5" fill="#FDA4AF" />
          <path d="M54 66 Q60 72 66 66" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'l3-subak': // 수박
      return (
        <g>
          <path
            d="M16 52 A46 46 0 0 0 104 52 Z"
            fill="#15803D"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M22 52 A40 40 0 0 0 98 52 Z"
            fill="#ECFCCB"
          />
          <path
            d="M27 52 A35 35 0 0 0 93 52 Z"
            fill="#F43F5E"
            stroke={STROKE}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse cx="44" cy="63" rx="2.6" ry="4.5" transform="rotate(-20 44 63)" fill="#1E293B" />
          <ellipse cx="60" cy="68" rx="2.6" ry="4.5" fill="#1E293B" />
          <ellipse cx="76" cy="63" rx="2.6" ry="4.5" transform="rotate(20 76 63)" fill="#1E293B" />
          <ellipse cx="52" cy="76" rx="2.4" ry="4" transform="rotate(-10 52 76)" fill="#1E293B" />
          <ellipse cx="68" cy="76" rx="2.4" ry="4" transform="rotate(10 68 76)" fill="#1E293B" />
        </g>
      );

    case 'l3-tokki': // 토끼
      return (
        <g>
          <ellipse cx="44" cy="34" rx="11" ry="25" transform="rotate(-8 44 34)" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="44" cy="35" rx="5.5" ry="16" transform="rotate(-8 44 35)" fill="#FBCFE8" />
          <ellipse cx="76" cy="34" rx="11" ry="25" transform="rotate(8 76 34)" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="76" cy="35" rx="5.5" ry="16" transform="rotate(8 76 35)" fill="#FBCFE8" />
          <ellipse cx="60" cy="74" rx="34" ry="29" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <circle cx="47" cy="70" r="3.8" fill={STROKE} />
          <circle cx="73" cy="70" r="3.8" fill={STROKE} />
          <circle cx="45.8" cy="68.5" r="1.2" fill="#FFFFFF" />
          <circle cx="71.8" cy="68.5" r="1.2" fill="#FFFFFF" />
          <ellipse cx="38" cy="78" rx="5.5" ry="3.2" fill="#FDA4AF" />
          <ellipse cx="82" cy="78" rx="5.5" ry="3.2" fill="#FDA4AF" />
          <polygon points="56,76 64,76 60,81" fill="#F472B6" />
          <path d="M54 84 Q60 89 66 84" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'l3-horangi': // 호랑이
      return (
        <g>
          <circle cx="30" cy="34" r="13" fill="#F59E0B" stroke={STROKE} strokeWidth="3" />
          <circle cx="30" cy="34" r="6" fill="#FDE68A" />
          <circle cx="90" cy="34" r="13" fill="#F59E0B" stroke={STROKE} strokeWidth="3" />
          <circle cx="90" cy="34" r="6" fill="#FDE68A" />
          <ellipse cx="60" cy="64" rx="37" ry="34" fill="#F59E0B" stroke={STROKE} strokeWidth="3" />
          {/* Forehead stripes */}
          <path d="M52 32 L54 44 M60 30 L60 45 M68 32 L66 44" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
          {/* Cheek stripes */}
          <path d="M24 58 L35 60 M25 68 L35 68" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M96 58 L85 60 M95 68 L85 68" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="60" cy="77" rx="17" ry="13" fill="#FEF3C7" />
          <circle cx="46" cy="58" r="4" fill={STROKE} />
          <circle cx="74" cy="58" r="4" fill={STROKE} />
          <polygon points="54,68 66,68 60,75" fill="#78350F" />
          <path d="M52 80 Q60 86 68 80" fill="none" stroke="#451A03" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'l3-usan': // 우산
      return (
        <g>
          {/* Raindrops */}
          <circle cx="24" cy="26" r="3" fill="#38BDF8" />
          <circle cx="95" cy="24" r="3" fill="#38BDF8" />
          <circle cx="101" cy="38" r="2.5" fill="#38BDF8" />
          {/* Handle */}
          <path
            d="M60 20 L60 90 C60 98 50 100 46 94 C44 91 44 87 46 85"
            fill="none"
            stroke="#92400E"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Canopy */}
          <path
            d="M16 62 C16 34 36 22 60 22 C84 22 104 34 104 62 Q90 54 75 62 Q60 54 45 62 Q30 54 16 62 Z"
            fill="#EF4444"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M42 60 C44 35 51 22 60 22 C69 22 76 35 78 60 Q69 54 60 59 Q51 54 42 60 Z"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="2.5"
          />
        </g>
      );

    case 'l3-jadongcha': // 자동차
      return (
        <g>
          <ellipse cx="60" cy="96" rx="46" ry="6" fill="#E2E8F0" />
          <path
            d="M24 62 L35 38 C38 33 43 31 49 31 H74 C80 31 85 34 88 39 L98 62 Z"
            fill="#EF4444"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M42 40 H58 V58 H32 Z" fill="#BAE6FD" stroke={STROKE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M64 40 H79 L88 58 H64 Z" fill="#BAE6FD" stroke={STROKE} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="14" y="58" width="92" height="27" rx="11" fill="#EF4444" stroke={STROKE} strokeWidth="3" />
          <rect x="96" y="64" width="9" height="8" rx="3" fill="#FDE047" stroke={STROKE} strokeWidth="2" />
          <circle cx="35" cy="86" r="12" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="35" cy="86" r="5" fill="#CBD5E1" />
          <circle cx="85" cy="86" r="12" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="85" cy="86" r="5" fill="#CBD5E1" />
        </g>
      );

    case 'l3-yeonpil': // 연필
      return (
        <g transform="rotate(-40 60 60)">
          <rect x="46" y="16" width="28" height="16" rx="5" fill="#F472B6" stroke={STROKE} strokeWidth="3" />
          <rect x="46" y="29" width="28" height="10" fill="#CBD5E1" stroke={STROKE} strokeWidth="3" />
          <rect x="46" y="39" width="28" height="46" fill="#FACC15" stroke={STROKE} strokeWidth="3" />
          <line x1="55" y1="39" x2="55" y2="85" stroke="#CA8A04" strokeWidth="2.5" />
          <line x1="65" y1="39" x2="65" y2="85" stroke="#CA8A04" strokeWidth="2.5" />
          <polygon points="46,85 74,85 60,108" fill="#FDE68A" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="55,99 65,99 60,108" fill="#1E293B" />
        </g>
      );

    case 'l3-chaekgabang': // 책가방
      return (
        <g>
          <path d="M46 28 C46 16 74 16 74 28" fill="none" stroke="#1D4ED8" strokeWidth="6" strokeLinecap="round" />
          <rect x="24" y="28" width="72" height="74" rx="22" fill="#2563EB" stroke={STROKE} strokeWidth="3" />
          <path d="M24 52 C40 60 80 60 96 52" fill="none" stroke="#1E40AF" strokeWidth="3.5" />
          <rect x="34" y="64" width="52" height="28" rx="10" fill="#FACC15" stroke={STROKE} strokeWidth="2.8" />
          <line x1="42" y1="73" x2="78" y2="73" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="73" r="3.2" fill="#FFFFFF" stroke={STROKE} strokeWidth="2" />
          <rect x="52" y="42" width="16" height="10" rx="4" fill="#93C5FD" stroke={STROKE} strokeWidth="2" />
        </g>
      );

    case 'l3-mujigae': // 무지개
      return (
        <g>
          <path d="M16 80 A44 44 0 0 1 104 80" fill="none" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" />
          <path d="M24 80 A36 36 0 0 1 96 80" fill="none" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
          <path d="M32 80 A28 28 0 0 1 88 80" fill="none" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" />
          <path d="M40 80 A20 20 0 0 1 80 80" fill="none" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" />
          <path d="M48 80 A12 12 0 0 1 72 80" fill="none" stroke="#3B82F6" strokeWidth="8" strokeLinecap="round" />
          {/* Left cloud */}
          <path
            d="M14 94 H42 C47 94 50 90 50 86 C50 82 47 78 42 78 C40 72 34 69 28 70 C22 71 18 75 17 79 C12 80 9 83 9 87 C9 91 11 94 14 94 Z"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="2.5"
          />
          {/* Right cloud */}
          <path
            d="M78 94 H106 C109 94 111 91 111 87 C111 83 108 80 103 79 C102 75 98 71 92 70 C86 69 80 72 78 78 C73 78 70 82 70 86 C70 90 73 94 78 94 Z"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="2.5"
          />
        </g>
      );

    case 'l3-ttalgi': // 딸기
      return (
        <g>
          <path
            d="M60 99 C40 99 24 72 28 48 C31 33 44 28 60 28 C76 28 89 33 92 48 C96 72 80 99 60 99 Z"
            fill="#EF4444"
            stroke={STROKE}
            strokeWidth="3.2"
          />
          {/* Leafy crown */}
          <path
            d="M36 33 Q48 18 60 28 Q72 18 84 33 Q72 38 60 32 Q48 38 36 33 Z"
            fill="#22C55E"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M60 26 L60 16" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          {/* Seeds */}
          <ellipse cx="44" cy="48" rx="2.2" ry="3.5" fill="#FDE047" />
          <ellipse cx="60" cy="46" rx="2.2" ry="3.5" fill="#FDE047" />
          <ellipse cx="76" cy="48" rx="2.2" ry="3.5" fill="#FDE047" />
          <ellipse cx="40" cy="65" rx="2.2" ry="3.5" fill="#FDE047" />
          <ellipse cx="54" cy="63" rx="2.2" ry="3.5" fill="#FDE047" />
          <ellipse cx="68" cy="63" rx="2.2" ry="3.5" fill="#FDE047" />
          <ellipse cx="80" cy="65" rx="2.2" ry="3.5" fill="#FDE047" />
          <ellipse cx="50" cy="81" rx="2.2" ry="3.5" fill="#FDE047" />
          <ellipse cx="66" cy="81" rx="2.2" ry="3.5" fill="#FDE047" />
        </g>
      );

    case 'l3-geobugi': // 거북이
      return (
        <g>
          {/* Legs */}
          <rect x="30" y="76" width="14" height="17" rx="7" fill="#4ADE80" stroke={STROKE} strokeWidth="2.8" />
          <rect x="68" y="76" width="14" height="17" rx="7" fill="#4ADE80" stroke={STROKE} strokeWidth="2.8" />
          {/* Tail */}
          <path d="M22 72 L12 76 L24 79 Z" fill="#4ADE80" stroke={STROKE} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="94" cy="59" r="15" fill="#4ADE80" stroke={STROKE} strokeWidth="3" />
          <circle cx="98" cy="56" r="3" fill={STROKE} />
          <path d="M93 65 Q98 69 103 65" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
          {/* Shell */}
          <path
            d="M20 77 C20 44 38 32 56 32 C74 32 88 46 88 77 Z"
            fill="#15803D"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <polygon points="46,45 64,45 71,58 64,69 46,69 39,58" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <rect x="18" y="74" width="72" height="9" rx="4.5" fill="#BEF264" stroke={STROKE} strokeWidth="2.6" />
        </g>
      );

    case 'l3-bihaenggi': // 비행기
      return (
        <g>
          <rect x="8" y="14" width="104" height="92" rx="24" fill="#E0F2FE" />
          <path d="M52 52 L34 26 L50 26 L70 50 Z" fill="#3B82F6" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M26 56 L18 40 L29 40 L40 56 Z" fill="#EF4444" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path
            d="M20 62 C20 53 32 50 56 50 H86 C98 50 106 56 106 62 C106 68 98 73 86 73 H34 C24 73 20 68 20 62 Z"
            fill="#FFFFFF"
            stroke={STROKE}
            strokeWidth="3"
          />
          <path d="M54 67 L38 92 L54 92 L72 68 Z" fill="#2563EB" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="84" cy="60" r="4" fill="#38BDF8" stroke={STROKE} strokeWidth="2" />
          <circle cx="71" cy="60" r="4" fill="#38BDF8" stroke={STROKE} strokeWidth="2" />
          <circle cx="58" cy="60" r="4" fill="#38BDF8" stroke={STROKE} strokeWidth="2" />
        </g>
      );

    case 'l3-haebaragi': // 해바라기
      return (
        <g>
          <path d="M60 72 L60 106" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 92 Q42 86 38 75 Q52 76 60 88 Z" fill="#22C55E" stroke={STROKE} strokeWidth="2.5" />
          <path d="M60 94 Q78 88 82 77 Q68 78 60 90 Z" fill="#22C55E" stroke={STROKE} strokeWidth="2.5" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="60"
              cy="24"
              rx="7.5"
              ry="16"
              fill={i % 2 === 0 ? '#FACC15' : '#F59E0B'}
              stroke={STROKE}
              strokeWidth="2.2"
              transform={`rotate(${i * 30} 60 48)`}
            />
          ))}
          <circle cx="60" cy="48" r="18" fill="#78350F" stroke={STROKE} strokeWidth="3" />
          <circle cx="54" cy="44" r="2.2" fill="#FDE68A" />
          <circle cx="66" cy="44" r="2.2" fill="#FDE68A" />
          <circle cx="60" cy="52" r="2.2" fill="#FDE68A" />
          <circle cx="52" cy="53" r="2" fill="#FDE68A" />
          <circle cx="68" cy="53" r="2" fill="#FDE68A" />
        </g>
      );

    case 'l3-hakgyo': // 학교
      return (
        <g>
          {/* Sky & ground */}
          <rect x="8" y="14" width="104" height="92" rx="22" fill="#E0F2FE" />
          <rect x="8" y="88" width="104" height="18" rx="8" fill="#86EFAC" />
          {/* Flagpole & pennant */}
          <line x1="60" y1="16" x2="60" y2="30" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="60,17 75,21 60,25" fill="#EF4444" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          {/* Side wings */}
          <rect x="16" y="54" width="88" height="40" rx="4" fill="#FEF3C7" stroke={STROKE} strokeWidth="3" />
          <rect x="14" y="48" width="92" height="8" rx="3" fill="#EF4444" stroke={STROKE} strokeWidth="2.5" />
          {/* Center entrance tower & roof */}
          <rect x="42" y="42" width="36" height="52" fill="#FDE68A" stroke={STROKE} strokeWidth="3" />
          <polygon points="36,44 60,26 84,44" fill="#DC2626" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          {/* Round school clock (no text) */}
          <circle cx="60" cy="53" r="7.5" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.4" />
          <line x1="60" y1="53" x2="60" y2="48" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
          <line x1="60" y1="53" x2="64" y2="53" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
          {/* Entrance door */}
          <path d="M51 94 V74 C51 69 69 69 69 74 V94 Z" fill="#92400E" stroke={STROKE} strokeWidth="2.6" />
          <line x1="60" y1="70" x2="60" y2="94" stroke={STROKE} strokeWidth="2" />
          {/* Wing windows */}
          <rect x="23" y="61" width="12" height="12" rx="2" fill="#7DD3FC" stroke={STROKE} strokeWidth="2.2" />
          <rect x="23" y="77" width="12" height="10" rx="2" fill="#7DD3FC" stroke={STROKE} strokeWidth="2.2" />
          <rect x="85" y="61" width="12" height="12" rx="2" fill="#7DD3FC" stroke={STROKE} strokeWidth="2.2" />
          <rect x="85" y="77" width="12" height="10" rx="2" fill="#7DD3FC" stroke={STROKE} strokeWidth="2.2" />
        </g>
      );

    case 'l3-chingu': // 친구
      return (
        <g>
          {/* Floating warm heart above */}
          <path
            d="M60 31 C60 25 51 22 49 28 C47 33 55 38 60 42 C65 38 73 33 71 28 C69 22 60 25 60 31 Z"
            fill="#FB7185"
            stroke={STROKE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Left child body & holding arm */}
          <path d="M22 102 C22 80 30 74 40 74 C50 74 56 80 56 102 Z" fill="#3B82F6" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          {/* Right child body & holding arm */}
          <path d="M64 102 C64 80 70 74 80 74 C90 74 98 80 98 102 Z" fill="#F97316" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          {/* Joined hands in middle */}
          <path d="M51 85 L69 85" stroke="#FED7AA" strokeWidth="7" strokeLinecap="round" />
          <path d="M51 85 L69 85" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
          {/* Left child head & short hair */}
          <circle cx="38" cy="56" r="17" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
          <path d="M21 54 C21 40 30 37 38 37 C47 37 55 41 55 54 C49 48 42 46 34 48 C28 49 24 51 21 54 Z" fill="#334155" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="33" cy="57" r="2.4" fill={STROKE} />
          <circle cx="43" cy="57" r="2.4" fill={STROKE} />
          <ellipse cx="29" cy="62" rx="3" ry="1.8" fill="#FDA4AF" />
          <ellipse cx="47" cy="62" rx="3" ry="1.8" fill="#FDA4AF" />
          <path d="M34 64 Q38 68 42 64" fill="none" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Right child pigtails & head */}
          <circle cx="64" cy="48" r="6.5" fill="#78350F" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="100" cy="48" r="6.5" fill="#78350F" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="82" cy="56" r="17" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
          <path d="M65 54 C65 40 74 37 82 37 C91 37 99 41 99 54 C93 48 87 46 77 48 C72 49 68 51 65 54 Z" fill="#78350F" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="77" cy="57" r="2.4" fill={STROKE} />
          <circle cx="87" cy="57" r="2.4" fill={STROKE} />
          <ellipse cx="73" cy="62" rx="3" ry="1.8" fill="#FDA4AF" />
          <ellipse cx="91" cy="62" rx="3" ry="1.8" fill="#FDA4AF" />
          <path d="M78 64 Q82 68 86 64" fill="none" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'l3-uija': // 의자
      return (
        <g>
          <ellipse cx="60" cy="102" rx="34" ry="6" fill="#E2E8F0" />
          {/* Back posts & legs */}
          <line x1="36" y1="22" x2="36" y2="96" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="74" y1="22" x2="74" y2="92" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
          {/* Front legs */}
          <line x1="46" y1="70" x2="46" y2="100" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="86" y1="68" x2="86" y2="98" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
          {/* Horizontal stretcher bars */}
          <line x1="36" y1="84" x2="74" y2="82" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <line x1="46" y1="88" x2="86" y2="86" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          {/* Wooden backrest */}
          <rect x="31" y="22" width="48" height="24" rx="7" fill="#F59E0B" stroke={STROKE} strokeWidth="3" />
          <line x1="38" y1="34" x2="72" y2="34" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
          {/* Wooden seat */}
          <polygon
            points="32,62 76,58 92,68 44,73"
            fill="#FBBF24"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon
            points="44,73 92,68 92,74 44,79"
            fill="#D97706"
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'l3-chilpan': // 칠판
      return (
        <g>
          {/* Wooden outer frame */}
          <rect x="12" y="22" width="96" height="68" rx="9" fill="#B45309" stroke={STROKE} strokeWidth="3.2" />
          {/* Green chalkboard surface */}
          <rect x="19" y="29" width="82" height="54" rx="4" fill="#166534" stroke="#14532D" strokeWidth="2" />
          {/* Chalk drawings: shapes & lines only (no text) */}
          <circle cx="38" cy="48" r="9" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeDasharray="3 2" />
          <polygon points="62,38 52,57 72,57" fill="none" stroke="#FEF08A" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M29 70 Q42 63 54 70 T78 70" fill="none" stroke="#BAE6FD" strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="84,40 86,45 91,45 87,48 89,53 84,50 79,53 81,48 77,45 82,45" fill="#FDE047" />
          {/* Chalk ledge */}
          <rect x="10" y="88" width="100" height="8" rx="3" fill="#92400E" stroke={STROKE} strokeWidth="2.6" />
          {/* Chalk stick & felt eraser on ledge */}
          <rect x="26" y="83" width="18" height="5" rx="2" fill="#FFFFFF" stroke={STROKE} strokeWidth="1.8" />
          <rect x="70" y="79" width="22" height="9" rx="2.5" fill="#FACC15" stroke={STROKE} strokeWidth="2" />
          <rect x="70" y="84" width="22" height="4" rx="1" fill="#1E293B" />
        </g>
      );

    case 'l3-gongchaek': // 공책
      return (
        <g>
          {/* Yellow bookmark peeking bottom */}
          <polygon points="74,94 84,94 84,108 79,103 74,108" fill="#FACC15" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          {/* White page block under cover */}
          <rect x="30" y="20" width="66" height="80" rx="8" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          {/* Main bright blue notebook cover */}
          <rect x="24" y="16" width="66" height="80" rx="8" fill="#38BDF8" stroke={STROKE} strokeWidth="3" />
          {/* Left spine strip */}
          <rect x="24" y="16" width="12" height="80" rx="4" fill="#0284C7" stroke={STROKE} strokeWidth="2.6" />
          {/* Blank label plate with clean horizontal lines (no text) */}
          <rect x="44" y="32" width="36" height="24" rx="5" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.4" />
          <line x1="51" y1="41" x2="73" y2="41" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="51" y1="49" x2="67" y2="49" stroke="#CBD5E1" strokeWidth="2.6" strokeLinecap="round" />
          {/* Cute decorative star on cover */}
          <polygon points="62,67 65,73 71,74 66,78 67,84 62,81 57,84 58,78 53,74 59,73" fill="#FEF08A" stroke={STROKE} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Spiral rings */}
          {[28, 42, 56, 70, 84].map((cy) => (
            <path
              key={cy}
              d={`M16 ${cy} C16 ${cy - 4} 28 ${cy - 4} 28 ${cy}`}
              fill="none"
              stroke={STROKE}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ))}
        </g>
      );

    case 'l3-jiugae': // 지우개
      return (
        <g>
          {/* Soft eraser shavings near tip */}
          <path d="M22 92 Q26 88 30 92" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="38" cy="95" r="2.6" fill="#CBD5E1" stroke={STROKE} strokeWidth="1.6" />
          <path d="M46 93 Q51 89 55 94" fill="none" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
          {/* Tilted classic rectangular eraser with blue/red paper sleeve */}
          <g transform="rotate(-28 60 56)">
            {/* White rubber body */}
            <rect x="18" y="34" width="84" height="42" rx="10" fill="#FFFFFF" stroke={STROKE} strokeWidth="3.2" />
            {/* Soft shading on lower edge of rubber */}
            <rect x="20" y="62" width="80" height="12" rx="6" fill="#E2E8F0" />
            {/* Paper sleeve in middle-right */}
            <rect x="44" y="33" width="52" height="44" rx="4" fill="#2563EB" stroke={STROKE} strokeWidth="3" />
            {/* Decorative clean color stripes on sleeve (no text) */}
            <rect x="44" y="45" width="52" height="10" fill="#FFFFFF" stroke={STROKE} strokeWidth="2" />
            <rect x="44" y="55" width="52" height="10" fill="#EF4444" stroke={STROKE} strokeWidth="2" />
          </g>
        </g>
      );

    case 'l3-eomma': // 엄마 (긴 머리에 치마를 입은 어른 여자)
      return (
        <g>
          {/* Long flowing chestnut hair behind shoulders */}
          <path
            d="M36 30 C30 44 28 60 32 70 C36 73 42 71 45 66 H75 C78 71 84 73 88 70 C92 60 90 44 84 30 C80 16 71 12 60 12 C49 12 40 16 36 30 Z"
            fill="#78350F"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Legs & shoes */}
          <line x1="51" y1="96" x2="51" y2="106" stroke="#FED7AA" strokeWidth="6" strokeLinecap="round" />
          <line x1="69" y1="96" x2="69" y2="106" stroke="#FED7AA" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="49" cy="107" rx="6.5" ry="3.5" fill="#BE123C" stroke={STROKE} strokeWidth="2.2" />
          <ellipse cx="71" cy="107" rx="6.5" ry="3.5" fill="#BE123C" stroke={STROKE} strokeWidth="2.2" />
          {/* Arms */}
          <path d="M44 57 L32 73" stroke="#FED7AA" strokeWidth="7" strokeLinecap="round" />
          <path d="M44 57 L32 73" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M76 57 L88 73" stroke="#FED7AA" strokeWidth="7" strokeLinecap="round" />
          <path d="M76 57 L88 73" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Blouse & flared pink skirt */}
          <path
            d="M44 54 C44 49 76 49 76 54 L74 70 H46 Z"
            fill="#FDE68A"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M46 69 H74 L86 99 Q60 104 34 99 Z"
            fill="#FB7185"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Skirt pleats & waist ribbon */}
          <line x1="54" y1="73" x2="48" y2="98" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          <line x1="66" y1="73" x2="72" y2="98" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          <rect x="44" y="66" width="32" height="5.5" rx="2.5" fill="#F43F5E" stroke={STROKE} strokeWidth="2" />
          {/* Neck & adult face */}
          <rect x="55" y="45" width="10" height="8" rx="3" fill="#FED7AA" />
          <circle cx="60" cy="33" r="15.5" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
          {/* Parted front bangs */}
          <path
            d="M44 31 C45 19 52 16 60 16 C68 16 75 19 76 31 C70 25 65 23 60 22 C54 25 49 27 44 31 Z"
            fill="#78350F"
            stroke={STROKE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Eyes, cheeks, gentle smile */}
          <circle cx="54" cy="34" r="2.2" fill={STROKE} />
          <circle cx="66" cy="34" r="2.2" fill={STROKE} />
          <ellipse cx="49.5" cy="38.5" rx="3" ry="1.8" fill="#FDA4AF" />
          <ellipse cx="70.5" cy="38.5" rx="3" ry="1.8" fill="#FDA4AF" />
          <path d="M55.5 41 Q60 45 64.5 41" fill="none" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'l3-appa': // 아빠 (짧은 머리에 넥타이를 맨 어른 남자)
      return (
        <g>
          {/* Trousers & shoes */}
          <rect x="44" y="88" width="13" height="17" rx="4" fill="#334155" stroke={STROKE} strokeWidth="2.6" />
          <rect x="63" y="88" width="13" height="17" rx="4" fill="#334155" stroke={STROKE} strokeWidth="2.6" />
          <ellipse cx="49" cy="107" rx="7.5" ry="3.5" fill="#1E293B" stroke={STROKE} strokeWidth="2" />
          <ellipse cx="71" cy="107" rx="7.5" ry="3.5" fill="#1E293B" stroke={STROKE} strokeWidth="2" />
          {/* Broad suit jacket torso */}
          <path
            d="M34 58 C34 51 44 49 60 49 C76 49 86 51 86 58 L89 90 H31 Z"
            fill="#1D4ED8"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Crisp white dress shirt V-front */}
          <polygon points="48,50 72,50 60,86" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
          {/* Bright red necktie */}
          <polygon points="56,53 64,53 62,59 58,59" fill="#DC2626" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="58,59 62,59 65,80 60,86 55,80" fill="#EF4444" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Shirt collar flaps */}
          <polygon points="48,50 56,53 52,59" fill="#E0F2FE" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="72,50 64,53 68,59" fill="#E0F2FE" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          {/* Neck & ears */}
          <rect x="54" y="43" width="12" height="9" rx="3" fill="#FED7AA" />
          <circle cx="43.5" cy="33" r="4" fill="#FED7AA" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="76.5" cy="33" r="4" fill="#FED7AA" stroke={STROKE} strokeWidth="2.4" />
          {/* Adult male face */}
          <circle cx="60" cy="32" r="16" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
          {/* Short neat dark hair */}
          <path
            d="M44 30 C43 18 50 13 61 13 C72 13 77 19 76 30 C71 23 65 21 56 22 C50 23 46 26 44 30 Z"
            fill="#1E293B"
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Eyebrows, eyes, warm grin */}
          <line x1="50" y1="28.5" x2="56.5" y2="28.5" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="63.5" y1="28.5" x2="70" y2="28.5" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="53.5" cy="33" r="2.3" fill={STROKE} />
          <circle cx="66.5" cy="33" r="2.3" fill={STROKE} />
          <path d="M54.5 40 Q60 44.5 65.5 40" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'l3-halmeoni': // 할머니 (하얀 말아 올린 머리에 안경)
      return (
        <g>
          {/* White/silver bun perched on top of head */}
          <circle cx="60" cy="18" r="10.5" fill="#F1F5F9" stroke={STROKE} strokeWidth="2.8" />
          <path d="M54 18 Q60 13 66 18" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          {/* Cozy purple cardigan & cream shirt */}
          <path
            d="M30 102 C30 74 42 66 60 66 C78 66 90 74 90 102 Z"
            fill="#A855F7"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Cream inner blouse & pearl buttons */}
          <path d="M51 66 H69 L66 102 H54 Z" fill="#FEF3C7" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="60" cy="76" r="2.3" fill="#FFFFFF" stroke={STROKE} strokeWidth="1.6" />
          <circle cx="60" cy="86" r="2.3" fill="#FFFFFF" stroke={STROKE} strokeWidth="1.6" />
          <circle cx="60" cy="96" r="2.3" fill="#FFFFFF" stroke={STROKE} strokeWidth="1.6" />
          {/* Rounded shawl collar */}
          <path d="M46 67 Q52 76 60 72 Q68 76 74 67" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          {/* Neck */}
          <rect x="54" y="60" width="12" height="9" rx="3" fill="#FED7AA" />
          {/* Soft silver hair framing head */}
          <circle cx="60" cy="44" r="21" fill="#E2E8F0" stroke={STROKE} strokeWidth="3" />
          {/* Grandmother face */}
          <circle cx="60" cy="46" r="18" fill="#FED7AA" stroke={STROKE} strokeWidth="2.8" />
          {/* Parted white bangs */}
          <path
            d="M42 44 C42 30 50 26 60 26 C70 26 78 30 78 44 C71 37 66 34 60 32 C54 34 49 37 42 44 Z"
            fill="#F8FAFC"
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Round eyeglasses (안경) */}
          <circle cx="52" cy="46" r="6.5" fill="#FFFFFF" fillOpacity="0.65" stroke="#B45309" strokeWidth="2.6" />
          <circle cx="68" cy="46" r="6.5" fill="#FFFFFF" fillOpacity="0.65" stroke="#B45309" strokeWidth="2.6" />
          <line x1="58.5" y1="46" x2="61.5" y2="46" stroke="#B45309" strokeWidth="2.6" />
          <line x1="42.5" y1="45" x2="45.5" y2="46" stroke="#B45309" strokeWidth="2.4" />
          <line x1="74.5" y1="46" x2="77.5" y2="45" stroke="#B45309" strokeWidth="2.4" />
          {/* Gentle smiling eyes behind glasses */}
          <path d="M49.5 46 Q52 43.5 54.5 46" fill="none" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M65.5 46 Q68 43.5 70.5 46" fill="none" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Rosy cheeks & kind smile */}
          <ellipse cx="47" cy="53" rx="3" ry="1.8" fill="#FDA4AF" />
          <ellipse cx="73" cy="53" rx="3" ry="1.8" fill="#FDA4AF" />
          <path d="M55 56 Q60 60.5 65 56" fill="none" stroke={STROKE} strokeWidth="2.3" strokeLinecap="round" />
        </g>
      );

    case 'l3-dongsaeng': // 동생 (어른보다 훨씬 작은 아이, 양갈래 머리, 곰 인형을 안은 모습)
      return (
        <g>
          {/* Noticeably smaller child positioned lower in frame to emphasize small stature */}
          <ellipse cx="60" cy="107" rx="28" ry="4.5" fill="#E2E8F0" />
          {/* Pigtails (양갈래 머리) with bright red ribbons */}
          <circle cx="38" cy="52" r="7.5" fill="#78350F" stroke={STROKE} strokeWidth="2.6" />
          <circle cx="82" cy="52" r="7.5" fill="#78350F" stroke={STROKE} strokeWidth="2.6" />
          <circle cx="44" cy="49" r="3" fill="#EF4444" stroke={STROKE} strokeWidth="1.6" />
          <circle cx="76" cy="49" r="3" fill="#EF4444" stroke={STROKE} strokeWidth="1.6" />
          {/* Tiny legs & sneakers */}
          <rect x="49" y="94" width="8" height="10" rx="3.5" fill="#FED7AA" stroke={STROKE} strokeWidth="2.2" />
          <rect x="63" y="94" width="8" height="10" rx="3.5" fill="#FED7AA" stroke={STROKE} strokeWidth="2.2" />
          <ellipse cx="52" cy="105" rx="6" ry="3.2" fill="#EF4444" stroke={STROKE} strokeWidth="2" />
          <ellipse cx="68" cy="105" rx="6" ry="3.2" fill="#EF4444" stroke={STROKE} strokeWidth="2" />
          {/* Small child shirt & green overalls */}
          <path
            d="M44 74 C44 68 76 68 76 74 L78 96 H42 Z"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M45 78 H75 L77 96 H43 Z"
            fill="#22C55E"
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <line x1="51" y1="71" x2="51" y2="80" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <line x1="69" y1="71" x2="69" y2="80" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          {/* Child's round head */}
          <circle cx="60" cy="54" r="14.5" fill="#FED7AA" stroke={STROKE} strokeWidth="2.8" />
          <path
            d="M45.5 52 C46 41 52 38 60 38 C68 38 74 41 74.5 52 C69 47 64 46 56 47 C51 48 48 49 45.5 52 Z"
            fill="#78350F"
            stroke={STROKE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="55" cy="55" r="2.2" fill={STROKE} />
          <circle cx="65" cy="55" r="2.2" fill={STROKE} />
          <ellipse cx="50.5" cy="59" rx="2.8" ry="1.6" fill="#FDA4AF" />
          <ellipse cx="69.5" cy="59" rx="2.8" ry="1.6" fill="#FDA4AF" />
          <path d="M56.5 61.5 Q60 65 63.5 61.5" fill="none" stroke={STROKE} strokeWidth="2.1" strokeLinecap="round" />
          {/* Cute brown teddy bear hugged in front-right */}
          <g transform="translate(65, 67)">
            <circle cx="5" cy="5" r="4" fill="#B45309" stroke={STROKE} strokeWidth="2" />
            <circle cx="19" cy="5" r="4" fill="#B45309" stroke={STROKE} strokeWidth="2" />
            <ellipse cx="12" cy="23" rx="8.5" ry="9" fill="#B45309" stroke={STROKE} strokeWidth="2.2" />
            <circle cx="12" cy="11" r="8.5" fill="#D97706" stroke={STROKE} strokeWidth="2.2" />
            <ellipse cx="12" cy="13.5" rx="4" ry="3" fill="#FDE68A" />
            <circle cx="9.2" cy="9.5" r="1.3" fill={STROKE} />
            <circle cx="14.8" cy="9.5" r="1.3" fill={STROKE} />
            <circle cx="12" cy="12.5" r="1.5" fill="#451A03" />
          </g>
          {/* Child's little hugging arm wrapped around teddy bear */}
          <path d="M44 77 Q56 88 73 84" fill="none" stroke="#FED7AA" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M44 77 Q56 88 73 84" fill="none" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'l3-songarak': // 손가락 (검지 하나를 위로 편 손)
      return (
        <g>
          {/* Subtle emphasis rays near the raised index fingertip */}
          <line x1="36" y1="22" x2="29" y2="17" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="68" y1="22" x2="75" y2="17" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="52" y1="10" x2="52" y2="6" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
          {/* Wrist & light-blue shirt cuff */}
          <rect x="40" y="92" width="38" height="16" rx="6" fill="#38BDF8" stroke={STROKE} strokeWidth="3" />
          {/* Main palm + tall straight index finger pointing upward */}
          <path
            d="M44 94 V56 L44 22 C44 16 59 16 59 22 V52 H84 C89 52 92 56 92 61 V78 C92 89 83 95 72 95 H44 Z"
            fill="#FED7AA"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Fingernail on pointing index tip */}
          <path d="M48 25 C48 21 55 21 55 25 V28 H48 Z" fill="#FFF7ED" stroke="#D97706" strokeWidth="1.8" />
          {/* Three curled fingers on right side */}
          <rect x="59" y="50" width="11" height="18" rx="5.5" fill="#FDBA74" stroke={STROKE} strokeWidth="2.8" />
          <rect x="70" y="53" width="11" height="17" rx="5.5" fill="#FDBA74" stroke={STROKE} strokeWidth="2.8" />
          <rect x="81" y="57" width="10.5" height="15" rx="5" fill="#FDBA74" stroke={STROKE} strokeWidth="2.8" />
          {/* Thumb tucked across palm */}
          <path
            d="M36 74 C32 67 37 59 45 59 H60 C66 59 68 68 61 71 L47 74 C43 75 38 77 36 74 Z"
            fill="#FED7AA"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'l3-bal': // 발 (발가락 다섯 개가 보이는 맨발)
      return (
        <g>
          {/* Soft floor shadow */}
          <ellipse cx="60" cy="104" rx="30" ry="6" fill="#E2E8F0" />
          {/* Five clearly visible toes (big toe on left to pinky toe on right) */}
          <ellipse cx="37" cy="29" rx="8.5" ry="11" transform="rotate(-10 37 29)" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="52" cy="28" rx="6.2" ry="9" transform="rotate(-3 52 28)" fill="#FED7AA" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="64.5" cy="31" rx="5.6" ry="8.2" transform="rotate(4 64.5 31)" fill="#FED7AA" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="76" cy="36" rx="5.2" ry="7.4" transform="rotate(10 76 36)" fill="#FED7AA" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="86" cy="44" rx="4.8" ry="6.5" transform="rotate(16 86 44)" fill="#FED7AA" stroke={STROKE} strokeWidth="2.8" />
          {/* Tiny neat toenails on all 5 toes */}
          <ellipse cx="36" cy="24" rx="4.5" ry="3.2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.4" />
          <ellipse cx="52" cy="23.5" rx="3.2" ry="2.4" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.3" />
          <ellipse cx="65" cy="26.5" rx="2.8" ry="2.2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.3" />
          <ellipse cx="76.5" cy="32" rx="2.5" ry="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.3" />
          <ellipse cx="86.8" cy="40.5" rx="2.2" ry="1.8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.3" />
          {/* Bare foot body & rounded heel */}
          <path
            d="M32 45 C32 37 46 35 60 39 C75 43 89 48 88 58 C87 69 78 75 76 86 C75 96 67 102 56 102 C44 102 38 94 38 83 C38 71 32 58 32 45 Z"
            fill="#FED7AA"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Subtle arch & heel pad contour */}
          <path d="M44 54 Q60 51 74 58" fill="none" stroke="#FDBA74" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="57" cy="87" rx="11" ry="8" fill="#FDBA74" opacity="0.55" />
        </g>
      );

    case 'l3-gangaji': // 강아지 (늘어진 갈색 귀와 혀)
      return (
        <g>
          {/* Red puppy collar & yellow tag */}
          <path d="M38 89 Q60 97 82 89 L80 99 Q60 107 40 99 Z" fill="#EF4444" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="60" cy="102" r="5" fill="#FACC15" stroke={STROKE} strokeWidth="2.4" />
          {/* Droopy floppy brown ears */}
          <path
            d="M32 34 C16 36 11 58 15 76 C18 84 28 84 32 74 C35 66 36 48 36 38 Z"
            fill="#92400E"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M88 34 C104 36 109 58 105 76 C102 84 92 84 88 74 C85 66 84 48 84 38 Z"
            fill="#92400E"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Rounded golden-cream puppy head */}
          <path
            d="M32 38 C32 22 45 18 60 18 C75 18 88 22 88 38 C91 54 91 74 82 84 C75 91 45 91 38 84 C29 74 29 54 32 38 Z"
            fill="#FDE68A"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Cute brown spot around left eye */}
          <ellipse cx="44" cy="52" rx="12" ry="11" fill="#D97706" opacity="0.85" />
          {/* Soft white muzzle */}
          <ellipse cx="60" cy="70" rx="18" ry="13" fill="#FFFBEB" />
          {/* Bright eyes */}
          <circle cx="45" cy="52" r="4.5" fill={STROKE} />
          <circle cx="75" cy="52" r="4.5" fill={STROKE} />
          <circle cx="43.5" cy="50.5" r="1.5" fill="#FFFFFF" />
          <circle cx="73.5" cy="50.5" r="1.5" fill="#FFFFFF" />
          {/* Happy pink sticking-out tongue */}
          <path
            d="M53 74 C53 86 56 91 60 91 C64 91 67 86 67 74 Z"
            fill="#F472B6"
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <line x1="60" y1="75" x2="60" y2="85" stroke="#DB2777" strokeWidth="2" strokeLinecap="round" />
          {/* Puppy mouth & dark brown nose */}
          <path d="M49 71 Q54.5 77 60 72 Q65.5 77 71 71" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="60" cy="64" rx="7.5" ry="5.5" fill="#451A03" />
          <ellipse cx="58" cy="62.5" rx="2" ry="1.2" fill="#FFFFFF" opacity="0.65" />
        </g>
      );

    case 'l3-goyangi': // 고양이 (뾰족한 귀와 긴 수염)
      return (
        <g>
          {/* Pointy triangular cat ears */}
          <polygon points="24,52 24,18 50,34" fill="#F8FAFC" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <polygon points="29,44 29,26 44,35" fill="#FDA4AF" />
          <polygon points="96,52 96,18 70,34" fill="#F8FAFC" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <polygon points="91,44 91,26 76,35" fill="#FDA4AF" />
          {/* Rounded sleek cat head */}
          <ellipse cx="60" cy="64" rx="37" ry="32" fill="#F8FAFC" stroke={STROKE} strokeWidth="3.2" />
          {/* Forehead tabby stripes */}
          <path d="M52 34 L54 44 M60 32 L60 45 M68 34 L66 44" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
          {/* Rosy cheeks */}
          <ellipse cx="37" cy="69" rx="6" ry="3.8" fill="#FECDD3" />
          <ellipse cx="83" cy="69" rx="6" ry="3.8" fill="#FECDD3" />
          {/* Expressive cat eyes */}
          <ellipse cx="45" cy="58" rx="4.5" ry="5.5" fill={STROKE} />
          <ellipse cx="75" cy="58" rx="4.5" ry="5.5" fill={STROKE} />
          <circle cx="43.5" cy="56" r="1.7" fill="#FFFFFF" />
          <circle cx="73.5" cy="56" r="1.7" fill="#FFFFFF" />
          {/* Tiny pink triangle nose & cute cat mouth */}
          <polygon points="55,65 65,65 60,71" fill="#FB7185" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M51 76 Q55.5 81 60 75 Q64.5 81 69 76" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Long unmistakable whiskers on both sides */}
          <g stroke={STROKE} strokeWidth="2.8" strokeLinecap="round">
            <line x1="10" y1="60" x2="34" y2="64" />
            <line x1="8" y1="70" x2="33" y2="70" />
            <line x1="11" y1="80" x2="34" y2="76" />
            <line x1="110" y1="60" x2="86" y2="64" />
            <line x1="112" y1="70" x2="87" y2="70" />
            <line x1="109" y1="80" x2="86" y2="76" />
          </g>
        </g>
      );

    case 'l3-saja': // 사자 (둥근 갈기)
      return (
        <g>
          {/* Big round scalloped orange-brown mane */}
          {[
            [60, 21], [78, 25], [93, 37], [100, 55],
            [97, 74], [86, 90], [69, 98], [51, 98],
            [34, 90], [23, 74], [20, 55], [27, 37], [42, 25],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="13.5" fill="#EA580C" stroke={STROKE} strokeWidth="3" />
          ))}
          <circle cx="60" cy="60" r="37" fill="#EA580C" />
          {/* Small round golden ears tucked into mane */}
          <circle cx="37" cy="37" r="9" fill="#FACC15" stroke={STROKE} strokeWidth="2.8" />
          <circle cx="37" cy="37" r="4" fill="#FDBA74" />
          <circle cx="83" cy="37" r="9" fill="#FACC15" stroke={STROKE} strokeWidth="2.8" />
          <circle cx="83" cy="37" r="4" fill="#FDBA74" />
          {/* Warm golden lion face */}
          <circle cx="60" cy="61" r="28" fill="#FACC15" stroke={STROKE} strokeWidth="3.2" />
          {/* Soft cream muzzle */}
          <ellipse cx="60" cy="70" rx="14" ry="10.5" fill="#FEF9C3" />
          {/* Eyes */}
          <circle cx="48" cy="55" r="4.2" fill={STROKE} />
          <circle cx="72" cy="55" r="4.2" fill={STROKE} />
          <circle cx="46.8" cy="53.6" r="1.4" fill="#FFFFFF" />
          <circle cx="70.8" cy="53.6" r="1.4" fill="#FFFFFF" />
          {/* Rosy cheeks */}
          <circle cx="40" cy="65" r="4" fill="#FCA5A5" opacity="0.65" />
          <circle cx="80" cy="65" r="4" fill="#FCA5A5" opacity="0.65" />
          {/* Lion triangle nose & friendly smile */}
          <polygon points="53,64 67,64 60,71" fill="#78350F" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M52 75 Q56 79 60 74 Q64 79 68 75" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'l3-girin': // 기린 (긴 목과 얼룩무늬와 작은 뿔)
      return (
        <g>
          {/* Soft ground line */}
          <ellipse cx="64" cy="105" rx="34" ry="5.5" fill="#DCFCE7" />
          {/* Two little giraffe horns (ossicones) */}
          <line x1="45" y1="26" x2="42" y2="15" stroke="#B45309" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="41.5" cy="14" r="4" fill="#92400E" stroke={STROKE} strokeWidth="2.4" />
          <line x1="56" y1="26" x2="58" y2="15" stroke="#B45309" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="58.5" cy="14" r="4" fill="#92400E" stroke={STROKE} strokeWidth="2.4" />
          {/* Leaf-shaped ears */}
          <ellipse cx="64" cy="28" rx="8" ry="4" transform="rotate(-18 64 28)" fill="#FACC15" stroke={STROKE} strokeWidth="2.6" />
          {/* Short brown spiky mane along back of long neck */}
          <path
            d="M58 34 L65 38 L60 44 L67 48 L63 54 L70 59 L66 65 L73 70 L69 76"
            fill="none"
            stroke="#92400E"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Long legs & body & very long slender neck */}
          <path
            d="M56 96 V104 M84 96 V104"
            stroke="#92400E"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M42 36 L58 36 L70 76 C84 76 92 83 92 94 V103 H82 V95 H60 V103 H50 V84 L42 36 Z"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Little swishing tail */}
          <path d="M92 84 Q102 88 100 97" fill="none" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="98" r="3" fill="#78350F" />
          {/* Giraffe brown spots along neck and body */}
          <ellipse cx="52" cy="49" rx="4.5" ry="3.8" fill="#B45309" />
          <ellipse cx="59" cy="60" rx="5" ry="4.2" fill="#B45309" />
          <ellipse cx="55" cy="72" rx="5.2" ry="4.2" fill="#B45309" />
          <ellipse cx="69" cy="83" rx="6" ry="4.8" fill="#B45309" />
          <ellipse cx="82" cy="86" rx="4.8" ry="4.2" fill="#B45309" />
          {/* Giraffe head & soft muzzle */}
          <path
            d="M24 38 C24 31 32 25 46 25 C56 25 61 30 61 37 C61 44 53 47 41 47 C30 47 24 44 24 38 Z"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M24 38 C24 34 29 31 35 31 C36 37 36 42 35 46 C28 46 24 43 24 38 Z"
            fill="#FEF08A"
          />
          {/* Eye, nostril & gentle smile */}
          <circle cx="46" cy="34" r="3.4" fill={STROKE} />
          <circle cx="45" cy="32.8" r="1.2" fill="#FFFFFF" />
          <circle cx="30" cy="37" r="1.8" fill="#78350F" />
          <path d="M29 42 Q33 44.5 37 42" fill="none" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Small green leaf near mouth for scale */}
          <path d="M12 24 Q20 26 22 33 Q14 33 12 24 Z" fill="#22C55E" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      );

    case 'l3-penggwin': // 펭귄 (검은 몸에 흰 배와 노란 부리)
      return (
        <g>
          {/* Icy snow ground */}
          <ellipse cx="60" cy="103" rx="40" ry="8" fill="#E0F2FE" />
          {/* Two yellow-orange webbed feet */}
          <ellipse cx="44" cy="99" rx="12" ry="6" fill="#F59E0B" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="76" cy="99" rx="12" ry="6" fill="#F59E0B" stroke={STROKE} strokeWidth="2.8" />
          {/* Left & right black flipper wings */}
          <ellipse cx="22" cy="65" rx="9" ry="20" transform="rotate(22 22 65)" fill="#1E293B" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="98" cy="65" rx="9" ry="20" transform="rotate(-22 98 65)" fill="#1E293B" stroke={STROKE} strokeWidth="3" />
          {/* Plump black penguin body */}
          <path
            d="M28 64 C28 32 40 17 60 17 C80 17 92 32 92 64 C92 86 80 98 60 98 C40 98 28 86 28 64 Z"
            fill="#1E293B"
            stroke={STROKE}
            strokeWidth="3.2"
          />
          {/* Crisp white belly & heart-shaped face mask */}
          <path
            d="M38 68 C38 56 41 49 41 42 C41 33 47 29 53 31 C57 32 59 35 60 38 C61 35 63 32 67 31 C73 29 79 33 79 42 C79 49 82 56 82 68 C82 85 73 94 60 94 C47 94 38 85 38 68 Z"
            fill="#FFFFFF"
          />
          {/* Cute dark eyes */}
          <circle cx="48" cy="43" r="4" fill={STROKE} />
          <circle cx="72" cy="43" r="4" fill={STROKE} />
          <circle cx="46.8" cy="41.6" r="1.4" fill="#FFFFFF" />
          <circle cx="70.8" cy="41.6" r="1.4" fill="#FFFFFF" />
          {/* Rosy cheeks */}
          <ellipse cx="42" cy="51" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.8" />
          <ellipse cx="78" cy="51" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.8" />
          {/* Bright yellow diamond beak */}
          <polygon
            points="60,45 71,52 60,60 49,52"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <line x1="51" y1="52" x2="69" y2="52" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'l3-daramjwi': // 다람쥐 (등의 줄무늬와 큰 꼬리와 도토리)
      return (
        <g>
          {/* Soft ground shadow */}
          <ellipse cx="62" cy="103" rx="34" ry="5.5" fill="#FEF3C7" />
          {/* Huge fluffy curled squirrel tail on the right */}
          <path
            d="M72 88 C98 90 109 68 106 44 C103 24 89 15 76 22 C66 27 65 40 73 46 C79 50 85 45 86 38 C91 45 92 62 78 72 Z"
            fill="#D97706"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Warm cream inner tail stripe */}
          <path
            d="M84 80 C97 73 102 52 96 34 C93 26 86 24 80 27"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Rounded squirrel body */}
          <path
            d="M38 66 C38 52 50 48 64 52 C77 56 83 70 81 86 C79 96 70 100 56 100 C43 100 38 92 38 80 Z"
            fill="#D97706"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Cream belly */}
          <ellipse cx="47" cy="80" rx="9" ry="15" fill="#FEF3C7" />
          {/* Clear dark-brown & cream chipmunk/squirrel stripes down the back */}
          <path d="M62 55 C71 61 75 73 74 88" fill="none" stroke="#451A03" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M56 58 C64 64 68 75 67 89" fill="none" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M51 62 C58 68 61 77 60 89" fill="none" stroke="#451A03" strokeWidth="3.2" strokeLinecap="round" />
          {/* Back foot */}
          <ellipse cx="52" cy="99" rx="11" ry="4.5" fill="#B45309" stroke={STROKE} strokeWidth="2.8" />
          {/* Small perky ears */}
          <ellipse cx="42" cy="27" rx="5.5" ry="9" transform="rotate(-12 42 27)" fill="#B45309" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="56" cy="27" rx="5.5" ry="9" transform="rotate(14 56 27)" fill="#D97706" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="56" cy="28" rx="2.6" ry="4.8" transform="rotate(14 56 28)" fill="#FDE68A" />
          {/* Cute round head & chubby cheek */}
          <ellipse cx="47" cy="45" rx="20" ry="17" fill="#D97706" stroke={STROKE} strokeWidth="3.2" />
          <ellipse cx="38" cy="51" rx="8.5" ry="7" fill="#FDE68A" />
          {/* Eye, little nose & smile */}
          <circle cx="42" cy="42" r="3.8" fill={STROKE} />
          <circle cx="40.8" cy="40.6" r="1.4" fill="#FFFFFF" />
          <circle cx="28" cy="46" r="3" fill="#451A03" />
          {/* Acorn held in front paws */}
          <g>
            {/* Acorn nut */}
            <path
              d="M17 75 C17 85 22 91 27 92 C32 91 37 85 37 75 Z"
              fill="#F59E0B"
              stroke={STROKE}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Acorn cap & stem */}
            <path d="M27 65 L27 61" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
            <path
              d="M15 74 C15 67 20 65 27 65 C34 65 39 67 39 74 Z"
              fill="#78350F"
              stroke={STROKE}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </g>
          {/* Little front paws hugging the acorn */}
          <ellipse cx="37" cy="76" rx="6" ry="4" transform="rotate(-15 37 76)" fill="#B45309" stroke={STROKE} strokeWidth="2.4" />
        </g>
      );

    case 'l3-janggap': // 장갑 (따뜻한 겨울 털장갑 한 쌍)
      return (
        <g>
          {/* Back right mitten tilted slightly */}
          <g transform="rotate(14 78 62)">
            {/* Thumb */}
            <path
              d="M60 58 C50 56 46 64 52 71 L62 74 Z"
              fill="#DC2626"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Main mitten body */}
            <path
              d="M58 54 C58 32 70 24 82 24 C94 24 102 34 102 52 V80 H58 Z"
              fill="#EF4444"
              stroke={STROKE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Knitted cream cuff */}
            <rect x="55" y="78" width="50" height="16" rx="6" fill="#FEF3C7" stroke={STROKE} strokeWidth="3" />
            <line x1="67" y1="79" x2="67" y2="93" stroke="#D97706" strokeWidth="2.2" />
            <line x1="80" y1="79" x2="80" y2="93" stroke="#D97706" strokeWidth="2.2" />
            <line x1="93" y1="79" x2="93" y2="93" stroke="#D97706" strokeWidth="2.2" />
            {/* Cozy knit stripe */}
            <path d="M61 65 H99" stroke="#FDE047" strokeWidth="4.5" strokeLinecap="round" />
          </g>

          {/* Front left mitten tilted slightly */}
          <g transform="rotate(-12 42 62)">
            {/* Thumb */}
            <path
              d="M60 58 C70 56 74 64 68 71 L58 74 Z"
              fill="#DC2626"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Main mitten body */}
            <path
              d="M18 52 C18 34 26 24 38 24 C50 24 62 32 62 54 V80 H18 Z"
              fill="#F87171"
              stroke={STROKE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Cozy knit stripe & snowflake dot */}
            <path d="M21 65 H59" stroke="#FDE047" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="40" cy="46" r="5" fill="#FFFFFF" opacity="0.9" />
            {/* Knitted cream cuff */}
            <rect x="15" y="78" width="50" height="16" rx="6" fill="#FEF3C7" stroke={STROKE} strokeWidth="3" />
            <line x1="27" y1="79" x2="27" y2="93" stroke="#D97706" strokeWidth="2.2" />
            <line x1="40" y1="79" x2="40" y2="93" stroke="#D97706" strokeWidth="2.2" />
            <line x1="53" y1="79" x2="53" y2="93" stroke="#D97706" strokeWidth="2.2" />
          </g>
        </g>
      );

    case 'l3-beoseot': // 버섯 (빨간 갓에 흰 점무늬가 있는 우산 모양 버섯)
      return (
        <g>
          {/* Grass ground */}
          <ellipse cx="60" cy="100" rx="40" ry="9" fill="#BBF7D0" />
          {/* Plump cream mushroom stem */}
          <path
            d="M44 60 H76 L80 94 C80 100 72 103 60 103 C48 103 40 100 40 94 Z"
            fill="#FFFBEB"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Subtle underside gills shadow */}
          <ellipse cx="60" cy="62" rx="41" ry="10" fill="#FEF3C7" stroke={STROKE} strokeWidth="2.8" />
          {/* Bright red umbrella mushroom cap */}
          <path
            d="M16 62 C16 32 34 18 60 18 C86 18 104 32 104 62 Q60 54 16 62 Z"
            fill="#EF4444"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Crisp white polka dots on cap */}
          <circle cx="40" cy="37" r="7.5" fill="#FFFFFF" />
          <circle cx="63" cy="29" r="6.5" fill="#FFFFFF" />
          <circle cx="82" cy="42" r="7" fill="#FFFFFF" />
          <circle cx="30" cy="51" r="4.5" fill="#FFFFFF" />
          <circle cx="61" cy="48" r="5" fill="#FFFFFF" />
          {/* Little green grass blades at base */}
          <path d="M32 100 Q28 91 22 93" fill="none" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M88 100 Q92 91 98 93" fill="none" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'l3-robot': // 로봇 (안테나와 버튼이 있는 귀여운 로봇)
      return (
        <g>
          {/* Antenna */}
          <line x1="60" y1="26" x2="60" y2="15" stroke={STROKE} strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="60" cy="13" r="5.5" fill="#FACC15" stroke={STROKE} strokeWidth="2.6" />
          {/* Side ear bolts */}
          <rect x="24" y="37" width="8" height="14" rx="3" fill="#F59E0B" stroke={STROKE} strokeWidth="2.6" />
          <rect x="88" y="37" width="8" height="14" rx="3" fill="#F59E0B" stroke={STROKE} strokeWidth="2.6" />
          {/* Rounded square metal head */}
          <rect x="31" y="25" width="58" height="36" rx="11" fill="#38BDF8" stroke={STROKE} strokeWidth="3.2" />
          {/* Visor screen & bright yellow eyes */}
          <rect x="38" y="32" width="44" height="16" rx="6" fill="#0F172A" />
          <circle cx="49" cy="40" r="4.5" fill="#FACC15" />
          <circle cx="71" cy="40" r="4.5" fill="#FACC15" />
          {/* Friendly segmented smile */}
          <rect x="48" y="52" width="24" height="5" rx="2.5" fill="#E0F2FE" stroke={STROKE} strokeWidth="2" />
          {/* Neck */}
          <rect x="52" y="61" width="16" height="6" fill="#94A3B8" stroke={STROKE} strokeWidth="2.4" />
          {/* Arms & rounded claw hands */}
          <path d="M31 73 H18 V86" fill="none" stroke="#94A3B8" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 73 H18 V86" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="89" r="5.5" fill="#F59E0B" stroke={STROKE} strokeWidth="2.6" />
          <path d="M89 73 H102 V86" fill="none" stroke="#94A3B8" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M89 73 H102 V86" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="102" cy="89" r="5.5" fill="#F59E0B" stroke={STROKE} strokeWidth="2.6" />
          {/* Legs & sturdy robot feet */}
          <rect x="42" y="96" width="11" height="10" rx="3" fill="#64748B" stroke={STROKE} strokeWidth="2.6" />
          <rect x="67" y="96" width="11" height="10" rx="3" fill="#64748B" stroke={STROKE} strokeWidth="2.6" />
          {/* Rectangular robot chest body */}
          <rect x="33" y="66" width="54" height="32" rx="9" fill="#60A5FA" stroke={STROKE} strokeWidth="3.2" />
          {/* Chest control panel with 3 bright buttons */}
          <rect x="42" y="73" width="36" height="18" rx="5" fill="#E0F2FE" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="50" cy="82" r="3.8" fill="#EF4444" />
          <circle cx="60" cy="82" r="3.8" fill="#FACC15" />
          <circle cx="70" cy="82" r="3.8" fill="#22C55E" />
        </g>
      );

    // ===== LEVEL 2: 글자 조립하기 (31) =====
    case 'l2-sagwa': // 사과
      return (
        <g>
          <path d="M60 32 Q62 18 70 16" fill="none" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M62 28 Q78 14 86 24 Q74 34 62 28 Z" fill="#22C55E" stroke={STROKE} strokeWidth="2.5" />
          <path
            d="M60 34 C46 26 24 34 24 60 C24 85 42 100 54 98 C58 97 62 97 66 98 C78 100 96 85 96 60 C96 34 74 26 60 34 Z"
            fill="#EF4444"
            stroke={STROKE}
            strokeWidth="3.2"
          />
          <ellipse cx="42" cy="52" rx="6" ry="12" transform="rotate(-18 42 52)" fill="#FCA5A5" opacity="0.7" />
        </g>
      );

    case 'l2-nabi': // 나비
      return (
        <g>
          <ellipse cx="36" cy="46" rx="22" ry="19" fill="#FB923C" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="84" cy="46" rx="22" ry="19" fill="#FB923C" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="40" cy="76" rx="16" ry="15" fill="#FACC15" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="80" cy="76" rx="16" ry="15" fill="#FACC15" stroke={STROKE} strokeWidth="3" />
          <circle cx="34" cy="45" r="6" fill="#FEF08A" />
          <circle cx="86" cy="45" r="6" fill="#FEF08A" />
          <rect x="54" y="34" width="12" height="54" rx="6" fill="#334155" />
          <path d="M56 35 Q48 20 42 22" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <path d="M64 35 Q72 20 78 22" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'l2-ori': // 오리
      return (
        <g>
          <path d="M14 88 Q36 80 60 88 Q84 96 106 88 L106 104 L14 104 Z" fill="#BAE6FD" />
          <ellipse cx="58" cy="74" rx="30" ry="20" fill="#FACC15" stroke={STROKE} strokeWidth="3" />
          <circle cx="76" cy="44" r="19" fill="#FACC15" stroke={STROKE} strokeWidth="3" />
          <path d="M92 42 L108 46 L92 52 Z" fill="#F97316" stroke={STROKE} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="81" cy="41" r="3.4" fill={STROKE} />
          <path d="M40 72 Q56 64 68 74 Q54 84 40 72 Z" fill="#EAB308" stroke={STROKE} strokeWidth="2.4" />
        </g>
      );

    case 'l2-podo': // 포도
      return (
        <g>
          <path d="M60 16 L60 32" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M60 24 Q78 12 86 24 Q72 32 60 24 Z" fill="#22C55E" stroke={STROKE} strokeWidth="2.5" />
          {[
            [42, 42], [60, 42], [78, 42],
            [36, 58], [52, 58], [68, 58], [84, 58],
            [44, 74], [60, 74], [76, 74],
            [52, 89], [68, 89],
            [60, 100],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="10.5" fill="#9333EA" stroke={STROKE} strokeWidth="2.4" />
              <circle cx={cx - 3} cy={cy - 3} r="2.5" fill="#D8B4FE" />
            </g>
          ))}
        </g>
      );

    case 'l2-gorae': // 고래
      return (
        <g>
          <path d="M58 26 Q50 14 42 18 M58 26 Q66 14 74 18" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M22 68 C22 42 42 32 66 36 C82 38 90 50 92 64 L106 50 C108 60 104 70 96 74 L106 82 C96 86 88 82 84 76 C74 84 54 88 38 86 C26 84 22 76 22 68 Z"
            fill="#3B82F6"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M26 74 C38 72 56 74 68 82 C54 86 34 86 26 74 Z" fill="#DBEAFE" />
          <circle cx="40" cy="58" r="3.8" fill={STROKE} />
        </g>
      );

    case 'l2-dubu': // 두부
      return (
        <g>
          <ellipse cx="60" cy="86" rx="44" ry="15" fill="#D1FAE5" stroke="#059669" strokeWidth="2.8" />
          <polygon points="28,50 60,34 92,50 60,66" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="28,50 60,66 60,86 28,70" fill="#F1F5F9" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="92,50 60,66 60,86 92,70" fill="#E2E8F0" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="55" cy="48" r="3.5" fill="#22C55E" />
          <circle cx="65" cy="51" r="3" fill="#16A34A" />
        </g>
      );

    case 'l2-moja': // 모자
      return (
        <g>
          <path
            d="M24 72 C24 42 40 28 62 28 C84 28 96 44 96 72 Z"
            fill="#2563EB"
            stroke={STROKE}
            strokeWidth="3.2"
          />
          <path d="M22 72 Q68 64 108 76 Q76 88 22 78 Z" fill="#FACC15" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="62" cy="25" r="5" fill="#FACC15" stroke={STROKE} strokeWidth="2.5" />
          <circle cx="60" cy="50" r="8" fill="#FFFFFF" opacity="0.9" />
        </g>
      );

    case 'l2-banana': // 바나나
      return (
        <g>
          <path
            d="M26 78 C46 96 84 86 96 42 C98 34 94 28 88 26 C84 56 58 74 30 68 C24 67 22 74 26 78 Z"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M20 62 C40 80 76 70 88 30 C90 22 86 18 80 18 C76 46 50 60 24 54 C18 53 16 58 20 62 Z"
            fill="#FDE047"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="81" y="14" width="9" height="8" rx="3" fill="#78350F" />
        </g>
      );

    case 'l2-haneul': // 하늘
      return (
        <g>
          <rect x="10" y="14" width="100" height="92" rx="24" fill="#7DD3FC" />
          <circle cx="38" cy="40" r="14" fill="#FACC15" stroke="#F59E0B" strokeWidth="3" />
          <path
            d="M44 82 H90 C97 82 102 77 102 71 C102 65 97 60 91 60 C89 50 81 44 71 44 C62 44 55 49 52 57 C45 58 39 63 39 70 C39 77 41 82 44 82 Z"
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth="2.8"
          />
        </g>
      );

    case 'l2-gom': // 곰
      return (
        <g>
          <circle cx="31" cy="34" r="14" fill="#92400E" stroke={STROKE} strokeWidth="3" />
          <circle cx="31" cy="34" r="6.5" fill="#FDE68A" />
          <circle cx="89" cy="34" r="14" fill="#92400E" stroke={STROKE} strokeWidth="3" />
          <circle cx="89" cy="34" r="6.5" fill="#FDE68A" />
          <ellipse cx="60" cy="66" rx="36" ry="33" fill="#B45309" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="60" cy="76" rx="16" ry="13" fill="#FDE68A" />
          <circle cx="46" cy="58" r="4" fill={STROKE} />
          <circle cx="74" cy="58" r="4" fill={STROKE} />
          <ellipse cx="60" cy="70" rx="6" ry="4.5" fill="#451A03" />
          <path d="M53 79 Q60 85 67 79" fill="none" stroke="#451A03" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'l2-san': // 산
      return (
        <g>
          <rect x="10" y="14" width="100" height="92" rx="24" fill="#E0F2FE" />
          <circle cx="86" cy="34" r="10" fill="#FACC15" />
          <polygon points="14,96 48,36 82,96" fill="#22C55E" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="46,96 76,46 106,96" fill="#16A34A" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="48,36 39,52 48,48 57,52" fill="#FFFFFF" />
        </g>
      );

    case 'l2-byeol': // 별
      return (
        <g>
          <polygon
            points="60,16 73,43 103,47 81,68 86,98 60,84 34,98 39,68 17,47 47,43"
            fill="#FACC15"
            stroke="#B45309"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="56" r="3.2" fill="#78350F" />
          <circle cx="69" cy="56" r="3.2" fill="#78350F" />
          <path d="M54 66 Q60 71 66 66" fill="none" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'l2-dal': // 달
      return (
        <g>
          <rect x="10" y="14" width="100" height="92" rx="24" fill="#1E293B" />
          <path
            d="M72 30 C52 32 38 48 40 68 C42 86 58 96 76 92 C60 88 54 74 56 58 C58 45 64 36 72 30 Z"
            fill="#FDE047"
            stroke="#F59E0B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="82" cy="40" r="3" fill="#FEF08A" />
          <circle cx="32" cy="36" r="2.2" fill="#FEF08A" />
          <circle cx="88" cy="64" r="2.2" fill="#FEF08A" />
        </g>
      );

    case 'l2-gong': // 공
      return (
        <g>
          <circle cx="60" cy="60" r="40" fill="#FFFFFF" stroke={STROKE} strokeWidth="3.5" />
          <polygon points="60,44 74,54 69,70 51,70 46,54" fill="#1E293B" />
          <line x1="60" y1="44" x2="60" y2="21" stroke={STROKE} strokeWidth="2.8" />
          <line x1="74" y1="54" x2="96" y2="46" stroke={STROKE} strokeWidth="2.8" />
          <line x1="69" y1="70" x2="84" y2="90" stroke={STROKE} strokeWidth="2.8" />
          <line x1="51" y1="70" x2="36" y2="90" stroke={STROKE} strokeWidth="2.8" />
          <line x1="46" y1="54" x2="24" y2="46" stroke={STROKE} strokeWidth="2.8" />
        </g>
      );

    case 'l2-gicha': // 기차
      return (
        <g>
          {/* Railway track */}
          <line x1="10" y1="96" x2="110" y2="96" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          {/* Steam puffs */}
          <circle cx="74" cy="22" r="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.2" />
          <circle cx="62" cy="18" r="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="84" cy="28" r="5.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          {/* Chimney */}
          <rect x="78" y="34" width="12" height="18" rx="3" fill="#334155" stroke={STROKE} strokeWidth="2.6" />
          {/* Cab */}
          <rect x="20" y="36" width="32" height="44" rx="6" fill="#FACC15" stroke={STROKE} strokeWidth="3" />
          <rect x="16" y="32" width="40" height="7" rx="3.5" fill="#EF4444" stroke={STROKE} strokeWidth="2.6" />
          <rect x="27" y="45" width="18" height="15" rx="3" fill="#BAE6FD" stroke={STROKE} strokeWidth="2.4" />
          {/* Boiler */}
          <rect x="50" y="48" width="48" height="32" rx="8" fill="#2563EB" stroke={STROKE} strokeWidth="3" />
          <rect x="50" y="64" width="48" height="7" fill="#FACC15" />
          {/* Cowcatcher front */}
          <polygon points="96,80 108,86 96,86" fill="#EF4444" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          {/* Wheels */}
          <circle cx="34" cy="84" r="11" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="34" cy="84" r="4.5" fill="#FDE047" />
          <circle cx="64" cy="85" r="9.5" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="64" cy="85" r="4" fill="#FDE047" />
          <circle cx="88" cy="85" r="9.5" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="88" cy="85" r="4" fill="#FDE047" />
        </g>
      );

    case 'l2-geomi': // 거미
      return (
        <g>
          {/* Silk thread from top */}
          <line x1="60" y1="10" x2="60" y2="42" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="4 3" />
          {/* 4 Left legs */}
          <path d="M44 58 L24 44 L14 54" fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M42 64 L20 60 L12 72" fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M43 72 L22 76 L16 90" fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M48 78 L32 90 L28 102" fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* 4 Right legs */}
          <path d="M76 58 L96 44 L106 54" fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M78 64 L100 60 L108 72" fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M77 72 L98 76 L104 90" fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M72 78 L88 90 L92 102" fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Spider abdomen & head */}
          <circle cx="60" cy="54" r="16" fill="#6D28D9" stroke={STROKE} strokeWidth="3" />
          <circle cx="60" cy="74" r="19" fill="#4C1D95" stroke={STROKE} strokeWidth="3" />
          {/* Cute big eyes */}
          <circle cx="52" cy="72" r="5.5" fill="#FFFFFF" />
          <circle cx="68" cy="72" r="5.5" fill="#FFFFFF" />
          <circle cx="53" cy="72" r="2.6" fill="#0F172A" />
          <circle cx="67" cy="72" r="2.6" fill="#0F172A" />
          <path d="M55 82 Q60 86 65 82" fill="none" stroke="#E9D5FF" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'l2-hama': // 하마
      return (
        <g>
          {/* Small round hippo ears */}
          <circle cx="34" cy="30" r="10" fill="#8B5CF6" stroke={STROKE} strokeWidth="3" />
          <circle cx="34" cy="30" r="4.5" fill="#DDD6FE" />
          <circle cx="86" cy="30" r="10" fill="#8B5CF6" stroke={STROKE} strokeWidth="3" />
          <circle cx="86" cy="30" r="4.5" fill="#DDD6FE" />
          {/* Upper head */}
          <ellipse cx="60" cy="54" rx="34" ry="27" fill="#A78BFA" stroke={STROKE} strokeWidth="3" />
          {/* Eyes */}
          <circle cx="44" cy="48" r="4" fill={STROKE} />
          <circle cx="76" cy="48" r="4" fill={STROKE} />
          <circle cx="42.8" cy="46.6" r="1.3" fill="#FFFFFF" />
          <circle cx="74.8" cy="46.6" r="1.3" fill="#FFFFFF" />
          {/* Big rounded snout */}
          <rect x="20" y="56" width="80" height="42" rx="20" fill="#C4B5FD" stroke={STROKE} strokeWidth="3" />
          {/* Nostrils */}
          <ellipse cx="42" cy="70" rx="4.5" ry="6" fill="#5B21B6" />
          <ellipse cx="78" cy="70" rx="4.5" ry="6" fill="#5B21B6" />
          {/* Smile & two cute white hippo teeth */}
          <rect x="41" y="88" width="9" height="10" rx="2.5" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.4" />
          <rect x="70" y="88" width="9" height="10" rx="2.5" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.4" />
          <path d="M36 86 Q60 95 84 86" fill="none" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'l2-pija': // 피자
      return (
        <g>
          {/* Golden outer crust arc */}
          <path
            d="M18 38 Q60 14 102 38 L94 50 Q60 32 26 50 Z"
            fill="#D97706"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Melty yellow cheese slice */}
          <path
            d="M26 48 Q60 32 94 48 L60 104 Z"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Pepperoni slices */}
          <circle cx="52" cy="54" r="8" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="72" cy="58" r="7.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="58" cy="76" r="7.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          {/* Green toppings */}
          <ellipse cx="42" cy="64" rx="5" ry="3" transform="rotate(-25 42 64)" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          <ellipse cx="67" cy="72" rx="5" ry="3" transform="rotate(25 67 72)" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          <circle cx="60" cy="91" r="3" fill="#22C55E" />
        </g>
      );

    case 'l2-chima': // 치마
      return (
        <g>
          {/* Flared A-line skirt */}
          <path
            d="M36 32 H84 L100 94 Q80 100 60 96 Q40 100 20 94 Z"
            fill="#F472B6"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Skirt pleats */}
          <line x1="48" y1="36" x2="40" y2="95" stroke="#DB2777" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="60" y1="36" x2="60" y2="95" stroke="#DB2777" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="72" y1="36" x2="80" y2="95" stroke="#DB2777" strokeWidth="2.6" strokeLinecap="round" />
          {/* Waistband */}
          <rect x="34" y="22" width="52" height="13" rx="5" fill="#EC4899" stroke={STROKE} strokeWidth="3" />
          {/* Cute yellow ribbon bow */}
          <polygon points="60,28 48,22 48,34" fill="#FACC15" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="60,28 72,22 72,34" fill="#FACC15" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="60" cy="28" r="3.5" fill="#F59E0B" stroke={STROKE} strokeWidth="2" />
          {/* Bottom white trim */}
          <path d="M24 85 Q60 92 96 85" fill="none" stroke="#FDF2F8" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'l2-uyu': // 우유
      return (
        <g>
          {/* Top sealed fin */}
          <rect x="34" y="16" width="44" height="9" rx="3" fill="#38BDF8" stroke={STROKE} strokeWidth="2.8" />
          {/* Gabled roof front */}
          <polygon points="34,25 78,25 88,42 26,42" fill="#BAE6FD" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Front carton face */}
          <rect x="26" y="42" width="46" height="60" rx="4" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          {/* Right 3D side panel */}
          <polygon points="72,42 88,42 88,98 72,102" fill="#E0F2FE" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="78,25 88,42 72,42" fill="#7DD3FC" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          {/* Blue milk stripe */}
          <rect x="26" y="54" width="46" height="24" fill="#38BDF8" stroke={STROKE} strokeWidth="2.4" />
          {/* White milk drop emblem (no text) */}
          <path
            d="M49 58 C49 58 42 66 42 70 C42 74 45 76 49 76 C53 76 56 74 56 70 C56 66 49 58 49 58 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="2"
          />
        </g>
      );

    case 'l2-chaek': // 책
      return (
        <g>
          {/* Red hardcover backing */}
          <rect x="12" y="34" width="96" height="62" rx="6" fill="#EF4444" stroke={STROKE} strokeWidth="3" />
          {/* Red ribbon bookmark hanging from center spine */}
          <polygon points="56,92 64,92 64,108 60,103 56,108" fill="#FACC15" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Left arched white page */}
          <path
            d="M18 30 Q39 24 60 34 V90 Q39 82 18 88 Z"
            fill="#FFFFFF"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Right arched white page */}
          <path
            d="M102 30 Q81 24 60 34 V90 Q81 82 102 88 Z"
            fill="#F8FAFC"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Decorative page lines on left (no text) */}
          <line x1="27" y1="45" x2="50" y2="47" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="27" y1="56" x2="50" y2="58" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="27" y1="67" x2="46" y2="69" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" />
          {/* Tiny picture illustration on right page (sun & hill, no text) */}
          <rect x="68" y="42" width="26" height="22" rx="4" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="1.8" />
          <circle cx="86" cy="49" r="3.5" fill="#FACC15" />
          <path d="M69 63 Q77 52 85 60 Q90 56 93 63 Z" fill="#4ADE80" />
          <line x1="70" y1="73" x2="92" y2="71" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'l2-mun': // 문
      return (
        <g>
          {/* Welcome mat */}
          <polygon points="24,102 96,102 102,110 18,110" fill="#FB923C" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
          {/* Outer door frame */}
          <rect x="26" y="14" width="68" height="88" rx="6" fill="#92400E" stroke={STROKE} strokeWidth="3" />
          {/* Main warm wooden door */}
          <rect x="33" y="20" width="54" height="82" rx="3" fill="#F59E0B" stroke={STROKE} strokeWidth="2.8" />
          {/* Recessed upper & lower wood panels */}
          <rect x="41" y="28" width="38" height="26" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2.2" />
          <rect x="41" y="64" width="38" height="28" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2.2" />
          {/* Round gold doorknob */}
          <circle cx="78" cy="60" r="5.5" fill="#FEF08A" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="76.5" cy="58.5" r="1.5" fill="#FFFFFF" />
        </g>
      );

    case 'l2-nun': // 눈 (하늘에서 내리는 눈)
      return (
        <g>
          {/* Winter blue sky backdrop */}
          <rect x="8" y="12" width="104" height="96" rx="24" fill="#DBEAFE" />
          {/* Snow ground mound */}
          <path d="M8 88 Q60 76 112 88 V92 C112 101 103 108 92 108 H28 C17 108 8 101 8 92 Z" fill="#FFFFFF" />
          {/* Crisp 6-point snowflake top-left */}
          <g stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round">
            <line x1="30" y1="22" x2="30" y2="48" />
            <line x1="18.7" y1="28.5" x2="41.3" y2="41.5" />
            <line x1="41.3" y1="28.5" x2="18.7" y2="41.5" />
          </g>
          <circle cx="30" cy="35" r="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          {/* Falling white snow dots */}
          <circle cx="52" cy="24" r="3.2" fill="#FFFFFF" />
          <circle cx="94" cy="28" r="3.6" fill="#FFFFFF" />
          <circle cx="98" cy="50" r="2.8" fill="#FFFFFF" />
          <circle cx="22" cy="62" r="3" fill="#FFFFFF" />
          {/* Smiling little snowman on right-center */}
          <circle cx="68" cy="80" r="20" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.8" />
          <circle cx="68" cy="52" r="14" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.8" />
          {/* Red winter scarf */}
          <rect x="56" y="61" width="24" height="7" rx="3.5" fill="#EF4444" stroke={STROKE} strokeWidth="2.2" />
          <path d="M73 66 L78 78 L71 79 L68 67 Z" fill="#EF4444" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          {/* Snowman hat */}
          <rect x="57" y="36" width="22" height="4.5" rx="2" fill="#334155" />
          <rect x="61" y="25" width="14" height="12" rx="2.5" fill="#334155" stroke={STROKE} strokeWidth="2" />
          {/* Face & carrot nose */}
          <circle cx="63" cy="50" r="2" fill={STROKE} />
          <circle cx="73" cy="50" r="2" fill={STROKE} />
          <polygon points="68,52 78,54 68,56" fill="#F97316" />
          {/* Buttons */}
          <circle cx="68" cy="76" r="2.2" fill={STROKE} />
          <circle cx="68" cy="85" r="2.2" fill={STROKE} />
        </g>
      );

    case 'l2-bap': // 밥
      return (
        <g>
          {/* Rising warm steam curls */}
          <path d="M44 30 Q40 22 45 15" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M60 27 Q56 19 61 12" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M76 30 Q72 22 77 15" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          {/* Fluffy white steamed rice mound */}
          <path
            d="M22 64 C22 38 40 32 60 32 C80 32 98 38 98 64 Z"
            fill="#FFFFFF"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Soft rice grain texture arcs */}
          <path d="M44 46 Q48 43 52 46" fill="none" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M66 44 Q70 41 74 44" fill="none" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M54 54 Q58 51 62 54" fill="none" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M36 55 Q40 52 44 55" fill="none" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M75 54 Q79 51 83 54" fill="none" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
          {/* Bowl foot */}
          <rect x="44" y="92" width="32" height="10" rx="4" fill="#0284C7" stroke={STROKE} strokeWidth="2.8" />
          {/* Ceramic rice bowl */}
          <path
            d="M16 62 H104 C102 84 85 96 60 96 C35 96 18 84 16 62 Z"
            fill="#38BDF8"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Decorative bowl stripe */}
          <path d="M21 72 H99" stroke="#E0F2FE" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'l2-mul': // 물
      return (
        <g>
          {/* Clear glass cup body */}
          <polygon
            points="22,34 78,34 71,100 29,100"
            fill="#F0F9FF"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Bright wavy blue water inside cup */}
          <path
            d="M25 56 Q38 51 50 56 Q62 61 75 56 L71 98 H29 Z"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Glass highlight reflection */}
          <line x1="33" y1="42" x2="36" y2="90" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          {/* Top rim ellipse */}
          <ellipse cx="50" cy="34" rx="28" ry="5" fill="#E0F2FE" stroke={STROKE} strokeWidth="2.8" />
          {/* Glossy floating water droplet on right */}
          <path
            d="M94 26 C94 26 78 46 78 57 C78 66 85 73 94 73 C103 73 110 66 110 57 C110 46 94 26 94 26 Z"
            fill="#0EA5E9"
            stroke={STROKE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M87 56 C87 61 89 64 92 65" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'l2-gyul': // 귤
      return (
        <g>
          {/* Stem & green leaf */}
          <path d="M54 34 L54 22" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M55 29 Q72 15 82 25 Q68 36 55 29 Z" fill="#22C55E" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          {/* Plump tangerine body */}
          <ellipse cx="54" cy="64" rx="36" ry="31" fill="#F97316" stroke={STROKE} strokeWidth="3.2" />
          {/* Green calyx star at top */}
          <circle cx="54" cy="36" r="4.5" fill="#16A34A" stroke={STROKE} strokeWidth="2" />
          {/* Soft shine & citrus peel dimples */}
          <ellipse cx="36" cy="54" rx="5" ry="9" transform="rotate(-20 36 54)" fill="#FDBA74" opacity="0.7" />
          <circle cx="46" cy="76" r="1.8" fill="#C2410C" />
          <circle cx="56" cy="80" r="1.8" fill="#C2410C" />
          <circle cx="64" cy="72" r="1.8" fill="#C2410C" />
          {/* Peeled tangerine wedge in front-right */}
          <path
            d="M62 84 A24 24 0 0 0 106 82 L84 74 Z"
            fill="#FDBA74"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M66 83 A20 20 0 0 0 102 82 L84 76 Z"
            fill="#FB923C"
          />
          <line x1="84" y1="76" x2="77" y2="95" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
          <line x1="84" y1="76" x2="91" y2="95" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'l2-baem': // 뱀 (길고 구불구불한 초록 뱀)
      return (
        <g>
          {/* Soft ground shadow */}
          <ellipse cx="60" cy="102" rx="40" ry="7" fill="#DCFCE7" />
          {/* Coiled S-shaped green snake body (thick outline + bright fill) */}
          <path
            d="M94 94 C106 94 106 78 90 76 L34 74 C16 74 16 54 34 54 H74 C88 54 88 38 72 36 H46"
            fill="none"
            stroke={STROKE}
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M94 94 C106 94 106 78 90 76 L34 74 C16 74 16 54 34 54 H74 C88 54 88 38 72 36 H46"
            fill="none"
            stroke="#22C55E"
            strokeWidth="15.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Yellow-lime dorsal spots along the snake body */}
          <circle cx="62" cy="54" r="3.5" fill="#BEF264" />
          <circle cx="42" cy="54" r="3.5" fill="#BEF264" />
          <circle cx="44" cy="74" r="3.5" fill="#BEF264" />
          <circle cx="64" cy="75" r="3.5" fill="#BEF264" />
          <circle cx="84" cy="76" r="3.5" fill="#BEF264" />
          {/* Tapered tail tip */}
          <path d="M92 94 L106 98" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          {/* Tiny forked red tongue */}
          <path d="M22 38 L10 38 M13 38 L8 33 M13 38 L8 43" fill="none" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Friendly rounded snake head */}
          <ellipse cx="38" cy="36" rx="18" ry="14" fill="#4ADE80" stroke={STROKE} strokeWidth="3.2" />
          {/* Big bright eye & rosy cheek */}
          <circle cx="33" cy="33" r="4.8" fill="#FFFFFF" stroke={STROKE} strokeWidth="2" />
          <circle cx="32" cy="33" r="2.4" fill={STROKE} />
          <ellipse cx="42" cy="40" rx="3.5" ry="2.2" fill="#FCA5A5" opacity="0.8" />
        </g>
      );

    case 'l2-keop': // 컵 (손잡이가 있는 빈 머그컵 — '물'과 뚜렷이 구별)
      return (
        <g>
          {/* Soft table shadow */}
          <ellipse cx="55" cy="100" rx="34" ry="7" fill="#E2E8F0" />
          {/* Sturdy C-shaped handle on the right */}
          <path
            d="M80 44 H92 C102 44 106 52 106 62 C106 72 102 80 92 80 H80"
            fill="none"
            stroke={STROKE}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M80 44 H92 C102 44 106 52 106 62 C106 72 102 80 92 80 H80"
            fill="none"
            stroke="#FB923C"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Warm orange ceramic mug body */}
          <path
            d="M22 34 H84 V84 C84 93 74 98 53 98 C32 98 22 93 22 84 Z"
            fill="#FB923C"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Clean white decorative band on mug */}
          <rect x="23.5" y="55" width="59" height="16" fill="#FFF7ED" />
          <circle cx="53" cy="63" r="5" fill="#FACC15" stroke="#D97706" strokeWidth="1.8" />
          {/* Empty open top rim showing clean hollow interior (no liquid) */}
          <ellipse cx="53" cy="34" rx="31" ry="9" fill="#FFF7ED" stroke={STROKE} strokeWidth="3.2" />
          <ellipse cx="53" cy="35" rx="24" ry="5.5" fill="#FED7AA" />
        </g>
      );

    case 'l2-jip': // 집 (빨간 지붕과 굴뚝, 창문이 있는 따뜻한 집)
      return (
        <g>
          {/* Green lawn */}
          <ellipse cx="60" cy="103" rx="46" ry="7" fill="#BBF7D0" />
          {/* Brick chimney */}
          <rect x="76" y="20" width="14" height="24" rx="2.5" fill="#EA580C" stroke={STROKE} strokeWidth="2.8" />
          {/* House walls */}
          <rect x="24" y="52" width="72" height="50" rx="4" fill="#FEF3C7" stroke={STROKE} strokeWidth="3.2" />
          {/* Bright red triangular roof */}
          <polygon
            points="12,56 60,16 108,56"
            fill="#EF4444"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Cozy wooden door */}
          <path
            d="M35 102 V72 C35 66 41 62 47 62 C53 62 59 66 59 72 V102 Z"
            fill="#B45309"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="53" cy="84" r="2.8" fill="#FDE047" />
          {/* Bright blue window with cross panes */}
          <rect x="67" y="65" width="21" height="21" rx="3.5" fill="#7DD3FC" stroke={STROKE} strokeWidth="2.6" />
          <line x1="77.5" y1="65" x2="77.5" y2="86" stroke={STROKE} strokeWidth="2.2" />
          <line x1="67" y1="75.5" x2="88" y2="75.5" stroke={STROKE} strokeWidth="2.2" />
        </g>
      );

    case 'l2-ot': // 옷 (깔끔한 파란 반팔 티셔츠)
      return (
        <g>
          {/* Bright blue short-sleeve T-shirt body */}
          <path
            d="M42 22 C48 32 72 32 78 22 L106 36 L98 58 L84 52 V98 H36 V52 L22 58 L14 36 Z"
            fill="#38BDF8"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Yellow ribbed round neckline */}
          <path
            d="M42 22 C48 33 72 33 78 22 C74 37 46 37 42 22 Z"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Yellow sleeve & bottom hem stripes */}
          <line x1="17" y1="49" x2="25" y2="53" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />
          <line x1="103" y1="49" x2="95" y2="53" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />
          <line x1="38" y1="90" x2="82" y2="90" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          {/* Cheerful yellow star motif on chest */}
          <polygon
            points="60,46 63.5,54 72,54.8 65.5,60.5 67.5,69 60,64.5 52.5,69 54.5,60.5 48,54.8 56.5,54"
            fill="#FACC15"
            stroke={STROKE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'l2-bit': // 빗 (살이 또렷한 보라색 머리빗)
      return (
        <g transform="rotate(-32 60 60)">
          {/* Evenly spaced comb teeth */}
          {[22, 31, 40, 49, 58, 67, 76, 85, 94].map((x) => (
            <rect
              key={x}
              x={x}
              y="56"
              width="5"
              height="27"
              rx="2.5"
              fill="#E9D5FF"
              stroke={STROKE}
              strokeWidth="2.2"
            />
          ))}
          {/* Smooth rounded purple comb spine */}
          <rect
            x="14"
            y="38"
            width="92"
            height="21"
            rx="10"
            fill="#A855F7"
            stroke={STROKE}
            strokeWidth="3.2"
          />
          {/* Glossy highlight & decorative dots along spine */}
          <line x1="26" y1="45" x2="62" y2="45" stroke="#DDD6FE" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="88" cy="48.5" r="3.5" fill="#FDE047" />
          <circle cx="98" cy="48.5" r="2.5" fill="#FDE047" />
        </g>
      );

    case 'l3-gimbap': // 김밥
      return (
        <g>
          <ellipse cx="60" cy="98" rx="50" ry="10" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
          {[[38, 48, 25], [84, 50, 25], [60, 74, 27]].map(([x, y, r]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={r} fill="#14532D" stroke={STROKE} strokeWidth="3" />
              <circle cx={x} cy={y} r={r - 5} fill="#FFFFFF" />
              <rect x={x - 10} y={y - 11} width="9" height="10" rx="2.5" fill="#FACC15" />
              <rect x={x + 1} y={y - 11} width="9" height="10" rx="2.5" fill="#FB7185" />
              <rect x={x - 11} y={y + 1} width="10" height="9" rx="2.5" fill="#F97316" />
              <circle cx={x + 6} cy={y + 6} r="5.5" fill="#22C55E" />
            </g>
          ))}
        </g>
      );

    case 'l3-gimchi': // 김치
      return (
        <g>
          <path d="M22 68 C18 48 28 34 42 38 C44 24 62 20 68 32 C80 22 98 32 94 46 C106 52 102 64 98 70 Z" fill="#DC2626" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M34 68 C30 56 36 46 46 48 L52 68 Z" fill="#FECACA" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M56 68 L58 42 C66 36 74 42 72 50 L70 68 Z" fill="#FEE2E2" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M76 68 L82 50 C90 48 94 56 90 68 Z" fill="#FECACA" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M64 46 V62 M42 56 L45 65 M85 57 L83 65" stroke="#F87171" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 32 L58 37 M80 36 L88 40 M28 50 L33 45" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
          <rect x="42" y="94" width="36" height="9" rx="4" fill="#CBD5E1" stroke={STROKE} strokeWidth="2.8" />
          <path d="M12 66 H108 C106 86 88 97 60 97 C32 97 14 86 12 66 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M22 77 H98" stroke="#93C5FD" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'l3-ppang': // 빵
      return (
        <g>
          <ellipse cx="60" cy="100" rx="46" ry="7" fill="#FEF3C7" />
          <path d="M40 34 H88 C108 34 112 54 100 60 V92 C100 96 98 98 94 98 H34 Z" fill="#B45309" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M78 38 C90 40 92 54 84 60 V96 M94 40 C102 44 102 54 94 60 V96" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M30 34 H56 C78 34 80 54 68 60 V92 C68 96 66 98 62 98 H24 C20 98 18 96 18 92 V60 C6 54 8 34 30 34 Z" fill="#D97706" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M31 41 H55 C69 41 70 52 61 56 V88 C61 90 60 91 58 91 H28 C26 91 25 90 25 88 V56 C16 52 17 41 31 41 Z" fill="#FEF3C7" />
          <circle cx="35" cy="66" r="2.6" fill={STROKE} />
          <circle cx="51" cy="66" r="2.6" fill={STROKE} />
          <path d="M38 73 Q43 78 48 73" stroke={STROKE} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </g>
      );

    case 'l3-tteok': // 떡 (송편)
      return (
        <g>
          <ellipse cx="60" cy="86" rx="52" ry="16" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="60" cy="83" rx="40" ry="10" fill="#E0F2FE" />
          <path d="M32 62 C30 38 46 26 62 28 C80 28 92 42 88 62 C72 70 48 70 32 62 Z" fill="#BBF7D0" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M42 42 C50 34 70 33 79 42" fill="none" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 82 C10 60 24 50 38 51 C54 52 64 64 60 82 C46 90 26 90 12 82 Z" fill="#FBCFE8" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M21 65 C28 58 45 57 52 66" fill="none" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
          <path d="M60 84 C58 62 70 52 84 53 C100 54 110 66 107 84 C93 92 74 92 60 84 Z" fill="#FFFBEB" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M69 67 C76 60 92 59 99 68" fill="none" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'l3-dalgyal': // 달걀
      return (
        <g>
          <ellipse cx="60" cy="102" rx="48" ry="7" fill="#E2E8F0" />
          <path d="M44 20 C62 20 74 46 74 66 C74 86 61 100 44 100 C27 100 14 86 14 66 C14 46 26 20 44 20 Z" fill="#FCD9B0" stroke={STROKE} strokeWidth="3" />
          <path d="M28 48 C31 39 36 33 41 31" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="86" cy="74" rx="22" ry="15" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <circle cx="86" cy="70" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="2.4" />
          <circle cx="82" cy="66" r="3.4" fill="#FEF3C7" />
          <path d="M62 74 L70 81 L77 74 L86 82 L95 74 L102 81 L110 74 C111 90 101 101 86 101 C71 101 61 90 62 74 Z" fill="#FCD9B0" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
        </g>
      );

    case 'l3-gaemi': // 개미 (세 마디 몸, 다리 여섯 개, 더듬이)
      return (
        <g>
          <ellipse cx="60" cy="99" rx="48" ry="7" fill="#FEF3C7" />
          <g fill="none" stroke={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M54 70 L42 82 L34 97" />
            <path d="M60 72 L60 84 L57 98" />
            <path d="M66 70 L77 81 L82 97" />
            <path d="M50 66 L36 72 L22 96" />
            <path d="M58 72 L51 85 L47 98" />
            <path d="M68 68 L82 76 L94 95" />
            <path d="M87 38 C86 27 91 20 99 18" />
            <path d="M95 39 C97 30 103 26 111 27" />
          </g>
          <circle cx="99" cy="18" r="3.4" fill={STROKE} />
          <circle cx="111" cy="27" r="3.4" fill={STROKE} />
          <ellipse cx="29" cy="56" rx="21" ry="17" fill="#7C2D12" stroke={STROKE} strokeWidth="3.2" transform="rotate(-12 29 56)" />
          <path d="M18 48 C22 43 29 41 35 43" fill="none" stroke="#C2714F" strokeWidth="3.6" strokeLinecap="round" />
          <ellipse cx="60" cy="62" rx="14" ry="11.5" fill="#92400E" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="88" cy="54" r="18" fill="#7C2D12" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="93" cy="50" r="6.2" fill="#FFFFFF" />
          <circle cx="94.6" cy="50.6" r="3.4" fill={STROKE} />
          <path d="M91 62 Q96 65 101 60" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'l3-gwaja': // 과자 (접시에 담긴 초콜릿 쿠키)
      return (
        <g>
          <ellipse cx="60" cy="90" rx="53" ry="15" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="60" cy="87" rx="41" ry="9" fill="#E0F2FE" />
          <circle cx="60" cy="41" r="25" fill="#F0B35E" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="37" cy="66" r="25" fill="#E9A34A" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="83" cy="66" r="25" fill="#F5BE70" stroke={STROKE} strokeWidth="3.2" />
          <g fill="#5B2C0F">
            <ellipse cx="53" cy="29" rx="4.4" ry="3.6" transform="rotate(-20 53 29)" />
            <ellipse cx="69" cy="32" rx="4" ry="3.4" transform="rotate(24 69 32)" />
            <ellipse cx="60" cy="42" rx="4.2" ry="3.4" />
            <ellipse cx="27" cy="57" rx="4.2" ry="3.6" transform="rotate(-24 27 57)" />
            <ellipse cx="43" cy="59" rx="4.2" ry="3.4" transform="rotate(18 43 59)" />
            <ellipse cx="30" cy="74" rx="4" ry="3.4" transform="rotate(14 30 74)" />
            <ellipse cx="46" cy="77" rx="4.2" ry="3.4" transform="rotate(-16 46 77)" />
            <ellipse cx="77" cy="54" rx="4.2" ry="3.4" transform="rotate(-14 77 54)" />
            <ellipse cx="94" cy="60" rx="4.2" ry="3.6" transform="rotate(26 94 60)" />
            <ellipse cx="78" cy="72" rx="4.2" ry="3.4" transform="rotate(20 78 72)" />
            <ellipse cx="93" cy="77" rx="4" ry="3.4" transform="rotate(-20 93 77)" />
          </g>
        </g>
      );

    case 'l3-yeou': // 여우 (큰 세모 귀, 흰 볼, 뾰족한 주둥이)
      return (
        <g>
          <path d="M19 58 C14 40 15 22 21 12 C35 17 46 27 52 38 Z" fill="#F97316" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M101 58 C106 40 105 22 99 12 C85 17 74 27 68 38 Z" fill="#F97316" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M26 42 C23 33 24 26 26 21 C33 25 39 30 43 36 Z" fill="#451A03" />
          <path d="M94 42 C97 33 96 26 94 21 C87 25 81 30 77 36 Z" fill="#451A03" />
          <path
            d="M60 32 C80 30 97 40 105 60 C98 66 92 72 86 80 C78 91 68 104 60 104 C52 104 42 91 34 80 C28 72 22 66 15 60 C23 40 40 30 60 32 Z"
            fill="#F97316"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M18.5 60.5 C32 57 47 63 55 82 C57 88 58 92 60 92 C62 92 63 88 65 82 C73 63 88 57 101.5 60.5 C96 65.5 90 71 84.5 78.5 C77 89 67.5 102.2 60 102.2 C52.5 102.2 43 89 35.5 78.5 C30 71 24 65.5 18.5 60.5 Z" fill="#FFFFFF" />
          <circle cx="43" cy="60" r="4.8" fill={STROKE} />
          <circle cx="77" cy="60" r="4.8" fill={STROKE} />
          <circle cx="41.4" cy="58.3" r="1.6" fill="#FFFFFF" />
          <circle cx="75.4" cy="58.3" r="1.6" fill="#FFFFFF" />
          <ellipse cx="60" cy="96" rx="7.5" ry="6" fill={STROKE} />
          <ellipse cx="58" cy="94" rx="2.2" ry="1.4" fill="#FFFFFF" opacity="0.7" />
        </g>
      );

    case 'l3-kokkiri': // 코끼리 (넓은 귀와 길게 말린 코)
      return (
        <g>
          <path d="M42 30 C26 16 7 24 7 47 C7 68 20 82 38 76 Z" fill="#94A3B8" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M78 30 C94 16 113 24 113 47 C113 68 100 82 82 76 Z" fill="#94A3B8" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M36 37 C26 29 15 34 15 48 C15 60 23 69 34 67 Z" fill="#FBC4CF" />
          <path d="M84 37 C94 29 105 34 105 48 C105 60 97 69 86 67 Z" fill="#FBC4CF" />
          <path
            d="M60 16 C78 16 89 29 89 46 C89 58 83 67 74 71 C73 80 72 86 73 91 C74 96 80 97 83 92 L92 97 C87 110 68 112 61 101 C55 92 55 82 51 73 C39 70 31 60 31 46 C31 29 42 16 60 16 Z"
            fill="#A9B8CC"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <g fill="none" stroke="#7C8DA5" strokeWidth="2.8" strokeLinecap="round">
            <path d="M54 66 Q62 69 70 66" />
            <path d="M57 76 Q64 79 70 76" />
            <path d="M59 86 Q65 88 70 86" />
          </g>
          <path d="M43 68 C41 77 38 82 33 85 C41 88 49 84 51 74 Z" fill="#FFFBEB" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M81 67 C83 76 86 81 91 84 C83 87 75 83 73 73 Z" fill="#FFFBEB" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="46" cy="46" r="4.6" fill={STROKE} />
          <circle cx="74" cy="46" r="4.6" fill={STROKE} />
          <circle cx="44.5" cy="44.4" r="1.6" fill="#FFFFFF" />
          <circle cx="72.5" cy="44.4" r="1.6" fill="#FFFFFF" />
          <ellipse cx="40" cy="56" rx="5" ry="3.2" fill="#FDA4AF" opacity="0.8" />
          <ellipse cx="80" cy="56" rx="5" ry="3.2" fill="#FDA4AF" opacity="0.8" />
        </g>
      );

    case 'l3-tomato': // 토마토 (초록 별 모양 꼭지)
      return (
        <g>
          <ellipse cx="60" cy="105" rx="38" ry="6" fill="#E2E8F0" />
          <path
            d="M60 34 C72 24 108 28 108 64 C108 90 86 105 60 105 C34 105 12 90 12 64 C12 28 48 24 60 34 Z"
            fill="#EF4444"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M92 52 C100 72 90 90 72 97" fill="none" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          <path d="M24 62 C24 52 29 45 36 42" fill="none" stroke="#FECACA" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 32 C59 24 62 17 68 12" fill="none" stroke={STROKE} strokeWidth="10" strokeLinecap="round" />
          <path d="M60 32 C59 24 62 17 68 12" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M60 30 C68 24 80 24 88 30 C82 36 76 38 71 38 C75 43 77 49 76 56 C69 54 64 50 60 44 C56 50 51 54 44 56 C43 49 45 43 49 38 C44 38 38 36 32 30 C40 24 52 24 60 30 Z"
            fill="#22C55E"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'l3-dwaeji': // 돼지 (접힌 귀와 납작한 코)
      return (
        <g>
          <path d="M28 52 C16 42 14 24 22 14 C36 14 48 22 52 32 Z" fill="#F472B6" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M92 52 C104 42 106 24 98 14 C84 14 72 22 68 32 Z" fill="#F472B6" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <ellipse cx="60" cy="64" rx="46" ry="40" fill="#FBB6CE" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="38" cy="53" r="4.8" fill={STROKE} />
          <circle cx="82" cy="53" r="4.8" fill={STROKE} />
          <circle cx="36.4" cy="51.3" r="1.6" fill="#FFFFFF" />
          <circle cx="80.4" cy="51.3" r="1.6" fill="#FFFFFF" />
          <ellipse cx="28" cy="70" rx="7" ry="4.6" fill="#F472B6" opacity="0.7" />
          <ellipse cx="92" cy="70" rx="7" ry="4.6" fill="#F472B6" opacity="0.7" />
          <ellipse cx="60" cy="68" rx="19" ry="13.5" fill="#F472B6" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="53" cy="68" rx="3.4" ry="5.2" fill="#831843" />
          <ellipse cx="67" cy="68" rx="3.4" ry="5.2" fill="#831843" />
          <path d="M50 88 Q60 96 70 88" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'l3-wonsungi': // 원숭이 (옆으로 난 둥근 귀와 살구색 얼굴)
      return (
        <g>
          <circle cx="18" cy="58" r="14" fill="#92552B" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="102" cy="58" r="14" fill="#92552B" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="19" cy="58" r="7.5" fill="#FCD5B0" />
          <circle cx="101" cy="58" r="7.5" fill="#FCD5B0" />
          <path d="M52 20 C50 12 55 7 62 8 C60 11 62 13 68 12 C68 17 66 20 62 22 Z" fill="#92552B" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="60" cy="60" r="42" fill="#92552B" stroke={STROKE} strokeWidth="3.2" />
          <path d="M60 41 C66 32 87 34 87 52 C87 58 85 62 82 65 C90 70 92 76 90 82 C85 94 73 99 60 99 C47 99 35 94 30 82 C28 76 30 70 38 65 C35 62 33 58 33 52 C33 34 54 32 60 41 Z" fill="#FCD5B0" />
          <circle cx="47" cy="54" r="4.8" fill={STROKE} />
          <circle cx="73" cy="54" r="4.8" fill={STROKE} />
          <circle cx="45.4" cy="52.3" r="1.6" fill="#FFFFFF" />
          <circle cx="71.4" cy="52.3" r="1.6" fill="#FFFFFF" />
          <ellipse cx="56" cy="69" rx="2.2" ry="1.7" fill={STROKE} />
          <ellipse cx="64" cy="69" rx="2.2" ry="1.7" fill={STROKE} />
          <path d="M43 79 Q60 95 77 79" fill="none" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="38" cy="75" rx="5" ry="3.2" fill="#FDA4AF" opacity="0.8" />
          <ellipse cx="82" cy="75" rx="5" ry="3.2" fill="#FDA4AF" opacity="0.8" />
        </g>
      );

    case 'l3-chijeu': // 치즈 (구멍 난 세모 치즈)
      return (
        <g>
          <ellipse cx="60" cy="102" rx="50" ry="7" fill="#E2E8F0" />
          <path d="M10 60 L82 22 C98 26 108 38 110 54 Z" fill="#FDE68A" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M10 60 L110 54 L110 92 L10 100 Z" fill="#FACC15" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <g fill="#CA8A04">
            <circle cx="32" cy="79" r="9" />
            <circle cx="62" cy="70" r="6" />
            <circle cx="87" cy="78" r="10" />
            <circle cx="58" cy="89" r="5" />
            <ellipse cx="78" cy="40" rx="9" ry="5" transform="rotate(-14 78 40)" />
            <ellipse cx="48" cy="50" rx="6.5" ry="3.2" transform="rotate(-10 48 50)" />
          </g>
          <g fill="#A16207">
            <path d="M23 79 A9 9 0 0 1 41 79 A10.5 10.5 0 0 0 23 79 Z" />
            <path d="M77 78 A10 10 0 0 1 97 78 A11.5 11.5 0 0 0 77 78 Z" />
          </g>
        </g>
      );

    // ===== 바르게 쓰기 겹받침 문제에만 쓰는 그림 =====
    case 'sp-dak': // 닭
      return (
        <g>
          <ellipse cx="60" cy="106" rx="34" ry="6" fill="#DCFCE7" />
          <path d="M50 88 V102 M50 102 H42 M50 102 H57 M70 88 V102 M70 102 H62 M70 102 H77" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M84 62 C88 42 100 32 110 34 C106 42 112 44 108 52 C114 54 108 64 98 74 Z" fill="#92400E" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M24 30 C22 20 30 16 34 21 C35 11 46 12 45 21 C51 16 57 22 52 31 Z" fill="#EF4444" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M38 26 C52 26 56 36 57 48 C66 56 80 58 92 56 C102 76 86 94 60 94 C34 94 24 74 24 44 C24 34 28 26 38 26 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M52 64 C62 62 74 64 82 68 C78 80 58 82 52 64 Z" fill="#FED7AA" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M25 40 L10 46 L25 51 Z" fill="#FBBF24" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M26 53 C18 56 19 67 26 66 C32 65 32 57 30 53 Z" fill="#EF4444" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="38" cy="41" r="3.4" fill={STROKE} />
        </g>
      );

    case 'sp-heuk': // 흙
      return (
        <g>
          <path d="M8 98 C18 64 36 54 60 54 C84 54 102 64 112 98 C112 103 109 105 104 105 H16 C11 105 8 103 8 98 Z" fill="#92400E" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M22 98 C30 74 42 66 60 66" fill="none" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <circle cx="82" cy="78" r="3.4" fill="#D6A36B" />
          <circle cx="94" cy="93" r="4" fill="#D6A36B" />
          <circle cx="34" cy="92" r="3.4" fill="#D6A36B" />
          <circle cx="70" cy="95" r="3" fill="#D6A36B" />
          <ellipse cx="54" cy="83" rx="5" ry="7" fill="#FDE68A" stroke={STROKE} strokeWidth="2.4" transform="rotate(20 54 83)" />
          <path d="M60 56 V32" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 36 C44 38 36 28 36 18 C50 16 60 24 60 36 Z" fill="#4ADE80" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 36 C76 38 84 28 84 18 C70 16 60 24 60 36 Z" fill="#22C55E" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
        </g>
      );

    case 'sp-yeodeol': // 여덟 (사탕 8개)
      return (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const x = 32 + (i % 2) * 56;
            const y = 18 + Math.floor(i / 2) * 28;
            const color = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6', '#A855F7', '#F97316', '#EC4899', '#14B8A6'][i];
            return (
              <g key={i} stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round">
                <path d={`M${x - 10} ${y} L${x - 22} ${y - 8} V${y + 8} Z M${x + 10} ${y} L${x + 22} ${y - 8} V${y + 8} Z`} fill={color} />
                <circle cx={x} cy={y} r="11.5" fill={color} />
                <path d={`M${x - 5} ${y - 3} Q${x - 3} ${y - 6} ${x} ${y - 6}`} fill="none" stroke="#FFFFFF" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      );

    case 'sp-gap': // 값 (값이 적힌 사과)
      return (
        <g>
          <ellipse cx="46" cy="104" rx="32" ry="6" fill="#FEE2E2" />
          <path d="M46 34 C32 24 10 32 10 58 C10 82 28 102 38 102 C42 102 44 100 46 100 C48 100 50 102 54 102 C66 102 82 82 82 58 C82 32 60 24 46 34 Z" fill="#EF4444" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M46 34 C46 26 48 20 53 15" fill="none" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M52 24 C58 12 70 12 76 15 C72 26 62 30 52 24 Z" fill="#4ADE80" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M20 54 C21 46 26 41 31 40" fill="none" stroke="#FCA5A5" strokeWidth="5" strokeLinecap="round" />
          <path d="M44 74 L56 58 H110 C113 58 115 60 115 63 V85 C115 88 113 90 110 90 H56 Z" fill="#FEF9C3" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="58" cy="74" r="3.4" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.4" />
          <text x="88" y="80" textAnchor="middle" fontSize="17" fontWeight="700" fill={STROKE}>500원</text>
        </g>
      );

    case 'sp-ikda': // 읽다 (책을 읽다 잠든 아이)
      return (
        <g>
          <circle cx="32" cy="44" r="11" fill="#7C2D12" stroke={STROKE} strokeWidth="3" />
          <circle cx="82" cy="44" r="11" fill="#7C2D12" stroke={STROKE} strokeWidth="3" />
          <circle cx="57" cy="48" r="28" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
          <path d="M29 46 C29 26 42 18 57 18 C72 18 85 26 85 46 C74 42 68 36 64 30 C56 38 42 42 29 46 Z" fill="#7C2D12" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M40 54 Q45 58 50 54 M64 54 Q69 58 74 54" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="57" cy="65" rx="3.4" ry="4" fill="#F87171" stroke={STROKE} strokeWidth="2" />
          <circle cx="39" cy="62" r="4" fill="#FDA4AF" />
          <circle cx="75" cy="62" r="4" fill="#FDA4AF" />
          <path d="M10 72 C28 68 46 72 57 80 C68 72 86 68 104 72 V102 C86 98 68 100 57 107 C46 100 28 98 10 102 Z" fill="#3B82F6" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M57 80 V107" stroke={STROKE} strokeWidth="3" />
          <path d="M20 81 C30 80 40 82 47 86 M20 90 C30 89 40 91 47 95 M94 81 C84 80 74 82 67 86 M94 90 C84 89 74 91 67 95" fill="none" stroke="#DBEAFE" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 22 H100 L90 33 H100 M104 8 H112 L104 16 H112" fill="none" stroke="#6366F1" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    // ===== 4단계 받침 찾기에만 쓰는 그림 (소리와 글자가 다른 받침) =====
    case 'l4-kkot': // 꽃 (분홍 꽃잎 다섯 장)
      return (
        <g>
          <ellipse cx="60" cy="110" rx="26" ry="5" fill="#DCFCE7" />
          <path d="M60 62 C62 80 61 94 60 109" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <path d="M61 96 C64 80 78 74 92 76 C90 90 78 99 61 96 Z" fill="#4ADE80" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 102 C54 90 42 86 30 89 C34 101 46 107 60 102 Z" fill="#22C55E" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <path key={deg} d="M60 44 C44 36 44 12 60 9 C76 12 76 36 60 44 Z" fill="#F9A8D4" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" transform={`rotate(${deg} 60 44)`} />
          ))}
          <circle cx="60" cy="44" r="11.5" fill="#FACC15" stroke={STROKE} strokeWidth="3" />
          <path d="M55 43 h0.1 M62 40 h0.1 M61 48 h0.1" stroke="#B45309" strokeWidth="3.4" strokeLinecap="round" />
        </g>
      );

    case 'l4-ip': // 잎 (가지에 달린 커다란 초록 잎 한 장)
      return (
        <g>
          <path d="M8 104 C22 100 32 94 40 84" fill="none" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
          <path d="M36 88 C18 58 40 18 106 12 C110 72 78 106 36 88 Z" fill="#4ADE80" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M36 88 C52 98 92 88 106 12 C96 44 70 70 36 88 Z" fill="#22C55E" />
          <path d="M36 88 C18 58 40 18 106 12 C110 72 78 106 36 88 Z" fill="none" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M37 87 C58 68 78 46 94 26" fill="none" stroke="#166534" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M53 72 L50 52 M53 72 L72 76 M68 57 L66 38 M68 57 L87 59" fill="none" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'l4-sup': // 숲 (빽빽하게 모인 나무들과 오솔길)
      return (
        <g>
          <path d="M4 92 C30 82 90 82 116 92 V108 C116 111 114 112 112 112 H8 C6 112 4 111 4 108 Z" fill="#BBF7D0" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          {[[24, 22], [60, 12], [96, 22]].map(([x, y]) => (
            <g key={x} stroke={STROKE} strokeWidth="3" strokeLinejoin="round">
              <path d={`M${x - 4} ${y + 52} H${x + 4} V${y + 70} H${x - 4} Z`} fill="#A16207" />
              <path d={`M${x} ${y} L${x + 19} ${y + 32} H${x + 11} L${x + 23} ${y + 56} H${x - 23} L${x - 11} ${y + 32} H${x - 19} Z`} fill="#15803D" />
            </g>
          ))}
          {[[42, 42], [79, 42]].map(([x, y]) => (
            <g key={x} stroke={STROKE} strokeWidth="3" strokeLinejoin="round">
              <path d={`M${x - 4} ${y + 32} H${x + 4} V${y + 54} H${x - 4} Z`} fill="#A16207" />
              <circle cx={x} cy={y + 18} r="19" fill="#4ADE80" />
            </g>
          ))}
          {[[14, 62], [106, 62]].map(([x, y]) => (
            <g key={x} stroke={STROKE} strokeWidth="3" strokeLinejoin="round">
              <path d={`M${x - 3.5} ${y + 24} H${x + 3.5} V${y + 42} H${x - 3.5} Z`} fill="#A16207" />
              <circle cx={x} cy={y + 14} r="12.5" fill="#22C55E" />
            </g>
          ))}
          <path d="M56 111 C54 104 66 102 60 95 H65 C74 102 66 105 72 111 Z" fill="#FDE68A" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    case 'l4-bueok': // 부엌 (가스레인지 위 냄비, 싱크대, 찬장)
      return (
        <g>
          <rect x="6" y="8" width="108" height="104" rx="10" fill="#FEF9C3" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <rect x="12" y="14" width="42" height="26" rx="3" fill="#FDBA74" stroke={STROKE} strokeWidth="2.8" />
          <path d="M33 14 V40 M28 30 V34 M38 30 V34" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M72 14 H98 L104 34 H66 Z" fill="#CBD5E1" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M20 68 V57 C20 49 34 49 34 57" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" />
          <path d="M20 68 V57 C20 49 34 49 34 57" fill="none" stroke="#CBD5E1" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M34 63 V67" stroke="#38BDF8" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M72 52 H98 V66 C98 69 96 70 94 70 H76 C74 70 72 69 72 66 Z" fill="#EF4444" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M66 57 H72 M98 57 H104 M70 52 H100 M85 52 V47" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
          <path d="M6 72 H114 V102 C114 108 110 112 104 112 H16 C10 112 6 108 6 102 Z" fill="#7DD3FC" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <rect x="6" y="70" width="108" height="8" fill="#F8FAFC" stroke={STROKE} strokeWidth="2.8" />
          <path d="M34 78 V112 M60 78 V112" stroke={STROKE} strokeWidth="2.6" />
          <path d="M28 90 V97 M40 90 V97" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          <rect x="68" y="90" width="38" height="16" rx="3" fill="#1E293B" stroke={STROKE} strokeWidth="2.4" />
          <path d="M71 84 h0.1 M80 84 h0.1 M94 84 h0.1 M103 84 h0.1" stroke={STROKE} strokeWidth="4.4" strokeLinecap="round" />
          <path d="M74 101 H100" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'l4-sot': // 솥 (검은 가마솥과 장작불)
      return (
        <g>
          <path d="M46 26 C40 20 50 15 45 8 M61 24 C55 18 65 12 60 5 M76 26 C70 20 80 15 75 8" fill="none" stroke="#94A3B8" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M60 112 C36 112 34 96 42 84 C46 92 50 90 52 80 C58 86 62 84 66 78 C70 90 76 90 80 84 C88 98 82 112 60 112 Z" fill="#F97316" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 109 C48 109 48 100 53 94 C56 99 60 98 62 91 C70 98 72 109 60 109 Z" fill="#FDE047" />
          <path d="M14 50 H106 C106 78 88 92 60 92 C32 92 14 78 14 50 Z" fill="#475569" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M24 62 C28 74 36 81 46 84" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 50 C22 36 40 32 60 32 C80 32 98 36 102 50 Z" fill="#64748B" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <rect x="8" y="47" width="104" height="9" rx="4.5" fill="#334155" stroke={STROKE} strokeWidth="2.4" />
          <path d="M52 32 V29 C52 25 68 25 68 29 V32 Z" fill="#334155" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M16 108 L42 102 M104 108 L78 102" stroke={STROKE} strokeWidth="11" strokeLinecap="round" />
          <path d="M16 108 L42 102 M104 108 L78 102" stroke="#A16207" strokeWidth="6" strokeLinecap="round" />
        </g>
      );

    case 'l4-bat': // 밭 (이랑마다 줄지어 심은 배추)
      return (
        <g>
          <rect x="6" y="10" width="108" height="100" rx="14" fill="#BAE6FD" />
          <circle cx="94" cy="26" r="9" fill="#FACC15" stroke={STROKE} strokeWidth="2.6" />
          <path d="M6 48 C24 32 44 34 58 44 C74 32 98 34 114 48 V60 H6 Z" fill="#86EFAC" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M6 54 H114 V96 C114 104 108 110 100 110 H20 C12 110 6 104 6 96 Z" fill="#92400E" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M8 71 H112 M7 90 H113" stroke="#B45309" strokeWidth="5" />
          {[[24, 62], [48, 62], [72, 62], [96, 62], [24, 81], [48, 81], [72, 81], [96, 81], [24, 101], [48, 101], [72, 101], [96, 101]].map(([x, y]) => (
            <g key={`${x}-${y}`} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round">
              <path d={`M${x} ${y + 5} C${x - 13} ${y + 5} ${x - 12} ${y - 8} ${x - 7} ${y - 8} C${x - 3} ${y - 12} ${x + 3} ${y - 12} ${x + 7} ${y - 8} C${x + 12} ${y - 8} ${x + 13} ${y + 5} ${x} ${y + 5} Z`} fill="#4ADE80" />
              <path d={`M${x} ${y + 4} C${x - 5} ${y} ${x - 4} ${y - 5} ${x} ${y - 6} C${x + 4} ${y - 5} ${x + 5} ${y} ${x} ${y + 4} Z`} fill="#D9F99D" strokeWidth="1.6" />
            </g>
          ))}
        </g>
      );

    case 'l4-sutgarak': // 숟가락
      return (
        <g transform="rotate(38 60 60)">
          <path d="M56 50 H64 L67 112 C67 119 53 119 53 112 Z" fill="#CBD5E1" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 -4 C78 -4 84 14 82 28 C80 44 70 54 60 54 C50 54 40 44 38 28 C36 14 42 -4 60 -4 Z" fill="#E2E8F0" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 4 C71 4 75 16 74 27 C72 38 66 46 60 46 C54 46 48 38 46 27 C45 16 49 4 60 4 Z" fill="#CBD5E1" />
          <path d="M52 12 C49 17 49 23 50 28" fill="none" stroke="#FFFFFF" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M60 66 V104" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'l4-jeotso': // 젖소 (얼룩무늬 몸과 분홍 젖)
      return (
        <g>
          <ellipse cx="62" cy="108" rx="46" ry="6" fill="#DCFCE7" />
          <path d="M104 50 C114 56 112 72 108 82" fill="none" stroke={STROKE} strokeWidth="3.4" strokeLinecap="round" />
          <path d="M108 80 C103 84 104 92 109 94 C113 90 113 84 108 80 Z" fill="#1E293B" stroke={STROKE} strokeWidth="2" />
          <path d="M44 80 H55 V104 H44 Z M89 80 H100 V104 H89 Z" fill="#E2E8F0" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M62 78 H86 C88 90 82 94 80 94 V98 M68 94 V98 C62 94 60 88 62 78" fill="#F9A8D4" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M66 93 H82 V98 H77 V94 H71 V98 H66 Z" fill="#F9A8D4" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <path d="M34 48 C40 40 96 38 104 48 C110 60 108 78 102 84 C86 88 52 88 42 84 C34 78 30 60 34 48 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 42 C74 40 82 44 78 54 C74 62 60 62 58 54 C56 48 56 44 60 42 Z M94 44 C104 46 108 56 107 68 C100 72 92 66 92 58 C92 52 90 48 94 44 Z M64 85 C62 76 72 70 80 74 C86 78 84 84 82 86 Z" fill="#1E293B" />
          <path d="M38 84 H49 V106 H38 Z M82 84 H93 V106 H82 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M38 100 H49 V106 H38 Z M82 100 H93 V106 H82 Z" fill="#475569" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M18 24 C14 20 13 14 16 11 C19 16 23 19 27 20 Z M44 24 C48 20 49 14 46 11 C43 16 39 19 35 20 Z" fill="#FDE68A" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M17 32 C8 26 3 30 3 35 C6 41 13 41 18 38 Z M45 32 C54 26 59 30 59 35 C56 41 49 41 44 38 Z" fill="#1E293B" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M31 18 C44 18 48 28 46 40 C45 48 44 52 44 56 H18 C18 52 17 48 16 40 C14 28 18 18 31 18 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M33 19 C44 19 47 28 45 40 C38 42 32 34 33 19 Z" fill="#1E293B" />
          <ellipse cx="31" cy="58" rx="17" ry="11.5" fill="#F9A8D4" stroke={STROKE} strokeWidth="3" />
          <path d="M25 56 V59 M37 56 V59" stroke={STROKE} strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="24" cy="38" r="3.4" fill={STROKE} />
          <circle cx="39" cy="37" r="4.6" fill="#FFFFFF" />
          <circle cx="39" cy="38" r="3.2" fill={STROKE} />
        </g>
      );

    // ===== 헷갈리는 말(2학년)에만 쓰는 그림 =====
    case 'cf-quiz': // 수수께끼 (물음표가 있는 말풍선과 전구)
      return (
        <g>
          <path d="M20 14 H86 C95 14 101 20 101 29 V63 C101 72 95 78 86 78 H56 L36 98 V78 H20 C11 78 5 72 5 63 V29 C5 20 11 14 20 14 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M39 37 C39 21 66 21 66 37 C66 47 53 46 53 57" fill="none" stroke="#7C3AED" strokeWidth="8" strokeLinecap="round" />
          <circle cx="53" cy="68.5" r="4.8" fill="#7C3AED" />
          <path d="M91 66 C104 66 112 75 112 85 C112 94 105 97 103 104 H79 C77 97 70 94 70 85 C70 75 78 66 91 66 Z" fill="#FDE047" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M80 104 H102 V110 C102 114 98 116 91 116 C84 116 80 114 80 110 Z" fill="#CBD5E1" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M85 103 V90 L91 95 L97 90 V103" fill="none" stroke="#D97706" strokeWidth="2.8" strokeLinejoin="round" />
        </g>
      );

    case 'cf-puzzle': // 퍼즐 조각 네 개 중 하나가 떨어져 있어요
      return (
        <g stroke={STROKE} strokeWidth="3" strokeLinejoin="round">
          <path d="M10 14 H54 V28 C46 24 40 30 40 36 C40 42 46 48 54 44 V58 H40 C44 66 38 72 32 72 C26 72 20 66 24 58 H10 Z" fill="#60A5FA" />
          <path d="M10 58 H24 C20 66 26 72 32 72 C38 72 44 66 40 58 H54 V72 C62 68 68 74 68 80 C68 86 62 92 54 88 V102 H10 Z" fill="#FACC15" />
          <path d="M54 58 H98 V102 H54 V88 C62 92 68 86 68 80 C68 74 62 68 54 72 Z" fill="#4ADE80" />
          <path d="M68 6 H112 V50 H98 C102 42 96 36 90 36 C84 36 78 42 82 50 H68 V36 C60 40 54 34 54 28 C54 22 60 16 68 20 Z" fill="#F87171" transform="rotate(12 90 28)" />
        </g>
      );

    case 'cf-letter': // 편지 (우표와 하트가 붙은 봉투)
      return (
        <g>
          <ellipse cx="60" cy="104" rx="44" ry="5" fill="#E2E8F0" />
          <rect x="8" y="24" width="104" height="74" rx="8" fill="#FFFBEB" stroke={STROKE} strokeWidth="3" />
          <path d="M10 94 L46 60 M110 94 L74 60" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
          <path d="M9 29 L54 67 C58 70 62 70 66 67 L111 29 C110 26 108 24 104 24 H16 C12 24 10 26 9 29 Z" fill="#FDE68A" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 80 C46 71 46 57 54 57 C58 57 60 60 60 63 C60 60 62 57 66 57 C74 57 74 71 60 80 Z" fill="#F43F5E" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
        </g>
      );

    case 'cf-cold': // 감기 (이불 덮고 물수건 올린 아이)
      return (
        <g>
          <rect x="6" y="30" width="108" height="62" rx="18" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <circle cx="60" cy="50" r="30" fill="#FED7AA" stroke={STROKE} strokeWidth="3" />
          <path d="M30 50 C28 28 44 17 60 17 C76 17 92 28 90 50 C84 44 80 40 78 35 H42 C40 40 36 44 30 50 Z" fill="#44403C" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <rect x="37" y="27" width="46" height="15" rx="5" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
          <path d="M43 53 Q48 57 53 53 M67 53 Q72 57 77 53 M55 67 Q60 63 65 67" fill="none" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="43" cy="62" rx="6" ry="4" fill="#F87171" />
          <ellipse cx="77" cy="62" rx="6" ry="4" fill="#F87171" />
          <path d="M8 84 C24 74 40 82 60 77 C80 82 96 74 112 84 V106 C112 111 109 114 104 114 H16 C11 114 8 111 8 106 Z" fill="#60A5FA" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="32" cy="97" r="4.4" fill="#DBEAFE" />
          <circle cx="60" cy="95" r="4.4" fill="#DBEAFE" />
          <circle cx="88" cy="97" r="4.4" fill="#DBEAFE" />
        </g>
      );

    case 'cf-shoe': // 운동화 (끈이 길게 풀린 신발)
      return (
        <g>
          <ellipse cx="60" cy="104" rx="50" ry="5" fill="#E2E8F0" />
          <path d="M14 34 C24 40 38 40 48 32 L70 56 C84 62 104 62 108 78 V88 H12 C8 70 10 50 14 34 Z" fill="#38BDF8" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M84 61 C98 64 107 68 108 80 H88 C82 76 80 68 84 61 Z" fill="#E0F2FE" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M10 82 H110 V92 C110 97 107 100 102 100 H18 C13 100 10 97 10 92 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M42 48 L56 42 M50 56 L64 50 M59 64 L73 58" stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 36 C58 14 78 10 82 22 C85 32 70 34 72 22 C74 10 96 8 104 20 M48 36 C36 22 28 10 14 16 C4 20 8 30 16 26" fill="none" stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    default:
      return (
        <g>
          <circle cx="60" cy="60" r="40" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="3" />
          <text x="60" y="72" textAnchor="middle" fontSize="42" fill="#1E293B">
            {wordId}
          </text>
        </g>
      );
  }
}

export function WordIllustration({ wordId, label, className = 'h-20 w-20' }: WordIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={`${label} 그림`}
      className={`shrink-0 select-none ${className}`}
    >
      {renderIllustration(wordId)}
    </svg>
  );
}
