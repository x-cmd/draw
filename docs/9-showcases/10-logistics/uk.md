---
x-title: "Логістика — пропускна здатність, заповненість і мережа"
x-desc: "Вітрина x-cmd/draw: логістика і ланцюг постачання. Справжні посилання для вчасних доставок за областю, тижневої пропускної здатності, заповнення складу, відправлень за видом, потоку від замовлення до дверей і мережі виконання."
x-sidebar: "логістика"
x-keywords: "графік логістики, ланцюг постачання, draw, вітрина, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "вітрина draw: логістика"
      inLanguage: "uk"
      about: "x-cmd/draw showcase 10-logistics"
---

# Логістика — пропускна здатність, заповненість і мережа

Денна картина мережі доставок — скільки зрушило, наскільки повні склади і як мережа виглядає на папері.

### Вчасні доставки за областю

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Вчасні доставки за областю](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Два стовпчики на область: вчасно проти запізнення.

### Тижнева пропускна здатність — посилки і піддони

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Тижнева пропускна здатність](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Два ряди за вісім тижнів.

### Заповнення складу — наскільки повно

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Заповнення складу](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Кільце з переходом наповнюється, поки число росте.

### Відправлення за видом — розріз

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Відправлення за видом](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Дорога, рейка, море, повітря — вигляд мережі в одному кільці.

### Від замовлення до дверей — куди йде час

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Від замовлення до дверей](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Кожен щабель і замовлення, які щабель цілком пропускають.

### Мережа виконання

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Мережа виконання](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Схема архітектури: вузол, склад-пункт, фургон і система, яка їх живить.


## Який графік для чого

| питання | графік | відсилання |
|---|---|---|
| Яка область запізнюється? | горизонтальні стовпчики | [hbar](../../2-data-charts/03-hbar/en.md) |
| Скільки зрушило цього тижня? | лінії | [line](../../2-data-charts/04-line/en.md) |
| Наскільки повні склади? | шкала | [gauge](../../2-data-charts/07-gauge/en.md) |
| Як відправляють? | коло | [pie](../../2-data-charts/01-pie/en.md) |
| Куди йде час? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Як виглядає мережа? | схема архітектури | [archmap](../../5-architecture/01-archmap/en.md) |
