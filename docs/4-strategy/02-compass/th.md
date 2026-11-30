---
x-title: เข็มทิศสี่ลูกศร — ป้ายแผ่ออกจากจุดกลาง
x-desc: 'เอกสารอ้างอิงสั้นของ x-cmd/draw `type=compass` จุดกลางหนึ่งจุดกับลูกศรสี่ทิศที่มีป้าย (ขึ้น / ขวา / ลง / ซ้าย) เป็นไดอะแกรมธุรกิจอีกแบบในตระกูลสี่จตุภาค ข้างๆ เมทริกซ์ 2×2 พารามิเตอร์: `up=`, `right=`, `down=`, `left=` (แต่ละตัวเป็น `label` หรือ `label:note`), `center=`, `title=`.'
x-sidebar: แผนภูมิเข็มทิศ
x-keywords: 'แผนภูมิเข็มทิศ, ลูกศรสี่ทิศ, draw, svg, การตัดสินใจทางธุรกิจ, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภูมิเข็มทิศของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw แผนภูมิเข็มทิศ'
---

# เข็มทิศสี่ลูกศร — ป้ายแผ่ออกจากจุดกลาง

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![แผนภูมิเข็มทิศ](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

จุดหนึ่งตรงกลาง ลูกศรสี่ดอกชี้ออก (ขึ้น / ขวา / ลง / ซ้าย) แต่ละดอกมีป้าย แผนภูมิสี่จตุภาคตัดระนาบเป็นสี่เขต ส่วนอันนี้ยิงลูกศรสี่ดอกออกจากตรงกลาง ตระกูลเดียวกัน คนละรูปทรง

ใช้ทางธุรกิจได้แบบนี้ สี่ทางเลือกของหน่วยธุรกิจ (ลงทุน คงไว้ หดตัว ถอนตัว) และตัวหน่วยธุรกิจอยู่ตรงกลาง

---

## พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | ป้ายของทิศนั้น บรรทัดที่สองใช้ `label:note` | — |
| `center=` | คำตรงกลาง | — |
| `title=` | ชื่อแผนภูมิ | — |
| `d=` | สเปกทั้งก้อนเป็น JSON | — |

ทิศที่ไม่มีเนื้อหาจะไม่ถูกวาด

## รูปแบบ `d=`

```json
{
  "title": "业务单元的四个选项",
  "center": "核心业务",
  "up": { "label": "加大投入", "note": "抢份额" },
  "right": { "label": "维持现状", "note": "守现金流" },
  "down": { "label": "收缩规模", "note": "降成本" },
  "left": { "label": "退出市场", "note": "腾资源" }
}
```

---

## ข้อควรระวัง

- **ต้องมีอย่างน้อยหนึ่งทิศ** — เข็มทิศว่างได้ 400
- **`up=Self:from within`** — ทวิภาคคั่นป้ายกับหมายเหตุ ป้ายจึงมีทวิภาคข้างในไม่ได้
- **ไม่ใช่สี่จตุภาค** สี่จตุภาคตัดระนาบเป็นสี่เขตตามสองแกน ส่วนเข็มทิศยิงลูกศรสี่ดอกออกจากจุดกลาง
