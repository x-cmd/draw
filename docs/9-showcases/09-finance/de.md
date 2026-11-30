---
x-title: "Finanzen — Aufteilung, Risiko und der Geschäftstrichter"
x-desc: "Beispiel von x-cmd/draw: Finanzen. Echte Aufrufe für die Vermögensaufteilung, die Rendite gegen das Vergleichsmaß, die Rendite gegen das Risiko, Umsatz und Marge, die vier Wege eines Geschäftsfelds und den Geschäftstrichter."
x-sidebar: "Finanzen"
x-keywords: "Finanzdiagramm, Portfoliobericht, Risikodiagramm, draw, Beispiel, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw-Beispiel Finanzen"
      inLanguage: "de"
      about: "x-cmd/draw showcase 09-finance"
---

# Finanzen — Aufteilung, Risiko und der Geschäftstrichter

Die Diagramme, aus denen eine vierteljährliche Anlageprüfung besteht, und das eine Bild, das über ein Geschäftsfeld entscheidet.

### Vermögensaufteilung — der Schnitt

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Vermögensaufteilung](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Ein Ring, fünf Fächer; der Graustufenstil lässt sich drucken.

### Kumulierte Rendite gegen das Vergleichsmaß

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Kumulierte Rendite gegen das Vergleichsmaß](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Zwei Linien, die sich weitgehend decken — das Portfolio legt ein wenig zu.

### Rendite gegen Risiko — wo der effiziente Rand liegt

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Rendite gegen Risiko](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Jeder Punkt ist ein Portfolio; die oben links sind die effizienten.

### Umsatz und Marge — das Paar, nach dem der Vorstand fragt

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Umsatz und Marge](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Säulen für den Umsatz, eine Linie für die Marge.

### Die vier Wege eines Geschäftsfelds

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Vier Wege](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Der Kompass: ausbauen, halten, schrumpfen oder aussteigen, vom Mittelpunkt aus.

### Der Geschäftstrichter — wo er versickert

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Geschäftstrichter](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Wo der Strom enger wird, und um wie viel.


## Welches Diagramm wofür

| Frage | Diagramm | Nachweis |
|---|---|---|
| Wie ist das Portfolio geteilt? | Kreis | [pie](../../2-data-charts/01-pie/en.md) |
| Liegt man über dem Vergleichsmaß? | Linie | [line](../../2-data-charts/04-line/en.md) |
| Was bekommt man für das Risiko? | Streuung | [scatter](../../2-data-charts/08-scatter/en.md) |
| Umsatz und Marge zusammen | Verbund | [combo](../../2-data-charts/09-combo/en.md) |
| Was geschieht mit diesem Feld? | Kompass | [compass](../../4-strategy/02-compass/en.md) |
| Wo versickert der Strom? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
