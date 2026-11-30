---
x-title: Mapa mental — uma árvore de caminhos, quatro formas
x-desc: 'Mapa mental do x-cmd/draw (`/draw/mindmap`). A árvore se escreve como caminhos separados por barra; o motor infere os pais. Parâmetros: `n=` caminho (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: mapa mental
x-keywords: mapa mental, 思维导图, draw, svg, diagrama de árvore, roteiro, mapa de recursos
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'mapa mental do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 02-mindmap'
---

# Mapa mental — uma árvore de caminhos, quatro formas

A árvore se escreve como caminhos separados por barra. O motor calcula os pais em comum e a dispõe — numa de quatro formas.

## Exemplos (o que se vê é o que a URL entrega; clique para explorar)

### Um mapa de recursos

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![mapa de recursos do draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### A mesma árvore como lista (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![lista de lançamento](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Um panorama como mapa radial (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![provedores e agentes de IA](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Um mapa com muitos rótulos curtos (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![mapa do produto](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `n=` | um caminho por folha: `root/branch/leaf` — repita para cada folha | — |
| `style=` | forma: `organic`, `tree`, `radial` ou `bubble` | `organic` |
| `t=` | aparência (família de cores) | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | largura / altura mínimas | tamanho natural |
| `v=` | congelar a resposta numa versão | a mais recente |

## 2. Como a árvore se escreve

Um `n=` por folha, separado por barra:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Caminhos que compartilham um prefixo compartilham um pai. **Os pais nunca se escrevem** — `Launch` e `Launch/Eng` são inferidos, e o motor os ordena por quantos filhos têm.

Uma folha também pode trazer o próprio `/` quando o rótulo visível deve diferir do caminho — é o único caso em que o caminho não é a árvore.

## 3. As quatro formas

| `style=` | como fica | serve para |
|---|---|---|
| `organic` | ramos que se abrem a partir de uma raiz à esquerda | um mapa de recursos, um panorama |
| `tree` | uma árvore de cima para baixo, pais acima dos filhos | uma lista, um esboço |
| `radial` | a raiz no meio, ramos em raios | uma taxonomia, um mapa mental |
| `bubble` | cápsulas arredondadas, encaixe apertado | muitos rótulos curtos |

## 4. Pegadinhas

- **A raiz precisa de um ramo** — um único caminho sem profundidade é um 400; a árvore precisa de pelo menos dois níveis.
- **Os caminhos são a entrada inteira**: um nó que não compartilha prefixo com outro caminho vira uma segunda raiz, e isso raramente é o que se queria.
- **`style=` não é um tema** — muda o arranjo. As cores vêm de `t=`.
- **A ordem não importa** — o motor ordena pelo tamanho da subárvore, não pela ordem em que os caminhos foram escritos.
