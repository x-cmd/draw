---
x-title: แผนที่ความคิด — ต้นไม้ของเส้นทาง สี่รูป
x-desc: 'แผนที่ความคิดของ x-cmd/draw (`/draw/mindmap`) ต้นไม้เขียนเป็นเส้นทางคั่นด้วยทับ เอนจินอนุมานพ่อแม่ พารามิเตอร์: `n=` เส้นทาง (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: แผนที่ความคิด
x-keywords: แผนที่ความคิด, 思维导图, draw, svg, แผนภาพต้นไม้, แผนงาน, แผนที่ฟีเจอร์
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนที่ความคิดของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 02-mindmap'
---

# แผนที่ความคิด — ต้นไม้ของเส้นทาง สี่รูป

ต้นไม้เขียนเป็นเส้นทางคั่นด้วยทับ เอนจินคำนวณพ่อแม่ที่ใช้ร่วมกันแล้วจัดวาง ในหนึ่งในสี่รูป

## ตัวอย่าง (สิ่งที่เห็นคือสิ่งที่ URL ให้ คลิกเพื่อสำรวจ)

### แผนที่ฟีเจอร์

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![แผนที่ฟีเจอร์ของ draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### ต้นไม้เดียวกันเป็นรายการ (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![รายการเปิดตัว](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### ภูมิทัศน์เป็นแผนที่รัศมี (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![ผู้ให้บริการและเอเจนต์ AI](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### แผนที่ที่มีป้ายสั้นจำนวนมาก (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![แผนที่ผลิตภัณฑ์](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `n=` | หนึ่งเส้นทางต่อใบ: `root/branch/leaf` — ซ้ำทุกใบ | — |
| `style=` | รูป: `organic`, `tree`, `radial` หรือ `bubble` | `organic` |
| `t=` | สกิน (ตระกูลสี) | — |
| `title=` | ชื่อแผนภาพ | — |
| `w=` / `h=` | ความกว้าง / ความสูงขั้นต่ำ | ขนาดตามธรรมชาติ |
| `v=` | ตรึงคำตอบไว้ที่รุ่นหนึ่ง | ล่าสุด |

## 2. วิธีเขียนต้นไม้

หนึ่ง `n=` ต่อใบ คั่นด้วยทับ:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

เส้นทางที่ใช้ส่วนนำร่วมกันย่อมใช้พ่อแม่ร่วมกัน **ไม่ต้องเขียนพ่อแม่** — `Launch` และ `Launch/Eng` ถูกอนุมาน แล้วเอนจินเรียงตามจำนวนลูก

ใบสามารถมี `/` ของตัวเองได้เมื่อป้ายที่แสดงต้องต่างจากเส้นทาง นี่เป็นกรณีเดียวที่เส้นทางไม่ใช่ต้นไม้

## 3. สี่รูป

| `style=` | หน้าตา | ใช้เมื่อ |
|---|---|---|
| `organic` | กิ่งแผ่ออกจากรากทางซ้าย | แผนที่ฟีเจอร์ ภูมิทัศน์ |
| `tree` | ต้นไม้จากบนลงล่าง พ่อแม่อยู่เหนือลูก | รายการ โครงร่าง |
| `radial` | รากอยู่กลาง กิ่งแผ่เป็นรัศมี | การจำแนก แผนที่ความคิด |
| `bubble` | แคปซูลมน จัดชิด | ป้ายสั้นจำนวนมาก |

## 4. ข้อควรระวัง

- **รากต้องมีกิ่ง** — เส้นทางเดียวที่ไม่มีความลึกเป็น 400 ต้นไม้ต้องมีอย่างน้อยสองชั้น
- **เส้นทางคือข้อมูลเข้าทั้งหมด**: โหนดที่ไม่ใช้ส่วนนำร่วมกับเส้นทางอื่นกลายเป็นรากที่สอง ซึ่งไม่ค่อยเป็นความตั้งใจ
- **`style=` ไม่ใช่ธีม** — มันเปลี่ยนการจัดวาง สีมาจาก `t=`
- **ลำดับไม่สำคัญ** — เอนจินเรียงตามขนาดของต้นไม้ย่อย ไม่ใช่ตามลำดับที่เขียนเส้นทาง
