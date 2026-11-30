---
x-title: Діаграма квадрантів — матриця рішень 2×2
x-desc: 'Коротка довідка x-cmd/draw `type=quadrant`. Родина ділових діаграм рішень: матриця 2×2 (BCG, Ейзенхауер) і хрест двох осей (розставлення пріоритетів). Параметри: `quadrants=` чотири назви комірок, `quaddescs=` чотири нотатки, `quadlabels=` додаткові підписи в комірці, `frame=box|cross`, `xlabel=`/`ylabel=` назви осей, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` кінці осей, `items=` точки (`name@x,y`, 0..1).'
x-sidebar: діаграма квадрантів
x-keywords: діаграма квадрантів, draw, svg, матриця BCG, матриця Ейзенхауера, матриця рішень, матриця 2x2, пріоритети
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'діаграма квадрантів draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 01-quadrant'
---

# Діаграма квадрантів — матриця рішень 2×2

Дві рамки, один вид діаграми.

**Рамка-матриця** (`frame=box`, типово, коли комірки задано) — чотири
підписані комірки в панелі із заокругленими кутами, дві осі зі стрілками. Матриця
зростання і частки BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Матриця BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Матриця терміновості та важливості Ейзенхауера:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Матриця Ейзенхауера](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Рамка-хрест** (`frame=cross`) — лише дві осі зі стрілками, що перетинаються в
центрі, підписи на чотирьох кінцях, точки за координатами. Її беруть, коли комірок немає,
є лише осі й пункти — наприклад, ранжування ініціатив за витратами
проти стратегічної цінності:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Розставлення пріоритетів](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Параметри

| параметр | зміст | типово |
| --- | --- | --- |
| `quadrants=` | чотири назви комірок через кому — **ліворуч зверху, праворуч зверху, ліворуч знизу, праворуч знизу** | — |
| `quaddescs=` | чотири нотатки до комірок, через **крапку з комою** (той самий порядок) | — |
| `quadlabels=` | додаткові підписи в комірці: чотири групи через `;`, підписи всередині групи через `\|` | — |
| `frame=` | `box` (матриця) або `cross` (лише осі) | `box`, якщо комірки задано, інакше `cross` |
| `xlabel=` / `ylabel=` | назви осей, малюються біля додатного кінця | — |
| `xlow=` / `xhigh=` | підписи кінців горизонтальної осі | `低` / `高` |
| `ylow=` / `yhigh=` | підписи кінців вертикальної осі | `低` / `高` |
| `items=` | точки: `name@x,y`, через крапку з комою; `x`/`y` від 0 до 1 | — |
| `d=` | уся специфікація як JSON | — |
| `title=` | заголовок діаграми | — |

Комірки **необов'язкові**: діаграма лише з підписами осей малює рамку-хрест,
а лише з `items=` — осі й точки.

## Форма `d=`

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

Комірка може нести назву, нотатку й додаткові бічні підписи:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Пастки

- **Порядок комірок фіксований**: ліворуч зверху, праворуч зверху, ліворуч знизу, праворуч знизу — порядок читання. Хибний порядок не помилка, а інша діаграма.
- **Рівно чотири комірки, якщо ви їх задаєте**: менше чи більше — це 400. Зовсім без комірок виходить рамка-хрест (лише осі).
- **`quaddescs=` ділиться крапкою з комою** — у нотатках часто є коми, а кома зайнята назвами комірок.
- **Координати точок — 0..1** (0 = нижній кінець осі, 1 = верхній); значення поза діапазоном обрізаються, а не відхиляються.
- **Підписи кінців осей типово 低/高** — для читачів не китайською задайте `xlow`/`xhigh`/`ylow`/`yhigh`.
