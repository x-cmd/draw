---
x-title: แผนภูมิสี่จตุรัส — เมทริกซ์ตัดสินใจ 2×2
x-desc: 'เอกสารอ้างอิงสั้นของ x-cmd/draw `type=quadrant` วงศ์ของแผนภาพตัดสินใจทางธุรกิจ: เมทริกซ์ 2×2 (BCG, ไอเซนฮาวร์) และกากบาทสองแกน (การจัดลำดับความสำคัญ) พารามิเตอร์: `quadrants=` ชื่อช่องสี่ชื่อ, `quaddescs=` บันทึกสี่ข้อ, `quadlabels=` ป้ายเพิ่มในแต่ละช่อง, `frame=box|cross`, `xlabel=`/`ylabel=` ชื่อแกน, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` ปลายแกน, `items=` จุด (`name@x,y`, 0..1).'
x-sidebar: แผนภูมิสี่จตุรัส
x-keywords: แผนภูมิสี่จตุรัส, draw, svg, เมทริกซ์ BCG, เมทริกซ์ไอเซนฮาวร์, เมทริกซ์ตัดสินใจ, เมทริกซ์ 2x2, ลำดับความสำคัญ
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภูมิสี่จตุรัสของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 01-quadrant'
---

# แผนภูมิสี่จตุรัส — เมทริกซ์ตัดสินใจ 2×2

สองกรอบ ประเภทแผนภูมิเดียว

**กรอบเมทริกซ์** (`frame=box` ค่าเริ่มต้นเมื่อให้ช่องไว้) — ช่องที่มีป้ายสี่ช่อง
ในแผงมุมมน สองแกนมีลูกศร เมทริกซ์การเติบโตและส่วนแบ่งของ BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![เมทริกซ์ BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

เมทริกซ์เร่งด่วน-สำคัญของไอเซนฮาวร์:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![เมทริกซ์ไอเซนฮาวร์](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**กรอบกากบาท** (`frame=cross`) — มีเพียงสองแกนมีลูกศรตัดกันที่กลาง ป้ายอยู่ที่ปลายทั้งสี่
จุดวางตามพิกัด ใช้เมื่อไม่มีช่อง มีแต่แกนกับรายการ เช่น จัดลำดับโครงการตามต้นทุน
เทียบกับคุณค่าเชิงกลยุทธ์:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![การจัดลำดับความสำคัญ](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
| --- | --- | --- |
| `quadrants=` | ชื่อช่องสี่ชื่อ คั่นด้วยจุลภาค — **บนซ้าย, บนขวา, ล่างซ้าย, ล่างขวา** | — |
| `quaddescs=` | บันทึกของช่องสี่ข้อ คั่นด้วย**อัฒภาค** (ลำดับเดียวกัน) | — |
| `quadlabels=` | ป้ายเพิ่มในแต่ละช่อง: สี่กลุ่มคั่นด้วย `;` ป้ายในกลุ่มคั่นด้วย `\|` | — |
| `frame=` | `box` (เมทริกซ์) หรือ `cross` (เฉพาะแกน) | `box` เมื่อมีช่อง มิฉะนั้น `cross` |
| `xlabel=` / `ylabel=` | ชื่อแกน วาดข้างปลายด้านบวก | — |
| `xlow=` / `xhigh=` | ป้ายปลายแกนนอน | `低` / `高` |
| `ylow=` / `yhigh=` | ป้ายปลายแกนตั้ง | `低` / `高` |
| `items=` | จุด: `name@x,y` คั่นด้วยอัฒภาค `x`/`y` เป็น 0..1 | — |
| `d=` | ข้อกำหนดทั้งก้อนเป็น JSON | — |
| `title=` | ชื่อแผนภูมิ | — |

ช่องเป็น**ทางเลือก**: แผนภูมิที่มีแต่ป้ายแกนจะวาดกรอบกากบาท
และที่มีแต่ `items=` จะวาดแกนพร้อมจุด

## รูปแบบ `d=`

```json
{
  "title": "BCG 增长-份额矩阵",
  "xlabel": "相对市场份额", "ylabel": "市场增长率",
  "xlow": "低", "xhigh": "高", "ylow": "低", "yhigh": "高",
  "groups": [
    { "name": "问题业务", "note": "高增长 · 低份额 —— 要么投钱翻盘,要么及时止损" },
    { "name": "明星业务", "note": "高增长 · 高份额 —— 加投资源守住份额" },
    { "name": "瘦狗业务", "note": "低增长 · 低份额 —— 收缩或剥离,别再投钱" },
    { "name": "现金牛", "note": "低增长 · 高份额 —— 收割现金,反哺主业" }
  ],
  "items": [{ "name": "新业务", "x": 0.82, "y": 0.86 }]
}
```

ช่องหนึ่งอาจมีชื่อ บันทึก และป้ายข้างเพิ่ม:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## ข้อควรระวัง

- **ลำดับช่องตายตัว**: บนซ้าย, บนขวา, ล่างซ้าย, ล่างขวา — ลำดับที่อ่าน ลำดับผิดไม่ใช่ข้อผิดพลาด แค่ได้แผนภูมิคนละใบ
- **ถ้าให้ช่อง ต้องสี่ช่องพอดี**: น้อยกว่าหรือมากกว่าเป็น 400 ถ้าไม่ให้ช่องเลยจะได้กรอบกากบาท (เฉพาะแกน)
- **`quaddescs=` คั่นด้วยอัฒภาค** — บันทึกมักมีจุลภาค และจุลภาคสงวนไว้สำหรับชื่อช่อง
- **พิกัดของจุดเป็น 0..1** (0 = ปลายต่ำของแกน, 1 = ปลายสูง) ค่านอกช่วงถูกหนีบ ไม่ถูกปฏิเสธ
- **ป้ายปลายแกนเริ่มต้นเป็น 低/高** — สำหรับผู้อ่านที่ไม่ใช่ภาษาจีน ให้ตั้ง `xlow`/`xhigh`/`ylow`/`yhigh`
