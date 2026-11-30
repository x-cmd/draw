---
x-title: Istruzione — iscrizioni, voti e il piano del semestre
x-desc: 'Vetrina di x-cmd/draw: istruzione. URL reali per l''iscrizione per corso, il voto medio per settimana, la frequenza contro il voto, la valutazione del corso, la mappa del corso e il piano del semestre.'
x-sidebar: istruzione
x-keywords: grafico di istruzione, rapporto di corso, dati degli studenti, vetrina draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'vetrina draw istruzione'
      inLanguage: 'it'
      about: 'x-cmd/draw showcase 07-education'
---

# Istruzione — iscrizioni, voti e il piano del semestre

Ciò che un dipartimento mostra a fine semestre, e ciò che uno studente controlla a metà.

### Iscrizione per corso — la classifica

```text
https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students
```

[![Iscrizione per corso](https://x-cmd.com/draw?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)](https://x-cmd.com/draw/explore?type=hbar&title=Enrolment%20by%20course&labels=Algorithms,Linear%20algebra,Statistics,Databases,Compilers&values=186,154,141,98,76&unit=students)

Nomi di corso lunghi a sinistra, il conteggio a destra.

### Voto medio per settimana — due coorti

```text
https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87
```

[![Voto medio per settimana](https://x-cmd.com/draw?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)](https://x-cmd.com/draw/explore?type=line&title=Average%20score%20by%20week&labels=W1,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12&series=2024:62,65,64,68,70,69,73,75,74,78,80,82&series=2025:64,67,66,71,74,72,76,79,78,82,85,87)

Due linee, una per coorte: il divario tra loro è la storia.

### Frequenza contro voto — la correlazione

```text
https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76
```

[![Frequenza contro voto](https://x-cmd.com/draw?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)](https://x-cmd.com/draw/explore?type=scatter&title=Attendance%20vs%20score&x=52,60,71,66,78,84,69,91,88,74&y=61,68,79,72,85,90,70,94,91,76)

Un punto per studente. Una diagonale stretta vuol dire che la frequenza sta facendo il lavoro.

### Valutazione del corso — cinque assi

```text
https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6
```

[![Valutazione del corso](https://x-cmd.com/draw?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)](https://x-cmd.com/draw/explore?type=radar&t=evil&title=Course%20evaluation&labels=Clarity,Workload,Support,Materials,Assessment&series=2024:7,4,6,7,5&series=2025:8,5,8,8,6)

Radar per un profilo: quest'anno contro lo scorso, su cinque assi.

### La mappa del corso — che cosa poggia su che cosa

```text
https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560
```

[![Mappa del corso](https://x-cmd.com/draw/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Syllabus/Math/Linear%20algebra/Vectors&n=Syllabus/Math/Linear%20algebra/Matrices&n=Syllabus/Math/Probability/Combinatorics&n=Syllabus/Math/Probability/Distributions&n=Syllabus/CS/Data%20structures/Trees&n=Syllabus/CS/Data%20structures/Graphs&n=Syllabus/CS/Systems/Concurrency&n=Syllabus/CS/Systems/Databases&style=tree&title=Course%20map&w=560)

Una mappa mentale del programma: lo stile tree mette i genitori in alto.

### Il piano del semestre — lezioni, laboratori, scadenze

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

[![Piano del semestre](https://x-cmd.com/draw/gantt?dateFormat YYYY-MM-DD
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

Sezioni per semestre, una pietra miliare per l'esame.


## Quale grafico per che cosa

| domanda | grafico | riferimento |
|---|---|---|
| Quali corsi sono pieni? | barre orizzontali | [hbar](../../2-data-charts/03-hbar/en.md) |
| Le coorti migliorano? | grafico a linee | [line](../../2-data-charts/04-line/en.md) |
| La frequenza rende? | dispersione | [scatter](../../2-data-charts/08-scatter/en.md) |
| Come l'hanno valutato gli studenti? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Qual è il programma? | mappa mentale | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Quando scade tutto? | diagramma di Gantt | [gantt](../../6-schedule/01-gantt/en.md) |
