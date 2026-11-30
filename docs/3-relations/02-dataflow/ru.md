---
x-title: Диаграмма потока данных — куда идут данные
x-desc: 'Диаграмма потока данных x-cmd/draw (`/draw/dataflow`). Узлы — это процессы, хранилища, источники и приёмники; рёбра несут данные. Та же модель URL, что у диаграммы архитектуры: `n=` / `e=` / `b=`.'
x-sidebar: поток данных
x-keywords: диаграмма потока данных, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'диаграмма потока данных draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 02-dataflow'
---

# Диаграмма потока данных — куда идут данные

Четыре вида узлов, один стиль ребра, и данные названы на ребре. Та же модель URL, что у диаграммы архитектуры: раскладка лежит в URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Поток данных](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Это собственный pipeline draw: приходит URL, разбирается, выбирает оформление, становится SVG — или уходит в хранилище коротких ссылок.

## 1. Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `n=` | узел: `id;type;label[;sub][;pos]` | — |
| `e=` | поток: `from;to[;label]` | — |
| `b=` | группа: `label;id id …` | — |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | размер холста | естественный размер |

## 2. Словарь

| тип | что это | форма |
|---|---|---|
| `process` | то, что преобразует данные | прямоугольник |
| `store` | где данные остаются | цилиндр |
| `source` | откуда данные входят | круг |
| `sink` | куда данные выходят | круг |

Легенда внизу считает каждый вид, как на диаграмме архитектуры.

## 3. Ловушки

- **Тип должен быть одним из четырёх** — всё прочее это 400, которая их перечисляет.
- **Узел без позиции укладывается сам** — ряд за рядом, не больше двенадцати столбцов. Задайте позицию (`r0c1`), если нужно конкретное место.
- **Имя данных пишите на ребре** (`e=parse;store;write parquet`) — подпись ребра делает это *потоком данных*, а не обычной зависимостью.
