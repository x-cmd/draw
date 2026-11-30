---
x-title: การตลาด — กรวย ช่องทาง และตัวเลขข้างหลัง
x-desc: 'ตัวอย่างของ x-cmd/draw: การตลาด URL จริงของกรวยสมัคร ส่วนแบ่งเบราว์เซอร์ การระบุช่องทาง ค่าใช้จ่ายกับ ROI แนวโน้ม CAC และกลุ่มลูกค้า'
x-sidebar: การตลาด
x-keywords: แผนภูมิการตลาด, แผนภูมิกรวย, รายงานแคมเปญ, ตัวอย่าง draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ตัวอย่าง draw การตลาด'
      inLanguage: 'th'
      about: 'x-cmd/draw showcase 04-marketing'
---

# การตลาด — กรวย ช่องทาง และตัวเลขข้างหลัง

แผนภูมิที่ประกอบเป็นการทบทวนการเติบโตหรือแคมเปญ

### กรวยสมัคร — งบรั่วตรงไหน

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![กรวยสมัคร](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

ทราฟฟิกเข้าจากสามช่องทาง ออกไปเป็นการสมัครและการซื้อ ความกว้างของแต่ละแถบคือจำนวนคน

### ส่วนแบ่งเบราว์เซอร์ — ตัวเลขพาดหัว

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![ส่วนแบ่งตลาดเบราว์เซอร์](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

สไตล์ `evil`: ชิ้นมน ค่าอยู่ข้างในวงแหวน

### การระบุช่องทาง — ปีนี้เทียบปีก่อน

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![การสมัครตามช่องทาง](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

สองแท่งต่อช่องทาง ปีนี้กับปีก่อน สไตล์ `rank` ทำมาเพื่องานนี้โดยเฉพาะ

### ค่าใช้จ่ายกับ ROI — คู่ที่ฝ่ายการเงินถามทุกครั้ง

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![ค่าใช้จ่ายกับ ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

แท่งคือค่าใช้จ่าย เส้นคือผลตอบแทน

### ต้นทุนหาลูกค้า — กำลังลงหรือไม่

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![แนวโน้ม CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

เส้นเดียวที่ลาดลงคือสไลด์ที่โน้มน้าวที่สุดในการทบทวนการเติบโต

### กลุ่มลูกค้า — มูลค่าต่อต้นทุนบริการ

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![กลุ่มลูกค้า](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

กรอบ `cross`: สองแกน จุดละกลุ่ม ไม่มีช่องให้เติม

## ใช้แผนภูมิไหนกับอะไร

| คำถาม | แผนภูมิ | อ้างอิง |
|---|---|---|
| การสมัครมาจากไหนและไปไหน | แซงกี | [sankey](../../3-relations/01-sankey/en.md) |
| ส่วนแบ่งตลาดของเราเท่าไร | วงกลม | [pie](../../2-data-charts/01-pie/en.md) |
| ช่องทางใดกำลังโต | แท่งแนวนอน | [hbar](../../2-data-charts/03-hbar/en.md) |
| ผลตอบแทนของค่าใช้จ่ายเท่าไร | ผสม | [combo](../../2-data-charts/09-combo/en.md) |
| การหาลูกค้าถูกลงหรือไม่ | เส้น | [line](../../2-data-charts/04-line/en.md) |
| กลุ่มใดควรได้งบ | สี่ส่วน | [quadrant](../../4-strategy/01-quadrant/en.md) |
