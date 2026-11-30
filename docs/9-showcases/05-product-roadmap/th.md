---
x-title: ผลิตภัณฑ์และแผนงาน — สร้างอะไร เมื่อไร และอะไรก่อน
x-desc: 'ตัวอย่างของ x-cmd/draw: ผลิตภัณฑ์และแผนงาน URL จริงของแผนที่ผลิตภัณฑ์ รายการตรวจก่อนปล่อย แผนสปรินต์บน Gantt แผนงานรายไตรมาส และจตุภาคความสำคัญ'
x-sidebar: แผนงานผลิตภัณฑ์
x-keywords: แผนภูมิแผนงาน, แผนภูมิ Gantt, แผนที่ผลิตภัณฑ์, ตัวอย่าง draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ตัวอย่าง draw แผนงานผลิตภัณฑ์'
      inLanguage: 'th'
      about: 'x-cmd/draw showcase 05-product-roadmap'
---

# ผลิตภัณฑ์และแผนงาน — สร้างอะไร เมื่อไร และอะไรก่อน

สามสิ่งที่ทีมผลิตภัณฑ์วาดใหม่ไม่หยุด: แผนที่ ตารางเวลา และลำดับความสำคัญ

### แผนที่ผลิตภัณฑ์ — มีอะไรอยู่ที่ไหน

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![แผนที่ผลิตภัณฑ์](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

ฟีเจอร์ ตลาด และราคาเป็นต้นไม้ต้นเดียว สไตล์ `bubble` เหมาะกับป้ายสั้นจำนวนมาก

### รายการตรวจก่อนปล่อย — ใครรับผิดชอบอะไร

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![รายการตรวจก่อนปล่อย](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

เครื่องยนต์เดียวกัน สไตล์ `tree`: งานจัดกลุ่มตามทีม

### แผนสปรินต์ — ตารางเวลา

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![แผนสปรินต์](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

ส่วน งาน การพึ่งพา และหมุดหมาย ทั้งหมดอยู่ในข้อความหกบรรทัด

### แผนงานรายไตรมาส — ที่ส่งแล้วกับที่วางแผน

```text
https://x-cmd.com/draw?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter
```

[![แผนงานรายไตรมาส](https://x-cmd.com/draw?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter)](https://x-cmd.com/draw/explore?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter)

แท่งซ้อน: สิ่งที่ออกไปแล้วกับสิ่งที่ยังอยู่ในแผน

### ลำดับความสำคัญ — มูลค่าต่อต้นทุน

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![ความสำคัญของโครงการ](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

แต่ละโครงการคือจุดหนึ่ง มูลค่าเชิงกลยุทธ์ขึ้นบน ต้นทุนการลงทุนไปทางขวาง

## ใช้แผนภูมิไหนกับอะไร

| คำถาม | แผนภูมิ | อ้างอิง |
|---|---|---|
| มีอะไรอยู่ และเกี่ยวกันอย่างไร | แผนที่ความคิด | [mindmap](../../5-architecture/02-mindmap/en.md) |
| งานแต่ละชิ้นเป็นของใคร | แผนที่ความคิด | [mindmap](../../5-architecture/02-mindmap/en.md) |
| แต่ละส่วนออกเมื่อไร | แผนภูมิ Gantt | [gantt](../../6-schedule/01-gantt/en.md) |
| ที่ส่งแล้วเทียบกับที่วางแผน | แท่ง | [bar](../../2-data-charts/02-bar/en.md) |
| ทำอะไรก่อน | สี่ส่วน | [quadrant](../../4-strategy/01-quadrant/en.md) |
