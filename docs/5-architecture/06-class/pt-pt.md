---
x-title: "Diagrama de classes — os tipos e o modo como se articulam"
x-desc: "Diagrama de classes do x-cmd/draw (`/draw/class`). Classes, interfaces e enumerações; os membros ficam dentro do nó, um por linha. O mesmo modelo de URL do diagrama de arquitetura."
x-sidebar: "diagrama de classes"
x-keywords: "diagrama de classes, class diagram, 类图, draw, svg, uml, tipos"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw diagrama de classes"
      inLanguage: "pt-PT"
      about: "x-cmd/draw 06-class"
---

# Diagrama de classes — os tipos e o modo como se articulam

Os tipos públicos de uma biblioteca, desenhados como se poriam num
documento de conceção: os membros dentro de cada caixa, as relações nas
setas.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Diagrama de classes](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

São os pontos de entrada do próprio draw: `draw()`, as partes que desenham
cada diagrama e o `DrawResult` que todas devolvem.

## 1. Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `n=` | uma classe: `id;type;label;members;pos` | — |
| `e=` | uma relação: `from;to[;label]` | — |
| `b=` | um grupo: `label;id id …` | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho da área de desenho | tamanho natural |

## 2. Como se escrevem os membros

A lista de membros é o quarto campo do nó, **um por linha, separados por `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Duas linhas: `spec: object` e `returns: DrawResult`. Um método lê-se como
se escreveria no código — `greet(): void`.

Cada linha é desenhada como uma **linha de membro**: o nome à esquerda, o
tipo à direita (largura fixa, para os tipos ficarem alinhados na coluna). O
corte cai no primeiro dois-pontos *fora* dos parênteses, pelo que um método
conserva os parâmetros: `charge(amount: Money): Result` é o membro
`charge(amount: Money)` do tipo `Result`.

**Visibilidade** — Uma linha que começa por `+`, `-` ou `#` recebe essa marca à frente. Um
`+` literal escreve-se `%2B` (numa cadeia de consulta, um `+` solto significa
espaço).

**Relações** — A etiqueta da aresta decide a notação: `extends` desenha uma linha contínua
com um triângulo oco (herança), `implements` uma linha tracejada com um
triângulo oco. Qualquer outra etiqueta é uma associação comum.

## 3. O vocabulário

| tipo | o que é |
|---|---|
| `class` | uma classe |
| `iface` | uma interface |
| `enum` | uma enumeração |

## 4. Armadilhas

- **A lista de membros é o quarto campo** — `id;type;name;members;pos`.
- **`%0A` é uma quebra de linha** — um espaço comum põe a lista inteira numa só linha.
- **As relações são arestas, e a etiqueta é própria** — `e=user;repo;implements`.
  O draw não conhece as palavras-chave da linguagem.
