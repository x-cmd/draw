---
x-title: "Finanza — riparto, rischio e l'imbuto degli affari"
x-desc: "Vetrina di x-cmd/draw: finanza. Collegamenti reali per il riparto delle attività, il rendimento contro il parametro, il rendimento contro il rischio, ricavi e margine, le quattro vie di una linea di attività e l'imbuto degli affari."
x-sidebar: "finanza"
x-keywords: "grafico finanziario, rapporto di portafoglio, grafico del rischio, draw, vetrina, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "vetrina draw finanza"
      inLanguage: "it"
      about: "x-cmd/draw showcase 09-finance"
---

# Finanza — riparto, rischio e l'imbuto degli affari

I grafici di cui è fatta una revisione trimestrale degli investimenti, e lo schema che decide che cosa accade a una linea di attività.

### Riparto delle attività — il taglio

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Riparto delle attività](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Un anello, cinque scomparti; lo stile in grigi si stampa.

### Rendimento cumulato contro il parametro

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Rendimento cumulato contro il parametro](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Due linee che quasi si sovrappongono — il portafoglio aggiunge un poco.

### Rendimento contro il rischio — dov'è il bordo efficiente

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Rendimento contro il rischio](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Ogni punto è un portafoglio; quelli in alto a sinistra sono gli efficienti.

### Ricavi e margine — la coppia che chiede il consiglio

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Ricavi e margine](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Colonne per i ricavi, una linea per il margine.

### Le quattro vie di una linea di attività

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Quattro vie](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

La bussola: investire, tenere, ridurre o uscire, dal centro.

### L'imbuto degli affari — dove perde

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Imbuto degli affari](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Dove il flusso si stringe, e di quanto.


## Quale grafico per che cosa

| domanda | grafico | rinvio |
|---|---|---|
| Come si ripartisce il portafoglio? | torta | [pie](../../2-data-charts/01-pie/en.md) |
| Si batte il parametro? | linee | [line](../../2-data-charts/04-line/en.md) |
| Che cosa si ottiene per il rischio? | dispersione | [scatter](../../2-data-charts/08-scatter/en.md) |
| Ricavi e margine insieme | combinato | [combo](../../2-data-charts/09-combo/en.md) |
| Che cosa si fa di questa linea? | bussola | [compass](../../4-strategy/02-compass/en.md) |
| Dove perde il flusso? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
