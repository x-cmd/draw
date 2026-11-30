---
x-title: 마인드맵 — 경로의 나무, 네 가지 형태
x-desc: 'x-cmd/draw 마인드맵(`/draw/mindmap`). 나무는 슬래시로 나눈 경로로 쓰고, 부모는 엔진이 추론한다. 매개변수: `n=` 경로(`root/branch/leaf`), `style=`(organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: 마인드맵
x-keywords: 마인드맵, 思维导图, draw, svg, 나무 그림, 로드맵, 기능 지도
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 마인드맵'
      inLanguage: 'ko'
      about: 'x-cmd/draw 02-mindmap'
---

# 마인드맵 — 경로의 나무, 네 가지 형태

나무는 슬래시로 나눈 경로로 쓴다. 엔진이 공통 부모를 알아내고 네 형태 중 하나로 배치한다.

## 예시 (보이는 것이 URL 이 주는 것. 눌러서 살펴본다)

### 기능 지도

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![draw 기능 지도](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### 같은 나무를 점검 목록으로 (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![출시 점검 목록](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### 풍경을 방사형 지도로 (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![AI 제공자와 에이전트](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### 짧은 이름이 많은 지도 (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![제품 지도](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. 매개변수

| 매개변수 | 뜻 | 기본값 |
|---|---|---|
| `n=` | 잎마다 경로 하나: `root/branch/leaf` — 잎마다 반복 | — |
| `style=` | 형태: `organic`, `tree`, `radial` 또는 `bubble` | `organic` |
| `t=` | 스킨(색 모임) | — |
| `title=` | 그림 제목 | — |
| `w=` / `h=` | 최소 너비 / 높이 | 자연 크기 |
| `v=` | 응답을 한 판에 고정 | 최신 |

## 2. 나무를 쓰는 법

잎마다 `n=` 하나, 슬래시로 나눈다:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

접두사를 공유하는 경로는 부모를 공유한다. **부모는 절대 쓰지 않는다** — `Launch` 와 `Launch/Eng` 는 추론되고, 엔진은 자식 수로 정렬한다.

보이는 이름을 경로와 달리하려면 잎 안에 자기 `/` 를 넣을 수 있다. 경로가 나무 자체가 아닌 경우는 이것뿐이다.

## 3. 네 가지 형태

| `style=` | 모양 | 쓸 때 |
|---|---|---|
| `organic` | 왼쪽 뿌리에서 가지가 퍼진다 | 기능 지도, 풍경 |
| `tree` | 위에서 아래로 가는 나무, 부모가 자식 위 | 점검 목록, 개요 |
| `radial` | 뿌리가 가운데, 가지가 방사 | 분류, 마인드맵 |
| `bubble` | 둥근 캡슐, 촘촘한 배치 | 짧은 이름이 많을 때 |

## 4. 함정

- **뿌리에는 가지가 필요하다** — 깊이 없는 경로 하나는 400. 나무는 적어도 두 층.
- **경로가 입력의 전부다**: 다른 경로와 접두사를 공유하지 않는 노드는 두 번째 뿌리가 되며, 그건 드문 의도다.
- **`style=` 은 테마가 아니다** — 바뀌는 것은 배치다. 색은 `t=` 에서 온다.
- **순서는 상관없다** — 엔진은 적은 순서가 아니라 부분 나무의 크기로 정렬한다.
