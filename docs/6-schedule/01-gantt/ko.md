---
x-title: 간트 차트 — 몇 줄로 적는 일정
x-desc: 'x-cmd/draw 간트 차트(`/draw/gantt`). 일정은 텍스트로 적어요. 구역, 작업, 기간, 의존이에요. 매개변수는 원문 `m=`, `scale=`(day/week/month), `t=`, `title=`, `w=/h=` 예요.'
x-sidebar: 간트 차트
x-keywords: '간트 차트, 프로젝트 일정, draw, svg, 스프린트 계획, 이정표'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 간트 차트'
      inLanguage: 'ko'
      about: 'x-cmd/draw 01-gantt'
---

# 간트 차트 — 몇 줄로 적는 일정

일정은 텍스트로 적어요. 구역, 작업, 기간, 의존이에요. 엔진이 그것을 차트로 바꿔요.

## 예 (보이는 것이 URL 이 주는 그림이에요. 누르면 explore 가 열려요)

### 스프린트 계획

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![스프린트 계획](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` 은 끝났고, `Build` 는 진행 중이며 `a1` 이 끝나는 순간에 시작해요. `Ship` 은 이정표이고 `Regression` 은 임계 경로예요.

### 두 구역에 걸친 출시 계획

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![출시 계획](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. 매개변수

| 매개변수 | 의미 | 기본값 |
| --- | --- | --- |
| `m=` | 간트 원문 | — |
| `scale=` | 시간 축: `day`, `week` 또는 `month` | 자동 |
| `t=` | 스킨 (색 계열) | — |
| `title=` | 차트 제목 | — |
| `w=` / `h=` | 최소 너비 / 높이 | 내용 크기 |
| `v=` | 응답을 한 버전에 고정 | 최신 |

## 2. 원문 형식

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — `YYYY-MM-DD` 만 알아들어요. 다른 형식을 적어도 무시되고, 날짜 자체는 여전히 `YYYY-MM-DD` 여야 해요.
- **`section <name>`** — 차트 안의 작업 띠예요.
- **작업 줄** — `Name :status, id, start, duration`. 콜론 뒤는 작업 자체를 빼고 모두 선택이에요.

| 부분 | 의미 |
| --- | --- |
| 상태 | `done`, `active`, `crit` (또는 `critical`), `milestone` |
| 식별자 | 다른 작업이 의존할 때 쓰는 이름 |
| 시작 | 날짜 (`2026-11-01`), 또는 그 작업이 끝날 때 시작하는 `after <id>` |
| 기간 | `3d`, `2w`, `8h` — 또는 끝나는 날짜 |

플래그와 식별자의 순서는 자유이고, 콜론 뒤 어디에나 완료 비율을 넣을 수 있어요.

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. 함정

- **원문은 URL 인코딩해서 `m=` 에 넣어요** — 줄바꿈은 `%0A`, 공백은 `%20` 이 돼요. 작업 이름의 날것의 `&` 나 `,` 는 해석을 끊어요.
- **작업 식별자는 고유해야 해요** — `after <id>` 는 앞에서 정의한 작업을 가리켜요.
- **`milestone` 의 길이는 영이에요** — `0d` 라고 적어요.
- **`YYYY-MM-DD` 날짜만 읽혀요** — 다른 것은 추측이 아니라 400 이에요.
- **식별자 없는 작업에는 의존할 수 없어요** — 그림은 그려지지만 가리킬 이름이 없어요.

## 4. 관련

같은 엔진이 [흐름도 끝점](../../5-architecture/03-mermaid)에 넘긴 Mermaid `gantt` 원문도 그려요.
