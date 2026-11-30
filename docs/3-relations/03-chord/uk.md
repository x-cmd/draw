---
x-title: Хордова діаграма — кільце дуг і стрічки між ними
x-desc: 'Хордова діаграма x-cmd/draw (`/draw/chord`): досить одного `links=from,to,value;…` — вузли виростають зі зв''язків, у кожного своя дуга (довжина ∝ сумарний потік), і кожен зв''язок тягне стрічку між двома дугами. Параметри: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: хордова діаграма
x-keywords: хордова діаграма, draw, svg, парні відношення, потік, частки
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'хордова діаграма draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 03-chord'
---

# Хордова діаграма — кільце дуг і стрічки між ними

Хордова діаграма показує **парні потоки всередині групи сутностей**. У кожної сутності
своя дуга кільця, довжина якої пропорційна сумарному потоку сутності
(усередину + назовні); кожен зв'язок відрізає частку вихідної дуги і частку
цільової та тягне між ними стрічку. Що ширша стрічка, то більший
потік — хто з ким має справу і наскільки, одним поглядом.

draw малює її сам: хорда ECharts потребує власного ряду (функції
`renderItem`), а URL несе лише чистий JSON, без функцій; кругове розкладання
sankey SSR усе одно ігнорує. Тож хорда — окрема реалізація.

**Типові випадки**: музичні жанри, що впливають одне на одне, команди, які
рев'юють роботу одна одної, модулі, що викликають одне одного, пасажиропотоки між
містами — будь-яке відношення «усі мають справу з усіма», симетричніша пара
sankey.

## Параметри

| параметр | зміст | типово |
|---|---|---|
| `links=` | зв'язки: `from,to,value;from,to,value;…` (через крапку з комою, значення має бути > 0) | — |
| `title=` | заголовок (малюється ліворуч угорі) | — |
| `w=` / `h=` | розмір полотна | 560×460 |

**Список вузлів не потрібен**: кожне ім'я в `links=` саме стає вузлом,
упорядкованим за сумарним потоком і забарвленим з обертової палітри 8 кольорів.

## Приклади

### Музичні жанри впливають одне на одне

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Хорда · жанри](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Стрічка Rock → Metal — найширший одиничний зв'язок (34), а дуга Classical показує
три вхідні стрічки (Metal 21, Jazz 16, Folk 9) і мало назад — хто
на кого впливає, видно зі стрічок.

### Із заголовком і в іншому розмірі

Ті самі дані плюс `title=`, на полотні 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Хорда · жанри із заголовком](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Межі

- **Значення мають бути > 0.** Записи з нулем, від'ємним або нечисловим значенням мовчки пропускаються — без помилки, вони просто не малюються.
- **Тримайтеся близько 20 вузлів.** Імена збираються з `links=`; далі за 20 дуги тоншають, а імена тисняться. Щільніші відношення краще несе sankey (`type=sankey`) — структура зліва направо масштабується краще.
- **Напрям слабший, ніж у sankey.** Стрічки читаються в обидва боки; для «перетворення з A на B» потік sankey зліва направо ясніше. Хорда говорить про «між A і B».
- **Без ком в іменах** — кома розділяє поля; ім'я з комою розрізається.

## Чим відрізняється від інших видів

- **`type=sankey`**: спрямований, зліва направо, зі сходинками посередині — лійки, перетворення, потоки енергії, усе, що має ясний верх і низ за течією. Хорда кругла й симетрична; вона говорить парними відношеннями.
- **`type=pie`**: коло говорить, як ділиться одне ціле; хорда говорить, як члени групи обмінюються між собою.

Ще в галереї: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
