---
x-title: Grafic pe cadrane — matrice decizională 2×2
x-desc: 'Referință rapidă x-cmd/draw `type=quadrant`. O familie de diagrame de decizie în afaceri: matricea 2×2 (BCG, Eisenhower) și crucea a două axe (stabilirea priorităților). Parametri: `quadrants=` patru nume de celule, `quaddescs=` patru note, `quadlabels=` etichete suplimentare pe celulă, `frame=box|cross`, `xlabel=`/`ylabel=` titlurile axelor, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` capetele axelor, `items=` puncte (`name@x,y`, 0..1).'
x-sidebar: grafic pe cadrane
x-keywords: grafic pe cadrane, draw, svg, matrice BCG, matrice Eisenhower, matrice decizională, matrice 2x2, priorități
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'grafic pe cadrane draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 01-quadrant'
---

# Grafic pe cadrane — matrice decizională 2×2

Două cadre, un singur tip de grafic.

**Cadrul matrice** (`frame=box`, implicit când sunt date celulele) — patru
celule etichetate într-un panou cu colțuri rotunjite, două axe cu săgeți. Matricea
de creștere și cotă BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matrice BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Matricea urgență-importanță a lui Eisenhower:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matricea Eisenhower](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Cadrul cruce** (`frame=cross`) — doar cele două axe cu săgeți care se încrucișează în
centru, etichete la cele patru capete, puncte plasate după coordonate. Folosiți-l când
nu sunt celule, doar axe și elemente — de pildă ordonarea inițiativelor după cost
față de valoarea strategică:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Stabilirea priorităților](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parametri

| parametru | sens | implicit |
| --- | --- | --- |
| `quadrants=` | patru nume de celule, separate prin virgulă — **stânga-sus, dreapta-sus, stânga-jos, dreapta-jos** | — |
| `quaddescs=` | patru note de celulă, separate prin **punct și virgulă** (aceeași ordine) | — |
| `quadlabels=` | etichete suplimentare pe celulă: patru grupuri separate prin `;`, etichetele din grup prin `\|` | — |
| `frame=` | `box` (matrice) sau `cross` (doar axe) | `box` când există celule, altfel `cross` |
| `xlabel=` / `ylabel=` | titlurile axelor, desenate lângă capătul pozitiv | — |
| `xlow=` / `xhigh=` | etichetele capetelor axei orizontale | `低` / `高` |
| `ylow=` / `yhigh=` | etichetele capetelor axei verticale | `低` / `高` |
| `items=` | puncte: `name@x,y`, separate prin punct și virgulă; `x`/`y` sunt 0..1 | — |
| `d=` | întreaga specificație ca JSON | — |
| `title=` | titlul graficului | — |

Celulele sunt **opționale**: un grafic doar cu etichete de axe desenează cadrul cruce,
iar unul doar cu `items=` desenează axe plus puncte.

## Forma `d=`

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

O celulă poate purta un nume, o notă și etichete laterale suplimentare:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Capcane

- **Ordinea celulelor este fixă**: stânga-sus, dreapta-sus, stânga-jos, dreapta-jos — ordinea în care le citiți. O ordine greșită nu este o eroare, ci un alt grafic.
- **Exact patru celule când le dați**: mai puține sau mai multe înseamnă 400. Fără nicio celulă primiți cadrul cruce (doar axe).
- **`quaddescs=` se separă prin punct și virgulă** — notele conțin adesea virgule, iar virgula este rezervată numelor de celule.
- **Coordonatele punctelor sunt 0..1** (0 = capătul de jos al axei, 1 = capătul de sus); valorile în afara intervalului sunt limitate, nu respinse.
- **Etichetele capetelor de axe sunt implicit 低/高** — pentru un public care nu citește chineza, setați `xlow`/`xhigh`/`ylow`/`yhigh`.
