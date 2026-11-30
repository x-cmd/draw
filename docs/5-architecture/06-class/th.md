---
x-title: "แผนภาพคลาส — ชนิดและวิธีที่พวกมันยึดกัน"
x-desc: "แผนภาพคลาสของ x-cmd/draw (`/draw/class`) คลาส อินเทอร์เฟซ และการแจงนับ สมาชิกอยู่ในโหนด บรรทัดละหนึ่ง ใช้แบบจำลอง URL เดียวกับแผนภาพสถาปัตยกรรม"
x-sidebar: "แผนภาพคลาส"
x-keywords: "แผนภาพคลาส, class diagram, 类图, draw, svg, uml, ชนิด"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw แผนภาพคลาส"
      inLanguage: "th"
      about: "x-cmd/draw 06-class"
---

# แผนภาพคลาส — ชนิดและวิธีที่พวกมันยึดกัน

ชนิดสาธารณะของห้องสมุด วาดอย่างที่ใส่ในเอกสารออกแบบ: สมาชิกอยู่ในแต่ละกล่อง
ความสัมพันธ์อยู่บนลูกศร

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![แผนภาพคลาส](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

นี่คือทางเข้าของ draw เอง: `draw()` ส่วนที่วาดแต่ละแผนภาพ และ `DrawResult`
ที่ทั้งหมดคืนกลับ

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `n=` | คลาส: `id;type;label;members;pos` | — |
| `e=` | ความสัมพันธ์: `from;to[;label]` | — |
| `b=` | กลุ่ม: `label;id id …` | — |
| `title=` | ชื่อแผนภาพ | — |
| `w=` / `h=` | ขนาดผ้าใบ | ขนาดตามธรรมชาติ |

## 2. การเขียนสมาชิก

รายการสมาชิกเป็นช่องที่สี่ของโหนด **บรรทัดละหนึ่ง คั่นด้วย `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

สองบรรทัด: `spec: object` และ `returns: DrawResult` เมธอดอ่านอย่างที่เขียนใน
โค้ด — `greet(): void`

แต่ละบรรทัดถูกวาดเป็น**แถวสมาชิก**: ชื่อทางซ้าย ชนิดทางขวา (ความกว้างคงที่
เพื่อให้ชนิดเรียงในคอลัมน์) จุดตัดอยู่ที่โคลอนแรกที่อยู่*นอก*วงเล็บ ดังนั้น
เมธอดจึงเก็บพารามิเตอร์ไว้: `charge(amount: Money): Result` คือสมาชิก
`charge(amount: Money)` ชนิด `Result`

**การมองเห็น** — บรรทัดที่ขึ้นต้นด้วย `+`, `-` หรือ `#` draw จะวางเครื่องหมายนั้นไว้ข้างหน้า
`+` ตามตัวอักษรต้องเขียนเป็น `%2B` (ในข้อความของคำขอ `+` เปล่าหมายถึงช่องว่าง)

**ความสัมพันธ์** — ป้ายของเส้นกำหนดสัญกรณ์: `extends` วาดเส้นทึบพร้อมสามเหลี่ยมกลวง (การสืบทอด)
`implements` วาดเส้นประพร้อมสามเหลี่ยมกลวง ป้ายอื่นเป็นการเชื่อมโยงธรรมดา

## 3. คำศัพท์

| ชนิด | คืออะไร |
|---|---|
| `class` | คลาส |
| `iface` | อินเทอร์เฟซ |
| `enum` | การแจงนับ |

## 4. หลุมพราง

- **รายการสมาชิกเป็นช่องที่สี่** — `id;type;name;members;pos`
- **`%0A` คือการขึ้นบรรทัดใหม่** — ช่องว่างธรรมดาทำให้ทั้งรายการอยู่บรรทัดเดียว
- **ความสัมพันธ์เป็นเส้น และป้ายเป็นของเราเอง** — `e=user;repo;implements`
  draw ไม่รู้คำสำคัญของภาษานั้น
