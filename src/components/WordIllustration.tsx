import React from 'react';

interface WordIllustrationProps {
  wordId: string;
  label: string;
  className?: string;
}

const STROKE = '#334155';

function renderIllustration(wordId: string): React.ReactNode {
  switch (wordId) {
    // ===== LEVEL 3: 낱말 퀴즈 (20) =====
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

    // ===== LEVEL 2: 글자 조립하기 (26) =====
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
