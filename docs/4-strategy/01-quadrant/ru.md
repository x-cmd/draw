---
x-title: Диаграмма квадрантов — матрица решений 2×2
x-desc: 'Краткая справка x-cmd/draw `type=quadrant`. Семейство деловых диаграмм решений: матрица 2×2 (BCG, Эйзенхауэр) и крест двух осей (расстановка приоритетов). Параметры: `quadrants=` четыре имени ячеек, `quaddescs=` четыре заметки, `quadlabels=` дополнительные подписи в ячейке, `frame=box|cross`, `xlabel=`/`ylabel=` названия осей, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` концы осей, `items=` точки (`name@x,y`, 0..1).'
x-sidebar: диаграмма квадрантов
x-keywords: диаграмма квадрантов, draw, svg, матрица BCG, матрица Эйзенхауэра, матрица решений, матрица 2x2, приоритеты
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'диаграмма квадрантов draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 01-quadrant'
---

# Диаграмма квадрантов — матрица решений 2×2

Две рамки, один вид диаграммы.

**Рамка-матрица** (`frame=box`, по умолчанию, когда ячейки заданы) — четыре
подписанные ячейки в панели со скруглёнными углами, две оси со стрелками. Матрица
роста и доли BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Матрица BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Матрица срочности и важности Эйзенхауэра:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Матрица Эйзенхауэра](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Рамка-крест** (`frame=cross`) — только две оси со стрелками, пересекающиеся в
центре, подписи на четырёх концах, точки по координатам. Её берут, когда ячеек нет,
есть только оси и пункты — например, ранжирование инициатив по затратам
против стратегической ценности:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Расстановка приоритетов](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Параметры

| параметр | смысл | по умолчанию |
| --- | --- | --- |
| `quadrants=` | четыре имени ячеек через запятую — **слева сверху, справа сверху, слева снизу, справа снизу** | — |
| `quaddescs=` | четыре заметки к ячейкам, через **точку с запятой** (тот же порядок) | — |
| `quadlabels=` | дополнительные подписи в ячейке: четыре группы через `;`, подписи внутри группы через `\|` | — |
| `frame=` | `box` (матрица) или `cross` (только оси) | `box`, если ячейки заданы, иначе `cross` |
| `xlabel=` / `ylabel=` | названия осей, рисуются у положительного конца | — |
| `xlow=` / `xhigh=` | подписи концов горизонтальной оси | `低` / `高` |
| `ylow=` / `yhigh=` | подписи концов вертикальной оси | `低` / `高` |
| `items=` | точки: `name@x,y`, через точку с запятой; `x`/`y` от 0 до 1 | — |
| `d=` | вся спецификация как JSON | — |
| `title=` | заголовок диаграммы | — |

Ячейки **необязательны**: диаграмма только с подписями осей рисует рамку-крест,
а только с `items=` — оси и точки.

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

Ячейка может нести имя, заметку и дополнительные боковые подписи:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Ловушки

- **Порядок ячеек фиксирован**: слева сверху, справа сверху, слева снизу, справа снизу — порядок чтения. Неверный порядок не ошибка, а другая диаграмма.
- **Ровно четыре ячейки, если вы их задаёте**: меньше или больше — это 400. Совсем без ячеек получается рамка-крест (только оси).
- **`quaddescs=` делится точкой с запятой** — в заметках часто есть запятые, а запятая занята именами ячеек.
- **Координаты точек — 0..1** (0 = нижний конец оси, 1 = верхний); значения вне диапазона обрезаются, а не отвергаются.
- **Подписи концов осей по умолчанию 低/高** — для читателей не на китайском задайте `xlow`/`xhigh`/`ylow`/`yhigh`.
