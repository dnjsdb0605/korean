import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Printer, Shuffle } from 'lucide-react';
import { ReadingPuzzle } from '../data/hangulData';
import {
  Grade2Item,
  Grade2Kind,
  Grade2Set,
  buildGrade2Items,
  buildReadingItems,
} from '../data/grade2Sheet';
import { playPopSound, unlockAudio } from '../utils/audio';
import { OppositeIllustration } from './OppositeIllustration';
import { WordIllustration } from './WordIllustration';

interface SheetProps {
  isAudioMuted: boolean;
  onGoBack: () => void;
}

const ITEMS_PER_PAGE = 8;
const TEXTS_PER_PAGE = 2;

const KIND_NAME: Record<Grade2Kind, string> = {
  spelling: '바르게 쓰기',
  opposite: '반대말',
  counter: '세는 말',
  honorific: '높임말',
  punctuation: '문장 부호',
  time: '어제와 내일',
};

const SET_GUIDE: Record<Grade2Set, string> = {
  mix: '알맞은 것을 골라 빈칸에 써요',
  spelling: '바르게 쓴 말을 골라 빈칸에 써요',
  opposite: '반대말을 골라 빈칸에 써요',
  counter: '세는 말을 골라 빈칸에 써요',
  honorific: '높임말을 골라 빈칸에 써요',
  punctuation: '알맞은 문장 부호를 골라 빈칸에 써요',
  time: '때에 어울리는 말을 골라 빈칸에 써요',
};

const SETS: { id: Grade2Set; label: string }[] = [
  { id: 'mix', label: '섞어서' },
  ...(Object.keys(KIND_NAME) as Grade2Kind[]).map((id) => ({ id, label: KIND_NAME[id] })),
];

const MARK_NAME: Record<string, string> = { '.': '마침표', '?': '물음표', '!': '느낌표' };

function chunk<T>(items: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size));
}

/* ----- 두 학습지가 함께 쓰는 틀 ----- */

