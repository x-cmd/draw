---
x-title: Quadrantendiagramm — Entscheidungsmatrix 2×2
x-desc: 'Kurzreferenz von x-cmd/draw `type=quadrant`. Eine Familie geschäftlicher Entscheidungsdiagramme: die 2×2-Matrix (BCG, Eisenhower) und das Kreuz zweier Achsen (Priorisierung). Parameter: `quadrants=` vier Zellnamen, `quaddescs=` vier Notizen, `quadlabels=` zusätzliche Beschriftungen je Zelle, `frame=box|cross`, `xlabel=`/`ylabel=` Achsentitel, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` Achsenenden, `items=` Punkte (`name@x,y`, 0..1).'
x-sidebar: Quadrantendiagramm
x-keywords: Quadrantendiagramm, draw, svg, BCG-Matrix, Eisenhower-Matrix, Entscheidungsmatrix, 2x2-Matrix, Priorisierung
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Quadrantendiagramm von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 01-quadrant'
---

# Quadrantendiagramm — Entscheidungsmatrix 2×2

Zwei Rahmen, eine Diagrammart.

**Matrixrahmen** (`frame=box`, die Voreinstellung, wenn Zellen angegeben sind) — vier
beschriftete Zellen in einem abgerundeten Feld, zwei Achsen mit Pfeilen. Die BCG-Wachstums-Anteils-Matrix:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![BCG-Matrix](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Die Eisenhower-Matrix aus Dringlichkeit und Wichtigkeit:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Eisenhower-Matrix](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Kreuzrahmen** (`frame=cross`) — nur die zwei Achsen mit Pfeilen, die sich in der
Mitte kreuzen, Beschriftungen an den vier Enden, Punkte nach Koordinate. Nutzen Sie ihn, wenn
es keine Zellen gibt, nur Achsen und Einträge — etwa Initiativen nach Kosten
gegen strategischen Wert zu ordnen:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Priorisierung](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parameter

| Parameter | Bedeutung | Vorgabe |
| --- | --- | --- |
| `quadrants=` | vier Zellnamen, durch Kommas getrennt — **oben links, oben rechts, unten links, unten rechts** | — |
| `quaddescs=` | vier Zellnotizen, durch **Semikolon** getrennt (gleiche Reihenfolge) | — |
| `quadlabels=` | zusätzliche Beschriftungen je Zelle: vier Gruppen durch `;`, Beschriftungen in einer Gruppe durch `\|` | — |
| `frame=` | `box` (Matrix) oder `cross` (nur Achsen) | `box`, wenn Zellen da sind, sonst `cross` |
| `xlabel=` / `ylabel=` | Achsentitel, neben dem positiven Ende gezeichnet | — |
| `xlow=` / `xhigh=` | Endbeschriftungen der waagerechten Achse | `低` / `高` |
| `ylow=` / `yhigh=` | Endbeschriftungen der senkrechten Achse | `低` / `高` |
| `items=` | Punkte: `name@x,y`, durch Semikolon getrennt; `x`/`y` sind 0..1 | — |
| `d=` | die ganze Angabe als JSON | — |
| `title=` | Diagrammtitel | — |

Zellen sind **optional**: ein Diagramm nur mit Achsenbeschriftungen zeichnet den Kreuzrahmen,
und eines nur mit `items=` zeichnet Achsen plus Punkte.

## Die Form `d=`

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

Eine Zelle darf einen Namen, eine Notiz und weitere Seitenbeschriftungen tragen:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Fallstricke

- **Die Zellreihenfolge steht fest**: oben links, oben rechts, unten links, unten rechts — die Reihenfolge, in der Sie sie lesen. Eine falsche Reihenfolge ist kein Fehler, nur ein anderes Diagramm.
- **Genau vier Zellen, wenn Sie Zellen angeben**: weniger oder mehr ist ein 400. Ganz ohne Zellen erhalten Sie den Kreuzrahmen (nur Achsen).
- **`quaddescs=` wird durch Semikolon getrennt** — Notizen enthalten oft Kommas, und das Komma ist den Zellnamen vorbehalten.
- **Punktkoordinaten sind 0..1** (0 = unteres Ende der Achse, 1 = oberes Ende); Werte außerhalb werden geklemmt, nicht abgelehnt.
- **Die Endbeschriftungen der Achsen sind vorgabemäßig 低/高** — für ein nicht chinesisches Publikum setzen Sie `xlow`/`xhigh`/`ylow`/`yhigh`.
