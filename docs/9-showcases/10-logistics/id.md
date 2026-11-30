---
x-title: "Logistik — laju lolos, tingkat isi, dan jejaring"
x-desc: "Etalase x-cmd/draw: logistik dan rantai pasok. Tautan nyata untuk pengiriman tepat waktu menurut wilayah, laju lolos mingguan, isi gudang, kiriman menurut moda, aliran dari pesanan ke pintu, dan jejaring pemenuhan."
x-sidebar: "logistik"
x-keywords: "grafik logistik, rantai pasok, draw, etalase, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "etalase draw logistik"
      inLanguage: "id"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logistik — laju lolos, tingkat isi, dan jejaring

Gambar harian sebuah jejaring pengiriman — berapa yang bergerak, seberapa penuh gudang, dan bagaimana jejaring itu tampak di kertas.

### Pengiriman tepat waktu menurut wilayah

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Pengiriman tepat waktu menurut wilayah](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Dua batang per wilayah: tepat waktu lawan terlambat.

### Laju lolos mingguan — paket dan palet

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Laju lolos mingguan](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Dua deret sepanjang delapan minggu.

### Isi gudang — seberapa penuh

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Isi gudang](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Cincin warna beralih terisi saat angka naik.

### Kiriman menurut moda — potongannya

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Kiriman menurut moda](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Jalan, rel, laut, udara — bentuk jejaring dalam satu cincin.

### Dari pesanan ke pintu — ke mana waktu pergi

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Dari pesanan ke pintu](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Setiap tahap, dan pesanan yang melewatkan satu tahap seluruhnya.

### Jejaring pemenuhan

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Jejaring pemenuhan](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Diagram arsitektur: pusat sortir, depo, mobil antar, dan sistem yang mengisi mereka.


## Grafik mana untuk apa

| pertanyaan | grafik | rujukan |
|---|---|---|
| Wilayah mana yang terlambat? | batang datar | [hbar](../../2-data-charts/03-hbar/en.md) |
| Berapa yang bergerak minggu ini? | garis | [line](../../2-data-charts/04-line/en.md) |
| Seberapa penuh gudang? | pengukur | [gauge](../../2-data-charts/07-gauge/en.md) |
| Bagaimana cara mengirim? | lingkaran | [pie](../../2-data-charts/01-pie/en.md) |
| Ke mana waktu pergi? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Jejaring tampak seperti apa? | diagram arsitektur | [archmap](../../5-architecture/01-archmap/en.md) |
