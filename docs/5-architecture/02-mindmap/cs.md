---
x-title: Myšlenková mapa — strom cest, čtyři tvary
x-desc: 'Myšlenková mapa x-cmd/draw (`/draw/mindmap`). Strom se píše cestami oddělenými lomítkem; rodiče dopočítá engine. Parametry: `n=` cesta (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: myšlenková mapa
x-keywords: myšlenková mapa, 思维导图, draw, svg, stromový diagram, roadmapa, mapa funkcí
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'myšlenková mapa draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 02-mindmap'
---

# Myšlenková mapa — strom cest, čtyři tvary

Strom píšete cestami oddělenými lomítkem. Engine dopočítá společné rodiče a rozloží je — v jednom ze čtyř tvarů.

## Příklady (co vidíte, to URL dává; kliknutím prozkoumáte)

### Mapa funkcí

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![mapa funkcí draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Tentýž strom jako seznam (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![seznam ke spuštění](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Krajina jako radiální mapa (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![poskytovatelé a agenti AI](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Mapa s mnoha krátkými popisky (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![mapa produktu](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `n=` | jedna cesta na list: `root/branch/leaf` — opakujte pro každý list | — |
| `style=` | tvar: `organic`, `tree`, `radial` nebo `bubble` | `organic` |
| `t=` | vzhled (rodina barev) | — |
| `title=` | název diagramu | — |
| `w=` / `h=` | nejmenší šířka / výška | přirozená velikost |
| `v=` | zmrazit odpověď na verzi | nejnovější |

## 2. Jak se strom píše

Jedno `n=` na list, oddělené lomítkem:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Cesty se společnou předponou sdílejí rodiče. **Rodiče nikdy nepíšete** — `Launch` a `Launch/Eng` se dopočítají a engine je seřadí podle toho, kolik mají dětí.

List lze napsat i s vlastním `/`, když se má zobrazený popisek lišit od cesty — to je jediný případ, kdy cesta není strom.

## 3. Čtyři tvary

| `style=` | jak to vypadá | k čemu |
|---|---|---|
| `organic` | větve se rozbíhají od kořene vlevo | mapa funkcí, krajina |
| `tree` | strom shora dolů, rodiče nad dětmi | seznam, osnova |
| `radial` | kořen uprostřed, větve paprskovitě | taxonomie, myšlenková mapa |
| `bubble` | zaoblené kapsle, těsné sbalení | mnoho krátkých popisků |

## 4. Úskalí

- **Kořen potřebuje větev** — jediná cesta bez hloubky je 400; strom potřebuje aspoň dvě úrovně.
- **Cesty jsou celý vstup**: uzel, který nesdílí předponu s jinou cestou, se stane druhým kořenem, což málokdy chcete.
- **`style=` není téma** — mění rozložení. Barvy jdou z `t=`.
- **Pořadí nehraje roli** — engine řadí podle velikosti podstromu, ne podle toho, jak jste cesty napsali.
