---
x-title: Graf kvadrantů — rozhodovací matice 2×2
x-desc: 'Rychlá reference x-cmd/draw `type=quadrant`. Rodina obchodních rozhodovacích diagramů: matice 2×2 (BCG, Eisenhower) a kříž dvou os (stanovení priority). Parametry: `quadrants=` čtyři názvy buněk, `quaddescs=` čtyři poznámky, `quadlabels=` další popisky v buňce, `frame=box|cross`, `xlabel=`/`ylabel=` názvy os, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` konce os, `items=` body (`name@x,y`, 0..1).'
x-sidebar: graf kvadrantů
x-keywords: graf kvadrantů, draw, svg, matice BCG, matice Eisenhower, rozhodovací matice, matice 2x2, priorita
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'graf kvadrantů draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 01-quadrant'
---

# Graf kvadrantů — rozhodovací matice 2×2

Dva rámy, jeden druh grafu.

**Maticový rám** (`frame=box`, výchozí, když jsou buňky zadány) — čtyři
pojmenované buňky v zaobleném panelu, dvě osy se šipkami. Matice růstu a podílu BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matice BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Eisenhowerova matice naléhavosti a důležitosti:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matice Eisenhower](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Křížový rám** (`frame=cross`) — jen dvě osy se šipkami, které se kříží ve
středu, popisky na čtyřech koncích, body podle souřadnic. Použijte ho, když
nejsou buňky, jen osy a položky — třeba řazení iniciativ podle nákladů
vůči strategické hodnotě:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Stanovení priority](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parametry

| parametr | význam | výchozí |
| --- | --- | --- |
| `quadrants=` | čtyři názvy buněk oddělené čárkou — **vlevo nahoře, vpravo nahoře, vlevo dole, vpravo dole** | — |
| `quaddescs=` | čtyři poznámky k buňkám, oddělené **středníkem** (stejné pořadí) | — |
| `quadlabels=` | další popisky v buňce: čtyři skupiny oddělené `;`, popisky ve skupině pomocí `\|` | — |
| `frame=` | `box` (matice) nebo `cross` (jen osy) | `box`, když jsou buňky, jinak `cross` |
| `xlabel=` / `ylabel=` | názvy os, kreslené vedle kladného konce | — |
| `xlow=` / `xhigh=` | popisky konců vodorovné osy | `低` / `高` |
| `ylow=` / `yhigh=` | popisky konců svislé osy | `低` / `高` |
| `items=` | body: `name@x,y`, oddělené středníkem; `x`/`y` jsou 0..1 | — |
| `d=` | celá specifikace jako JSON | — |
| `title=` | titulek grafu | — |

Buňky jsou **volitelné**: graf jen s popisky os kreslí křížový rám
a graf jen s `items=` kreslí osy plus body.

## Tvar `d=`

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

Buňka může nést název, poznámku a další postranní popisky:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Nástrahy

- **Pořadí buněk je pevné**: vlevo nahoře, vpravo nahoře, vlevo dole, vpravo dole — pořadí, v jakém je čtete. Špatné pořadí není chyba, jen jiný graf.
- **Přesně čtyři buňky, když buňky dáváte**: méně nebo více je 400. Bez buněk vůbec dostanete křížový rám (jen osy).
- **`quaddescs=` se dělí středníkem** — poznámky často obsahují čárky a čárka je vyhrazena názvům buněk.
- **Souřadnice bodů jsou 0..1** (0 = dolní konec osy, 1 = horní konec); hodnoty mimo rozsah se oříznou, neodmítnou.
- **Popisky konců os jsou výchozí 低/高** — pro jiné než čínské čtenáře nastavte `xlow`/`xhigh`/`ylow`/`yhigh`.
