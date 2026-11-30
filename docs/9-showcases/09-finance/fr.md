---
x-title: "Finance — répartition, risque et l'entonnoir des affaires"
x-desc: "Vitrine de x-cmd/draw : la finance. Liens réels pour la répartition des actifs, le rendement face à la référence, le rendement face au risque, le chiffre d'affaires et la marge, les quatre voies d'une branche et l'entonnoir des affaires."
x-sidebar: "finance"
x-keywords: "graphique financier, rapport de portefeuille, graphique de risque, draw, vitrine, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "vitrine draw finance"
      inLanguage: "fr"
      about: "x-cmd/draw showcase 09-finance"
---

# Finance — répartition, risque et l'entonnoir des affaires

Les graphiques dont se compose une revue trimestrielle de placements, et le schéma qui décide du sort d'une branche.

### Répartition des actifs — la coupe

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Répartition des actifs](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Un anneau, cinq cases ; le style en gris s'imprime.

### Rendement cumulé face à la référence

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Rendement cumulé face à la référence](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Deux lignes qui se recouvrent presque — le portefeuille ajoute un peu.

### Rendement face au risque — où se trouve le bord efficace

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Rendement face au risque](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Chaque point est un portefeuille ; ceux en haut à gauche sont les efficaces.

### Chiffre d'affaires et marge — le couple que demande le conseil

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Chiffre d'affaires et marge](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Des colonnes pour le chiffre d'affaires, une ligne pour la marge.

### Les quatre voies d'une branche

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Quatre voies](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

La boussole : investir, tenir, réduire ou sortir, depuis le milieu.

### L'entonnoir des affaires — où il fuit

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Entonnoir des affaires](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Où le flux se resserre, et de combien.


## Quel graphique pour quoi

| question | graphique | renvoi |
|---|---|---|
| Comment le portefeuille se partage-t-il ? | secteurs | [pie](../../2-data-charts/01-pie/en.md) |
| Dépasse-t-on la référence ? | courbes | [line](../../2-data-charts/04-line/en.md) |
| Qu'obtient-on pour le risque ? | nuage | [scatter](../../2-data-charts/08-scatter/en.md) |
| Chiffre d'affaires et marge ensemble | combiné | [combo](../../2-data-charts/09-combo/en.md) |
| Que fait-on de cette branche ? | boussole | [compass](../../4-strategy/02-compass/en.md) |
| Où le flux fuit-il ? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
