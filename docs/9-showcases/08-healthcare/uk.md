---
x-title: Медицина — очікування, завантаженість ліжок і маршрути
x-desc: 'Приклад x-cmd/draw: медицина. Справжні URL часу очікування за відділенням, амбулаторних візитів, завантаженості ліжок, структури випадків, тривалості перебування проти віку, маршруту пацієнта та клінічних систем.'
x-sidebar: медицина
x-keywords: медичний графік, лікарняна панель, дані пацієнтів, приклад draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'приклад draw медицина'
      inLanguage: 'uk'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Медицина — очікування, завантаженість ліжок і маршрути

Панелі на стіні лікарні та дві діаграми, про які нарада відділення справді сперечається.

### Час очікування за відділенням — рейтинг

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Час очікування за відділенням](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Одиниця сидить у куті; найдовше очікування там, куди око йде спершу.

### Амбулаторні візити за рік — тенденція

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Амбулаторні візити](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Дванадцять місяців обсягу, залитого під лінією.

### Завантаженість ліжок — одне число, просто зараз

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Завантаженість ліжок](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Стиль reliability: сегментоване кільце зі шкалою, тож 78% читається як 78%.

### Структура випадків — кругова

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Структура випадків](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Сіре кільце чисто друкується в довідці.

### Тривалість перебування проти віку — діаграма розсіювання

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Тривалість перебування проти віку](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Одна точка на пацієнта; нахил і є історія.

### Маршрут пацієнта — дерево рішень

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Маршрут пацієнта](https://x-cmd.com/draw/mermaid?graph TD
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

Джерело Mermaid на вході, діаграма на виході.

### Клінічні системи — хто з ким говорить

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Клінічні системи](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Діаграма архітектури: межа навколо клінічного ядра.


## Який графік для чого

| питання | графік | посилання |
|---|---|---|
| Яке відділення понад місткість? | горизонтальні стовпці | [hbar](../../2-data-charts/03-hbar/en.md) |
| Як змінюється обсяг? | діаграма з областями | [area](../../2-data-charts/05-area/en.md) |
| Наскільки ліжка зайняті зараз? | індикатор | [gauge](../../2-data-charts/07-gauge/en.md) |
| Яка структура випадків? | кругова | [pie](../../2-data-charts/01-pie/en.md) |
| Вік подовжує перебування? | діаграма розсіювання | [scatter](../../2-data-charts/08-scatter/en.md) |
| Через що проходить пацієнт? | блок-схема | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Що з чим говорить? | діаграма архітектури | [archmap](../../5-architecture/01-archmap/en.md) |
