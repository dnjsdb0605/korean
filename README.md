# 한글 놀이터

초등학교 1·2학년이 소리를 듣고, 따라 쓰고, 글자를 조립하며 한글을 익히는 무료 웹 앱이에요.
https://dnjsdb0605.github.io/korean/ · s.1you.kr/한글 · 만든 사람 1you (https://www.1you.kr/)

## 브랜치
- `main`: Google AI Studio와 동기화하는 작업 브랜치예요. 여기에 올려도 공개 사이트는 바뀌지 않아요.
- `live`: 공개 브랜치예요. 검수를 통과한 커밋만 올리고, 올라가면 GitHub Actions가 Pages에 배포해요.

## 업그레이드 규칙 (Neon이 꼭 지켜요)
1. **채워 나가기.** 있는 낱말·자모·놀이·별·진도는 지우거나 바꾸지 않고 더하기만 해요.
2. 요청한 범위의 파일만 고쳐요.
   - 자모 더하기: `src/data/hangulData.ts`의 `HANGUL_WORDS`(1단계 한 줄, `hintText`는 '치약의 ㅊ'처럼)와 `JAMO_STROKE_DATA`(획순대로, 좌표 0~1, 예시 낱말 `sampleWord`의 첫 글자에 그 자모가 들어 있게).
   - 낱말 더하기: `hangulData.ts`(2단계는 `ASSEMBLY_CONFIGS`도: 빈칸 1개, 보기 4개는 서로 다르고 정답 포함)와 `src/components/WordIllustration.tsx`의 전용 SVG 그림 `case '<id>'`. 3단계 `jamo`는 낱말 전체를 자모로 나눈 것.
   - 끝말잇기 더하기: `hangulData.ts`의 `WORD_TRAINS`. 보기 3장 중 앞 낱말의 끝 글자로 시작하는 그림은 하나뿐이어야 해요. 다르게 부르는 이름(강아지=개)도 살펴요. 두음 법칙으로 바꿔 잇지 않아요.
   - 글자 더하기 문제는 `src/data/blend.ts`의 `BLEND_PUZZLES`에 있어요. 틀린 보기는 자음·모음·받침 가운데 한 군데만 달라야 하고, 그림 낱말은 답으로 시작하거나(모음 문제) 답과 똑같아야 해요(받침 문제).
   - 4단계 받침 더하기: `hangulData.ts`의 `BATCHIM_PUZZLES`. 소리와 쓰는 글자가 다른 받침(숲 → 숩)은 `sound`와 `sameSound`를 같이 쓰고, 보기에 소리가 같은 받침을 딱 하나 넣어요. 그러면 '글자 모양 보기' 버튼이 저절로 나와요. 여기에만 나오는 낱말은 `level: 4`, id는 `l4-`로 시작해요. 한 판은 쉬운 3문제 + 소리가 다른 2문제예요.
   - 흉내 내는 말 더하기: 보기는 다른 문제의 답에서 아무거나 뽑혀요. 그래서 새 말은 다른 모든 문장에 넣어도 답이 되지 않아야 해요('둥실둥실'은 나비에도 어울려서 뺐어요).
   - 마음을 나타내는 말 더하기: `src/data/feeling.ts`의 `FEELING_PUZZLES`. 한 일에 함께 어울릴 수 있는 마음(기뻐요·고마워요, 슬퍼요·화나요 등)은 같은 보기에 넣지 않아요. 새 마음은 `FEELING_WHEN`과 `FeelingFace.tsx`의 얼굴도 함께 더해요.
   - 헷갈리는 말 더하기: `src/data/confusing.ts`의 `makePair`로 짝마다 두 문제를 만들어요. 문장은 답이 하나뿐이어야 하고, 그림은 문제마다 달라야 해요.
   - 새 놀이는 문제를 `shuffleArray(...).slice(0, 5)`로 고르지 말고 `hangulData.ts`의 `pickFresh('놀이 이름', ...)`로 골라요. 그래야 방금 푼 문제가 다음 판에 안 나와요. 조건이 있으면 `shuffleFresh`로 섞고 `rememberRound`로 기억해요.
   - 새 놀이·자료: 필요한 컴포넌트를 새로 만들고, 처음 화면에 들어가는 길만 더해요.
