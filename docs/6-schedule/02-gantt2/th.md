---
x-title: แผนภูมิแกนต์ v2 — แหล่งเดียวกัน อีกใบหน้า
x-desc: 'แผนภูมิแกนต์ v2 ของ x-cmd/draw (`/draw/gantt2`). แหล่งแกนต์ Mermaid เดียวกับ `/draw/gantt` วาดในแบบของแผนภาพสถาปัตยกรรม แท่งระบายตามสถานะ ป้ายประจำแถว และคำอธิบายข้างล่าง'
x-sidebar: แผนภูมิแกนต์ v2
x-keywords: แผนภูมิแกนต์, 甘特图, draw, svg, แผนโครงการ, หลักไมล์
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภูมิแกนต์ v2 ของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 02-gantt2'
---

# แผนภูมิแกนต์ v2 — แหล่งเดียวกัน อีกใบหน้า

`/draw/gantt2` รับ**อินพุตเดียวกันเป๊ะ**กับ `/draw/gantt` — แหล่งแกนต์ Mermaid ใน `m=` — แล้ววาดในแบบของแผนภาพสถาปัตยกรรม แท่งระบายตามสถานะ ป้ายทุกแถว และคำอธิบายข้างล่าง

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![แกนต์ v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `m=` | แหล่งแกนต์ | — |
| `scale=` | แกนเวลา คือ `day`, `week` หรือ `month` | อัตโนมัติ |
| `t=` | รูปลักษณ์ (ตระกูลสี) | — |
| `title=` | ชื่อแผนภูมิ | — |
| `w=` / `h=` | ขนาดผ้าใบ | ขนาดตามธรรมชาติ |

## 2. อะไรต่างจาก `/draw/gantt`

แหล่งเดียวกัน งานเดียวกัน วันที่เดียวกัน สิ่งที่เปลี่ยนคือ

- **แท่งระบายตามสถานะ** — done, active, critical — ไม่ใช่เทากลาง ๆ เพื่อให้อ่านสถานะของแผนได้ในพริบตา
- **ทุกแถวมีป้าย** — `D` `A` `C` `M` — ป้ายแบบเดียวกับที่แผนภาพสถาปัตยกรรมติดบนโหนด
- **คำอธิบายนับสถานะ** เหมือนคำอธิบายของแผนภาพสถาปัตยกรรมที่นับชนิดของโหนด

`/draw/gantt` เก่าไม่ถูกแตะ และคงรูปของตัวเอง

## 3. ข้อควรระวัง

- **แหล่งเดียวกับที่อยู่เก่า** — ถ้าที่นั่นใช้ได้ ที่นี่ก็ใช้ได้
- **อ่านได้แค่วันที่ `YYYY-MM-DD`** — กฎเดียวกับเดิม
- **`+` ในชื่องานต้องเข้ารหัส** (`%2B`) — ในคำขอ `+` เปล่าหมายถึงช่องว่าง
