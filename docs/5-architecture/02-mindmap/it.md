---
x-title: Mappa mentale — un albero di percorsi, quattro forme
x-desc: 'Mappa mentale di x-cmd/draw (`/draw/mindmap`). L''albero si scrive come percorsi separati da barre; il motore deduce i genitori. Parametri: `n=` percorso (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: mappa mentale
x-keywords: mappa mentale, 思维导图, draw, svg, diagramma ad albero, roadmap, mappa delle funzioni
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'mappa mentale di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 02-mindmap'
---

# Mappa mentale — un albero di percorsi, quattro forme

L'albero si scrive come percorsi separati da barre. Il motore ricava i genitori condivisi e lo dispone — in una delle quattro forme.

## Esempi (ciò che si vede è ciò che l'URL dà; cliccare per esplorare)

### Una mappa delle funzioni

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![mappa delle funzioni di draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Lo stesso albero come elenco (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![elenco di lancio](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Un panorama come mappa radiale (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![fornitori e agenti di IA](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Una mappa con molte etichette corte (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![mappa del prodotto](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `n=` | un percorso per foglia: `root/branch/leaf` — ripetere per ogni foglia | — |
| `style=` | forma: `organic`, `tree`, `radial` o `bubble` | `organic` |
| `t=` | veste (famiglia di colori) | — |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | larghezza / altezza minime | dimensione naturale |
| `v=` | congelare la risposta su una versione | la più recente |

## 2. Come si scrive l'albero

Un `n=` per foglia, separato da barre:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

I percorsi che condividono un prefisso condividono un genitore. **I genitori non si scrivono mai** — `Launch` e `Launch/Eng` sono dedotti, e il motore li ordina secondo quanti figli hanno.

Una foglia può anche portare un proprio `/` se l'etichetta visibile deve differire dal percorso — è l'unico caso in cui il percorso non è l'albero.

## 3. Le quattro forme

| `style=` | come appare | a che serve |
|---|---|---|
| `organic` | rami che si aprono da una radice a sinistra | una mappa delle funzioni, un panorama |
| `tree` | un albero dall'alto in basso, genitori sopra i figli | un elenco, uno schema |
| `radial` | la radice al centro, rami a raggiera | una tassonomia, una mappa mentale |
| `bubble` | capsule arrotondate, impacchettamento stretto | molte etichette corte |

## 4. Trabocchetti

- **La radice ha bisogno di un ramo** — un solo percorso senza profondità è un 400; l'albero richiede almeno due livelli.
- **I percorsi sono tutto l'input**: un nodo che non condivide un prefisso con un altro percorso diventa una seconda radice, e di rado è ciò che si voleva.
- **`style=` non è un tema** — cambia la disposizione. I colori vengono da `t=`.
- **L'ordine non conta** — il motore ordina per la dimensione del sottoalbero, non per l'ordine in cui i percorsi sono stati scritti.
