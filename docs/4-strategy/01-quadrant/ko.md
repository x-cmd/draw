---
x-title: 사분면 차트 — 2×2 의사결정 행렬
x-desc: 'x-cmd/draw `type=quadrant` 빠른 참조. 사업 의사결정 그림의 한 무리입니다. 2×2 행렬(BCG, 아이젠하워)과 두 축의 십자(우선순위). 매개변수: `quadrants=` 칸 이름 네 개, `quaddescs=` 메모 네 개, `quadlabels=` 칸마다 추가 라벨, `frame=box|cross`, `xlabel=`/`ylabel=` 축 제목, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` 축 끝, `items=` 점(`name@x,y`, 0..1).'
x-sidebar: 사분면 차트
x-keywords: 사분면 차트, draw, svg, BCG 행렬, 아이젠하워 행렬, 의사결정 행렬, 2x2 행렬, 우선순위
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 사분면 차트'
      inLanguage: 'ko'
      about: 'x-cmd/draw 01-quadrant'
---

# 사분면 차트 — 2×2 의사결정 행렬

틀은 둘, 차트 종류는 하나입니다.

**행렬 틀**(`frame=box`, 칸을 주면 기본값) — 모서리를 둥글린 패널 안의
이름 있는 칸 네 개, 화살표 축 두 개. BCG 성장-점유 행렬:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![BCG 행렬](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

아이젠하워 긴급-중요 행렬:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![아이젠하워 행렬](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**십자 틀**(`frame=cross`) — 가운데에서 교차하는 화살표 축 둘뿐입니다. 네 끝에
라벨이 붙고, 점은 좌표로 놓입니다. 칸 없이 축과 항목만 있을 때 씁니다.
예를 들어 이니셔티브를 비용과 전략적 가치로 줄 세울 때입니다.

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![우선순위](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## 매개변수

| 매개변수 | 뜻 | 기본값 |
| --- | --- | --- |
| `quadrants=` | 칸 이름 네 개, 쉼표로 구분 — **왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래** | — |
| `quaddescs=` | 칸 메모 네 개, **세미콜론**으로 구분(같은 순서) | — |
| `quadlabels=` | 칸마다 추가 라벨. 네 묶음을 `;`로 나누고, 묶음 안의 라벨은 `\|` | — |
| `frame=` | `box`(행렬) 또는 `cross`(축만) | 칸이 있으면 `box`, 아니면 `cross` |
| `xlabel=` / `ylabel=` | 축 제목. 양의 끝 옆에 그립니다 | — |
| `xlow=` / `xhigh=` | 가로축 끝 라벨 | `低` / `高` |
| `ylow=` / `yhigh=` | 세로축 끝 라벨 | `低` / `高` |
| `items=` | 점: `name@x,y`, 세미콜론으로 구분. `x`/`y`는 0..1 | — |
| `d=` | 명세 전체를 JSON으로 | — |
| `title=` | 차트 제목 | — |

칸은 **선택**입니다. 축 라벨만 있는 차트는 십자 틀을 그리고, `items=`만 있는 차트는 축과 점을 그립니다.

## `d=` 형식

```json
{
  "title": "BCG 增长-份额矩阵",
  "xlabel": "相对市场份额", "ylabel": "市场增长率",
  "xlow": "低", "xhigh": "高", "ylow": "低", "yhigh": "高",
  "groups": [
    { "name": "问题业务", "note": "高增长 · 低份额 —— 要么投钱翻盘,要么及时止损" },
    { "name": "明星业务", "note": "高增长 · 高份额 —— 加投资源守住份额" },
    { "name": "瘦狗业务", "note": "低增长 · 低份额 —— 收缩或剥离,别再投钱" },
    { "name": "现金牛", "note": "低增长 · 高份额 —— 收割现金,反哺主业" }
  ],
  "items": [{ "name": "新业务", "x": 0.82, "y": 0.86 }]
}
```

칸에는 이름, 메모, 옆의 추가 라벨을 둘 수 있습니다.

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## 함정

- **칸 순서는 고정**입니다. 왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래 — 읽는 순서입니다. 순서가 틀려도 오류가 아니라 다른 차트가 됩니다.
- **칸을 줄 때는 정확히 네 개**입니다. 적거나 많으면 400입니다. 칸이 전혀 없으면 십자 틀(축만)이 됩니다.
- **`quaddescs=`는 세미콜론으로 나눕니다.** 메모에는 쉼표가 자주 들어가고, 쉼표는 칸 이름에 예약되어 있습니다.
- **점 좌표는 0..1**입니다(0 = 축의 낮은 끝, 1 = 높은 끝). 범위를 벗어나면 잘리고, 거부되지 않습니다.
- **축 끝 라벨의 기본값은 低/高**입니다. 중국어가 아닌 독자에게는 `xlow`/`xhigh`/`ylow`/`yhigh`를 설정하세요.
