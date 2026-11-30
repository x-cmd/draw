---
x-title: Диаграмма последовательности — кто с кем говорит и в каком порядке
x-desc: 'Диаграмма последовательности x-cmd/draw (`/draw/seq`). Участники сверху, одно сообщение на строку, время идёт вниз — порядок параметров `e=` есть порядок сообщений. Параметры: `n=` участник, `e=` сообщение (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: диаграмма последовательности
x-keywords: диаграмма последовательности, draw, svg, uml, взаимодействие, линия жизни
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'диаграмма последовательности draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 04-seq'
---

# Диаграмма последовательности — кто с кем говорит и в каком порядке

Настоящая диаграмма последовательности: участники стоят сверху, каждое
сообщение падает на свою строку, время идёт вниз. **Порядок параметров `e=` в
URL — это порядок сообщений** — пишите их так, как они происходят.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Один запрос](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `n=` | участник: `id;type;label[;sub][;pos]` — по одному на участника | — |
| `e=` | сообщение: `from;to[;label][;dash]` — повторяйте в порядке событий | — |
| `f=` | ветка: `kind;guard;start;end` — индексы сообщений, оба конца включительно | — |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | размер холста | естественный размер |
| `v=` | заморозить ответ на версии | последняя |

Типы участников те же, что и везде — `fe` (ваше приложение), `be` (служба),
`db` (хранилище), `cloud`, `ext`, `sec`, `bus`, `svc` — и они красят рамку
заголовка.

## 2. Как это рисуется

- **Участники** стоят в одном ряду; `pos` (`r0c0`, `r0c1`, …) говорит, какой это столбец.
- **Линии жизни** спускаются из рамки каждого участника.
- **Сообщение** — стрелка с одной линии жизни на другую, на своей строке.
- **Возврат** — та же стрелка пунктиром: последним полем напишите `dash`: `e=worker;app;200 with metadata;dash`.
- **Полосы активации** — тонкая полоса на линии жизни — отмечают отрезок, когда участник занят: от полученного сообщения до следующего, которое он посылает.

## 3. Фрагменты — alt / else / opt / loop

Ветка — рамка вокруг сообщений, которые она охватывает.
`f=kind;guard;start;end` говорит какие: **индексы сообщений — это порядок
параметров `e=`**, счёт от нуля.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** со следующим **`else`** делят одну рамку, с пунктирным разделителем между двумя ветками — способ UML сказать «происходит одно из этого».
- **`opt`** (необязательный), **`loop`**, **`par`** и **`break`** — простые рамки.
- Вид — первое поле, поэтому подпись на рамке читается как `alt [ok]`.

## 4. Ловушки

- **Порядок в URL — это порядок во времени.** Движок не сортирует: сообщение 1 рисует в первой строке, сообщение 2 во второй.
- **`+` в подписи нужно кодировать** (`%2B`) — в query голый `+` означает пробел.
- **Сообщение неизвестному участнику — это 400**, а не пропавшая стрелка.
- **Участнику нужен `pos`** (`r0c0`, `r0c1`, …), иначе он ляжет поверх другого.
- **Индексы фрагмента должны существовать** — `f=alt;ok;0;9` на трёх сообщениях это 400, а не молча обрезанная рамка.
