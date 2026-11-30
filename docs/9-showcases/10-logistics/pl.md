---
x-title: "Logistyka — przepustowość, stopień zapełnienia i sieć"
x-desc: "Pokaz x-cmd/draw: logistyka i łańcuch dostaw. Prawdziwe odnośniki do dostaw na czas według obszaru, tygodniowej przepustowości, zapełnienia magazynu, przesyłek według środka, przepływu od zamówienia do drzwi i sieci realizacji."
x-sidebar: "logistyka"
x-keywords: "wykres logistyczny, łańcuch dostaw, draw, pokaz, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "pokaz draw: logistyka"
      inLanguage: "pl"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logistyka — przepustowość, stopień zapełnienia i sieć

Dzienny obraz sieci dostaw — ile się ruszyło, jak pełne są magazyny i jak sieć wygląda na papierze.

### Dostawy na czas według obszaru

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Dostawy na czas według obszaru](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Dwa słupki na obszar: na czas przeciw spóźnieniu.

### Tygodniowa przepustowość — paczki i palety

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Tygodniowa przepustowość](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Dwie serie przez osiem tygodni.

### Zapełnienie magazynu — jak pełno

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Zapełnienie magazynu](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Pierścień ze spadkiem napełnia się, gdy liczba rośnie.

### Przesyłki według środka — cięcie

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Przesyłki według środka](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Droga, szyna, morze, powietrze — kształt sieci w jednym pierścieniu.

### Od zamówienia do drzwi — dokąd idzie czas

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Od zamówienia do drzwi](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Każdy etap i zamówienia, które etap całkiem omijają.

### Sieć realizacji

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Sieć realizacji](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Schemat architektury: węzeł, skład, furgon i system, który je zasila.


## Który wykres do czego

| pytanie | wykres | odsyłacz |
|---|---|---|
| Który obszar się spóźnia? | słupki poziome | [hbar](../../2-data-charts/03-hbar/en.md) |
| Ile ruszyło się w tym tygodniu? | liniowy | [line](../../2-data-charts/04-line/en.md) |
| Jak pełne są magazyny? | wskaźnik | [gauge](../../2-data-charts/07-gauge/en.md) |
| Jak się wysyła? | kołowy | [pie](../../2-data-charts/01-pie/en.md) |
| Dokąd idzie czas? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Jak wygląda sieć? | schemat architektury | [archmap](../../5-architecture/01-archmap/en.md) |
