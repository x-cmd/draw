---
x-title: 'Tiếp thị — phễu, kênh và những con số phía sau'
x-desc: 'Tủ trưng bày của x-cmd/draw: tiếp thị. URL thật cho phễu đăng ký, thị phần trình duyệt, quy nạp kênh, chi tiêu đối với ROI, xu hướng CAC và các phân khúc khách hàng.'
x-sidebar: tiếp thị
x-keywords: biểu đồ tiếp thị, biểu đồ phễu, báo cáo chiến dịch, tủ trưng bày draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Tủ trưng bày draw: tiếp thị'
      inLanguage: 'vi'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Tiếp thị — phễu, kênh và những con số phía sau

Những biểu đồ hợp thành một buổi rà soát tăng trưởng hoặc chiến dịch.

### Phễu đăng ký — ngân sách rò ở đâu

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Phễu đăng ký](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Lưu lượng vào từ ba kênh, ra thành đăng ký và mua hàng. Bề rộng mỗi dải là số người.

### Thị phần trình duyệt — con số trên đề mục

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Thị phần trình duyệt](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Kiểu `evil`: cung tròn, giá trị nằm trong vành.

### Quy nạp kênh — năm nay đối với năm trước

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Đăng ký theo kênh](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Hai cột mỗi kênh, năm nay và năm trước. Kiểu `rank` được làm đúng cho việc này.

### Chi tiêu và ROI — cặp mà giám đốc tài chính hỏi

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Chi tiêu và ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Cột cho chi tiêu, một đường cho phần thu lại.

### Chi phí có khách — nó có đang giảm?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Xu hướng CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Một đường đi xuống là trang thuyết trình thuyết phục nhất trong buổi rà soát tăng trưởng.

### Phân khúc — giá trị đối với chi phí phục vụ

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Phân khúc khách hàng](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Khung `cross`: hai trục, một điểm mỗi phân khúc, không có ô để điền.

## Biểu đồ nào cho việc gì

| câu hỏi | biểu đồ | tham chiếu |
|---|---|---|
| Đăng ký đến từ đâu và đi đâu? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Thị phần của chúng ta là bao nhiêu? | tròn | [pie](../../2-data-charts/01-pie/en.md) |
| Kênh nào đang tăng? | cột ngang | [hbar](../../2-data-charts/03-hbar/en.md) |
| Phần thu lại của chi tiêu là bao nhiêu? | kết hợp | [combo](../../2-data-charts/09-combo/en.md) |
| Việc có khách có đang rẻ hơn? | đường | [line](../../2-data-charts/04-line/en.md) |
| Phân khúc nào đáng nhận ngân sách? | góc phần tư | [quadrant](../../4-strategy/01-quadrant/en.md) |
