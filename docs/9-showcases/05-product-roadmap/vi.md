---
x-title: 'Sản phẩm và lộ trình — xây gì, khi nào, và gì trước'
x-desc: 'Tủ trưng bày của x-cmd/draw: sản phẩm và lộ trình. URL thật cho bản đồ sản phẩm, danh sách phát hành, kế hoạch sprint trên Gantt, lộ trình theo quý và góc phần tư ưu tiên.'
x-sidebar: lộ trình sản phẩm
x-keywords: biểu đồ lộ trình, biểu đồ Gantt, bản đồ sản phẩm, tủ trưng bày draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Tủ trưng bày draw: lộ trình sản phẩm'
      inLanguage: 'vi'
      about: 'x-cmd/draw showcase 05-product-roadmap'
---

# Sản phẩm và lộ trình — xây gì, khi nào, và gì trước

Ba hiện vật mà đội sản phẩm cứ vẽ lại: bản đồ, lịch và thứ tự ưu tiên.

### Bản đồ sản phẩm — cái gì có và ở đâu

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![Bản đồ sản phẩm](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

Tính năng, thị trường và giá thành một cây — kiểu `bubble` hợp với nhiều nhãn ngắn.

### Danh sách phát hành — ai sở hữu việc gì

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![Danh sách phát hành](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

Cùng một động cơ, kiểu `tree`: việc nhóm theo đội.

### Kế hoạch sprint — lịch

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Kế hoạch sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

Mục, việc, phụ thuộc và một mốc — tất cả trong sáu dòng chữ.

### Lộ trình theo quý — đã giao đối với đã hoạch định

```text
https://x-cmd.com/draw?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter
```

[![Lộ trình theo quý](https://x-cmd.com/draw?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter)](https://x-cmd.com/draw/explore?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter)

Cột chồng: cái đã ra đối với cái còn trong kế hoạch.

### Ưu tiên — giá trị đối với chi phí

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Ưu tiên các sáng kiến](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

Mỗi sáng kiến là một điểm: giá trị chiến lược lên trên, chi phí đầu tư sang ngang.

## Biểu đồ nào cho việc gì

| câu hỏi | biểu đồ | tham chiếu |
|---|---|---|
| Có gì, và chúng móc vào nhau ra sao? | sơ đồ tư duy | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Ai sở hữu việc nào? | sơ đồ tư duy | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Mỗi mảnh ra khi nào? | biểu đồ Gantt | [gantt](../../6-schedule/01-gantt/en.md) |
| Đã giao đối với đã hoạch định? | cột | [bar](../../2-data-charts/02-bar/en.md) |
| Làm gì trước? | góc phần tư | [quadrant](../../4-strategy/01-quadrant/en.md) |
