---
x-title: "Logistika — průchodnost, míra naplnění a síť"
x-desc: "Ukázka x-cmd/draw: logistika a dodavatelský řetězec. Skutečné odkazy na včasná doručení podle oblastí, týdenní průchodnost, naplnění skladu, zásilky podle způsobu, tok od objednávky ke dveřím a síť plnění."
x-sidebar: "logistika"
x-keywords: "logistický graf, dodavatelský řetězec, draw, ukázka, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "ukázka draw: logistika"
      inLanguage: "cs"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logistika — průchodnost, míra naplnění a síť

Denní obraz doručovací sítě — kolik se pohnulo, jak plné jsou sklady a jak síť vypadá na papíře.

### Včasná doručení podle oblastí

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Včasná doručení podle oblastí](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Dva pruhy na oblast: včas proti zpoždění.

### Týdenní průchodnost — balíky a palety

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Týdenní průchodnost](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Dvě řady přes osm týdnů.

### Naplnění skladu — jak plno je

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Naplnění skladu](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Prstenec s přechodem se plní, jak číslo stoupá.

### Zásilky podle způsobu — řez

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Zásilky podle způsobu](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Silnice, kolej, moře, vzduch — tvar sítě v jednom prstenci.

### Od objednávky ke dveřím — kam jde čas

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Od objednávky ke dveřím](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Každý stupeň a objednávky, které stupeň úplně přeskočí.

### Síť plnění

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Síť plnění](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Schéma architektury: překladiště, depo, dodávka a systém, který je živí.


## Který graf na co

| otázka | graf | odkaz |
|---|---|---|
| Která oblast se zpožďuje? | vodorovné pruhy | [hbar](../../2-data-charts/03-hbar/en.md) |
| Kolik se tento týden pohnulo? | čára | [line](../../2-data-charts/04-line/en.md) |
| Jak plné jsou sklady? | ukazatel | [gauge](../../2-data-charts/07-gauge/en.md) |
| Jak se vozí? | koláč | [pie](../../2-data-charts/01-pie/en.md) |
| Kam jde čas? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Jak síť vypadá? | schéma architektury | [archmap](../../5-architecture/01-archmap/en.md) |
