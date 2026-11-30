---
x-title: "Tài chính — phân bổ, rủi ro và phễu thương vụ"
x-desc: "Tủ mẫu của x-cmd/draw: tài chính. Liên kết thật cho phân bổ tài sản, lợi suất so với mốc, lợi suất so với rủi ro, doanh thu và biên lợi nhuận, bốn lối của một mảng kinh doanh và phễu thương vụ."
x-sidebar: "tài chính"
x-keywords: "biểu đồ tài chính, báo cáo danh mục, biểu đồ rủi ro, draw, tủ mẫu, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "tủ mẫu draw tài chính"
      inLanguage: "vi"
      about: "x-cmd/draw showcase 09-finance"
---

# Tài chính — phân bổ, rủi ro và phễu thương vụ

Các biểu đồ hợp thành một lần xem xét đầu tư theo quý, và một sơ đồ quyết định số phận của một mảng kinh doanh.

### Phân bổ tài sản — lát cắt

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Phân bổ tài sản](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Một vòng, năm ô; thang xám in được.

### Lợi suất lũy kế so với mốc

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Lợi suất lũy kế so với mốc](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Hai đường gần trùng nhau — danh mục nhích thêm một chút.

### Lợi suất so với rủi ro — mép hiệu quả nằm ở đâu

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Lợi suất so với rủi ro](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Mỗi điểm là một danh mục; những điểm trên bên trái là những điểm hiệu quả.

### Doanh thu và biên lợi nhuận — cặp mà ban giám đốc hỏi

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Doanh thu và biên lợi nhuận](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Cột cho doanh thu, một đường cho biên lợi nhuận.

### Bốn lối của một mảng kinh doanh

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Bốn lối](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

La bàn: bỏ vốn, giữ, thu nhỏ hoặc rút, từ giữa tỏa ra.

### Phễu thương vụ — rò ở đâu

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Phễu thương vụ](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Dòng hẹp ở đâu, và hẹp bao nhiêu.


## Biểu đồ nào cho việc gì

| câu hỏi | biểu đồ | chiếu tới |
|---|---|---|
| Danh mục chia thế nào? | tròn | [pie](../../2-data-charts/01-pie/en.md) |
| Có vượt mốc không? | đường | [line](../../2-data-charts/04-line/en.md) |
| Đổi lại rủi ro được gì? | phân tán | [scatter](../../2-data-charts/08-scatter/en.md) |
| Doanh thu và biên lợi nhuận cùng lúc | kết hợp | [combo](../../2-data-charts/09-combo/en.md) |
| Làm gì với mảng này? | la bàn | [compass](../../4-strategy/02-compass/en.md) |
| Dòng rò ở đâu? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
