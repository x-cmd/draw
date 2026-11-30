---
x-title: แผนภูมิแกนต์ — กำหนดการในไม่กี่บรรทัด
x-desc: 'แผนภูมิแกนต์ของ x-cmd/draw (`/draw/gantt`) กำหนดการเขียนเป็นข้อความ: ส่วน งาน ระยะเวลา การพึ่งพา พารามิเตอร์: ต้นฉบับ `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`'
x-sidebar: แผนภูมิแกนต์
x-keywords: 'แผนภูมิแกนต์, กำหนดการโครงการ, draw, svg, แผนสปรินต์, หลักไมล์'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภูมิแกนต์ของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 01-gantt'
---

# แผนภูมิแกนต์ — กำหนดการในไม่กี่บรรทัด

กำหนดการเขียนเป็นข้อความ: ส่วน งาน ระยะเวลา และการพึ่งพา เอนจินเปลี่ยนมันเป็นแผนภูมิ

## ตัวอย่าง (สิ่งที่เห็นคือสิ่งที่ URL ให้ คลิกเพื่อเปิด explore)

### แผนสปรินต์

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![แผนสปรินต์](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` เสร็จแล้ว `Build` กำลังทำและเริ่มในวินาทีที่ `a1` จบ `Ship` เป็นหลักไมล์ และ `Regression` เป็นเส้นทางวิกฤต

### แผนเปิดตัวข้ามสองส่วน

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![แผนเปิดตัว](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
| --- | --- | --- |
| `m=` | ต้นฉบับแกนต์ | — |
| `scale=` | แกนเวลา: `day`, `week` หรือ `month` | อัตโนมัติ |
| `t=` | สกิน (ตระกูลสี) | — |
| `title=` | ชื่อแผนภูมิ | — |
| `w=` / `h=` | ความกว้าง / ความสูงขั้นต่ำ | ขนาดตามเนื้อหา |
| `v=` | ตรึงคำตอบไว้ที่รุ่นหนึ่ง | ล่าสุด |

## 2. รูปแบบต้นฉบับ

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — เข้าใจเฉพาะ `YYYY-MM-DD` การประกาศรูปแบบอื่นถูกละเว้น ตัววันที่เองยังต้องเป็น `YYYY-MM-DD`
- **`section <name>`** — แถบงานในแผนภูมิ
- **บรรทัดงาน** — `Name :status, id, start, duration` ทุกส่วนหลังโคลอนเว้นแต่งานเอง

| ส่วน | ความหมาย |
| --- | --- |
| สถานะ | `done`, `active`, `crit` (หรือ `critical`), `milestone` |
| ตัวระบุ | ชื่อที่งานอื่นใช้เมื่อพึ่งพามัน |
| เริ่ม | วันที่ (`2026-11-01`) หรือ `after <id>` เพื่อเริ่มเมื่องานนั้นจบ |
| ระยะเวลา | `3d`, `2w`, `8h` — หรือวันจบ |

ลำดับธงและตัวระบุยืดหยุ่นได้ และใส่เปอร์เซ็นต์ความคืบหน้าที่ไหนก็ได้หลังโคลอน:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. ข้อควรระวัง

- **ต้นฉบับเข้า `m=` แบบเข้ารหัส URL** — ขึ้นบรรทัดใหม่กลายเป็น `%0A` และช่องว่างเป็น `%20` `&` หรือ `,` ดิบในชื่องานทำให้การแปลเสีย
- **ตัวระบุของงานต้องไม่ซ้ำ** — `after <id>` ชี้ไปยังงานที่นิยามไว้ก่อนหน้า
- **`milestone` มีความยาวเป็นศูนย์** — เขียน `0d`
- **อ่านได้แต่วันที่ `YYYY-MM-DD`** — อย่างอื่นคือ 400 ไม่ใช่การเดา
- **งานที่ไม่มีตัวระบุถูกรอพึ่งไม่ได้** — ยังถูกวาด แค่ไม่มีชื่อให้ชี้

## 4. ที่เกี่ยวข้อง

เอนจินเดียวกันวาดต้นฉบับ Mermaid `gantt` ที่ส่งให้[ปลายทางผังงาน](../../5-architecture/03-mermaid)
