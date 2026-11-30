---
x-title: แผนภาพวงจรชีวิต — สถานะ และการเคลื่อนระหว่างสถานะ
x-desc: 'แผนภาพวงจรชีวิตของ x-cmd/draw (`/draw/lifecycle`) มีสถานะ จุดตัดสินใจ และจุดจบ ทุกเส้นบอกว่าอะไรเป็นตัวกระตุ้นให้ย้าย ใช้โมเดล URL เดียวกับไดอะแกรมสถาปัตยกรรม'
x-sidebar: แผนภาพวงจรชีวิต
x-keywords: 'แผนภาพวงจรชีวิต, เครื่องสถานะ, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภาพวงจรชีวิตของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 04-lifecycle'
---

# แผนภาพวงจรชีวิต — สถานะ และการเคลื่อนระหว่างสถานะ

เครื่องสถานะที่วาดอย่างที่คุณจะร่างด้วยมือ: สถานะ จุดตัดสินใจระหว่างสถานะ และตัวกระตุ้นที่เขียนบนลูกศรทุกดอก

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![วงจรชีวิต](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

อันนี้คือชีวิตของ pull request: เปิดแล้ว อยู่ระหว่างตรวจ แล้ว CI เป็นผู้ตัดสิน

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
| --- | --- | --- |
| `n=` | โหนด: `id;type;label[;sub][;pos]` | — |
| `e=` | การเปลี่ยนสถานะ: `from;to[;trigger]` | — |
| `b=` | กลุ่ม: `label;id id …` | — |
| `title=` | ชื่อไดอะแกรม | — |
| `w=` / `h=` | ขนาดผ้าใบ | ขนาดตามธรรมชาติ |

## 2. คำศัพท์

| ชนิด | คือ | รูปทรง |
| --- | --- | --- |
| `state` | สถานะหนึ่งที่สิ่งนั้นอยู่ได้ | วงกลม |
| `decision` | จุดแยกทาง | ข้าวหลามตัด |
| `terminal` | จุดที่เริ่มหรือจบ | วงกลม |

ป้ายบนลูกศรคือตัวกระตุ้น — `payment ok`, `fail`, `reopen` สิ่งนี้ทำให้ภาพเป็นเครื่องสถานะ ไม่ใช่ผังงาน

## 3. ข้อควรระวัง

- **ชนิดต้องเป็นหนึ่งในสาม** — `state`, `decision` หรือ `terminal`
- **ใส่ตัวกระตุ้นบนเส้น** — ไม่ใส่แล้วผู้อ่านไม่รู้ว่าอะไรทำให้เกิดการย้าย
- **มีวงวนได้** — `e=closed;open;reopen` วาดเส้นย้อนกลับ และตัวจัดเส้นจะเลี่ยงกล่องให้
