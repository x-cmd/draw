---
x-title: 'Kinh tế vĩ mô — chỉ số, dòng chảy và bản đồ'
x-desc: 'Tủ trưng bày của x-cmd/draw: kinh tế vĩ mô. URL thật cho GDP bình quân đầu người, lạm phát, thất nghiệp, lãi suất chính sách, dòng thương mại, rổ CPI và bản đồ phân vùng màu của GDP vùng.'
x-sidebar: kinh tế vĩ mô
x-keywords: biểu đồ kinh tế vĩ mô, biểu đồ GDP, biểu đồ lạm phát, tủ trưng bày draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Tủ trưng bày draw: kinh tế vĩ mô'
      inLanguage: 'vi'
      about: 'x-cmd/draw showcase 03-macro-economics'
---

# Kinh tế vĩ mô — chỉ số, dòng chảy và bản đồ

Những hình mang một bản tin kinh tế: mức, tỷ lệ, dòng chảy và địa lý.

### GDP bình quân đầu người — thứ hạng

```text
https://x-cmd.com/draw?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD
```

[![GDP bình quân đầu người](https://x-cmd.com/draw?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD)](https://x-cmd.com/draw/explore?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD)

Cột ngang đã sắp xếp, đơn vị ở góc: điều đáng kể là hình dạng của chênh lệch, không phải chữ số thập phân thứ ba.

### Lạm phát — đường xu hướng

```text
https://x-cmd.com/draw?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25
```

[![Tỷ lệ lạm phát](https://x-cmd.com/draw?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25)](https://x-cmd.com/draw/explore?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25)

Một đường đơn cho tỷ lệ theo thời gian. Thêm `unit=%25` là trục mang đơn vị.

### Thất nghiệp — vùng bên dưới

```text
https://x-cmd.com/draw?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25
```

[![Tỷ lệ thất nghiệp](https://x-cmd.com/draw?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25)

Cùng những con số với đường kẻ, nhưng được tô — dải bóng đọc là «tệ đến mức nào», không chỉ «bao nhiêu».

### Lãi suất chính sách — chỗ ủy ban đã dịch

```text
https://x-cmd.com/draw?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25
```

[![Lãi suất chính sách](https://x-cmd.com/draw?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25)](https://x-cmd.com/draw/explore?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25)

Những đoạn gần như phẳng đọc rõ trên một đường; nhãn ở mỗi đầu làm nốt phần còn lại.

### Dòng thương mại — hàng đi đâu

```text
https://x-cmd.com/draw?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95
```

[![Dòng thương mại](https://x-cmd.com/draw?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95)](https://x-cmd.com/draw/explore?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95)

Sankey là cách trung thực để vẽ thương mại: bề rộng chính là khối lượng.

### Rổ CPI — giá nào đã tăng

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25
```

[![Rổ CPI](https://x-cmd.com/draw?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25)

Vành xám in sạch trong một bản tin đen trắng.

### GDP theo vùng — bản đồ

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520
```

[![Các bang Hoa Kỳ · GDP bình quân đầu người](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)

Bản đồ phân vùng màu trên GeoJSON đi kèm dịch vụ — không dịch vụ bản đồ, không khóa API.

## Biểu đồ nào cho việc gì

| câu hỏi | biểu đồ | tham chiếu |
|---|---|---|
| Nền kinh tế nào giàu nhất? | cột ngang | [hbar](../../2-data-charts/03-hbar/en.md) |
| Lạm phát có đang giảm? | đường | [line](../../2-data-charts/04-line/en.md) |
| Thị trường lao động tệ đến mức nào? | vùng | [area](../../2-data-charts/05-area/en.md) |
| Ngân hàng trung ương đã làm gì? | đường | [line](../../2-data-charts/04-line/en.md) |
| Thương mại đi về đâu? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Trong rổ giá có gì? | tròn | [pie](../../2-data-charts/01-pie/en.md) |
| Khác nhau theo vùng ra sao? | bản đồ | [maps](../../8-maps/01-maps/en.md) |
