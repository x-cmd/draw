---
x-title: "Lojistik — iş hacmi, doluluk ve ağ"
x-desc: "x-cmd/draw vitrini: lojistik ve tedarik zinciri. Bölgeye göre zamanında teslim, haftalık iş hacmi, depo doluluğu, taşıma türüne göre gönderi, siparişten kapıya akış ve karşılama ağı için gerçek çağrılar."
x-sidebar: "lojistik"
x-keywords: "lojistik grafiği, tedarik zinciri, draw, vitrin, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw vitrini lojistik"
      inLanguage: "tr"
      about: "x-cmd/draw showcase 10-logistics"
---

# Lojistik — iş hacmi, doluluk ve ağ

Bir teslim ağının günlük resmi — ne kadar yer değiştirdi, depolar ne kadar dolu ve ağ kâğıt üzerinde nasıl duruyor.

### Bölgeye göre zamanında teslim

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Bölgeye göre zamanında teslim](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Bölge başına iki çubuk: zamanında karşı geç.

### Haftalık iş hacmi — koli ve palet

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Haftalık iş hacmi](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Sekiz hafta boyunca iki dizi.

### Depo doluluğu — ne kadar dolu

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Depo doluluğu](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Sayı yükseldikçe geçişli halka dolar.

### Taşıma türüne göre gönderi — kesit

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Taşıma türüne göre gönderi](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Kara, ray, deniz, hava — ağın biçimi tek halkada.

### Siparişten kapıya — zaman nereye gider

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Siparişten kapıya](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Her basamak ve bir basamağı bütünüyle atlayan siparişler.

### Karşılama ağı

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Karşılama ağı](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Mimari diyagram: aktarma, depo, dağıtım aracı ve onları besleyen düzen.


## Ne için hangi grafik

| soru | grafik | gönderi |
|---|---|---|
| Hangi bölge geç kalır? | yatay çubuklar | [hbar](../../2-data-charts/03-hbar/en.md) |
| Bu hafta ne kadar yer değiştirdi? | çizgi | [line](../../2-data-charts/04-line/en.md) |
| Depolar ne kadar dolu? | gösterge | [gauge](../../2-data-charts/07-gauge/en.md) |
| Nasıl gönderilir? | daire | [pie](../../2-data-charts/01-pie/en.md) |
| Zaman nereye gider? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Ağ nasıl görünür? | mimari diyagram | [archmap](../../5-architecture/01-archmap/en.md) |
