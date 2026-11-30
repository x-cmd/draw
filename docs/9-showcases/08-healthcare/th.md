---
x-title: สุขภาพ — เวลารอ ความหนาแน่น และเส้นทาง
x-desc: 'ตัวอย่าง x-cmd/draw: สุขภาพ URL จริงของเวลารอตามแผนก การมาตรวจผู้ป่วยนอก ความหนาแน่นของเตียง สัดส่วนกลุ่มโรค ระยะพักต่ออายุ เส้นทางผู้ป่วย และระบบคลินิก'
x-sidebar: สุขภาพ
x-keywords: กราฟสุขภาพ, แผงโรงพยาบาล, ข้อมูลผู้ป่วย, ตัวอย่าง draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ตัวอย่าง draw สุขภาพ'
      inLanguage: 'th'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# สุขภาพ — เวลารอ ความหนาแน่น และเส้นทาง

แผงบนผนังโรงพยาบาล และแผนภาพสองชิ้นที่ประชุมวอร์ดเถียงกันจริง

### เวลารอตามแผนก — อันดับ

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![เวลารอตามแผนก](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

หน่วยอยู่ที่มุม แถวที่รอนานสุดอยู่ตรงที่ตาไปก่อน

### ผู้ป่วยนอกตลอดปี — แนวโน้ม

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![ผู้ป่วยนอก](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

สิบสองเดือนของปริมาณ เติมใต้เส้น

### ความหนาแน่นของเตียง — ตัวเลขเดียว ตอนนี้

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![ความหนาแน่นของเตียง](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

สไตล์ reliability วงแบ่งช่วงพร้อมสเกล จึงอ่าน 78% เป็น 78%

### สัดส่วนกลุ่มโรค — วงกลม

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![สัดส่วนกลุ่มโรค](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

โดนัทโทนเทาพิมพ์สะอาดในบันทึก

### ระยะพักต่ออายุ — จุดกระจาย

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![ระยะพักต่ออายุ](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

ผู้ป่วยหนึ่งคนหนึ่งจุด ความชันคือเรื่อง

### เส้นทางผู้ป่วย — ต้นไม้ตัดสินใจ

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![เส้นทางผู้ป่วย](https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])](https://x-cmd.com/draw/explore/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])

ต้นทาง Mermaid เข้า แผนภาพออก

### ระบบคลินิก — อะไรคุยกับอะไร

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![ระบบคลินิก](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

แผนภาพสถาปัตยกรรม เส้นขอบรอบแกนคลินิก


## รูปใดสำหรับเรื่องใด

| คำถาม | รูป | อ้างอิง |
|---|---|---|
| แผนกใดเกินความจุ? | แท่งแนวนอน | [hbar](../../2-data-charts/03-hbar/en.md) |
| ปริมาณมีแนวโน้มอย่างไร? | พื้นที่ | [area](../../2-data-charts/05-area/en.md) |
| เตียงเต็มแค่ไหนในตอนนี้? | เกจ | [gauge](../../2-data-charts/07-gauge/en.md) |
| สัดส่วนกลุ่มโรคเป็นอย่างไร? | วงกลม | [pie](../../2-data-charts/01-pie/en.md) |
| อายุดันระยะพักหรือไม่? | จุดกระจาย | [scatter](../../2-data-charts/08-scatter/en.md) |
| ผู้ป่วยผ่านอะไรบ้าง? | ผังงาน | [mermaid](../../5-architecture/03-mermaid/en.md) |
| อะไรคุยกับอะไร? | แผนภาพสถาปัตยกรรม | [archmap](../../5-architecture/01-archmap/en.md) |
