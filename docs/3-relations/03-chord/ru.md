---
x-title: Хордовая диаграмма — кольцо дуг и ленты между ними
x-desc: 'Хордовая диаграмма x-cmd/draw (`/draw/chord`): довольно одного `links=from,to,value;…` — узлы вырастают из связей, у каждого своя дуга (длина ∝ суммарный поток), и каждая связь тянет ленту между двумя дугами. Параметры: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: хордовая диаграмма
x-keywords: хордовая диаграмма, draw, svg, парные отношения, поток, доли
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'хордовая диаграмма draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 03-chord'
---

# Хордовая диаграмма — кольцо дуг и ленты между ними

Хордовая диаграмма показывает **парные потоки внутри группы сущностей**. У каждой сущности
своя дуга кольца, длина которой пропорциональна суммарному потоку сущности
(внутрь + наружу); каждая связь отрезает долю исходной дуги и долю
целевой и тянет между ними ленту. Чем шире лента, тем больше
поток — кто с кем имеет дело и насколько, одним взглядом.

draw рисует её сам: хорда ECharts требует собственного ряда (функции
`renderItem`), а URL несёт только чистый JSON, без функций; круговую раскладку
sankey SSR всё равно игнорирует. Поэтому хорда — отдельная реализация.

**Типичные случаи**: музыкальные жанры, влияющие друг на друга, команды, которые
ревьюят работу друг друга, модули, которые вызывают друг друга, пассажиропотоки между
городами — любое отношение «все имеют дело со всеми», более симметричная пара
sankey.

## Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `links=` | связи: `from,to,value;from,to,value;…` (через точку с запятой, значение должно быть > 0) | — |
| `title=` | заголовок (рисуется слева сверху) | — |
| `w=` / `h=` | размер холста | 560×460 |

**Список узлов не нужен**: каждое имя в `links=` само становится узлом,
упорядоченным по суммарному потоку и окрашенным из вращающейся палитры 8 цветов.

## Примеры

### Музыкальные жанры влияют друг на друга

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Хорда · жанры](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Лента Rock → Metal — самая широкая одиночная связь (34), а дуга Classical показывает
три входящие ленты (Metal 21, Jazz 16, Folk 9) и мало обратно — кто
на кого влияет, видно по лентам.

### С заголовком и в другом размере

Те же данные плюс `title=`, на холсте 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Хорда · жанры с заголовком](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Пределы

- **Значения должны быть > 0.** Записи с нулём, отрицательным или нечисловым значением молча пропускаются — без ошибки, они просто не рисуются.
- **Держитесь примерно 20 узлов.** Имена собираются из `links=`; дальше 20 дуги тоньше, а имена теснятся. Более плотные отношения лучше несёт sankey (`type=sankey`) — структура слева направо масштабируется лучше.
- **Направление слабее, чем у sankey.** Ленты читаются в обе стороны; для «превращения из A в B» поток sankey слева направо яснее. Хорда говорит о «между A и B».
- **Без запятых в именах** — запятая разделяет поля; имя с запятой разрезается.

## Чем отличается от других видов

- **`type=sankey`**: направленный, слева направо, со ступенями посередине — воронки, превращения, потоки энергии, всё, у чего есть ясный верх и низ по течению. Хорда круглая и симметричная; она говорит парными отношениями.
- **`type=pie`**: круг говорит, как делится одно целое; хорда говорит, как члены группы обмениваются друг с другом.

Ещё в галерее: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
