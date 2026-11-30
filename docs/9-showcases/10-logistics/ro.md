---
x-title: "Logistică — debit, grad de umplere și rețeaua"
x-desc: "Vitrină x-cmd/draw: logistică și lanț de aprovizionare. Legături reale pentru livrările la timp pe zonă, debitul săptămânal, umplerea depozitului, expedierile după mod, fluxul de la comandă la ușă și rețeaua de onorare."
x-sidebar: "logistică"
x-keywords: "grafic logistic, lanț de aprovizionare, draw, vitrină, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "vitrină draw logistică"
      inLanguage: "ro"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logistică — debit, grad de umplere și rețeaua

Imaginea de zi a unei rețele de livrare — cât s-a mișcat, cât de pline sunt depozitele și cum arată rețeaua pe hârtie.

### Livrări la timp pe zonă

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Livrări la timp pe zonă](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Două bare pe zonă: la timp împotriva întârzierii.

### Debit săptămânal — colete și paleți

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Debit săptămânal](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Două serii de-a lungul a opt săptămâni.

### Umplerea depozitului — cât de plin este

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Umplerea depozitului](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Inelul cu trecere se umple pe măsură ce numărul urcă.

### Expedieri după mod — tăietura

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Expedieri după mod](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Drum, șină, mare, aer — forma rețelei într-un inel.

### De la comandă la ușă — unde se duce timpul

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![De la comandă la ușă](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Fiecare treaptă și comenzile care sar o treaptă întreagă.

### Rețeaua de onorare

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Rețeaua de onorare](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Schema de arhitectură: nod, depozit, furgonetă și sistemul care le hrănește.


## Care grafic pentru ce

| întrebare | grafic | trimitere |
|---|---|---|
| Care zonă întârzie? | bare orizontale | [hbar](../../2-data-charts/03-hbar/en.md) |
| Cât s-a mișcat săptămâna aceasta? | linii | [line](../../2-data-charts/04-line/en.md) |
| Cât de pline sunt depozitele? | indicator | [gauge](../../2-data-charts/07-gauge/en.md) |
| Cum se expediază? | disc | [pie](../../2-data-charts/01-pie/en.md) |
| Unde se duce timpul? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Cum arată rețeaua? | schemă de arhitectură | [archmap](../../5-architecture/01-archmap/en.md) |
