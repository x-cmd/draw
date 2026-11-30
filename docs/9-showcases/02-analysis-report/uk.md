---
x-title: 'Аналітичні звіти — числа, з яких складається звіт'
x-desc: 'Вітрина x-cmd/draw: аналітичні звіти. Справжні URL для затримки проти навантаження, індикатора частки успіху CI, радарної картки, обсягу проти темпу, виручки проти маржі й розкиду тривалості тестів.'
x-sidebar: аналітичний звіт
x-keywords: 'діаграма аналітичного звіту, панель, вітрина draw, svg, метрики'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'вітрина draw аналітичного звіту'
      inLanguage: 'uk'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Аналітичні звіти — числа, з яких складається звіт

Жменя форм, до яких квартальний звіт, панель здоров’я чи розбір проєкту тягнеться знову й знову.

### Затримка проти навантаження — де крива перегинається

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Затримка проти навантаження](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Кожна точка — одне вимірювання; форма хмари каже, чи затримка деградує м’яко, чи зривається з урвища.

### Одне число, просто зараз — частка успіху CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Частка успіху CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Індикатор — влучна форма для одного числа, яке хочете прочитати з першого погляду.

### Картка оцінок — п’ять осей, одна картинка

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Якість збірки](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Радар для профілю: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — одна картинка замість таблиці.

### Обсяг і темп — дві міри, одна діаграма

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Завантаження і ріст](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Стовпці для абсолютного числа, лінія для темпу — діаграма `combo` тримає обидва в одній рамці.

### Виручка й маржа — класична пара

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Виручка й маржа](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Та сама форма `combo`, вбрана для друку: виручка стовпцями, маржа лінією.

### Тривалість тестів — розкид, а не лише середнє

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Тривалість тестів](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Два стовпці на набір (`p50` і `p95`), щоб хвіст був видний поруч із типовим випадком.

## Яка діаграма для чого

| питання | діаграма | посилання |
| --- | --- | --- |
| Чи деградує під навантаженням? | діаграма розсіювання | [scatter](../../2-data-charts/08-scatter/en.md) |
| Яке те саме число просто зараз? | індикатор | [gauge](../../2-data-charts/07-gauge/en.md) |
| Як ми набираємо на п’яти осях? | радар | [radar](../../2-data-charts/06-radar/en.md) |
| Число і темп разом | комбінована діаграма | [combo](../../2-data-charts/09-combo/en.md) |
| Значення і відсоток разом | комбінована діаграма | [combo](../../2-data-charts/09-combo/en.md) |
| Медіана і хвіст | горизонтальні стовпці | [hbar](../../2-data-charts/03-hbar/en.md) |
