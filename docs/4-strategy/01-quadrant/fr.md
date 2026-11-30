---
x-title: Graphique en quadrants — matrice de décision 2×2
x-desc: 'Référence rapide d''x-cmd/draw `type=quadrant`. Une famille de diagrammes de décision d''affaires : la matrice 2×2 (BCG, Eisenhower) et la croix de deux axes (priorisation). Paramètres : `quadrants=` quatre noms de case, `quaddescs=` quatre notes, `quadlabels=` étiquettes en plus par case, `frame=box|cross`, `xlabel=`/`ylabel=` titres d''axe, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` bouts d''axe, `items=` points (`name@x,y`, 0..1).'
x-sidebar: graphique en quadrants
x-keywords: graphique en quadrants, draw, svg, matrice BCG, matrice d'Eisenhower, matrice de décision, matrice 2x2, priorisation
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'graphique en quadrants de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 01-quadrant'
---

# Graphique en quadrants — matrice de décision 2×2

Deux cadres, un seul type de graphique.

**Cadre matrice** (`frame=box`, le défaut quand les cases sont données) — quatre
cases nommées dans un panneau arrondi, deux axes fléchés. La matrice croissance-part de BCG :

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matrice BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

La matrice urgence-importance d'Eisenhower :

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matrice d'Eisenhower](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Cadre en croix** (`frame=cross`) — seulement les deux axes fléchés qui se croisent au
centre, des étiquettes aux quatre bouts, des points placés par coordonnée. Servez-vous-en quand
il n'y a pas de cases, seulement des axes et des éléments — par exemple classer des initiatives par coût
face à la valeur stratégique :

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Priorisation](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Paramètres

| paramètre | sens | défaut |
| --- | --- | --- |
| `quadrants=` | quatre noms de case, séparés par des virgules — **haut gauche, haut droit, bas gauche, bas droit** | — |
| `quaddescs=` | quatre notes de case, séparées par un **point-virgule** (même ordre) | — |
| `quadlabels=` | étiquettes en plus par case : quatre groupes séparés par `;`, les étiquettes d'un groupe par `\|` | — |
| `frame=` | `box` (matrice) ou `cross` (axes seuls) | `box` si des cases sont données, sinon `cross` |
| `xlabel=` / `ylabel=` | titres d'axe, dessinés près du bout positif | — |
| `xlow=` / `xhigh=` | étiquettes des bouts de l'axe horizontal | `低` / `高` |
| `ylow=` / `yhigh=` | étiquettes des bouts de l'axe vertical | `低` / `高` |
| `items=` | points : `name@x,y`, séparés par des points-virgules ; `x`/`y` vont de 0..1 | — |
| `d=` | toute la spécification en JSON | — |
| `title=` | titre du graphique | — |

Les cases sont **facultatives** : un graphique avec seulement les étiquettes d'axe dessine le cadre en croix,
et un graphique avec seulement `items=` dessine les axes plus les points.

## La forme `d=`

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

Une case peut porter un nom, une note et des étiquettes latérales en plus :

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Pièges

- **L'ordre des cases est fixe** : haut gauche, haut droit, bas gauche, bas droit — l'ordre dans lequel on les lit. Un mauvais ordre n'est pas une erreur, seulement un autre graphique.
- **Exactement quatre cases quand vous en donnez** : moins ou plus, c'est un 400. Sans aucune case, vous obtenez le cadre en croix (axes seuls).
- **`quaddescs=` est séparé par des points-virgules** — les notes contiennent souvent des virgules, et la virgule est réservée aux noms de case.
- **Les coordonnées des points vont de 0..1** (0 = bout bas de l'axe, 1 = bout haut) ; les valeurs hors plage sont ramenées, pas refusées.
- **Les étiquettes de bout d'axe valent par défaut 低/高** — pour un public non chinois, réglez `xlow`/`xhigh`/`ylow`/`yhigh`.
