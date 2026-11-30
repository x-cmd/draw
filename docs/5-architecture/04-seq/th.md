---
x-title: แผนภาพลำดับ — ใครพูดกับใคร และตามลำดับใด
x-desc: 'แผนภาพลำดับของ x-cmd/draw (`/draw/seq`) ผู้มีส่วนร่วมอยู่ด้านบน หนึ่งข้อความต่อหนึ่งบรรทัด เวลาเดินลง — ลำดับของพารามิเตอร์ `e=` คือลำดับของข้อความ พารามิเตอร์: `n=` ผู้มีส่วนร่วม, `e=` ข้อความ (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: แผนภาพลำดับ
x-keywords: แผนภาพลำดับ, draw, svg, uml, ปฏิสัมพันธ์, เส้นชีวิต
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภาพลำดับของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 04-seq'
---

# แผนภาพลำดับ — ใครพูดกับใคร และตามลำดับใด

แผนภาพลำดับจริง: ผู้มีส่วนร่วมเรียงอยู่ด้านบน ทุกข้อความตกคนละบรรทัด เวลาเดินลง
**ลำดับของพารามิเตอร์ `e=` ใน URL คือลำดับของข้อความ** — เขียนตามที่เกิดขึ้น

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![คำขอหนึ่งครั้ง](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `n=` | ผู้มีส่วนร่วม: `id;type;label[;sub][;pos]` — คนละหนึ่ง | — |
| `e=` | ข้อความ: `from;to[;label][;dash]` — ซ้ำตามลำดับที่เกิด | — |
| `f=` | กิ่ง: `kind;guard;start;end` — ดัชนีข้อความ รวมทั้งสองปลาย | — |
| `title=` | ชื่อแผนภาพ | — |
| `w=` / `h=` | ขนาดผืนผ้าใบ | ขนาดตามธรรมชาติ |
| `v=` | ตรึงคำตอบไว้ที่รุ่นหนึ่ง | ล่าสุด |

ชนิดของผู้มีส่วนร่วมเหมือนที่อื่น — `fe` (แอปของคุณ), `be` (บริการ), `db`
(ที่เก็บ), `cloud`, `ext`, `sec`, `bus`, `svc` — และพวกมันกำหนดสีของกล่องหัว

## 2. วาดอย่างไร

- **ผู้มีส่วนร่วม**นั่งแถวเดียว `pos` (`r0c0`, `r0c1`, …) บอกว่าคอลัมน์ไหน
- **เส้นชีวิต**ทอดลงจากกล่องของผู้มีส่วนร่วมแต่ละคน
- **ข้อความ**คือลูกศรจากเส้นชีวิตหนึ่งไปอีกเส้น อยู่บรรทัดของตัวเอง
- **การตอบกลับ**คือลูกศรเดียวกันแบบเส้นประ — เขียน `dash` เป็นช่องสุดท้าย: `e=worker;app;200 with metadata;dash`
- **แถบการทำงาน** — แถบเส้นบางบนเส้นชีวิต — ชี้ช่วงที่ผู้มีส่วนร่วมนั้นไม่ว่าง: จากข้อความที่รับ จนถึงข้อความถัดไปที่ส่ง

## 3. แฟรกเมนต์ — alt / else / opt / loop

กิ่งคือกล่องรอบข้อความที่ครอบ `f=kind;guard;start;end` บอกว่าอันไหน:
**ดัชนีข้อความคือลำดับของพารามิเตอร์ `e=`** นับจากศูนย์

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** ที่ตามด้วย **`else`** ใช้กล่องเดียวกัน มีเส้นประคั่นสองกิ่ง — วิธีของ UML ที่บอกว่า «เกิดอย่างใดอย่างหนึ่ง»
- **`opt`** (ไม่บังคับ), **`loop`**, **`par`** และ **`break`** เป็นกล่องธรรมดา
- ชนิดอยู่ช่องแรก ดังนั้นป้ายบนกล่องอ่านว่า `alt [ok]`

## 4. ข้อควรระวัง

- **ลำดับใน URL คือลำดับเวลา** เอนจินไม่เรียง ข้อความ 1 อยู่บรรทัดแรก ข้อความ 2 อยู่บรรทัดที่สอง
- **`+` ในป้ายต้องเข้ารหัส** (`%2B`) — ใน query `+` เปล่าหมายถึงช่องว่าง
- **ข้อความถึงผู้มีส่วนร่วมที่ไม่มีอยู่เป็น 400** ไม่ใช่ลูกศรที่หายไปเงียบ ๆ
- **ผู้มีส่วนร่วมต้องมี `pos`** (`r0c0`, `r0c1`, …) ไม่งั้นจะทับคนอื่น
- **ดัชนีของแฟรกเมนต์ต้องมีอยู่** — `f=alt;ok;0;9` บนข้อความสามข้อความเป็น 400 ไม่ใช่กล่องที่ถูกตัดเงียบ ๆ
