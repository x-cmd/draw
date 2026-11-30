---
x-title: Діаграма життєвого циклу — стани і переходи між ними
x-desc: 'Діаграма життєвого циклу x-cmd/draw (`/draw/lifecycle`). Стани, рішення і кінці; кожне ребро каже, що запускає перехід. Та сама модель URL, що в діаграми архітектури.'
x-sidebar: діаграма життєвого циклу
x-keywords: 'діаграма життєвого циклу, скінченний автомат, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'діаграма життєвого циклу draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 04-lifecycle'
---

# Діаграма життєвого циклу — стани і переходи між ними

Скінченний автомат, намальований так, як ви накидали б його від руки: стани, рішення між ними і тригер на кожній стрілці.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Життєвий цикл](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Це життя одного pull request: відкритий, на рев'ю, вирішує CI.

## 1. Параметри

| параметр | значення | типово |
| --- | --- | --- |
| `n=` | вузол: `id;type;label[;sub][;pos]` | — |
| `e=` | перехід: `from;to[;trigger]` | — |
| `b=` | група: `label;id id …` | — |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | розмір полотна | природний розмір |

## 2. Словник

| тип | це | форма |
| --- | --- | --- |
| `state` | стан, у якому річ може перебувати | коло |
| `decision` | точка розгалуження | ромб |
| `terminal` | де це починається або закінчується | коло |

Підпис стрілки — це тригер: `payment ok`, `fail`, `reopen`. Саме він перетворює малюнок на скінченний автомат, а не на блок-схему.

## 3. Пастки

- **Тип має бути одним із трьох** — `state`, `decision` або `terminal`.
- **Пишіть тригер на ребрі** — без нього читач не зрозуміє, що спричинило перехід.
- **Цикл припустимий** — `e=closed;open;reopen` малює лінію назад, а маршрутизатор веде її в обхід рамок.
