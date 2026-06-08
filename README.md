# 배진혁 p5.js 작품 모음

## 제출 코멘트

과제 1~4의 p5.js 작품을 GitHub Pages에서 바로 확인할 수 있도록 2행 2열 포트폴리오로 구성했습니다. 배치는 `과제 1 | 과제 4`, `과제 2 | 과제 3` 순서이며, iframe으로 각 작품이 첫 화면에서 바로 실행됩니다.

## 사용한 핵심 AI · 프롬프트

ChatGPT/Codex에 "p5.js 과제 1~4 링크를 가져와 GitHub Pages용 2행 2열 포트폴리오 사이트로 구성하고, 원본 과제는 마이너 수정만 적용해 정적/동적 작품이 바로 보이게 만들어줘"라고 요청했습니다.

## 사용한 핵심 HTML · CSS · JavaScript

- HTML: `index.html`의 `iframe` 4개로 각 과제 페이지를 바로 표시
- CSS: `grid-template-columns: repeat(2, minmax(0, 1fr))`, `aspect-ratio: 3 / 2`, 반응형 미디어 쿼리
- JavaScript: 각 과제의 `sketch.js`, p5.js의 `createCanvas()`, `draw()`, `mouseIsPressed`, `keyIsPressed`, `saveGif()`
