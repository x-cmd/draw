---
x-title: Диаграмма жизненного цикла — состояния и переходы между ними
x-desc: 'Диаграмма жизненного цикла x-cmd/draw (`/draw/lifecycle`). Состояния, решения и концы; каждое ребро говорит, что запускает переход. Та же модель URL, что у диаграммы архитектуры.'
x-sidebar: диаграмма жизненного цикла
x-keywords: 'диаграмма жизненного цикла, конечный автомат, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'диаграмма жизненного цикла draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 04-lifecycle'
---

# Диаграмма жизненного цикла — состояния и переходы между ними

Конечный автомат, нарисованный так, как вы набросали бы его от руки: состояния, решение между ними и триггер на каждой стрелке.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Жизненный цикл](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Это жизнь одного pull request: открыт, на ревью, решает CI.

## 1. Параметры

| параметр | смысл | по умолчанию |
| --- | --- | --- |
| `n=` | узел: `id;type;label[;sub][;pos]` | — |
| `e=` | переход: `from;to[;trigger]` | — |
| `b=` | группа: `label;id id …` | — |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | размер холста | естественный размер |

## 2. Словарь

| тип | это | форма |
| --- | --- | --- |
| `state` | состояние, в котором вещь может находиться | круг |
| `decision` | точка ветвления | ромб |
| `terminal` | где это начинается или кончается | круг |

Подпись стрелки — это триггер: `payment ok`, `fail`, `reopen`. Именно он превращает картинку в конечный автомат, а не в блок-схему.

## 3. Ловушки

- **Тип должен быть одним из трёх** — `state`, `decision` или `terminal`.
- **Пишите триггер на ребре** — без него читатель не поймёт, что вызвало переход.
- **Цикл допустим** — `e=closed;open;reopen` рисует линию назад, а маршрутизатор ведёт её в обход рамок.
