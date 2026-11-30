---
x-title: Pendidikan — pendaftaran, nilai, dan rencana semester
x-desc: 'Contoh x-cmd/draw: pendidikan. URL sungguhan untuk pendaftaran per mata kuliah, nilai rata-rata per minggu, kehadiran lawan nilai, evaluasi mata kuliah, peta mata kuliah, dan rencana semester.'
x-sidebar: pendidikan
x-keywords: grafik pendidikan, laporan mata kuliah, data mahasiswa, contoh draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'contoh draw pendidikan'
      inLanguage: 'id'
      about: 'x-cmd/draw showcase 07-education'
---

# Pendidikan — pendaftaran, nilai, dan rencana semester

Apa yang jurusan tunjukkan di akhir semester, dan apa yang mahasiswa periksa di tengahnya.

### Pendaftaran per mata kuliah — peringkat

```text
https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students
```

[![Pendaftaran per mata kuliah](https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)](https://x-cmd.com/draw/explore?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)

Nama mata kuliah yang panjang di kiri, jumlah di kanan.

### Nilai rata-rata per minggu — dua angkatan

```text
https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87
```

[![Nilai rata-rata per minggu](https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)](https://x-cmd.com/draw/explore?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)

Dua garis, satu tiap angkatan: celah di antaranya adalah ceritanya.

### Kehadiran lawan nilai — korelasi

```text
https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76
```

[![Kehadiran lawan nilai](https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)](https://x-cmd.com/draw/explore?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)

Satu titik tiap mahasiswa. Diagonal yang rapat berarti kehadiran yang mengerjakan.

### Evaluasi mata kuliah — lima sumbu

```text
https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6
```

[![Evaluasi mata kuliah](https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)](https://x-cmd.com/draw/explore?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)

Radar untuk sebuah profil: tahun ini lawan tahun lalu, pada lima sumbu.

### Peta mata kuliah — apa yang bertumpu pada apa

```text
https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560
```

[![Peta mata kuliah](https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)

Peta pikiran dari silabus: gaya tree menaruh induk di atas.

### Rencana semester — kuliah, lab, tenggat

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

[![Rencana semester](https://x-cmd.com/draw/gantt?dateFormat YYYY-MM-DD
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

Bagian per semester, sebuah tonggak untuk ujian.


## Grafik mana untuk apa

| pertanyaan | grafik | rujukan |
|---|---|---|
| Mata kuliah mana yang penuh? | batang mendatar | [hbar](../../2-data-charts/03-hbar/en.md) |
| Apakah angkatan membaik? | grafik garis | [line](../../2-data-charts/04-line/en.md) |
| Apakah kehadiran terbayar? | sebaran | [scatter](../../2-data-charts/08-scatter/en.md) |
| Bagaimana mahasiswa menilainya? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Seperti apa silabusnya? | peta pikiran | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Kapan semua jatuh tempo? | diagram Gantt | [gantt](../../6-schedule/01-gantt/en.md) |
