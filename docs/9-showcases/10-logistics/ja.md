---
x-title: "物流 — 処理量、充填率、網"
x-desc: "x-cmd/draw の見本です。物流と供給の鎖。地域ごとの定刻配送、週の処理量、倉庫の充填、手段ごとの出荷、注文から玄関までの流れ、履行の網について、実際に開く宛先があります。"
x-sidebar: "物流"
x-keywords: "物流の図, 供給の鎖, draw, 見本, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw の見本 物流"
      inLanguage: "ja"
      about: "x-cmd/draw showcase 10-logistics"
---

# 物流 — 処理量、充填率、網

配送の網の一日の絵です。どれだけ動いたか、倉庫がどれだけ満つか、紙の上で網がどう見えるかです。

### 地域ごとの定刻配送

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![地域ごとの定刻配送](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

地域ごとに棒が二本です。定刻と遅れです。

### 週の処理量 — 小包とパレット

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![週の処理量](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

八週にわたる二つの系列です。

### 倉庫の充填 — どれだけ満つか

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![倉庫の充填](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

数値が上がるにつれ、色の移る輪が満ちます。

### 手段ごとの出荷 — 分け方

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![手段ごとの出荷](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

道路、鉄道、海、空。一つの輪に網の形です。

### 注文から玄関まで — 時間はどこへ行くか

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![注文から玄関まで](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

どの段も、そして段をまるごと飛ばす注文です。

### 履行の網

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![履行の網](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

構成図です。仕分け拠点、集配所、配送車、そしてそれらを養う仕組みです。


## 何にどの図か

| 問い | 図 | 参照 |
|---|---|---|
| どの地域が遅れますか | 横棒 | [hbar](../../2-data-charts/03-hbar/en.md) |
| 今週はどれだけ動きましたか | 折れ線 | [line](../../2-data-charts/04-line/en.md) |
| 倉庫はどれだけ満杯ですか | 計器 | [gauge](../../2-data-charts/07-gauge/en.md) |
| どう送りますか | 円 | [pie](../../2-data-charts/01-pie/en.md) |
| 時間はどこへ行きますか | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| 網はどのように見えますか | 構成図 | [archmap](../../5-architecture/01-archmap/en.md) |
