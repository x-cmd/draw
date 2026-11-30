---
x-title: "물류 — 처리량, 적재율, 그물"
x-desc: "x-cmd/draw 의 전시입니다. 물류와 공급 사슬. 지역별 정시 배송, 주간 처리량, 창고 적재, 수단별 발송, 주문에서 문앞까지의 흐름, 이행 그물에 실제로 여는 주소가 있습니다."
x-sidebar: "물류"
x-keywords: "물류 그림, 공급 사슬, draw, 전시, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw 전시 물류"
      inLanguage: "ko"
      about: "x-cmd/draw showcase 10-logistics"
---

# 물류 — 처리량, 적재율, 그물

배송 그물의 하루 그림입니다. 얼마나 움직였는지, 창고가 얼마나 찼는지, 종이 위에서 그물이 어떻게 보이는지입니다.

### 지역별 정시 배송

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![지역별 정시 배송](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

지역마다 막대 둘. 정시와 늦음입니다.

### 주간 처리량 — 소포와 받침대

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![주간 처리량](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

여덟 주에 걸친 두 계열입니다.

### 창고 적재 — 얼마나 찼는가

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![창고 적재](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

수가 오르면 색 전환 고리가 찹니다.

### 수단별 발송 — 나누기

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![수단별 발송](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

도로, 철도, 바다, 하늘. 고리 하나에 그물의 꼴입니다.

### 주문에서 문앞까지 — 시간은 어디로 가는가

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![주문에서 문앞까지](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

모든 단계, 그리고 한 단계를 통째로 건너뛰는 주문입니다.

### 이행 그물

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![이행 그물](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

구성도입니다. 분류 거점, 집하소, 배송차, 그리고 그것들을 먹이는 체계입니다.


## 무엇에 어느 그림인가

| 질문 | 그림 | 참조 |
|---|---|---|
| 어느 지역이 늦습니까 | 가로 막대 | [hbar](../../2-data-charts/03-hbar/en.md) |
| 이번 주에 얼마나 움직였습니까 | 꺾은선 | [line](../../2-data-charts/04-line/en.md) |
| 창고는 얼마나 찼습니까 | 계기 | [gauge](../../2-data-charts/07-gauge/en.md) |
| 어떻게 보냅니까 | 원 | [pie](../../2-data-charts/01-pie/en.md) |
| 시간은 어디로 갑니까 | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| 그물은 어떻게 보입니까 | 구성도 | [archmap](../../5-architecture/01-archmap/en.md) |
