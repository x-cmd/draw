---
x-title: 간트 차트 v2 — 같은 소스, 다른 얼굴
x-desc: 'x-cmd/draw 간트 차트 v2(`/draw/gantt2`). `/draw/gantt` 와 같은 Mermaid 간트 소스를 아키텍처 다이어그램의 양식으로 그린다. 막대는 상태로 색을 칠하고, 행마다 배지를 달며, 아래에 범례를 둔다.'
x-sidebar: 간트 차트 v2
x-keywords: 간트 차트, 甘特图, draw, svg, 프로젝트 계획, 이정표
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 간트 차트 v2'
      inLanguage: 'ko'
      about: 'x-cmd/draw 02-gantt2'
---

# 간트 차트 v2 — 같은 소스, 다른 얼굴

`/draw/gantt2` 는 `/draw/gantt` 와 **똑같은 입력**을 받는다. `m=` 에 Mermaid 간트 소스를 넣고, 아키텍처 다이어그램의 양식으로 그린다. 막대는 상태로 색을 칠하고, 각 행에 배지를 달며, 아래에 범례를 둔다.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![간트 v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. 매개변수

| 매개변수 | 의미 | 기본값 |
|---|---|---|
| `m=` | 간트 소스 | — |
| `scale=` | 시간 축. `day`, `week` 또는 `month` | 자동 |
| `t=` | 겉모습(색 계통) | — |
| `title=` | 그림 제목 | — |
| `w=` / `h=` | 캔버스 크기 | 자연 크기 |

## 2. `/draw/gantt` 와 다른 점

소스도 작업도 날짜도 같다. 바뀐 것은 이것이다.

- **막대는 상태로 색이 칠해진다** — done, active, critical — 중립적인 회색이 아니라서, 계획의 상태가 한눈에 읽힌다.
- **각 행에 배지가 붙는다** — `D` `A` `C` `M` — 아키텍처 다이어그램이 노드에 다는 것과 같은 배지.
- **범례는 상태를 센다**. 아키텍처 다이어그램의 범례가 노드 종류를 세는 것과 같다.

옛 `/draw/gantt` 는 손대지 않은 채 자기 모습을 유지한다.

## 3. 함정

- **소스는 옛 주소와 같다** — 거기서 되면 여기서도 된다.
- **읽는 날짜는 `YYYY-MM-DD` 뿐이다** — 예전과 같은 규칙.
- **작업 이름의 `+` 는 인코딩해야 한다**(`%2B`) — 질의에서 맨 `+` 는 공백이다.
