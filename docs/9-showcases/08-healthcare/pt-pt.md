---
x-title: Saúde — esperas, camas e percursos clínicos
x-desc: 'Caso do x-cmd/draw: saúde. URL reais do tempo de espera por serviço, da consulta externa, da ocupação de camas, da composição da casuística, do tempo de internamento face à idade, do percurso do utente e dos sistemas clínicos.'
x-sidebar: saúde
x-keywords: gráfico de saúde, painel hospitalar, dados de utentes, caso draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'caso draw de saúde'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Saúde — esperas, camas e percursos clínicos

Os painéis na parede de um hospital, e os dois diagramas sobre os quais uma reunião de enfermaria discute de facto.

### Tempo de espera por serviço — a ordenação

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Tempo de espera por serviço](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

A unidade fica no canto; a espera mais longa está onde o olhar vai primeiro.

### Consulta externa ao longo do ano — a tendência

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Consulta externa](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Doze meses de volume, preenchidos por baixo da linha.

### Ocupação de camas — um número, neste momento

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Ocupação de camas](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

O estilo reliability: um anel segmentado com escala, para que 78% se leia como 78%.

### Composição da casuística — o circular

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Composição da casuística](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

O anel em tons de cinzento imprime-se limpo numa nota.

### Tempo de internamento face à idade — a dispersão

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Tempo de internamento face à idade](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Um ponto por utente; a inclinação é a história.

### O percurso do utente — uma árvore de decisão

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Percurso do utente](https://x-cmd.com/draw/mermaid?graph TD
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

Fonte Mermaid entra, diagrama sai: da urgência até à alta.

### Os sistemas clínicos — quem fala com quê

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Sistemas clínicos](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

O diagrama de arquitetura: um limite à volta do núcleo clínico.


## Qual gráfico para quê

| pergunta | gráfico | referência |
|---|---|---|
| Qual serviço está acima da lotação? | barras horizontais | [hbar](../../2-data-charts/03-hbar/en.md) |
| Como está a evoluir o volume? | área | [area](../../2-data-charts/05-area/en.md) |
| Quão cheias estão as camas agora? | mostrador | [gauge](../../2-data-charts/07-gauge/en.md) |
| Qual é a composição da casuística? | circular | [pie](../../2-data-charts/01-pie/en.md) |
| A idade empurra o internamento? | dispersão | [scatter](../../2-data-charts/08-scatter/en.md) |
| Por onde passa um utente? | fluxograma | [mermaid](../../5-architecture/03-mermaid/en.md) |
| O que fala com quê? | diagrama de arquitetura | [archmap](../../5-architecture/01-archmap/en.md) |
