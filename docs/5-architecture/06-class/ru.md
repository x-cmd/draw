---
x-title: "Диаграмма классов — типы и то, как они держатся вместе"
x-desc: "Диаграмма классов x-cmd/draw (`/draw/class`). Классы, интерфейсы и перечисления; члены лежат внутри узла, по одному в строке. Та же модель URL, что у архитектурной диаграммы."
x-sidebar: "диаграмма классов"
x-keywords: "диаграмма классов, class diagram, 类图, draw, svg, uml, типы"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw диаграмма классов"
      inLanguage: "ru"
      about: "x-cmd/draw 06-class"
---

# Диаграмма классов — типы и то, как они держатся вместе

Публичные типы библиотеки, нарисованные так, как их поместили бы в
проектный документ: члены в каждой рамке, связи на стрелках.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Диаграмма классов](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Это собственные входы draw: `draw()`, части, которые рисуют каждую
диаграмму, и `DrawResult`, который все они возвращают.

## 1. Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `n=` | класс: `id;type;label;members;pos` | — |
| `e=` | связь: `from;to[;label]` | — |
| `b=` | группа: `label;id id …` | — |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | размер полотна | естественный размер |

## 2. Как записывают члены

Список членов — четвёртое поле узла, **по одному в строке, через `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Две строки: `spec: object` и `returns: DrawResult`. Метод читается так, как
его написали бы в коде — `greet(): void`.

Каждая строка рисуется как **строка члена**: имя слева, тип справа
(моноширинно, чтобы типы выровнялись в столбце). Разрез — у первого двоеточия
*вне* скобок, поэтому метод сохраняет параметры:
`charge(amount: Money): Result` — это член `charge(amount: Money)` типа
`Result`.

**Видимость** — Строка, которая начинается с `+`, `-` или `#`, получает эту метку впереди.
Буквальный `+` записывается как `%2B` (в строке запроса голый `+` означает
пробел).

**Связи** — Подпись ребра задаёт нотацию: `extends` рисует сплошную линию с полым
треугольником (наследование), `implements` — пунктирную линию с полым
треугольником. Любая другая подпись — обычная ассоциация.

## 3. Словарь

| тип | это |
|---|---|
| `class` | класс |
| `iface` | интерфейс |
| `enum` | перечисление |

## 4. Ловушки

- **Список членов — четвёртое поле** — `id;type;name;members;pos`.
- **`%0A` — это перевод строки** — обычный пробел кладёт весь список в одну строку.
- **Связи — это рёбра, а подпись своя** — `e=user;repo;implements`.
  draw не знает ключевых слов языка.
