---
x-title: Карта мыслей — дерево путей, четыре формы
x-desc: 'Карта мыслей x-cmd/draw (`/draw/mindmap`). Дерево пишется путями через косую черту; родителей выводит движок. Параметры: `n=` путь (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: карта мыслей
x-keywords: карта мыслей, 思维导图, draw, svg, дерево, дорожная карта, карта функций
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'карта мыслей draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 02-mindmap'
---

# Карта мыслей — дерево путей, четыре формы

Дерево пишется путями через косую черту. Движок вычисляет общих родителей и раскладывает его — в одной из четырёх форм.

## Примеры (что видно, то и отдаёт URL; нажмите, чтобы исследовать)

### Карта функций

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![карта функций draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### То же дерево как список (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![список к запуску](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Ландшафт как радиальная карта (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![поставщики и агенты ИИ](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Карта со множеством коротких подписей (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![карта продукта](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `n=` | один путь на лист: `root/branch/leaf` — повторить для каждого листа | — |
| `style=` | форма: `organic`, `tree`, `radial` или `bubble` | `organic` |
| `t=` | оформление (семейство цветов) | — |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | минимальные ширина / высота | естественный размер |
| `v=` | заморозить ответ на версии | последняя |

## 2. Как пишется дерево

Одно `n=` на лист, через косую черту:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Пути с общим префиксом делят родителя. **Родителей никогда не пишут** — `Launch` и `Launch/Eng` выводятся, и движок сортирует их по числу детей.

Лист может нести и собственный `/`, если видимая подпись должна отличаться от пути — это единственный случай, когда путь не есть дерево.

## 3. Четыре формы

| `style=` | как выглядит | для чего |
|---|---|---|
| `organic` | ветви расходятся от корня слева | карта функций, ландшафт |
| `tree` | дерево сверху вниз, родители над детьми | список, план |
| `radial` | корень в середине, ветви лучами | таксономия, карта мыслей |
| `bubble` | скруглённые капсулы, плотная укладка | много коротких подписей |

## 4. Ловушки

- **Корню нужна ветвь** — один путь без глубины это 400; дереву нужны хотя бы два уровня.
- **Пути — это весь ввод**: узел без общего префикса с другим путём становится вторым корнем, а так задумано редко.
- **`style=` — не тема** — он меняет раскладку. Цвета берутся из `t=`.
- **Порядок не важен** — движок сортирует по размеру поддерева, а не по тому, в каком порядке написаны пути.