3. 바꾸지 않는 것: `.github/`, `index.html`의 OG 태그, `public/og.png`, `vite.config.ts`, 저장 키 `hangul_playground_state_v1`와 저장 형식(새 값은 더하기만, 예전 기록이 그대로 읽혀야 해요).
4. 화면 글은 1·2학년이 읽을 수 있는 쉬운 존댓말로, 글자는 크게. 버튼은 손가락으로 누르기 좋게(48px 이상).
5. Gemini API나 서버를 쓰지 않아요. GitHub Pages에서 그대로 돌아가야 해요.
6. 그림은 이모지 대신 SVG로 그려서 어느 기기에서나 똑같이 보이게 해요.

## 디자인 규칙 (2026-12-25)
- 한글 자모가 놀이기구예요. 처음 화면 그림은 `PlaygroundArt.tsx`의 `PlaygroundScene`, 단계 그림은 `StageArt`, 놀이 그림은 `GameArt`예요. 새 놀이를 넣으면 `GameArt`에 그림을 하나 더하고 `HomeScreen.tsx`의 1학년·2학년 묶음에 넣어요.
- 화면마다 자기 색 마당이 있어요. 맨 바깥에 `zone zone-<이름>`을 붙이고, 색은 `index.css`의 `--z`(바탕)·`--z-edge`(블록 옆면)·`--z-deep`(버튼)으로만 정해요.
- 머리줄은 새로 만들지 말고 `PlayHeader`를 써요. 문제 진행은 징검다리(`done`, `total`)로 보여 줘요.
- 글자 블록은 자음 파랑(`jamo jamo-c`), 모음 주황(`jamo jamo-v`)이에요. 두께는 누르는 것에만 주고, 흰 카드에는 그림자나 테두리를 넣지 않아요.
- 마당 위에 바로 놓는 맞음·다시 안내에는 `say`를 붙여요. 어린이 화면 글자는 14px보다 작게 쓰지 않아요.
- 놀이 화면의 묶음에는 `play`를 붙이고 그 안에 [문제 카드, `say` 안내, 보기] 세 덩이를 이 차례로 둬요. 그러면 전화기를 눕혔을 때 왼쪽에 문제, 오른쪽에 보기가 저절로 놓여요(`index.css`의 '눕힌 전화기'). 새 화면은 640×300에서도 보기가 잘리지 않는지 확인해요.
- 제목 글꼴 Jua에는 '갿', '넠'처럼 드문 받침 글자가 없어요. 어떤 글자가 나올지 모르는 곳은 `font-sans font-bold`(Noto Sans KR)를 써서 글꼴이 섞이지 않게 해요.

## 학습지 규칙 (2026-12-25)
- 인쇄하는 것은 모두 처음 화면의 '단계별 학습지'(`SheetMenu.tsx`)에서 열려요. 새 학습지를 만들면 알맞은 단계 카드에 버튼을 넣어요.
- 문제 학습지의 문제는 `src/data/quizSheet.ts`의 `buildQuizItems`에서만 골라요. 보기에서 정답은 언제나 하나여야 해요.
- 2학년 학습지(`Grade2SheetPrint.tsx`)의 문제는 놀이의 문제를 그대로 가져와요(`src/data/grade2Sheet.ts`). 놀이에 문제를 더하면 학습지에도 저절로 나와요. 크기는 종이의 1mm인 `--u`로만 정해서 미리보기와 종이가 똑같게 해요.
- A4 여백은 10mm, 쓸 수 있는 크기는 190mm × 277mm예요. 잉크가 적게 들게 바탕색은 쓰지 않아요.

## 개발
```
npm install --legacy-peer-deps
npm run dev      # http://localhost:3000
npm run lint     # 타입 검사
npm run build    # dist/
```
