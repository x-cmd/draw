---
x-title: แผนภาพกระแสข้อมูล — ข้อมูลไปทางไหน
x-desc: 'แผนภาพกระแสข้อมูลของ x-cmd/draw (`/draw/dataflow`) โหนดคือกระบวนการ ที่เก็บ แหล่ง และทางออก เส้นเชื่อมถือข้อมูล ใช้โมเดล URL เดียวกับแผนภาพสถาปัตยกรรม: `n=` / `e=` / `b=`.'
x-sidebar: กระแสข้อมูล
x-keywords: แผนภาพกระแสข้อมูล, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภาพกระแสข้อมูลของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 02-dataflow'
---

# แผนภาพกระแสข้อมูล — ข้อมูลไปทางไหน

โหนดสี่ชนิด เส้นเชื่อมแบบเดียว และชื่อข้อมูลอยู่บนเส้นเชื่อม ใช้โมเดล URL เดียวกับแผนภาพสถาปัตยกรรม คือผังอยู่ใน URL

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![กระแสข้อมูล](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

นี่คือไปป์ไลน์ของ draw เอง URL เข้ามา ถูกแยกส่วน เลือกสกิน กลายเป็น SVG หรือไปที่ที่เก็บลิงก์สั้น

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `n=` | โหนด: `id;type;label[;sub][;pos]` | — |
| `e=` | กระแส: `from;to[;label]` | — |
| `b=` | กลุ่ม: `label;id id …` | — |
| `title=` | ชื่อแผนภาพ | — |
| `w=` / `h=` | ขนาดผ้าใบ | ขนาดตามธรรมชาติ |

## 2. คำศัพท์

| ชนิด | คืออะไร | รูป |
|---|---|---|
| `process` | สิ่งที่แปลงข้อมูล | กล่อง |
| `store` | ที่ที่ข้อมูลหยุดอยู่ | ทรงกระบอก |
| `source` | ที่ที่ข้อมูลเข้า | วงกลม |
| `sink` | ที่ที่ข้อมูลออก | วงกลม |

คำอธิบายด้านล่างนับแต่ละชนิด เช่นเดียวกับแผนภาพสถาปัตยกรรม

## 3. ข้อควรระวัง

- **ชนิดต้องเป็นหนึ่งในสี่** — นอกนั้นเป็น 400 ที่แจกแจงสี่ชนิดนั้น
- **โหนดที่ไม่มีตำแหน่งจะถูกจัดให้** — ทีละแถว ไม่เกินสิบสองคอลัมน์ ใส่ตำแหน่ง (`r0c1`) เมื่อต้องการที่ที่แน่นอน
- **ใส่ชื่อข้อมูลบนเส้นเชื่อม** (`e=parse;store;write parquet`) — ป้ายของเส้นเชื่อมทำให้มันเป็น*กระแสข้อมูล* ไม่ใช่แค่การพึ่งพา
