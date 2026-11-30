---
x-title: Діаграма Ганта — розклад у кількох рядках
x-desc: 'Діаграма Ганта x-cmd/draw (`/draw/gantt`). Розклад пишеться текстом: розділи, завдання, тривалості, залежності. Параметри: джерело `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: діаграма Ганта
x-keywords: 'діаграма Ганта, розклад проєкту, draw, svg, план спринту, віха'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'діаграма Ганта draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 01-gantt'
---

# Діаграма Ганта — розклад у кількох рядках

Розклад пишеться текстом: розділи, завдання, тривалості й залежності. Рушій перетворює його на діаграму.

## Приклади (те, що ви бачите, і віддає URL; натисніть, щоб відкрити explore)

### План спринту

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![План спринту](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` завершено, `Build` триває і починається в мить, коли закінчується `a1`, `Ship` — віха, а `Regression` — критичний шлях.

### План запуску через два розділи

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![План запуску](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Параметри

| параметр | значення | типово |
| --- | --- | --- |
| `m=` | джерело Ганта | — |
| `scale=` | вісь часу: `day`, `week` або `month` | автоматично |
| `t=` | оформлення (родина кольорів) | — |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | найменші ширина / висота | природний розмір |
| `v=` | заморозити відповідь на версії | найновіша |

## 2. Формат джерела

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — розуміється лише `YYYY-MM-DD`. Інший формат ігнорується; самі дати мають лишатися `YYYY-MM-DD`.
- **`section <name>`** — смуга завдань на діаграмі.
- **Рядок завдання** — `Name :status, id, start, duration`. Усе після двокрапки необов’язкове, крім самого завдання.

| частина | значення |
| --- | --- |
| стан | `done`, `active`, `crit` (або `critical`), `milestone` |
| ідентифікатор | ім’я, яким інші завдання на нього посилаються |
| початок | дата (`2026-11-01`) або `after <id>`, щоб початися, коли те завдання скінчиться |
| тривалість | `3d`, `2w`, `8h` — або дата кінця |

Порядок прапорців та ідентифікатора вільний, і після двокрапки можна додати відсоток готовності:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Пастки

- **Джерело кладеться в `m=` у URL-кодуванні** — переноси рядка стають `%0A`, пробіли — `%20`; сирі `&` або `,` в імені завдання ламають розбір.
- **Ідентифікатори завдань мають бути унікальні** — `after <id>` вказує на завдання, задане раніше.
- **У `milestone` нульова довжина** — пишіть `0d`.
- **Розбираються лише дати `YYYY-MM-DD`** — усе інше це 400, а не здогад.
- **На завдання без ідентифікатора не спертися** — воно все одно малюється, просто не має імені, на яке показати.

## 4. Пов’язане

Той самий рушій малює джерело Mermaid `gantt`, віддане в [кінцеву точку блок-схеми](../../5-architecture/03-mermaid).
