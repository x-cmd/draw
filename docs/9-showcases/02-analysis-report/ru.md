---
x-title: 'Аналитические отчёты — числа, из которых состоит отчёт'
x-desc: 'Витрина x-cmd/draw: аналитические отчёты. Настоящие URL для задержки против нагрузки, индикатора доли успеха CI, радарной карты, объёма против темпа, выручки против маржи и разброса длительности тестов.'
x-sidebar: аналитический отчёт
x-keywords: 'диаграмма аналитического отчёта, панель, витрина draw, svg, метрики'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'витрина draw аналитического отчёта'
      inLanguage: 'ru'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Аналитические отчёты — числа, из которых состоит отчёт

Горсть форм, к которым квартальный отчёт, панель здоровья или разбор проекта тянется снова и снова.

### Задержка против нагрузки — где кривая перегибается

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Задержка против нагрузки](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Каждая точка — одно измерение; форма облака говорит, деградирует ли задержка мягко или срывается с обрыва.

### Одно число, прямо сейчас — доля успеха CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Доля успеха CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Индикатор — верная форма для одного числа, которое хотите прочитать с первого взгляда.

### Карта оценок — пять осей, одна картинка

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Качество сборки](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Радар для профиля: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — одна картинка вместо таблицы.

### Объём и темп — две меры, одна диаграмма

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Загрузки и рост](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Столбцы для абсолютного числа, линия для темпа — диаграмма `combo` держит оба в одной рамке.

### Выручка и маржа — классическая пара

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Выручка и маржа](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Та же форма `combo`, одетая для печати: выручка столбцами, маржа линией.

### Длительность тестов — разброс, а не только среднее

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Длительность тестов](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Два столбца на набор (`p50` и `p95`), чтобы хвост был виден рядом с типичным случаем.

## Какая диаграмма для чего

| вопрос | диаграмма | ссылка |
| --- | --- | --- |
| Деградирует ли под нагрузкой? | диаграмма рассеяния | [scatter](../../2-data-charts/08-scatter/en.md) |
| Каково то самое число прямо сейчас? | индикатор | [gauge](../../2-data-charts/07-gauge/en.md) |
| Как мы набираем на пяти осях? | радар | [radar](../../2-data-charts/06-radar/en.md) |
| Число и темп вместе | комбинированная диаграмма | [combo](../../2-data-charts/09-combo/en.md) |
| Значение и процент вместе | комбинированная диаграмма | [combo](../../2-data-charts/09-combo/en.md) |
| Медиана и хвост | горизонтальные столбцы | [hbar](../../2-data-charts/03-hbar/en.md) |
