---
x-title: "Finanse — podział, ryzyko i lejek transakcji"
x-desc: "Pokaz x-cmd/draw: finanse. Prawdziwe odnośniki do podziału aktywów, stopy zwrotu wobec poziomu odniesienia, stopy zwrotu wobec ryzyka, przychodu i marży, czterech dróg linii działalności i lejka transakcji."
x-sidebar: "finanse"
x-keywords: "wykres finansowy, raport portfela, wykres ryzyka, draw, pokaz, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "pokaz draw: finanse"
      inLanguage: "pl"
      about: "x-cmd/draw showcase 09-finance"
---

# Finanse — podział, ryzyko i lejek transakcji

Wykresy, z których składa się kwartalny przegląd lokat, i jeden rysunek, który rozstrzyga, co stanie się z linią działalności.

### Podział aktywów — cięcie

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Podział aktywów](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Jeden pierścień, pięć przegród; odcienie szarości dają się drukować.

### Skumulowana stopa zwrotu wobec poziomu odniesienia

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Skumulowana stopa zwrotu wobec poziomu odniesienia](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Dwie linie, które w większości się pokrywają — portfel dokłada trochę.

### Stopa zwrotu wobec ryzyka — gdzie leży granica efektywna

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Stopa zwrotu wobec ryzyka](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Każdy punkt to portfel; te u góry po lewej są efektywne.

### Przychód i marża — para, o którą pyta zarząd

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Przychód i marża](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Słupki dla przychodu, linia dla marży.

### Cztery drogi linii działalności

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Cztery drogi](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Kompas: wkładać, trzymać, kurczyć albo wychodzić, od środka.

### Lejek transakcji — którędy ucieka

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Lejek transakcji](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Gdzie strumień się zwęża i o ile.


## Który wykres do czego

| pytanie | wykres | odsyłacz |
|---|---|---|
| Jak dzieli się portfel? | kołowy | [pie](../../2-data-charts/01-pie/en.md) |
| Czy poziom odniesienia jest pobity? | liniowy | [line](../../2-data-charts/04-line/en.md) |
| Co dostaje się za ryzyko? | punktowy | [scatter](../../2-data-charts/08-scatter/en.md) |
| Przychód i marża razem | złożony | [combo](../../2-data-charts/09-combo/en.md) |
| Co zrobić z tą linią? | kompas | [compass](../../4-strategy/02-compass/en.md) |
| Którędy ucieka strumień? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
