---
x-title: Mapa mental — uma árvore de percursos, quatro formas
x-desc: 'Mapa mental do x-cmd/draw (`/draw/mindmap`). A árvore escreve-se como percursos separados por barra; o motor infere os pais. Parâmetros: `n=` percurso (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: mapa mental
x-keywords: mapa mental, 思维导图, draw, svg, diagrama de árvore, roteiro, mapa de funcionalidades
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'mapa mental do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 02-mindmap'
---

# Mapa mental — uma árvore de percursos, quatro formas

A árvore escreve-se como percursos separados por barra. O motor calcula os pais em comum e dispõe-na — numa de quatro formas.

## Exemplos (o que se vê é o que o URL dá; carregue para explorar)

### Um mapa de funcionalidades

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![mapa de funcionalidades do draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### A mesma árvore como lista (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![lista de lançamento](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Uma paisagem como mapa radial (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![fornecedores e agentes de IA](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Um mapa com muitas etiquetas curtas (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![mapa do produto](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `n=` | um percurso por folha: `root/branch/leaf` — repita para cada folha | — |
| `style=` | forma: `organic`, `tree`, `radial` ou `bubble` | `organic` |
| `t=` | apresentação (família de cores) | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | largura / altura mínimas | tamanho natural |
| `v=` | fixar a resposta numa versão | a mais recente |

## 2. Como se escreve a árvore

Um `n=` por folha, separado por barra:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Percursos que partilham um prefixo partilham um pai. **Os pais nunca se escrevem** — `Launch` e `Launch/Eng` são inferidos, e o motor ordena-os pelo número de filhos.

Uma folha também pode trazer a sua própria `/` quando a etiqueta visível deve diferir do percurso — é o único caso em que o percurso não é a árvore.

## 3. As quatro formas

| `style=` | o aspeto | serve para |
|---|---|---|
| `organic` | ramos que se abrem a partir de uma raiz à esquerda | um mapa de funcionalidades, uma paisagem |
| `tree` | uma árvore de cima para baixo, pais por cima dos filhos | uma lista, um esquema |
| `radial` | a raiz ao centro, ramos em raios | uma taxonomia, um mapa mental |
| `bubble` | cápsulas arredondadas, empacotamento apertado | muitas etiquetas curtas |

## 4. Armadilhas

- **A raiz precisa de um ramo** — um único percurso sem profundidade é um 400; a árvore precisa de pelo menos dois níveis.
- **Os percursos são a entrada toda**: um nó que não partilha prefixo com outro percurso torna-se uma segunda raiz, e isso raramente é o pretendido.
- **`style=` não é um tema** — muda a disposição. As cores vêm de `t=`.
- **A ordem não conta** — o motor ordena pelo tamanho da subárvore, não pela ordem em que os percursos foram escritos.