function Segments<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          aria-pressed={value === opt.id}
          onClick={() => onChange(opt.id)}
          className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
            value === opt.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function SheetFrame({
  title,
  summary,
  guide,
  pageCount,
  renderPage,
  onGoBack,
  onShuffle,
  onSound,
  children,
}: {
  title: string;
  /** '8문제'처럼 고른 양 */
  summary: string;
  /** 종이 맨 위에 찍히는 안내 */
  guide: string;
  pageCount: number;
  renderPage: (pageIndex: number, isAnswerKey: boolean) => React.ReactNode;
  onGoBack: () => void;
  onShuffle: () => void;
  onSound: () => void;
  children: React.ReactNode;
}) {
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const sheets = Array.from({ length: pageCount * (showAnswerKey ? 2 : 1) }, (_, i) => ({
    page: i % pageCount,
    isAnswerKey: i >= pageCount,
  }));

  return (
    <div className="print-root flex h-[100dvh] w-full flex-col overflow-hidden zone zone-tool">
      <header className="no-print shrink-0">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          <button type="button" onClick={onGoBack} className="pill" aria-label="이전 화면으로 돌아가기">
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">뒤로</span>
          </button>
          <div className="min-w-0 flex-1 text-center">
            <h1 className="font-display text-lg leading-tight whitespace-nowrap sm:text-2xl md:text-3xl">{title}</h1>
            <p className="text-xs font-medium text-slate-600 tabular-nums sm:text-sm">
              {summary} · A4 {pageCount}쪽{showAnswerKey ? ` + 정답 ${pageCount}쪽` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onSound();
              window.print();
            }}
            className="flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-lg text-white btn-tactile-blue whitespace-nowrap sm:px-5 sm:text-xl"
          >
            <Printer className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>인쇄하기</span>
          </button>
        </div>
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-2 px-3 pb-3 sm:justify-center sm:px-6">
          {children}
          <button
            type="button"
            onClick={() => {
              onSound();
              onShuffle();
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-sm font-bold text-slate-700 whitespace-nowrap hover:bg-slate-50"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>새로 섞기</span>
          </button>
          <button
            type="button"
            aria-pressed={showAnswerKey}
            onClick={() => {
              onSound();
              setShowAnswerKey((prev) => !prev);
            }}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold whitespace-nowrap ${
              showAnswerKey ? 'bg-blue-700 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>정답지도 함께</span>
          </button>
        </div>
      </header>

      <main className="print-scroll-area min-h-0 flex-1 overflow-y-auto px-3 pt-1 pb-6 sm:px-6">
        <div className="mx-auto flex w-full max-w-[820px] flex-col gap-5 print:max-w-none print:gap-0">
          {sheets.map(({ page, isAnswerKey }) => (
            <section
              key={`${page}-${isAnswerKey}`}
              className="a4"
              aria-label={`${title} ${isAnswerKey ? '정답 ' : ''}${page + 1}쪽`}
            >
              <div className="a4-in">
                <div className="a4-head">
                  <span>{guide}</span>
                  {isAnswerKey ? <b className="a4-answer">정답</b> : <span className="a4-name">이름: __________</span>}
                </div>
                {renderPage(page, isAnswerKey)}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

/* ----- 2학년 놀이 문제 ----- */

function Grade2Row({ item, number, isAnswerKey }: { item: Grade2Item; number: number; isAnswerKey: boolean }) {
  const [before, after] = item.sentence.split('___');
  // 빈칸 너비로 답을 짐작하지 못하게 가장 긴 보기에 맞춰요
  const longest = Math.max(...item.choices.map((choice) => choice.length));

  return (
    <li className="g2-row">
      <span className="g2-num">{number}</span>
      {item.oppositeId ? (
        <span className="g2-pics">
          <OppositeIllustration id={item.oppositeId} side="left" className="g2-pic" />
          <OppositeIllustration id={item.oppositeId} side="right" className="g2-pic" />
        </span>
      ) : (
        <WordIllustration wordId={item.wordId ?? ''} label="" className="g2-pic" />
      )}
      <div className="g2-body">
        <p className="g2-sentence">
          {before.trim() && <span>{before.trim()}</span>}
          <span className="g2-blank" style={{ '--n': longest } as React.CSSProperties}>
            {isAnswerKey && <b className="a4-answer">{item.answer}</b>}
          </span>
          {after.trim() && <span>{after.trim()}</span>}
        </p>
        <p className="g2-choices">
          <span className="g2-kind">{KIND_NAME[item.kind]}</span>
          {item.choices.map((choice) => (
            <span key={choice} className="g2-choice">
              {MARK_NAME[choice] ? (
                <>
                  {MARK_NAME[choice]} <b className="g2-mark">{choice}</b>
                </>
              ) : (
                choice
              )}
            </span>
          ))}
        </p>
      </div>
    </li>
  );
}

export function Grade2SheetPrint({ isAudioMuted, onGoBack }: SheetProps) {
  const [set, setSet] = useState<Grade2Set>('mix');
  const [count, setCount] = useState(8);
  const [items, setItems] = useState(() => buildGrade2Items('mix', 8));
  const pages = chunk(items, ITEMS_PER_PAGE);

  const sound = () => {
    unlockAudio();
    playPopSound(isAudioMuted);
  };
  // 놀이 하나만 고르면 문제가 10~15개라서 한 쪽(8문제)만 만들어요
  const update = (nextSet: Grade2Set, nextCount: number) => {
    const fitCount = nextSet === 'mix' ? nextCount : ITEMS_PER_PAGE;
    setSet(nextSet);
    setCount(fitCount);
    setItems(buildGrade2Items(nextSet, fitCount));
  };

  return (
    <SheetFrame
      title="2학년 문제 학습지"
      summary={`${items.length}문제`}
      guide={`2학년 · ${SET_GUIDE[set]}`}
      pageCount={pages.length}
      onGoBack={onGoBack}
      onShuffle={() => update(set, count)}
      onSound={sound}
      renderPage={(page, isAnswerKey) => (
        <ol className="g2-list">
          {pages[page].map((item, i) => (
            <Grade2Row key={item.id} item={item} number={page * ITEMS_PER_PAGE + i + 1} isAnswerKey={isAnswerKey} />
          ))}
        </ol>
      )}
    >
      <Segments
        label="놀이 고르기"
        options={SETS}
        value={set}
        onChange={(next) => {
          sound();
          update(next, count);
        }}
      />
      {set === 'mix' && (
        <Segments
          label="문제 수 고르기"
          options={[8, 16, 24].map((n) => ({ id: n, label: `${n}문제` }))}
          value={count}
          onChange={(next) => {
            sound();
            update(set, next);
          }}
        />
      )}
    </SheetFrame>
  );
}

/* ----- 짧은 글 읽기 ----- */

type AnswerStyle = 'pick' | 'write';

function ReadingBlock({
  puzzle,
  number,
  answerStyle,
  isAnswerKey,
}: {
  puzzle: ReadingPuzzle;
  number: number;
  answerStyle: AnswerStyle;
  isAnswerKey: boolean;
}) {
  return (
    <li className="rd-block">
      <div className="rd-text">
        <span className="g2-num">{number}</span>
        <WordIllustration wordId={puzzle.wordId} label="" className="rd-pic" />
        <div>
          {puzzle.sentences.map((sentence, i) => (
            <p key={sentence}>
              <span className={isAnswerKey && i === puzzle.clue ? 'rd-clue' : ''}>{sentence}</span>
            </p>
          ))}
        </div>
      </div>
      <p className="rd-question">{puzzle.question}</p>
      {answerStyle === 'pick' ? (
        <div className="rd-choices">
          {puzzle.choices.map((choice) => (
            <span key={choice} className={isAnswerKey && choice === puzzle.answer ? 'rd-choice rd-right' : 'rd-choice'}>
              {choice}
            </span>
          ))}
        </div>
      ) : (
        <div className="rd-line">{isAnswerKey && <b className="a4-answer">{puzzle.answer}</b>}</div>
      )}
    </li>
  );
}

export function ReadingSheetPrint({ isAudioMuted, onGoBack }: SheetProps) {
  const [count, setCount] = useState(2);
  const [answerStyle, setAnswerStyle] = useState<AnswerStyle>('pick');
  const [puzzles, setPuzzles] = useState(() => buildReadingItems(2));
  const pages = chunk(puzzles, TEXTS_PER_PAGE);

  const sound = () => {
    unlockAudio();
    playPopSound(isAudioMuted);
  };

  return (
    <SheetFrame
      title="짧은 글 학습지"
      summary={`글 ${puzzles.length}편`}
      guide={`2학년 · 글을 읽고 ${answerStyle === 'pick' ? '알맞은 답에 ○\u2060표 해요' : '물음에 답을 써요'}`}
      pageCount={pages.length}
      onGoBack={onGoBack}
      onShuffle={() => setPuzzles(buildReadingItems(count))}
      onSound={sound}
      renderPage={(page, isAnswerKey) => (
        <ol className="rd-list">
          {pages[page].map((puzzle, i) => (
            <ReadingBlock
              key={puzzle.id}
              puzzle={puzzle}
              number={page * TEXTS_PER_PAGE + i + 1}
              answerStyle={answerStyle}
              isAnswerKey={isAnswerKey}
            />
          ))}
        </ol>
      )}
    >
      <Segments<AnswerStyle>
        label="답하는 방법 고르기"
        options={[
          { id: 'pick', label: '보기에서 고르기' },
          { id: 'write', label: '답 쓰기' },
        ]}
        value={answerStyle}
        onChange={(next) => {
          sound();
          setAnswerStyle(next);
        }}
      />
      <Segments
        label="글 수 고르기"
        options={[2, 4, 10, 20].map((n) => ({ id: n, label: `${n}편` }))}
        value={count}
        onChange={(next) => {
          sound();
          setCount(next);
          setPuzzles(buildReadingItems(next));
        }}
      />
    </SheetFrame>
  );
}
