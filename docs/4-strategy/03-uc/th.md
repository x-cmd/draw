---
x-title: แผนภาพกรณีการใช้งาน — ใครใช้ และใช้ทำอะไร
x-desc: 'แผนภาพกรณีการใช้งานของ x-cmd/draw (`/draw/uc`) ผู้กระทำเป็นรูปคนขีด กรณีการใช้งานเป็นวงรี ขอบเขตระบบ และความ의존 `<<include>>` / `<<extend>>` พารามิเตอร์: `n=` สมาชิก (`id;actor|label` หรือ `id;uc|label`), `e=` ความสัมพันธ์, `b=` ขอบเขต, `title=`, `w=/h=`.'
x-sidebar: แผนภาพกรณีการใช้งาน
x-keywords: 'แผนภาพกรณีการใช้งาน, draw, svg, uml, ผู้กระทำ, ขอบเขตระบบ'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภาพกรณีการใช้งานของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 03-uc'
---

# แผนภาพกรณีการใช้งาน — ใครใช้ และใช้ทำอะไร

ผู้กระทำอยู่ซ้ายเป็นรูปคนขีด กรณีการใช้งานอยู่ขวาเป็นวงรี และตัวระบบถูกใส่กรอบล้อมรอบ

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![draw เอาไว้ทำอะไร](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
| --- | --- | --- |
| `n=` | สมาชิก: `id;actor\|label[;sub]` หรือ `id;uc\|label[;sub]` | — |
| `e=` | ความสัมพันธ์: `from;to[;label]` | — |
| `b=` | ขอบเขตระบบ: `label;id id …` | — |
| `actors=` | วางผู้กระทำทางขวาแทนทางซ้าย | `left` |
| `title=` | ชื่อไดอะแกรม | — |
| `w=` / `h=` | ขนาดผ้าใบ | ขนาดตามธรรมชาติ |
| `v=` | ตรึงคำตอบไว้ที่รุ่นหนึ่ง | ล่าสุด |

## 2. วาดอย่างไร

- **ผู้กระทำ** เป็นรูปคนขีดเรียงเป็นคอลัมน์ **กรณีการใช้งาน** เป็นวงรีในคอลัมน์ของตัวเอง `actors=right` สลับสองฝั่ง
- **ความสัมพันธ์เป็นเส้นตั้งฉาก** — ออกจากผู้กระทำ วิ่งลงตามช่องระหว่างสองคอลัมน์ แล้วเข้าวงรี ดังนั้นผู้กระทำคนเดียวที่โยงหลายกรณีจะไม่วาดทับวงรี
- **ความสัมพันธ์** เป็นเส้นทึบ ป้าย `<<include>>` หรือ `<<extend>>` ทำให้เป็นเส้นประแบบพึ่งพา — วิธีที่ UML บอกว่า «กรณีนี้ต้องใช้กรณีนั้นเสมอ»
- **ขอบเขตระบบ** (`b=`) คือกล่องเส้นประรอบกรณีการใช้งาน

## 3. ข้อควรระวัง

- **ชนิดต้องเป็น `actor` หรือ `uc`** — อย่างอื่นได้ 400
- **ขอบเขตกรอบเฉพาะกรณีการใช้งาน** — ใส่ผู้กระทำเข้าไป กล่องจะล้อมผู้กระทำด้วย
- **กรณีการใช้งานเรียงเป็นคอลัมน์เดียว** — ลำดับใน URL คือลำดับจากบนลงล่าง
- **`+` ในป้ายต้องเข้ารหัส** (`%2B`) เหมือนที่อื่น
