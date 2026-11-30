---
x-title: Карта думок — дерево шляхів, чотири форми
x-desc: 'Карта думок x-cmd/draw (`/draw/mindmap`). Дерево пишеться шляхами через скісну риску; батьків виводить рушій. Параметри: `n=` шлях (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: карта думок
x-keywords: карта думок, 思维导图, draw, svg, дерево, дорожня карта, карта функцій
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'карта думок draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 02-mindmap'
---

# Карта думок — дерево шляхів, чотири форми

Дерево пишеться шляхами через скісну риску. Рушій вираховує спільних батьків і розкладає його — в одній із чотирьох форм.

## Приклади (що видно, те й віддає URL; натисніть, щоб дослідити)

### Карта функцій

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![карта функцій draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Те саме дерево як перелік (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![перелік до запуску](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Краєвид як радіальна карта (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![постачальники й агенти ШІ](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Карта з багатьма короткими підписами (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![карта продукту](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Параметри

| параметр | значення | типово |
|---|---|---|
| `n=` | один шлях на листок: `root/branch/leaf` — повторити для кожного листка | — |
| `style=` | форма: `organic`, `tree`, `radial` або `bubble` | `organic` |
| `t=` | оформлення (родина кольорів) | — |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | мінімальні ширина / висота | природний розмір |
| `v=` | заморозити відповідь на версії | найновіша |

## 2. Як пишеться дерево

Одне `n=` на листок, через скісну риску:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Шляхи зі спільним префіксом ділять батька. **Батьків ніколи не пишуть** — `Launch` і `Launch/Eng` виводяться, і рушій впорядковує їх за числом дітей.

Листок може нести й власний `/`, якщо видимий підпис має відрізнятися від шляху — це єдиний випадок, коли шлях не є деревом.

## 3. Чотири форми

| `style=` | як виглядає | для чого |
|---|---|---|
| `organic` | гілки розходяться від кореня ліворуч | карта функцій, краєвид |
| `tree` | дерево згори вниз, батьки над дітьми | перелік, план |
| `radial` | корінь посередині, гілки променями | таксономія, карта думок |
| `bubble` | заокруглені капсули, щільне укладання | багато коротких підписів |

## 4. Пастки

- **Кореню потрібна гілка** — один шлях без глибини це 400; дереву треба щонайменше два рівні.
- **Шляхи — це весь ввід**: вузол без спільного префікса з іншим шляхом стає другим коренем, а так задумано рідко.
- **`style=` — не тема** — він змінює розкладку. Кольори беруться з `t=`.
- **Порядок не важить** — рушій впорядковує за розміром піддерева, а не за тим, у якому порядку написано шляхи.
