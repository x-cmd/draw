---
x-title: "Logística — vazão, taxa de ocupação e a rede"
x-desc: "Mostra do x-cmd/draw: logística e cadeia de suprimentos. Ligações reais para entregas no prazo por região, a vazão semanal, a ocupação do armazém, os envios por meio, o fluxo do pedido até a porta e a rede de atendimento."
x-sidebar: "logística"
x-keywords: "gráfico de logística, cadeia de suprimentos, draw, mostra, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "mostra draw de logística"
      inLanguage: "pt-BR"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logística — vazão, taxa de ocupação e a rede

O retrato diário de uma rede de entregas — quanto se moveu, quão cheios estão os armazéns e como a rede aparece no papel.

### Entregas no prazo por região

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Entregas no prazo por região](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Duas barras por região: no prazo contra atrasado.

### Vazão semanal — pacotes e paletes

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Vazão semanal](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Duas séries ao longo de oito semanas.

### Ocupação do armazém — quão cheio está

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Ocupação do armazém](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

O anel em degradê enche conforme o número sobe.

### Envios por meio — o corte

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Envios por meio](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Estrada, trilho, mar, ar — a forma da rede num anel só.

### Do pedido à porta — para onde vai o tempo

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Do pedido à porta](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Cada etapa, e os pedidos que pulam uma etapa inteira.

### A rede de atendimento

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Rede de atendimento](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

O diagrama de arquitetura: centro de triagem, depósito, furgão de entrega e o sistema que os alimenta.


## Qual gráfico para quê

| pergunta | gráfico | remissão |
|---|---|---|
| Qual região atrasa? | barras horizontais | [hbar](../../2-data-charts/03-hbar/en.md) |
| Quanto se moveu nesta semana? | linhas | [line](../../2-data-charts/04-line/en.md) |
| Quão cheios estão os armazéns? | medidor | [gauge](../../2-data-charts/07-gauge/en.md) |
| Como a gente envia? | pizza | [pie](../../2-data-charts/01-pie/en.md) |
| Para onde vai o tempo? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Como a rede aparece? | diagrama de arquitetura | [archmap](../../5-architecture/01-archmap/en.md) |
