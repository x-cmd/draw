---
x-title: Saúde — tempos de espera, leitos e percursos
x-desc: 'Caso do x-cmd/draw: saúde. URLs reais do tempo de espera por setor, das consultas do ambulatório, da ocupação de leitos, da composição dos casos, do tempo de internação contra a idade, do percurso do paciente e dos sistemas clínicos.'
x-sidebar: saúde
x-keywords: gráfico de saúde, painel hospitalar, dados de pacientes, caso draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'caso draw de saúde'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Saúde — tempos de espera, leitos e percursos

Os painéis na parede de um hospital, e os dois diagramas sobre os quais uma reunião de enfermaria realmente discute.

### Tempo de espera por setor — o ranking

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Tempo de espera por setor](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

A unidade fica no canto; a espera mais longa está onde o olho vai primeiro.

### Consultas do ambulatório ao longo do ano — a tendência

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Consultas do ambulatório](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Doze meses de volume, preenchidos embaixo da linha.

### Ocupação de leitos — um número, agora

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Ocupação de leitos](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

O estilo reliability: um anel segmentado com escala, para que 78% se leia como 78%.

### Composição dos casos — a pizza

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Composição dos casos](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

A rosquinha em tons de cinza imprime limpa num informe.

### Tempo de internação contra a idade — a dispersão

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Tempo de internação contra a idade](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Um ponto por paciente; a inclinação é a história.

### O percurso do paciente — uma árvore de decisão

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Percurso do paciente](https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])](https://x-cmd.com/draw/explore/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])

Fonte Mermaid entra, diagrama sai: do pronto-socorro à alta.

### Os sistemas clínicos — quem fala com o quê

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Sistemas clínicos](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

O diagrama de arquitetura: um limite em volta do núcleo clínico.


## Qual gráfico para quê

| pergunta | gráfico | referência |
|---|---|---|
| Qual setor está acima da capacidade? | barras horizontais | [hbar](../../2-data-charts/03-hbar/en.md) |
| Como o volume está evoluindo? | área | [area](../../2-data-charts/05-area/en.md) |
| Quão cheios estão os leitos agora? | medidor | [gauge](../../2-data-charts/07-gauge/en.md) |
| Qual é a composição dos casos? | pizza | [pie](../../2-data-charts/01-pie/en.md) |
| A idade puxa a internação? | dispersão | [scatter](../../2-data-charts/08-scatter/en.md) |
| Por onde passa um paciente? | fluxograma | [mermaid](../../5-architecture/03-mermaid/en.md) |
| O que fala com o quê? | diagrama de arquitetura | [archmap](../../5-architecture/01-archmap/en.md) |
