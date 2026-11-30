---
x-title: 데이터 흐름 그림 — 데이터가 어디로 가는가
x-desc: 'x-cmd/draw 데이터 흐름 그림(`/draw/dataflow`). 노드는 처리, 저장소, 원천, 배출구이고 변이 데이터를 싣는다. 아키텍처 그림과 같은 URL 모델이며 `n=` / `e=` / `b=`.'
x-sidebar: 데이터 흐름
x-keywords: 데이터 흐름 그림, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 데이터 흐름 그림'
      inLanguage: 'ko'
      about: 'x-cmd/draw 02-dataflow'
---

# 데이터 흐름 그림 — 데이터가 어디로 가는가

노드는 네 종류, 변의 모양은 하나, 데이터 이름은 변에 적는다. 아키텍처 그림과 같은 URL 모델이라 배치도 URL에 있다.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![데이터 흐름](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

이것은 draw 자신의 파이프라인이다. URL이 들어와 해석되고, 스킨을 고르고, SVG가 된다. 아니면 짧은 링크 저장소로 간다.

## 1. 매개변수

| 매개변수 | 뜻 | 기본값 |
|---|---|---|
| `n=` | 노드: `id;type;label[;sub][;pos]` | — |
| `e=` | 흐름: `from;to[;label]` | — |
| `b=` | 묶음: `label;id id …` | — |
| `title=` | 그림 제목 | — |
| `w=` / `h=` | 캔버스 크기 | 자연 크기 |

## 2. 어휘

| 형 | 무엇인가 | 모양 |
|---|---|---|
| `process` | 데이터를 바꾸는 것 | 상자 |
| `store` | 데이터가 머무는 곳 | 원기둥 |
| `source` | 데이터가 들어오는 곳 | 원 |
| `sink` | 데이터가 나가는 곳 | 원 |

아래 범례는 종류마다 개수를 센다. 아키텍처 그림과 같다.

## 3. 함정

- **형은 네 가지 중 하나여야 한다** — 그 외는 네 가지를 나열하는 400이다.
- **위치가 없는 노드는 알아서 채워진다** — 한 줄씩, 열은 열둘까지. 자리를 정하려면 위치(`r0c1`)를 준다.
- **데이터 이름은 변에 적는다** (`e=parse;store;write parquet`) — 변의 이름이 있어야 *데이터 흐름*이고, 평범한 의존이 아니다.
