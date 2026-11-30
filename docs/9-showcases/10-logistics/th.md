---
x-title: "โลจิสติกส์ — ปริมาณผ่าน อัตราเต็ม และข่าย"
x-desc: "ชุดตัวอย่างของ x-cmd/draw: โลจิสติกส์และห่วงโซ่อุปทาน ปลายทางจริงสำหรับของถึงตรงเวลาตามเขต ปริมาณผ่านรายสัปดาห์ ความเต็มของคลัง ของส่งตามวิธี กระแสจากคำสั่งถึงหน้าบ้าน และข่ายการทำให้ครบ"
x-sidebar: "โลจิสติกส์"
x-keywords: "กราฟโลจิสติกส์, ห่วงโซ่อุปทาน, draw, ชุดตัวอย่าง, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "ชุดตัวอย่าง draw โลจิสติกส์"
      inLanguage: "th"
      about: "x-cmd/draw showcase 10-logistics"
---

# โลจิสติกส์ — ปริมาณผ่าน อัตราเต็ม และข่าย

ภาพรายวันของข่ายส่งของ เคลื่อนไปเท่าใด คลังเต็มเพียงใด และบนกระดาษข่ายหน้าตาเป็นอย่างไร

### ของถึงตรงเวลาตามเขต

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![ของถึงตรงเวลาตามเขต](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

เขตละสองแท่ง ตรงเวลากับช้า

### ปริมาณผ่านรายสัปดาห์ — พัสดุกับแท่นวาง

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![ปริมาณผ่านรายสัปดาห์](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

สองชุดตลอดแปดสัปดาห์

### ความเต็มของคลัง — เต็มเพียงใด

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![ความเต็มของคลัง](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

วงแหวนไล่สีเต็มเมื่อตัวเลขขึ้น

### ของส่งตามวิธี — การตัด

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![ของส่งตามวิธี](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

ถนน ราง ทะเล อากาศ รูปร่างของข่ายในวงเดียว

### จากคำสั่งถึงหน้าบ้าน — เวลาไปทางไหน

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![จากคำสั่งถึงหน้าบ้าน](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

ทุกขั้น และคำสั่งที่ข้ามทั้งขั้น

### ข่ายการทำให้ครบ

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![ข่ายการทำให้ครบ](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

แผนสถาปัตยกรรม: ศูนย์คัดแยก จุดพัก รถส่ง และระบบที่เลี้ยงพวกมัน


## กราฟใดสำหรับเรื่องใด

| คำถาม | กราฟ | ที่อ้าง |
|---|---|---|
| เขตใดช้า | แท่งนอน | [hbar](../../2-data-charts/03-hbar/en.md) |
| สัปดาห์นี้เคลื่อนไปเท่าใด | เส้น | [line](../../2-data-charts/04-line/en.md) |
| คลังเต็มเพียงใด | มาตรวัด | [gauge](../../2-data-charts/07-gauge/en.md) |
| ส่งอย่างไร | วงกลม | [pie](../../2-data-charts/01-pie/en.md) |
| เวลาไปทางไหน | ซังกี | [sankey](../../3-relations/01-sankey/en.md) |
| ข่ายหน้าตาเป็นอย่างไร | แผนสถาปัตยกรรม | [archmap](../../5-architecture/01-archmap/en.md) |
