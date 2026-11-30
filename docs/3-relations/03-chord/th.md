---
x-title: แผนภูมิคอร์ด — วงแหวนของส่วนโค้ง และแถบระหว่างส่วนโค้ง
x-desc: 'แผนภูมิคอร์ดของ x-cmd/draw (`/draw/chord`): `links=from,to,value;…` ชุดเดียวก็พอ — ปมงอกจากลิงก์ แต่ละปมมีส่วนโค้ง (ความยาว ∝ กระแสรวม) และแต่ละลิงก์ดึงแถบระหว่างสองส่วนโค้ง พารามิเตอร์: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: แผนภูมิคอร์ด
x-keywords: แผนภูมิคอร์ด, draw, svg, ความสัมพันธ์เป็นคู่, กระแส, สัดส่วน
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภูมิคอร์ดของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 03-chord'
---

# แผนภูมิคอร์ด — วงแหวนของส่วนโค้ง และแถบระหว่างส่วนโค้ง

แผนภูมิคอร์ดแสดง**กระแสเป็นคู่ภายในกลุ่มของสิ่งต่างๆ** แต่ละสิ่ง
มีส่วนโค้งของวงแหวน ความยาวเป็นสัดส่วนกับกระแสรวมของสิ่งนั้น
(เข้า + ออก) แต่ละลิงก์ตัดชิ้นจากส่วนโค้งต้นทางและชิ้นจาก
ส่วนโค้งปลายทาง แล้วดึงแถบระหว่างสองชิ้น แถบยิ่งกว้าง กระแสยิ่งมาก
ใครเกี่ยวข้องกับใคร และมากแค่ไหน เห็นได้ในครั้งเดียว

draw วาดอันนี้เอง คอร์ดของ ECharts ต้องมีซีรีส์ของตัวเอง (ฟังก์ชัน
`renderItem`) และ URL รับได้แค่ JSON ล้วน ไม่รับฟังก์ชัน การจัดวงกลมของ
sankey นั้น SSR ไม่สนใจอยู่แล้ว ดังนั้นคอร์ดจึงเป็นการลงมือทำแยกต่างหาก

**กรณีที่ใช้บ่อย**: แนวเพลงที่ส่งผลต่อกัน ทีมที่ตรวจงานกัน
โมดูลที่เรียกกัน กระแสผู้โดยสารระหว่างเมือง ความสัมพันธ์แบบ
«ทุกคนเกี่ยวข้องกับทุกคน» ซึ่งสมมาตรกว่า sankey

## พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `links=` | ลิงก์: `from,to,value;from,to,value;…` (คั่นด้วยอัฒภาค ค่าต้อง > 0) | — |
| `title=` | ชื่อเรื่อง (วาดที่มุมซ้ายบน) | — |
| `w=` / `h=` | ขนาดแคนวาส | 560×460 |

**ไม่ต้องมีรายชื่อปม** ทุกชื่อที่โผล่ใน `links=` กลายเป็นปมเอง
เรียงตามกระแสรวม และได้สีจากจาน 8 สีที่หมุนเวียน

## ตัวอย่าง

### แนวเพลงที่ส่งผลต่อกัน

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![คอร์ด · แนวเพลง](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

แถบ Rock → Metal เป็นลิงก์เดี่ยวที่กว้างที่สุด (34) และส่วนโค้งของ Classical แสดง
แถบขาเข้าสามเส้น (Metal 21, Jazz 16, Folk 9) โดยมีกลับไปน้อย
ใครส่งผลต่อใครดูได้จากแถบ

### มีชื่อเรื่อง และขนาดอื่น

ข้อมูลชุดเดียวกัน บวก `title=` บนแคนวาส 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![คอร์ด · แนวเพลงที่มีชื่อเรื่อง](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## ขีดจำกัด

- **ค่าต้อง > 0** รายการที่เป็นศูนย์ ติดลบ หรือไม่ใช่ตัวเลข จะถูกข้ามเงียบๆ ไม่มีข้อผิดพลาด แค่วาดไม่ขึ้น
- **อยู่ที่ประมาณ 20 ปม** ชื่อถูกเก็บจาก `links=` เกิน 20 ส่วนโค้งจะบางและชื่อเบียดกัน ความสัมพันธ์ที่แน่นกว่าให้ใช้ sankey (`type=sankey`) โครงสร้างจากซ้ายไปขวาขยายได้ดีกว่า
- **ทิศทางอ่อนกว่า sankey** แถบอ่านได้สองทาง สำหรับ «การแปลงจาก A ไป B» กระแสซ้ายไปขวาของ sankey ชัดกว่า คอร์ดพูดถึง «ระหว่าง A กับ B»
- **ชื่อห้ามมีจุลภาค** จุลภาคเป็นตัวคั่นช่อง ชื่อที่มีจุลภาคจะถูกผ่า

## ต่างจากชนิดอื่นอย่างไร

- **`type=sankey`**: มีทิศ จากซ้ายไปขวา มีขั้นตรงกลาง ช่องทาง การแปลง กระแสพลังงาน อะไรก็ได้ที่มีต้นน้ำและปลายน้ำชัด คอร์ดกลมและสมมาตร พูดเป็นความสัมพันธ์เป็นคู่
- **`type=pie`**: วงกลมพายบอกว่าทั้งหมดหนึ่งก้อนแบ่งอย่างไร คอร์ดบอกว่าสมาชิกของกลุ่มแลกเปลี่ยนกันอย่างไร

มีอีกในแกลเลอรี: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey)
