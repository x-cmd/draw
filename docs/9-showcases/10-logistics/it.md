---
x-title: "Logistica — portata, grado di riempimento e la rete"
x-desc: "Vetrina di x-cmd/draw: logistica e catena di fornitura. Collegamenti reali per le consegne in orario per zona, la portata settimanale, il riempimento del magazzino, le spedizioni per mezzo, il flusso dall'ordine alla porta e la rete di evasione."
x-sidebar: "logistica"
x-keywords: "grafico logistico, catena di fornitura, draw, vetrina, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "vetrina draw logistica"
      inLanguage: "it"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logistica — portata, grado di riempimento e la rete

Il quadro quotidiano di una rete di consegne — quanto si è mosso, quanto sono pieni i magazzini e che aspetto ha la rete sulla carta.

### Consegne in orario per zona

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Consegne in orario per zona](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Due barre per zona: in orario contro in ritardo.

### Portata settimanale — colli e bancali

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Portata settimanale](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Due serie lungo otto settimane.

### Riempimento del magazzino — quanto è pieno

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Riempimento del magazzino](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

L'anello a gradiente si riempie mentre il numero sale.

### Spedizioni per mezzo — il taglio

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Spedizioni per mezzo](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Strada, rotaia, mare, aria — la forma della rete in un anello.

### Dall'ordine alla porta — dove va il tempo

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Dall'ordine alla porta](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Ogni tappa, e gli ordini che saltano una tappa intera.

### La rete di evasione

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Rete di evasione](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Lo schema di architettura: snodo, deposito, furgone e il sistema che li alimenta.


## Quale grafico per che cosa

| domanda | grafico | rinvio |
|---|---|---|
| Quale zona è in ritardo? | barre orizzontali | [hbar](../../2-data-charts/03-hbar/en.md) |
| Quanto si è mosso questa settimana? | linee | [line](../../2-data-charts/04-line/en.md) |
| Quanto sono pieni i magazzini? | indicatore | [gauge](../../2-data-charts/07-gauge/en.md) |
| Come si spedisce? | torta | [pie](../../2-data-charts/01-pie/en.md) |
| Dove va il tempo? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Che aspetto ha la rete? | schema di architettura | [archmap](../../5-architecture/01-archmap/en.md) |
