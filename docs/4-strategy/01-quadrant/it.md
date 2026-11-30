---
x-title: Grafico a quadranti — matrice decisionale 2×2
x-desc: 'Riferimento rapido di x-cmd/draw `type=quadrant`. Una famiglia di diagrammi per le decisioni aziendali: la matrice 2×2 (BCG, Eisenhower) e la croce a due assi (definizione delle priorità). Parametri: `quadrants=` quattro nomi di cella, `quaddescs=` quattro note, `quadlabels=` etichette extra per cella, `frame=box|cross`, `xlabel=`/`ylabel=` titoli degli assi, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` estremi degli assi, `items=` punti (`name@x,y`, 0..1).'
x-sidebar: grafico a quadranti
x-keywords: grafico a quadranti, draw, svg, matrice BCG, matrice di Eisenhower, matrice decisionale, matrice 2x2, priorità
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'grafico a quadranti di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 01-quadrant'
---

# Grafico a quadranti — matrice decisionale 2×2

Due cornici, un solo tipo di grafico.

**Cornice a matrice** (`frame=box`, la predefinita quando le celle sono date) — quattro
celle etichettate in un pannello dagli angoli arrotondati, due assi con frecce. La matrice
crescita-quota BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matrice BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

La matrice urgenza-importanza di Eisenhower:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matrice di Eisenhower](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Cornice a croce** (`frame=cross`) — solo i due assi con frecce che si incrociano al
centro, etichette alle quattro estremità, punti collocati per coordinata. Si usa quando
non ci sono celle, solo assi e voci — per esempio ordinare le iniziative per costo
rispetto al valore strategico:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Definizione delle priorità](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parametri

| parametro | significato | predefinito |
| --- | --- | --- |
| `quadrants=` | quattro nomi di cella, separati da virgola — **in alto a sinistra, in alto a destra, in basso a sinistra, in basso a destra** | — |
| `quaddescs=` | quattro note di cella, separate da **punto e virgola** (stesso ordine) | — |
| `quadlabels=` | etichette extra per cella: quattro gruppi separati da `;`, etichette nel gruppo con `\|` | — |
| `frame=` | `box` (matrice) o `cross` (solo assi) | `box` se ci sono celle, altrimenti `cross` |
| `xlabel=` / `ylabel=` | titoli degli assi, disegnati accanto all'estremo positivo | — |
| `xlow=` / `xhigh=` | etichette degli estremi dell'asse orizzontale | `低` / `高` |
| `ylow=` / `yhigh=` | etichette degli estremi dell'asse verticale | `低` / `高` |
| `items=` | punti: `name@x,y`, separati da punto e virgola; `x`/`y` valgono 0..1 | — |
| `d=` | l'intera specifica come JSON | — |
| `title=` | titolo del grafico | — |

Le celle sono **facoltative**: un grafico con sole etichette d'asse disegna la cornice a croce,
e uno con soli `items=` disegna assi più punti.

## La forma `d=`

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

Una cella può portare un nome, una nota e altre etichette laterali:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Trabocchetti

- **L'ordine delle celle è fisso**: in alto a sinistra, in alto a destra, in basso a sinistra, in basso a destra — l'ordine in cui le si legge. Un ordine sbagliato non è un errore, solo un grafico diverso.
- **Esattamente quattro celle quando le si indicano**: di meno o di più è un 400. Senza celle si ottiene la cornice a croce (solo assi).
- **`quaddescs=` si separa con il punto e virgola** — le note contengono spesso virgole, e la virgola è riservata ai nomi delle celle.
- **Le coordinate dei punti sono 0..1** (0 = estremo basso dell'asse, 1 = estremo alto); i valori fuori intervallo vengono bloccati, non rifiutati.
- **Le etichette di estremità asse valgono in modo predefinito 低/高** — per un pubblico non cinese impostare `xlow`/`xhigh`/`ylow`/`yhigh`.
