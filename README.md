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
   - 새 놀이·자료: 필요한 컴포넌트를 새로 만들고, 처음 화면에 들어가는 길만 더해요.
3. 바꾸지 않는 것: `.github/`, `index.html`의 OG 태그, `public/og.png`, `vite.config.ts`, 저장 키 `hangul_playground_state_v1`와 저장 형식(새 값은 더하기만, 예전 기록이 그대로 읽혀야 해요).
4. 화면 글은 1·2학년이 읽을 수 있는 쉬운 존댓말로, 글자는 크게. 버튼은 손가락으로 누르기 좋게(48px 이상).
5. Gemini API나 서버를 쓰지 않아요. GitHub Pages에서 그대로 돌아가야 해요.
6. 그림은 이모지 대신 SVG로 그려서 어느 기기에서나 똑같이 보이게 해요.

## 개발
```
npm install --legacy-peer-deps
npm run dev      # http://localhost:3000
npm run lint     # 타입 검사
npm run build    # dist/
```
