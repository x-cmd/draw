---
x-title: Образование — запись, оценки и план семестра
x-desc: 'Пример x-cmd/draw: образование. Настоящие URL записи на курс, среднего балла по неделям, посещаемости против балла, оценки курса, карты курса и плана семестра.'
x-sidebar: образование
x-keywords: график образования, отчёт о курсе, данные студентов, пример draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'пример draw образование'
      inLanguage: 'ru'
      about: 'x-cmd/draw showcase 07-education'
---

# Образование — запись, оценки и план семестра

То, что кафедра показывает в конце семестра, и то, что студент смотрит в середине.

### Запись на курс — рейтинг

```text
https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students
```

[![Запись на курс](https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)](https://x-cmd.com/draw/explore?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)

Длинные названия курсов слева, число справа.

### Средний балл по неделям — две когорты

```text
https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87
```

[![Средний балл по неделям](https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)](https://x-cmd.com/draw/explore?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)

Две линии, по одной на когорту: зазор между ними и есть история.

### Посещаемость против балла — корреляция

```text
https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76
```

[![Посещаемость против балла](https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)](https://x-cmd.com/draw/explore?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)

Одна точка на студента. Тесная диагональ значит, что посещаемость делает работу.

### Оценка курса — пять осей

```text
https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6
```

[![Оценка курса](https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)](https://x-cmd.com/draw/explore?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)

Радар для профиля: этот год против прошлого, на пяти осях.

### Карта курса — что на чём стоит

```text
https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560
```

[![Карта курса](https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)

Карта мыслей программы: стиль tree ставит родителей наверх.

### План семестра — лекции, практики, сроки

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

[![План семестра](https://x-cmd.com/draw/gantt?dateFormat YYYY-MM-DD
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

Разделы по семестрам, веха для экзамена.


## Какой график для чего

| вопрос | график | ссылка |
|---|---|---|
| Какие курсы заполнены? | горизонтальные столбцы | [hbar](../../2-data-charts/03-hbar/en.md) |
| Когорты улучшаются? | линейный график | [line](../../2-data-charts/04-line/en.md) |
| Посещаемость окупается? | диаграмма рассеяния | [scatter](../../2-data-charts/08-scatter/en.md) |
| Как студенты это оценили? | лепестковая | [radar](../../2-data-charts/06-radar/en.md) |
| Какова программа? | карта мыслей | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Когда всё должно быть сдано? | диаграмма Ганта | [gantt](../../6-schedule/01-gantt/en.md) |
