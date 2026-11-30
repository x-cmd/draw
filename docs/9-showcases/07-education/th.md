---
x-title: การศึกษา — การลงทะเบียน คะแนน และแผนภาคเรียน
x-desc: 'ตัวอย่าง x-cmd/draw เรื่องการศึกษา. URL จริงของการลงทะเบียนรายวิชา คะแนนเฉลี่ยรายสัปดาห์ การเข้าเรียนกับคะแนน การประเมินวิชา แผนที่วิชา และแผนภาคเรียน.'
x-sidebar: การศึกษา
x-keywords: กราฟการศึกษา, รายงานวิชา, ข้อมูลนักศึกษา, ตัวอย่าง draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ตัวอย่าง draw การศึกษา'
      inLanguage: 'th'
      about: 'x-cmd/draw showcase 07-education'
---

# การศึกษา — การลงทะเบียน คะแนน และแผนภาคเรียน

สิ่งที่ภาควิชาแสดงเมื่อจบภาค และสิ่งที่นักศึกษากลางภาคเปิดดู.

### การลงทะเบียนรายวิชา — อันดับ

```text
https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students
```

[![การลงทะเบียนรายวิชา](https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)](https://x-cmd.com/draw/explore?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)

ชื่อวิชายาวอยู่ซ้าย จำนวนอยู่ขวา.

### คะแนนเฉลี่ยรายสัปดาห์ — สองรุ่น

```text
https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87
```

[![คะแนนเฉลี่ยรายสัปดาห์](https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)](https://x-cmd.com/draw/explore?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)

สองเส้น รุ่นละเส้น. ช่องว่างระหว่างเส้นคือเรื่อง.

### การเข้าเรียนกับคะแนน — สหสัมพันธ์

```text
https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76
```

[![การเข้าเรียนกับคะแนน](https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)](https://x-cmd.com/draw/explore?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)

นักศึกษาหนึ่งคนคือหนึ่งจุด. เส้นทแยงที่ชิดกันแปลว่าการเข้าเรียนกำลังทำงาน.

### การประเมินวิชา — ห้าแกน

```text
https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6
```

[![การประเมินวิชา](https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)](https://x-cmd.com/draw/explore?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)

เรดาร์สำหรับภาพรวม. ปีนี้เทียบปีที่แล้ว บนห้าแกน.

### แผนที่วิชา — อะไรต่อยอดจากอะไร

```text
https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560
```

[![แผนที่วิชา](https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)

แผนที่ความคิดของหลักสูตร รูปแบบ tree วางพ่อแม่อยู่ด้านบน

### แผนภาคเรียน — บรรยาย แล็บ กำหนดส่ง

```text
https://x-cmd.com/draw/gantt?dateFormat YYYY-MM-DD
  section Term 1
  Lectures :done, l1, 2026-09-01, 28d
  Problem sets :active, p1, 2026-09-15, 35d
  Mid-term :milestone, m1, 2026-10-15, 0d
  section Term 2
  Labs :crit, b1, 2026-11-01, 30d
  Final exam :milestone, m2, 2026-12-18, 0d
```

[![แผนภาคเรียน](https://x-cmd.com/draw/gantt?dateFormat YYYY-MM-DD
  section Term 1
  Lectures :done, l1, 2026-09-01, 28d
  Problem sets :active, p1, 2026-09-15, 35d
  Mid-term :milestone, m1, 2026-10-15, 0d
  section Term 2
  Labs :crit, b1, 2026-11-01, 30d
  Final exam :milestone, m2, 2026-12-18, 0d)](https://x-cmd.com/draw/explore/gantt?dateFormat YYYY-MM-DD
  section Term 1
  Lectures :done, l1, 2026-09-01, 28d
  Problem sets :active, p1, 2026-09-15, 35d
  Mid-term :milestone, m1, 2026-10-15, 0d
  section Term 2
  Labs :crit, b1, 2026-11-01, 30d
  Final exam :milestone, m2, 2026-12-18, 0d)

แบ่งตามภาค. จุดหมายคือการสอบ.


## รูปใดสำหรับเรื่องใด

| คำถาม | รูป | อ้างอิง |
|---|---|---|
| วิชาใดเต็ม? | แท่งแนวนอน | [hbar](../../2-data-charts/03-hbar/en.md) |
| รุ่นดีขึ้นหรือไม่? | กราฟเส้น | [line](../../2-data-charts/04-line/en.md) |
| การเข้าเรียนคุ้มหรือ? | จุดกระจาย | [scatter](../../2-data-charts/08-scatter/en.md) |
| นักศึกษาประเมินอย่างไร? | เรดาร์ | [radar](../../2-data-charts/06-radar/en.md) |
| หลักสูตรเป็นอย่างไร? | แผนที่ความคิด | [mindmap](../../5-architecture/02-mindmap/en.md) |
| ทุกอย่างครบกำหนดเมื่อไร? | แผนภูมิแกนต์ | [gantt](../../6-schedule/01-gantt/en.md) |
