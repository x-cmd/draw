---
x-title: พารามิเตอร์ — ชุดเดียว สามทางเข้า (URL / CLI / npm)
x-desc: 'อ้างอิงพารามิเตอร์ของ x-cmd/draw: แผนภูมิเดียวกันสามรูปแบบ กฎเข้ารหัส URL และปลายทางที่แต่ละชนิดใช้'
x-sidebar: พารามิเตอร์
x-keywords: พารามิเตอร์, URL, CLI, npm, การเข้ารหัส, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'พารามิเตอร์ของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 07-params'
---

# พารามิเตอร์ — ชุดเดียว สามทางเข้า (URL / CLI / npm)

**พารามิเตอร์ชุดเดียวกัน สามวิธีเขียน** ความหมายและผลลัพธ์เหมือนกัน — สลับทางเข้าไม่ต้องคิดใหม่

## สามทางเข้า

| ทางเข้า | วิธีเรียก | เหมาะกับ |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | วางใน README, issue หรือ PR; `format=png` เพื่อบันทึกภาพ |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | เรนเดอร์ในเครื่อง; นามสกุล `.png` จะแรสเตอร์ให้ |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | วาดในโปรแกรมของตัวเอง; ไม่ต้องต่อเน็ต |

## แผนภูมิเดียวกัน สามวิธี

| พารามิเตอร์ | URL | CLI | npm |
|---|---|---|---|
| ชนิดแผนภูมิ | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| หมวด | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| ค่า | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| ชื่อเรื่อง | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| หน่วย | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| สไตล์ | `t=evil` | `--theme evil` (หรือ `--t evil`) | `{ t: 'evil' }` |
| สว่าง/มืด | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| ขนาด | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| ป้ายค่า | `num=all` | `--num all` | `{ num: 'all' }` |
| พารามิเตอร์ซ้ำ | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> แฟล็กยาวของ CLI คือชื่อพารามิเตอร์ของคิวรี (`--theme` = `t=`, `--width` = `w=`)
> แฟล็กที่ไม่รู้จักจะส่งผ่านเป็นพารามิเตอร์คิวรีตรง ๆ แฟล็กที่ซ้ำคือพารามิเตอร์ที่ซ้ำ
> CLI รับสตริงคิวรีเปล่าได้ด้วย:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## กฎเข้ารหัส URL

| อักขระ | เขียนเป็น | เพราะ |
|---|---|---|
| ช่องว่าง | `%20` | ไม่ใช่ `+` — `+` ในสตริงคิวรีถูกอ่านเป็นช่องว่าง |
| `+` (เครื่องหมายบวกจริง) | `%2B` | เมื่อชื่อขึ้นต้นด้วยบวก (`C++`) |
| `&` | `%26` | มันคั่นพารามิเตอร์ |
| `=` | `%3D` | มันคั่นคีย์กับค่า |
| `;` | `%3B` | ไวยากรณ์โหนดสถาปัตยกรรมใช้อัฒภาค ให้ escape ในชื่อ |
| `#` | `%23` | มันขึ้นต้น fragment |
| `<` `>` | `%3C` `%3E` | สำหรับสัญกรณ์ UML อย่าง `<<include>>` |
| ภาษาจีน | เข้ารหัสเปอร์เซ็นต์ | เบราว์เซอร์ทำให้ URL ที่เขียนมือต้องเป็น UTF-8 |

`;` `=` `,` `:` `/` `@` ไม่ต้อง escape — ไวยากรณ์สถาปัตยกรรม `n=` `e=` `b=` อาศัยพวกนี้แยกฟิลด์

## แต่ละชนิดใช้ปลายทางไหน

| ทางเข้า | ปลายทาง | ชนิด |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | ชั้น ECharts: กราฟแรง, ความสัมพันธ์วงกลม, sunburst, treemap, กรวย, theme river, แผนที่… |
| **arch2** | `/draw/arch2?n=…&e=…` | สถาปัตยกรรม v2 (ลงสีตามชนิด พร้อมคำอธิบาย) |
| **archmap** | `/draw/archmap?n=…&e=…` | สถาปัตยกรรม (กล่องเรียบ) |
| **mermaid** | `/draw/mermaid?m=…` | ผังงาน Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | ลำดับ, กรณีใช้งาน, ERD, คลาส, กระแสข้อมูล, วงจรชีวิต |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | แผนที่ความคิด |
| **tokei** | `/draw/tokei?langs=…` | องค์ประกอบของโค้ด |

## สองลิงก์ สองงาน

| ลิงก์ | คืออะไร |
|---|---|
| `https://x-cmd.com/draw?type=…` | **ภาพ** — SVG/PNG พร้อมฝัง |
| `https://x-cmd.com/draw/explore?type=…` | **ตัวแก้ไข** — แผนภูมิข้างตาราง แก้ช่องแล้ววาดใหม่ จากนั้นคัดลอก URL ของภาพ |

การ์ดทุกใบบนหน้าเดโม (`/draw/demo`) มีปุ่ม "คัดลอก URL ภาพ" และปุ่มนั้นคัดลอกลิงก์แรก
