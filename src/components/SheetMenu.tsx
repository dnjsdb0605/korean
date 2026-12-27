import { BookOpen, ClipboardList, FileText, PenLine, Printer } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { QuizStage } from '../data/quizSheet';
import { playPopSound, unlockAudio } from '../utils/audio';
import { PlayHeader } from './PlayHeader';
import { GameArt, StageArt } from './PlaygroundArt';
import { CardScope } from './WordCardPrint';
import { WorksheetCategory } from './WorksheetPrint';

export type SheetTarget =
  | { kind: 'quiz'; stage: QuizStage }
  | { kind: 'grade2' }
  | { kind: 'reading' }
  | { kind: 'worksheet'; category: WorksheetCategory }
  | { kind: 'cards'; scope: CardScope };

interface SheetMenuProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  firstStage: QuizStage | null;
  onGoBack: () => void;
  onOpen: (target: SheetTarget) => void;
}

interface StageSheetButton {
  label: string;
  icon: LucideIcon;
  primary?: boolean;
  target: SheetTarget;
}

interface StageCardConfig {
  stage: QuizStage;
  title: string;
  buttons: StageSheetButton[];
}

const STAGE_CARDS: StageCardConfig[] = [
  {
    stage: 1,
    title: '1단계 따라 쓰기',
    buttons: [
      {
        label: '첫 자음 문제',
        icon: ClipboardList,
        primary: true,
        target: { kind: 'quiz', stage: 1 },
      },
      {
        label: '자음 따라 쓰기',
        icon: PenLine,
        target: { kind: 'worksheet', category: 'consonants' },
      },
      {
        label: '모음 따라 쓰기',
        icon: PenLine,
        target: { kind: 'worksheet', category: 'vowels' },
      },
    ],
  },
  {
    stage: 2,
    title: '2단계 글자 조립하기',
    buttons: [
      {
        label: '빠진 글자 문제',
        icon: ClipboardList,
        primary: true,
        target: { kind: 'quiz', stage: 2 },
      },
      {
        label: '낱말 따라 쓰기',
        icon: FileText,
        target: { kind: 'worksheet', category: 'level2' },
      },
      {
        label: '낱말 카드',
        icon: Printer,
        target: { kind: 'cards', scope: 'level2' },
      },
    ],
  },
  {
    stage: 3,
    title: '3단계 낱말 퀴즈',
    buttons: [
      {
        label: '알맞은 낱말 문제',
        icon: ClipboardList,
        primary: true,
        target: { kind: 'quiz', stage: 3 },
      },
      {
        label: '낱말 따라 쓰기',
        icon: FileText,
        target: { kind: 'worksheet', category: 'level3' },
      },
      {
        label: '낱말 카드',
        icon: Printer,
        target: { kind: 'cards', scope: 'level3' },
      },
    ],
  },
  {
    stage: 4,
    title: '4단계 받침 찾기',
    buttons: [
      {
        label: '받침 문제',
        icon: ClipboardList,
        primary: true,
        target: { kind: 'quiz', stage: 4 },
      },
      {
        label: '문장 따라 쓰기',
        icon: FileText,
        target: { kind: 'worksheet', category: 'sentences' },
      },
    ],
  },
];

/** 2학년 놀이 문제를 종이로 푸는 학습지 */
const GRADE2_BUTTONS: StageSheetButton[] = [
  { label: '2학년 놀이 문제', icon: ClipboardList, primary: true, target: { kind: 'grade2' } },
  { label: '짧은 글 읽기', icon: BookOpen, primary: true, target: { kind: 'reading' } },
];

export function SheetMenu({
  isAudioMuted,
  onToggleMute,
  firstStage,
  onGoBack,
  onOpen,
}: SheetMenuProps) {
  const orderedCards = firstStage
    ? [
        ...STAGE_CARDS.filter((card) => card.stage === firstStage),
        ...STAGE_CARDS.filter((card) => card.stage !== firstStage),
      ]
    : STAGE_CARDS;

  const handleOpen = (target: SheetTarget) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    onOpen(target);
  };

  const renderButton = (btn: StageSheetButton) => {
    const Icon = btn.icon;
    return (
      <button
        key={btn.label}
        type="button"
        onClick={() => handleOpen(btn.target)}
        className={`flex min-h-[52px] w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-base font-bold transition-colors cursor-pointer sm:text-lg ${
          btn.primary
            ? 'bg-blue-600 text-white hover:bg-blue-700 btn-tactile-blue'
            : 'bg-slate-100 text-slate-800 hover:bg-slate-200 card-tactile btn-tactile-slate'
        }`}
      >
        <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{btn.label}</span>
      </button>
    );
  };

  return (
    <div className="zone zone-tool flex h-[100dvh] w-full flex-col overflow-hidden">
      <PlayHeader
        title="단계별 학습지"
        onHome={onGoBack}
        backLabel={firstStage !== null ? '뒤로' : '처음으로'}
        isAudioMuted={isAudioMuted}
        onToggleMute={onToggleMute}
      />

      <main className="min-h-0 flex-1 overflow-y-auto px-4 pt-1 pb-8 sm:px-6">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {orderedCards.map((card) => {
            const isHighlighted = firstStage === card.stage;
            return (
              <section
                key={card.stage}
                className={`flex flex-col gap-4 rounded-3xl bg-white p-5 sm:p-6 ${
                  isHighlighted ? 'border-2 border-blue-500' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-2xl leading-tight text-slate-900 sm:text-[26px]">
                    {card.title}
                  </h2>
                  <StageArt
                    level={card.stage}
                    className="h-16 w-auto shrink-0"
                  />
                </div>

                <div className="flex flex-col gap-2.5">
                  {card.buttons.map(renderButton)}
                </div>
              </section>
            );
          })}

          <section className="flex flex-col gap-4 rounded-3xl bg-white p-5 sm:col-span-2 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl leading-tight text-slate-900 sm:text-[26px]">2학년 놀이</h2>
              <GameArt name="reading" className="h-16 w-auto shrink-0" />
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4">{GRADE2_BUTTONS.map(renderButton)}</div>
          </section>
        </div>
      </main>
    </div>
  );
}
