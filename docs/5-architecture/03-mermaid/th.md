---
x-title: ผังงาน — ต้นทาง Mermaid เข้า แผนภาพออก
x-desc: 'ผังงานของ x-cmd/draw (`/draw/mermaid`). ไวยากรณ์ Mermaid เข้า SVG ออก. พารามิเตอร์คือ `m=` ต้นทาง, `t=` สไตล์ (mono/soft), `title=`, `w=/h=`.'
x-sidebar: ผังงาน
x-keywords: ผังงาน, 流程图, mermaid, draw, svg, ต้นไม้ตัดสินใจ, แผนภาพ
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ผังงานของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 03-mermaid'
---

# ผังงาน — ต้นทาง Mermaid เข้า แผนภาพออก

แผนภาพเขียนด้วยไวยากรณ์ Mermaid แล้วเอนจินวาดให้ — ไม่มีเบราว์เซอร์ ไม่มีขั้นจับภาพหน้าจอ และผลลัพธ์คือกลไก SVG ชุดเดียวกับแผนภูมิอื่นทุกชนิด

## ตัวอย่าง (สิ่งที่เห็นคือสิ่งที่ URL ให้ คลิกเพื่อสำรวจ)

### เส้นทางตัดสินใจตอนเข้าสู่ระบบ

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![เส้นทางเข้าสู่ระบบ](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` คือการตัดสินใจ `[Send code]` คือกล่อง `|yes|` คือป้ายของเส้นเชื่อม

### เส้นทางคำสั่งซื้อ

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![เส้นทางคำสั่งซื้อ](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### กลุ่มของโหนด

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![กลุ่ม Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

บล็อก `subgraph` กลายเป็นกล่อง `EDGE` รอบโหนดสองตัว

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `m=` | ต้นทาง Mermaid | — |
| `t=` | สไตล์ โดย `mono` คือภาพเส้น และ `soft` คือสีพาสเทล | — |
| `title=` | ชื่อแผนภาพ | — |
| `w=` / `h=` | ความกว้าง / ความสูงขั้นต่ำ | ขนาดตามธรรมชาติ |
| `v=` | ตรึงคำตอบไว้ที่รุ่นหนึ่ง | รุ่นล่าสุด |

## 2. แผนภาพใดที่รองรับ

ทางเข้าเดียว แยกตามคำสำคัญคำแรกของต้นทาง — แต่ละตระกูลถูกแปลเป็นพารามิเตอร์ของชนิด draw ที่ตรงกัน แล้วเอนจินนั้นวาด (สไตล์ การโต้ตอบ PNG และแคชเหมือนกันทั้งหมด)

| คำสำคัญคำแรก | วาดเป็น |
|---|---|
| `graph` / `flowchart` | ผังงาน (รูปโหนด เส้นเชื่อม ขอบเขต subgraph) |
| `gantt` | [แผนภูมิแกนต์](../../6-schedule/01-gantt) |
| `sequenceDiagram` | แผนภาพลำดับ (ผู้ร่วม สาร กล่อง alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | แผนภาพสถานะ (สถานะ การเปลี่ยนผ่าน `[*]` ต้นและจบ สถานะประกอบ) |
| `erDiagram` | แผนภาพ ER (ตารางฟิลด์ PK/FK ตีนนก 1:N) |
| `classDiagram` | แผนภาพคลาส (ตารางสมาชิก การมองเห็น สามเหลี่ยมกลวงสำหรับ extends/implements) |
| `mindmap` | แผนที่ความคิด (ต้นไม้เยื้อง) |
| `pie` | แผนภูมิวงกลม |
| `sankey-beta` | แผนภาพ sankey |
| `quadrantChart` | แผนภูมิสี่จตุภาค |
| `xychart-beta` | แผนภูมิแท่ง / เส้น |
| `radar-beta` | แผนภูมิเรดาร์ |
| `timeline` | เส้นเวลา (ช่วง + เหตุการณ์) |
| `journey` | เส้นทางผู้ใช้ (ช่วง + งาน + ความพึงพอใจ) |
| `gitGraph` | กราฟ git (คอมมิต สาขา การรวม แท็ก) |
| `kanban` | กระดาน kanban (คอลัมน์ + การ์ด) |
| `block-beta` | แผนภาพบล็อก (ตาราง กลุ่ม ลูกศร) |
| `packet-beta` | แผนภาพแพ็กเก็ต (ตารางฟิลด์บิต) |
| `requirementDiagram` | แผนภาพข้อกำหนด (กล่อง + satisfies/verifies) |
| `C4Context` และพวกพ้อง | C4 บริบท / คอนเทนเนอร์ / คอมโพเนนต์ / ไดนามิก / การติดตั้งใช้งาน |

สำหรับผังงาน เซตย่อยเป็นดังนี้

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — ทิศทาง `LR` วิ่งจากซ้ายไปขวา `TD` จากบนลงล่าง `RL` และ `BT` ใช้ได้เช่นกัน
- **รูปโหนด** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **เส้นเชื่อม** — `-->` คือลูกศร `---` คือเส้นธรรมดา `-.->` คือเส้นประ `==>` คือเส้นหนา `-->|label|` วางข้อความบนเส้น
- **ซับกราฟ** — `subgraph Name … end` กลายเป็นกลุ่มขอบเขตรอบโหนดที่อยู่ข้างใน

สำหรับแผนภาพลำดับ `participant` / `actor` ประกาศคู่กรณี `->>` กับ `-->>` วาดสาร (เส้นประคือคำตอบ) และ `alt` / `else` / `loop` / `opt` / `par` / `break` กลายเป็นกล่องแตกแขนง `note`, `autonumber` และ `activate` ยังไม่ถูกใช้

เท่านี้ครอบคลุมตระกูลแผนภาพของ mermaid v12 (ขาดเพียง `treemap`, `zenuml` และ `info` ที่พบยาก — พวกนั้นล้มด้วย 400 แทนที่จะวาดอะไรผิด)

## 3. ข้อควรระวัง

- **ต้นทางใส่ใน `m=` แบบเข้ารหัส URL** — `>` กลายเป็น `%3E` ช่องว่างเป็น `%20` ขึ้นบรรทัดใหม่เป็น `%0A` `&` ดิบในต้นทางจะผ่าพารามิเตอร์
- **คำสำคัญคำแรกเลือกแผนภาพ** — บรรทัดแรกบอกอะไร ก็วาดอันนั้น ตระกูลที่ไม่รู้จักเป็น 400 พร้อมรายการที่รองรับแนบมา
- **บล็อก `subgraph` คือหนึ่งกลุ่ม** — โหนดข้างในถูกใส่กล่องร่วมกันพร้อมเส้นเชื่อม เส้นที่ออกจากบล็อกยังนับว่าเป็นของกลุ่มนั้น
- **ไวยากรณ์รูปทรงเคร่งครัด** — `{…}` สำหรับข้าวหลามตัด `[(…)]` สำหรับทรงกระบอก วงเล็บหลุดจะเปลี่ยนรูปหรือการแปลความ

## 4. ที่เกี่ยวข้อง

เอนจินเดียวกันวาด[แผนภาพสถาปัตยกรรม](../01-archmap) — ถ้าจะวางกล่องบนตารางเอง ให้เขียน `n=` / `e=` แทน Mermaid
