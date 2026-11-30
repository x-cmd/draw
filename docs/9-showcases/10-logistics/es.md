---
x-title: "Logística — caudal, grado de llenado y la red"
x-desc: "Muestra de x-cmd/draw: logística y cadena de suministro. Enlaces reales para las entregas a tiempo por zona, el caudal semanal, el llenado del almacén, los envíos por medio, el flujo del pedido a la puerta y la red de cumplimiento."
x-sidebar: "logística"
x-keywords: "gráfico de logística, cadena de suministro, draw, muestra, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "muestra draw de logística"
      inLanguage: "es"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logística — caudal, grado de llenado y la red

El cuadro diario de una red de entregas — cuánto se movió, cuán llenos están los almacenes y qué aspecto tiene la red sobre el papel.

### Entregas a tiempo por zona

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Entregas a tiempo por zona](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Dos barras por zona: a tiempo contra tarde.

### Caudal semanal — bultos y palés

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Caudal semanal](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Dos series a lo largo de ocho semanas.

### Llenado del almacén — cuán lleno está

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Llenado del almacén](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

El anillo en degradado se llena mientras el número sube.

### Envíos por medio — el corte

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Envíos por medio](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Carretera, raíl, mar, aire — la forma de la red en un anillo.

### Del pedido a la puerta — adónde va el tiempo

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Del pedido a la puerta](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Cada etapa, y los pedidos que saltan una etapa entera.

### La red de cumplimiento

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Red de cumplimiento](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

El diagrama de arquitectura: centro de clasificación, depósito, furgón y el sistema que los alimenta.


## Qué gráfico para qué

| pregunta | gráfico | referencia |
|---|---|---|
| ¿Qué zona llega tarde? | barras horizontales | [hbar](../../2-data-charts/03-hbar/en.md) |
| ¿Cuánto se movió esta semana? | líneas | [line](../../2-data-charts/04-line/en.md) |
| ¿Cuán llenos están los almacenes? | indicador | [gauge](../../2-data-charts/07-gauge/en.md) |
| ¿Cómo se envía? | círculo | [pie](../../2-data-charts/01-pie/en.md) |
| ¿Adónde va el tiempo? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| ¿Qué aspecto tiene la red? | diagrama de arquitectura | [archmap](../../5-architecture/01-archmap/en.md) |
