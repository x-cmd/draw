---
x-title: รายงานวิเคราะห์ — ตัวเลขที่รายงานประกอบขึ้นมา
x-desc: 'ตู้โชว์ของ x-cmd/draw: รายงานวิเคราะห์ URL จริงสำหรับความหน่วงต่อโหลด เกจอัตราผ่านของ CI บัตรคะแนนเรดาร์ ปริมาณต่ออัตรา รายได้ต่อมาร์จิน และการกระจายของระยะเวลาทดสอบ'
x-sidebar: รายงานวิเคราะห์
x-keywords: 'แผนภูมิรายงานวิเคราะห์, แดชบอร์ด, ตู้โชว์ draw, svg, เมตริก'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ตู้โชว์ draw ของรายงานวิเคราะห์'
      inLanguage: 'th'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# รายงานวิเคราะห์ — ตัวเลขที่รายงานประกอบขึ้นมา

รูปร่างหยิบมือที่รายงานรายไตรมาส แดชบอร์ดสุขภาพ หรือการทบทวนงานออกแบบเอื้อมหยิบซ้ำ ๆ

### ความหน่วงต่อโหลด — จุดที่เส้นโค้งหัก

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![ความหน่วงต่อโหลด](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

แต่ละจุดคือการวัดหนึ่งครั้ง รูปร่างของกลุ่มจุดบอกว่าความหน่วงแย่ลงอย่างนุ่มนวล หรือตกจากหน้าผา

### ตัวเลขเดียว ตอนนี้ — อัตราผ่านของ CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![อัตราผ่านของ CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

เกจคือรูปร่างที่ถูกสำหรับตัวเลขเดียวที่คุณอยากอ่านในพริบตา

### บัตรคะแนน — ห้าแกน ภาพเดียว

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![คุณภาพของบิลด์](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

เรดาร์สำหรับโปรไฟล์: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — ภาพเดียวแทนตาราง

### ปริมาณและอัตรา — สองมาตรวัด แผนภูมิเดียว

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![การดาวน์โหลดและการเติบโต](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

แท่งสำหรับจำนวนสัมบูรณ์ เส้นสำหรับอัตรา — แผนภูมิ `combo` เก็บทั้งสองไว้ในกรอบเดียว

### รายได้และมาร์จิน — คู่คลาสสิก

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![รายได้และมาร์จิน](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

รูปร่าง `combo` เดียวกัน แต่งสำหรับพิมพ์: รายได้เป็นคอลัมน์ มาร์จินเป็นเส้น

### ระยะเวลาทดสอบ — การกระจาย ไม่ใช่แค่ค่าเฉลี่ย

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![ระยะเวลาทดสอบ](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

สองแท่งต่อชุด (`p50` กับ `p95`) เพื่อให้หางเห็นข้างกรณีทั่วไป

## แผนภูมิไหนสำหรับคำถามไหน

| คำถาม | แผนภูมิ | อ้างอิง |
| --- | --- | --- |
| แย่ลงเมื่อมีโหลดหรือไม่? | การกระจาย | [scatter](../../2-data-charts/08-scatter/en.md) |
| ตัวเลขเดียวตอนนี้คืออะไร? | เกจ | [gauge](../../2-data-charts/07-gauge/en.md) |
| เราได้คะแนนบนห้าแกนอย่างไร? | เรดาร์ | [radar](../../2-data-charts/06-radar/en.md) |
| จำนวนกับอัตราด้วยกัน | แผนภูมิผสม | [combo](../../2-data-charts/09-combo/en.md) |
| ค่ากับเปอร์เซ็นต์ด้วยกัน | แผนภูมิผสม | [combo](../../2-data-charts/09-combo/en.md) |
| มัธยฐานกับหาง | แท่งนอน | [hbar](../../2-data-charts/03-hbar/en.md) |
