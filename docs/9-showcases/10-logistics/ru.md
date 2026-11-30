---
x-title: "Логистика — пропускная способность, заполненность и сеть"
x-desc: "Витрина x-cmd/draw: логистика и цепь поставок. Настоящие ссылки для своевременных доставок по области, недельной пропускной способности, заполнения склада, отправок по виду, потока от заказа до двери и сети исполнения."
x-sidebar: "логистика"
x-keywords: "график логистики, цепь поставок, draw, витрина, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "витрина draw: логистика"
      inLanguage: "ru"
      about: "x-cmd/draw showcase 10-logistics"
---

# Логистика — пропускная способность, заполненность и сеть

Дневная картина сети доставок — сколько сдвинулось, насколько полны склады и как сеть выглядит на бумаге.

### Своевременные доставки по области

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Своевременные доставки по области](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Два столбика на область: вовремя против опоздания.

### Недельная пропускная способность — посылки и поддоны

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Недельная пропускная способность](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Два ряда за восемь недель.

### Заполнение склада — насколько полно

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Заполнение склада](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Кольцо с переходом наполняется, пока число растёт.

### Отправки по виду — разрез

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Отправки по виду](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Дорога, рельс, море, воздух — облик сети в одном кольце.

### От заказа до двери — куда уходит время

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![От заказа до двери](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Каждая ступень и заказы, которые ступень целиком пропускают.

### Сеть исполнения

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Сеть исполнения](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Схема архитектуры: узел, склад-пункт, фургон и система, которая их питает.


## Какой график для чего

| вопрос | график | отсылка |
|---|---|---|
| Какая область опаздывает? | горизонтальные столбики | [hbar](../../2-data-charts/03-hbar/en.md) |
| Сколько сдвинулось на этой неделе? | линии | [line](../../2-data-charts/04-line/en.md) |
| Насколько полны склады? | шкала | [gauge](../../2-data-charts/07-gauge/en.md) |
| Как отправляют? | круг | [pie](../../2-data-charts/01-pie/en.md) |
| Куда уходит время? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Как выглядит сеть? | схема архитектуры | [archmap](../../5-architecture/01-archmap/en.md) |
