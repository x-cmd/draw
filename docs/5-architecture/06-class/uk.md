---
x-title: "Діаграма класів — типи і те, як вони тримаються разом"
x-desc: "Діаграма класів x-cmd/draw (`/draw/class`). Класи, інтерфейси та переліки; члени лежать усередині вузла, по одному в рядку. Та сама модель URL, що й в архітектурної діаграми."
x-sidebar: "діаграма класів"
x-keywords: "діаграма класів, class diagram, 类图, draw, svg, uml, типи"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw діаграма класів"
      inLanguage: "uk"
      about: "x-cmd/draw 06-class"
---

# Діаграма класів — типи і те, як вони тримаються разом

Публічні типи бібліотеки, намальовані так, як їх поклали б у проєктний
документ: члени в кожній рамці, зв'язки на стрілках.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Діаграма класів](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Це власні входи draw: `draw()`, частини, які малюють кожну діаграму, і
`DrawResult`, який усі вони повертають.

## 1. Параметри

| параметр | сенс | типово |
|---|---|---|
| `n=` | клас: `id;type;label;members;pos` | — |
| `e=` | зв'язок: `from;to[;label]` | — |
| `b=` | група: `label;id id …` | — |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | розмір полотна | природний розмір |

## 2. Як записують члени

Список членів — четверте поле вузла, **по одному в рядку, через `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Два рядки: `spec: object` і `returns: DrawResult`. Метод читається так, як
його написали б у коді — `greet(): void`.

Кожен рядок малюється як **рядок члена**: ім'я ліворуч, тип праворуч
(моноширинно, щоб типи вирівнялись у стовпці). Розріз — на першій двокрапці
*поза* дужками, тож метод зберігає параметри:
`charge(amount: Money): Result` — це член `charge(amount: Money)` типу
`Result`.

**Видимість** — Рядок, що починається з `+`, `-` або `#`, отримує цю позначку попереду.
Буквальний `+` записується як `%2B` (у рядку запиту голий `+` означає
пробіл).

**Зв'язки** — Підпис ребра задає нотацію: `extends` малює суцільну лінію з порожнистим
трикутником (успадкування), `implements` — пунктирну лінію з порожнистим
трикутником. Будь-який інший підпис — звичайна асоціація.

## 3. Словник

| тип | це |
|---|---|
| `class` | клас |
| `iface` | інтерфейс |
| `enum` | перелік |

## 4. Пастки

- **Список членів — четверте поле** — `id;type;name;members;pos`.
- **`%0A` — це новий рядок** — звичайний пробіл кладе весь список в один рядок.
- **Зв'язки — це ребра, а підпис свій** — `e=user;repo;implements`.
  draw не знає ключових слів мови.
