---
x-title: Hartă mentală — un arbore de căi, patru forme
x-desc: 'Hartă mentală din x-cmd/draw (`/draw/mindmap`). Arborele se scrie ca drumuri separate prin bară oblică; părinții sunt deduși de motor. Parametri: `n=` drum (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: hartă mentală
x-keywords: hartă mentală, 思维导图, draw, svg, diagramă arbore, foaie de parcurs, hartă de funcții
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'hartă mentală draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 02-mindmap'
---

# Hartă mentală — un arbore de căi, patru forme

Arborele se scrie ca drumuri separate prin bară oblică. Motorul calculează părinții comuni și îl așază — într-una din patru forme.

## Exemple (ce se vede este ce dă URL-ul; apăsați ca să explorați)

### O hartă de funcții

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![hartă de funcții draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Același arbore ca listă (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![listă de lansare](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Un peisaj ca hartă radială (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![furnizori și agenți AI](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### O hartă cu multe etichete scurte (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![hartă de produs](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parametri

| parametru | sens | implicit |
|---|---|---|
| `n=` | un drum pe frunză: `root/branch/leaf` — repetat pentru fiecare frunză | — |
| `style=` | formă: `organic`, `tree`, `radial` sau `bubble` | `organic` |
| `t=` | înveliș (familie de culori) | — |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | lățime / înălțime minime | mărime naturală |
| `v=` | a îngheța răspunsul pe o versiune | cea mai nouă |

## 2. Cum se scrie arborele

Un `n=` pe frunză, separat prin bară oblică:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Drumurile care împart un prefix împart un părinte. **Părinții nu se scriu niciodată** — `Launch` și `Launch/Eng` sunt deduse, iar motorul le ordonează după câți copii au.

O frunză poate purta și propriul `/` când eticheta afișată trebuie să difere de drum — acesta este singurul caz în care drumul nu este arborele.

## 3. Cele patru forme

| `style=` | cum arată | la ce folosește |
|---|---|---|
| `organic` | ramuri care se deschid dintr-o rădăcină în stânga | o hartă de funcții, un peisaj |
| `tree` | un arbore de sus în jos, părinții deasupra copiilor | o listă, o schiță |
| `radial` | rădăcina la mijloc, ramuri în raze | o taxonomie, o hartă mentală |
| `bubble` | capsule rotunjite, împachetare strânsă | multe etichete scurte |

## 4. Capcane

- **Rădăcina are nevoie de o ramură** — un singur drum fără adâncime este un 400; arborele are nevoie de cel puțin două niveluri.
- **Drumurile sunt tot intrarea**: un nod care nu împarte un prefix cu alt drum devine o a doua rădăcină, iar asta rar este ce s-a vrut.
- **`style=` nu este o temă** — schimbă așezarea. Culorile vin din `t=`.
- **Ordinea nu contează** — motorul sortează după mărimea subarborelui, nu după ordinea în care au fost scrise drumurile.
