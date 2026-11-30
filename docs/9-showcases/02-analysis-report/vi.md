---
x-title: Báo cáo phân tích — những con số làm nên một báo cáo
x-desc: 'Tủ trưng bày của x-cmd/draw: báo cáo phân tích. URL thật cho độ trễ đối với tải, đồng hồ tỷ lệ đạt của CI, phiếu điểm radar, khối lượng đối với tỷ lệ, doanh thu đối với biên lợi nhuận và độ phân tán thời lượng kiểm thử.'
x-sidebar: báo cáo phân tích
x-keywords: 'biểu đồ báo cáo phân tích, bảng điều khiển, tủ trưng bày draw, svg, số liệu'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'tủ trưng bày draw của báo cáo phân tích'
      inLanguage: 'vi'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Báo cáo phân tích — những con số làm nên một báo cáo

Một nắm hình dạng mà báo cáo quý, bảng sức khỏe hay buổi duyệt thiết kế cứ với tới.

### Độ trễ đối với tải — chỗ đường cong gãy

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Độ trễ đối với tải](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Mỗi điểm là một lần đo; hình đám mây cho biết độ trễ xuống dốc từ từ hay rơi khỏi vách đá.

### Một con số, ngay bây giờ — tỷ lệ đạt của CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Tỷ lệ đạt của CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Đồng hồ là hình đúng cho một con số bạn muốn đọc trong một cái nhìn.

### Phiếu điểm — năm trục, một hình

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Chất lượng bản dựng](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar cho một hồ sơ: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — một hình thay cho một bảng.

### Khối lượng và tỷ lệ — hai thước, một biểu đồ

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Lượt tải và tăng trưởng](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Cột cho số tuyệt đối, đường cho tỷ lệ — biểu đồ `combo` giữ cả hai trong một khung.

### Doanh thu và biên — cặp kinh điển

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Doanh thu và biên](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Cùng hình `combo`, mặc cho in: doanh thu bằng cột, biên bằng đường.

### Thời lượng kiểm thử — độ phân tán, không chỉ trung bình

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Thời lượng kiểm thử](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Hai thanh mỗi bộ (`p50` và `p95`) để cái đuôi hiện cạnh trường hợp điển hình.

## Biểu đồ nào cho câu hỏi nào

| câu hỏi | biểu đồ | tham chiếu |
| --- | --- | --- |
| Có xuống cấp khi tải không? | phân tán | [scatter](../../2-data-charts/08-scatter/en.md) |
| Con số duy nhất ngay bây giờ là gì? | đồng hồ | [gauge](../../2-data-charts/07-gauge/en.md) |
| Chúng ta chấm thế nào trên năm trục? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Một số đếm và một tỷ lệ cùng nhau | biểu đồ kết hợp | [combo](../../2-data-charts/09-combo/en.md) |
| Một giá trị và một phần trăm cùng nhau | biểu đồ kết hợp | [combo](../../2-data-charts/09-combo/en.md) |
| Trung vị và cái đuôi | thanh ngang | [hbar](../../2-data-charts/03-hbar/en.md) |
