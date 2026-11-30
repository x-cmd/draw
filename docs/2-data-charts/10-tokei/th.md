---
x-title: สัดส่วนโค้ด — ตัวเลขของ tokei เป็นแผนภูมิ
x-desc: 'แผนภูมิสัดส่วนโค้ดของ x-cmd/draw (`/draw/tokei`). รับ JSON จาก `tokei --output json` แล้ววาดคอลัมน์ซ้อนหนึ่งต้นต่อภาษา: โค้ด ความคิดเห็น บรรทัดว่าง พารามิเตอร์: `d=` json ของ tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: สัดส่วนโค้ด
x-keywords: สัดส่วนโค้ด, tokei, draw, svg, สถิติรีโพซิทอรี, สถิติภาษา
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภูมิสัดส่วนโค้ดของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 10-tokei'
---

# สัดส่วนโค้ด — ตัวเลขของ tokei เป็นแผนภูมิ

`/draw/tokei` รับ JSON ที่ `tokei --output json` พิมพ์ออกมา แล้ววาดเป็น
คอลัมน์หนึ่งต้นต่อภาษา แบ่งเป็น **โค้ด** **ความคิดเห็น** และ **บรรทัดว่าง**

## ตัวอย่าง (URL ให้สิ่งที่เห็น คลิกเพื่อเปิดมุมมอง)

### ภาษาของรีโพซิทอรีหนึ่งแห่ง

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![สัดส่วนโค้ด](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

ภาพเดียวกันผ่านปลายทางแท่งธรรมดา — `stack=1` กับสามชุดข้อมูล:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![สัดส่วนโค้ด · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. สี่แบบในการจัดวาง

`?layout=` เลือกรูปร่าง ค่าเริ่มต้นคือคอลัมน์ซ้อน อีกสามแบบ
แผ่ข้อมูลแบบเดียวกับ[แผนภูมิผีเสื้อ](../11-butterfly/en.md)

| `layout=` | สิ่งที่ได้ |
|---|---|
| `bar` (ค่าเริ่มต้น) | คอลัมน์ซ้อนหนึ่งต้นต่อภาษา — โค้ด ความคิดเห็น บรรทัดว่าง — และเมื่อข้อมูลเข้ามีจำนวนไฟล์ จะมี**เส้นจำนวนไฟล์บนแกนขวาของตัวเอง** (ไฟล์กับบรรทัดไม่ใช่หน่วยเดียวกัน แกนเดียวจะโกหก) |
| `butterfly` | โค้ดทางซ้าย ความคิดเห็น + บรรทัดว่างทางขวา (สเกลเดียว เพื่อให้ความยาวเทียบกันได้) จำนวนไฟล์เป็นเส้นทับด้านซ้าย |
| `files` | จำนวนไฟล์ทางซ้าย จำนวนบรรทัดสามอย่างทางขวา — สองสเกล เพราะหน่วยต่างกัน |
| `tb` | ข้อมูลชุดเดียวกันยืนขึ้น: แท่งงอกขึ้นและลง แทนที่จะไปซ้ายและขวา |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. สองวิธีส่งตัวเลข

**แบบสั้น — `langs=` และเป็นแบบที่เราแนะนำ:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

แต่ละรายการคือ `ภาษา:โค้ด:ความคิดเห็น:บรรทัดว่าง[:ไฟล์]` คั่นด้วยจุลภาค
สามตัวท้ายละไว้ได้ มันสั้นกว่าแบบ JSON ประมาณแปดเท่า
และคนหรือเอเจนต์อ่านได้โดยไม่ต้องถอด escape ตัวเลขที่สี่ซึ่งไม่บังคับคือ
**จำนวนไฟล์** ที่เส้นจำนวนไฟล์และผัง `files` ใช้วาด

**แบบเครื่อง — `d=` คือ JSON ที่ `tokei --output json` พิมพ์:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

ทั้งสองแบบได้ภาพเดียวกัน แบบ JSON รับเอาต์พุตของ tokei เองตามที่เป็น
รวมรายละเอียดรายไฟล์ จำนวนรายการ `reports` คือจำนวนไฟล์
ดังนั้นการรัน tokei เต็มครั้งหนึ่งได้เส้นจำนวนไฟล์มาด้วย แบบพร็อพเพอร์ตี้คือแบบที่ใส่ใน README

## 3. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `langs=` | แบบสั้น: `Lang:code:comments:blanks[:files]` คั่นด้วยจุลภาค | — |
| `layout=` | `bar` (ค่าเริ่มต้น), `butterfly`, `files` หรือ `tb` | `bar` |
| `d=` | แบบ JSON (เอาต์พุตของ tokei เอง หรือชุดย่อยที่ตัดแล้ว) | — |
| `title=` | ชื่อแผนภูมิ | — |
| `unit=` | หน่วยข้างค่า | — |
| `w=` / `h=` | ขนาดแคนวาส | 760 × 440 |
| `t=` | รูปลักษณ์ (ตระกูลแท่ง) | — |
| `scheme=` | `dark` / `light` | อัตโนมัติ |

## 4. ข้อมูลเข้า

`tokei --output json` พิมพ์วัตถุหนึ่งชิ้นต่อภาษา:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

เอาต์พุตทั้งก้อนใช้ได้ — `reports` กับ `children` รายไฟล์ถูกอ่านแล้ว
ทิ้ง ใช้แค่ยอดรวมสามตัวต่อภาษา วัตถุที่ตัดให้เหลือสามตัวเลขต่อภาษาก็ใช้ได้
และนี่คือแบบที่ต้องการเมื่อ URL ต้องสั้น

ปลายทางทำให้สองอย่างแทนคุณ:

- แถว `Total` ที่ tokei เติม **ไม่**ถูกวาดเป็นคอลัมน์
- ภาษาถูกเรียงตามยอดรวม **ตัวใหญ่ก่อน**

## 5. POST ตรงจาก tokei

เนื้อของ POST คือ JSON นั้น ดังนั้นทั้งงานเป็นท่อเดียว:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. เฉพาะที่ PR เปลี่ยน

สำหรับ pull request ให้รัน tokei บนไฟล์ที่ diff แตะ:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

แล้วส่งสิ่งนั้น แผนภูมิจะแสดงส่วนเพิ่ม ไม่ใช่ทั้งรีโพซิทอรี —
ตัวเลขที่ผู้ตรวจต้องการจริง วิธีเดียวกันนี้ให้รีลีส
แผนภูมิ «อะไรเปลี่ยนไปตั้งแต่แท็กก่อน»

## 7. ข้อควรระวัง

- **ข้อมูลเข้าต้องเป็นรูปของ tokei** — วัตถุ `ภาษา → {code, comments, blanks}` นอกนั้นเป็น 400 และข้อความบอกทรงที่คาดไว้
- **ภาษาที่ว่างถูกทิ้ง** — ภาษาที่โค้ดเป็นศูนย์ ความคิดเห็นเป็นศูนย์ และบรรทัดว่างเป็นศูนย์ ไม่ได้คอลัมน์
- **นับเป็นบรรทัด ไม่ใช่ไบต์** — `code` ของ tokei คือจำนวนบรรทัดโค้ด แผนภูมินี้ไม่พูดถึงขนาดไฟล์
- **`t=` เลือกสี ไม่ใช่รูปร่าง** — แผนภูมิเป็นคอลัมน์ซ้อนเสมอ ถ้าต้องการทรงอื่น ให้ใช้ปลายทางธรรมดา `type=bar`
