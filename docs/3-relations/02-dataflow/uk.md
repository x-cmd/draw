---
x-title: Діаграма потоку даних — куди йдуть дані
x-desc: 'Діаграма потоку даних x-cmd/draw (`/draw/dataflow`). Вузли — це процеси, сховища, джерела і стоки; ребра несуть дані. Та сама модель URL, що й у діаграмі архітектури: `n=` / `e=` / `b=`.'
x-sidebar: потік даних
x-keywords: діаграма потоку даних, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'діаграма потоку даних draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 02-dataflow'
---

# Діаграма потоку даних — куди йдуть дані

Чотири види вузлів, один стиль ребра, і дані названі на ребрі. Та сама модель URL, що й у діаграмі архітектури: розкладка лежить в URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Потік даних](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Це власний pipeline draw: надходить URL, розбирається, обирає оформлення, стає SVG — або йде до сховища коротких посилань.

## 1. Параметри

| параметр | значення | типово |
|---|---|---|
| `n=` | вузол: `id;type;label[;sub][;pos]` | — |
| `e=` | потік: `from;to[;label]` | — |
| `b=` | група: `label;id id …` | — |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | розмір полотна | природний розмір |

## 2. Словник

| тип | що це | форма |
|---|---|---|
| `process` | те, що перетворює дані | прямокутник |
| `store` | де дані осідають | циліндр |
| `source` | звідки дані входять | коло |
| `sink` | куди дані виходять | коло |

Легенда внизу рахує кожен вид, як на діаграмі архітектури.

## 3. Пастки

- **Тип має бути одним із чотирьох** — усе інше це 400, яка їх перелічує.
- **Вузол без позиції вкладається сам** — ряд за рядом, не більше дванадцяти стовпців. Задайте позицію (`r0c1`), коли потрібне конкретне місце.
- **Назву даних пишіть на ребрі** (`e=parse;store;write parquet`) — підпис ребра робить це *потоком даних*, а не звичайною залежністю.
