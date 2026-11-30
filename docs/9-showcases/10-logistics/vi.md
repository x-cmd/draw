---
x-title: "Hậu cần — thông lượng, mức đầy và mạng"
x-desc: "Tủ mẫu của x-cmd/draw: hậu cần và chuỗi cung ứng. Liên kết thật cho giao đúng hạn theo vùng, thông lượng tuần, độ đầy của kho, lô hàng theo cách, dòng từ đơn đến cửa và mạng thực hiện."
x-sidebar: "hậu cần"
x-keywords: "biểu đồ hậu cần, chuỗi cung ứng, draw, tủ mẫu, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "tủ mẫu draw hậu cần"
      inLanguage: "vi"
      about: "x-cmd/draw showcase 10-logistics"
---

# Hậu cần — thông lượng, mức đầy và mạng

Bức tranh hằng ngày của một mạng giao hàng — đã chuyển bao nhiêu, kho đầy đến mức nào, và trên giấy mạng trông ra sao.

### Giao đúng hạn theo vùng

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Giao đúng hạn theo vùng](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Mỗi vùng hai thanh: đúng hạn đối với trễ.

### Thông lượng tuần — bưu kiện và tấm kê hàng

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Thông lượng tuần](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Hai chuỗi suốt tám tuần.

### Độ đầy của kho — đầy đến mức nào

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Độ đầy của kho](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

Vòng chuyển sắc đầy lên khi số tăng.

### Lô hàng theo cách — lát cắt

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Lô hàng theo cách](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Đường bộ, đường ray, biển, không — hình mạng trong một vòng.

### Từ đơn đến cửa — thời gian đi đâu

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![Từ đơn đến cửa](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Mỗi chặng, và những đơn bỏ hẳn một chặng.

### Mạng thực hiện

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Mạng thực hiện](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Sơ đồ kiến trúc: điểm phân loại, kho trung chuyển, xe giao và hệ thống nuôi chúng.


## Biểu đồ nào cho việc gì

| câu hỏi | biểu đồ | chiếu tới |
|---|---|---|
| Vùng nào trễ? | thanh ngang | [hbar](../../2-data-charts/03-hbar/en.md) |
| Tuần này chuyển bao nhiêu? | đường | [line](../../2-data-charts/04-line/en.md) |
| Kho đầy đến mức nào? | đồng hồ | [gauge](../../2-data-charts/07-gauge/en.md) |
| Gửi bằng cách nào? | tròn | [pie](../../2-data-charts/01-pie/en.md) |
| Thời gian đi đâu? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Mạng trông ra sao? | sơ đồ kiến trúc | [archmap](../../5-architecture/01-archmap/en.md) |
