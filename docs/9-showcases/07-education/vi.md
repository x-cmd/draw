---
x-title: Giáo dục — ghi danh, điểm và kế hoạch học kỳ
x-desc: 'Ví dụ x-cmd/draw: giáo dục. URL thật cho ghi danh theo môn, điểm trung bình theo tuần, chuyên cần với điểm, đánh giá môn học, bản đồ môn học và kế hoạch học kỳ.'
x-sidebar: giáo dục
x-keywords: biểu đồ giáo dục, báo cáo môn học, dữ liệu sinh viên, ví dụ draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ví dụ draw giáo dục'
      inLanguage: 'vi'
      about: 'x-cmd/draw showcase 07-education'
---

# Giáo dục — ghi danh, điểm và kế hoạch học kỳ

Những gì khoa cho xem cuối kỳ, và những gì sinh viên xem giữa kỳ.

### Ghi danh theo môn — thứ hạng

```text
https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students
```

[![Ghi danh theo môn](https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)](https://x-cmd.com/draw/explore?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)

Tên môn dài ở bên trái, số lượng ở bên phải.

### Điểm trung bình theo tuần — hai khóa

```text
https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87
```

[![Điểm trung bình theo tuần](https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)](https://x-cmd.com/draw/explore?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)

Hai đường, mỗi khóa một đường: khoảng cách giữa chúng là câu chuyện.

### Chuyên cần với điểm — tương quan

```text
https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76
```

[![Chuyên cần với điểm](https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)](https://x-cmd.com/draw/explore?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)

Một sinh viên một điểm. Đường chéo khít nghĩa là chuyên cần đang làm việc.

### Đánh giá môn học — năm trục

```text
https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6
```

[![Đánh giá môn học](https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)](https://x-cmd.com/draw/explore?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)

Radar cho một hồ sơ: năm nay đối năm ngoái, trên năm trục.

### Bản đồ môn học — cái gì dựng trên cái gì

```text
https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560
```

[![Bản đồ môn học](https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)

Sơ đồ tư duy của chương trình: kiểu tree đặt cha ở trên.

### Kế hoạch học kỳ — bài giảng, thí nghiệm, hạn nộp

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

[![Kế hoạch học kỳ](https://x-cmd.com/draw/gantt?dateFormat YYYY-MM-DD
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

Mỗi học kỳ một đoạn, cột mốc cho kỳ thi.


## Hình nào cho việc nào

| câu hỏi | hình | tham chiếu |
|---|---|---|
| Môn nào đã đầy? | cột ngang | [hbar](../../2-data-charts/03-hbar/en.md) |
| Các khóa có tiến bộ không? | biểu đồ đường | [line](../../2-data-charts/04-line/en.md) |
| Chuyên cần có đáng không? | phân tán | [scatter](../../2-data-charts/08-scatter/en.md) |
| Sinh viên đánh giá thế nào? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Chương trình là gì? | sơ đồ tư duy | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Mọi thứ đến hạn khi nào? | biểu đồ Gantt | [gantt](../../6-schedule/01-gantt/en.md) |
