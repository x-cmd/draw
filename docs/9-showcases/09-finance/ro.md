---
x-title: "Finanțe — împărțire, risc și pâlnia afacerilor"
x-desc: "Vitrină x-cmd/draw: finanțe. Legături reale pentru împărțirea activelor, randamentul față de reper, randamentul față de risc, venituri și marjă, cele patru căi ale unei linii de activitate și pâlnia afacerilor."
x-sidebar: "finanțe"
x-keywords: "grafic financiar, raport de portofoliu, grafic de risc, draw, vitrină, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "vitrină draw finanțe"
      inLanguage: "ro"
      about: "x-cmd/draw showcase 09-finance"
---

# Finanțe — împărțire, risc și pâlnia afacerilor

Graficele din care se alcătuiește o trecere trimestrială a plasamentelor, și schema care hotărăște soarta unei linii de activitate.

### Împărțirea activelor — tăietura

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Împărțirea activelor](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Un inel, cinci căsuțe; tonurile de gri se tipăresc.

### Randament cumulat față de reper

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Randament cumulat față de reper](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Două linii care se acoperă în mare parte — portofoliul adaugă puțin.

### Randament față de risc — unde stă frontiera eficientă

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Randament față de risc](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Fiecare punct este un portofoliu; cele din stânga sus sunt eficiente.

### Venituri și marjă — perechea pe care o cere consiliul

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Venituri și marjă](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Coloane pentru venituri, o linie pentru marjă.

### Cele patru căi ale unei linii de activitate

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Patru căi](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Busola: a investi, a ține, a reduce sau a ieși, din mijloc.

### Pâlnia afacerilor — pe unde se scurge

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Pâlnia afacerilor](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Unde fluxul se îngustează, și cu cât.


## Care grafic pentru ce

| întrebare | grafic | trimitere |
|---|---|---|
| Cum se împarte portofoliul? | disc | [pie](../../2-data-charts/01-pie/en.md) |
| Se bate reperul? | linii | [line](../../2-data-charts/04-line/en.md) |
| Ce se primește pentru risc? | împrăștiere | [scatter](../../2-data-charts/08-scatter/en.md) |
| Venituri și marjă împreună | combinat | [combo](../../2-data-charts/09-combo/en.md) |
| Ce se face cu această linie? | busolă | [compass](../../4-strategy/02-compass/en.md) |
| Pe unde se scurge fluxul? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
