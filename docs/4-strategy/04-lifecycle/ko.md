---
x-title: 생명 주기 다이어그램 — 상태와 그 사이의 이동
x-desc: 'x-cmd/draw 생명 주기 다이어그램(`/draw/lifecycle`). 상태, 판단, 종단. 모든 변에 무엇이 이동을 일으키는지가 적힙니다. URL 모델은 아키텍처 다이어그램과 같아요.'
x-sidebar: 생명 주기 다이어그램
x-keywords: '생명 주기 다이어그램, 상태 기계, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 생명 주기 다이어그램'
      inLanguage: 'ko'
      about: 'x-cmd/draw 04-lifecycle'
---

# 생명 주기 다이어그램 — 상태와 그 사이의 이동

스케치하듯 그린 상태 기계예요. 상태, 그 사이의 판단, 그리고 모든 화살표에 적힌 계기.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![생명 주기](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

이것은 풀 리퀘스트의 일생이에요. 열리고, 리뷰 중이고, CI가 결정해요.

## 1. 매개변수

| 매개변수 | 의미 | 기본값 |
| --- | --- | --- |
| `n=` | 노드: `id;type;label[;sub][;pos]` | — |
| `e=` | 전이: `from;to[;trigger]` | — |
| `b=` | 묶음: `label;id id …` | — |
| `title=` | 다이어그램 제목 | — |
| `w=` / `h=` | 캔버스 크기 | 자연 크기 |

## 2. 어휘

| 유형 | 뜻 | 모양 |
| --- | --- | --- |
| `state` | 그것이 있을 수 있는 하나의 상태 | 원 |
| `decision` | 갈림점 | 마름모 |
| `terminal` | 시작하거나 끝나는 곳 | 원 |

화살표 라벨은 계기예요 — `payment ok`, `fail`, `reopen`. 이것이 그림을 순서도가 아닌 상태 기계로 만들어요.

## 3. 함정

- **유형은 셋 중 하나** — `state`, `decision` 또는 `terminal`이에요.
- **계기는 변 위에 적어요** — 없으면 독자는 무엇이 이동을 일으켰는지 알 수 없어요.
- **순환해도 돼요** — `e=closed;open;reopen` 은 되돌아가는 선을 그리고, 라우터가 상자를 피해 돌려요.
