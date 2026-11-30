---
x-title: "Logistik — Durchsatz, Füllgrad und das Netz"
x-desc: "Beispiel von x-cmd/draw: Logistik und Lieferkette. Echte Aufrufe für pünktliche Zustellungen nach Gebiet, den wöchentlichen Durchsatz, den Füllgrad der Lager, Sendungen nach Verkehrsträger, den Weg von der Bestellung bis zur Tür und das Abwicklungsnetz."
x-sidebar: "Logistik"
x-keywords: "Logistikdiagramm, Lieferkette, draw, Beispiel, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw-Beispiel Logistik"
      inLanguage: "de"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logistik — Durchsatz, Füllgrad und das Netz

Das Tagesbild eines Zustellnetzes — wie viel sich bewegt hat, wie voll die Lager sind und wie das Netz auf dem Papier aussieht.

### Pünktliche Zustellungen nach Gebiet

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Pünktliche Zustellungen nach Gebiet](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Zwei Balken je Gebiet: pünktlich gegen verspätet.

### Wöchentlicher Durchsatz — Pakete und Paletten

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Wöchentlicher Durchsatz](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Zwei Reihen über acht Wochen.

### Lagerfüllung — wie voll es ist

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Lagerfüllung](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Der Verlaufsring füllt sich, während die Zahl steigt.

### Sendungen nach Verkehrsträger — der Schnitt

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Sendungen nach Verkehrsträger](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Straße, Schiene, See, Luft — die Gestalt des Netzes in einem Ring.

### Von der Bestellung bis zur Tür — wohin die Zeit geht

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Von der Bestellung bis zur Tür](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Jede Stufe und die Bestellungen, die eine Stufe ganz überspringen.

### Das Abwicklungsnetz

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Abwicklungsnetz](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Das Architekturdiagramm: Umschlag, Depot, Lieferwagen und das System, das sie speist.


## Welches Diagramm wofür

| Frage | Diagramm | Nachweis |
|---|---|---|
| Welches Gebiet kommt zu spät? | waagerechte Balken | [hbar](../../2-data-charts/03-hbar/en.md) |
| Wie viel ist diese Woche gelaufen? | Linie | [line](../../2-data-charts/04-line/en.md) |
| Wie voll sind die Lager? | Messuhr | [gauge](../../2-data-charts/07-gauge/en.md) |
| Wie wird versandt? | Kreis | [pie](../../2-data-charts/01-pie/en.md) |
| Wohin geht die Zeit? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Wie sieht das Netz aus? | Architekturdiagramm | [archmap](../../5-architecture/01-archmap/en.md) |
