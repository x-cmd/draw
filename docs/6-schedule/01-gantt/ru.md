---
x-title: Диаграмма Ганта — план в нескольких строках
x-desc: 'Диаграмма Ганта x-cmd/draw (`/draw/gantt`). План пишется текстом: разделы, задачи, длительности, зависимости. Параметры: источник `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: диаграмма Ганта
x-keywords: 'диаграмма Ганта, план проекта, draw, svg, план спринта, веха'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'диаграмма Ганта draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 01-gantt'
---

# Диаграмма Ганта — план в нескольких строках

План пишется текстом: разделы, задачи, длительности и зависимости. Движок превращает его в диаграмму.

## Примеры (что вы видите, то и отдаёт URL; нажмите, чтобы открыть explore)

### План спринта

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![План спринта](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` закончен, `Build` идёт и начинается в миг, когда кончается `a1`, `Ship` — веха, а `Regression` — критический путь.

### План запуска через два раздела

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![План запуска](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Параметры

| параметр | смысл | по умолчанию |
| --- | --- | --- |
| `m=` | источник Ганта | — |
| `scale=` | ось времени: `day`, `week` или `month` | авто |
| `t=` | оформление (семейство цветов) | — |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | наименьшие ширина / высота | естественный размер |
| `v=` | заморозить ответ на версии | последняя |

## 2. Формат источника

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — понимается только `YYYY-MM-DD`. Другой формат игнорируется; сами даты должны оставаться `YYYY-MM-DD`.
- **`section <name>`** — полоса задач на диаграмме.
- **Строка задачи** — `Name :status, id, start, duration`. Всё после двоеточия необязательно, кроме самой задачи.

| часть | смысл |
| --- | --- |
| состояние | `done`, `active`, `crit` (или `critical`), `milestone` |
| идентификатор | имя, которым другие задачи на неё ссылаются |
| начало | дата (`2026-11-01`) или `after <id>`, чтобы начаться, когда та задача кончится |
| длительность | `3d`, `2w`, `8h` — или дата конца |

Порядок флагов и идентификатора свободный, и после двоеточия можно добавить процент готовности:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Ловушки

- **Источник кладётся в `m=` в URL-кодировке** — переводы строк становятся `%0A`, пробелы — `%20`; сырые `&` или `,` в имени задачи ломают разбор.
- **Идентификаторы задач должны быть уникальны** — `after <id>` указывает на задачу, заданную раньше.
- **У `milestone` нулевая длина** — пишите `0d`.
- **Разбираются только даты `YYYY-MM-DD`** — всё остальное это 400, а не догадка.
- **На задачу без идентификатора нельзя опереться** — она всё равно рисуется, у неё просто нет имени, на которое указать.

## 4. Связанное

Тот же движок рисует источник Mermaid `gantt`, отданный в [конечную точку блок-схемы](../../5-architecture/03-mermaid).
