---
x-title: Здравоохранение — ожидание, занятость коек и маршруты
x-desc: 'Пример x-cmd/draw: здравоохранение. Настоящие URL времени ожидания по отделению, амбулаторных визитов, занятости коек, структуры случаев, длительности пребывания против возраста, маршрута пациента и клинических систем.'
x-sidebar: здравоохранение
x-keywords: медицинский график, больничная панель, данные пациентов, пример draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'пример draw здравоохранение'
      inLanguage: 'ru'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Здравоохранение — ожидание, занятость коек и маршруты

Панели на стене больницы и две диаграммы, о которых на планёрке отделения спорят по-настоящему.

### Время ожидания по отделению — рейтинг

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Время ожидания по отделению](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Единица сидит в углу; самое долгое ожидание там, куда глаз идёт сначала.

### Амбулаторные визиты за год — тренд

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Амбулаторные визиты](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Двенадцать месяцев объёма, залитых под линией.

### Занятость коек — одно число, прямо сейчас

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Занятость коек](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Стиль reliability: сегментированное кольцо со шкалой, поэтому 78% читается как 78%.

### Структура случаев — круговая

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Структура случаев](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Серое кольцо чисто печатается в справке.

### Длительность пребывания против возраста — диаграмма рассеяния

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Длительность пребывания против возраста](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Одна точка на пациента; наклон и есть история.

### Маршрут пациента — дерево решений

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Маршрут пациента](https://x-cmd.com/draw/mermaid?graph TD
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

Источник Mermaid на входе, диаграмма на выходе.

### Клинические системы — кто с кем говорит

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Клинические системы](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Диаграмма архитектуры: граница вокруг клинического ядра.


## Какой график для чего

| вопрос | график | ссылка |
|---|---|---|
| Какое отделение сверх вместимости? | горизонтальные столбцы | [hbar](../../2-data-charts/03-hbar/en.md) |
| Как меняется объём? | диаграмма с областями | [area](../../2-data-charts/05-area/en.md) |
| Насколько койки заняты сейчас? | индикатор | [gauge](../../2-data-charts/07-gauge/en.md) |
| Какова структура случаев? | круговая | [pie](../../2-data-charts/01-pie/en.md) |
| Возраст удлиняет пребывание? | диаграмма рассеяния | [scatter](../../2-data-charts/08-scatter/en.md) |
| Через что проходит пациент? | блок-схема | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Что с чем говорит? | диаграмма архитектуры | [archmap](../../5-architecture/01-archmap/en.md) |
