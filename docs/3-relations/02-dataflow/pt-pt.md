---
x-title: Diagrama de fluxo de dados — para onde vão os dados
x-desc: 'Diagrama de fluxo de dados do x-cmd/draw (`/draw/dataflow`). Os nós são processos, depósitos, fontes e saídas; as arestas transportam os dados. O mesmo modelo de URL do diagrama de arquitetura: `n=` / `e=` / `b=`.'
x-sidebar: fluxo de dados
x-keywords: diagrama de fluxo de dados, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de fluxo de dados do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 02-dataflow'
---

# Diagrama de fluxo de dados — para onde vão os dados

Quatro tipos de nó, um estilo de aresta, e o dado nomeado na aresta. O mesmo modelo de URL do diagrama de arquitetura: a disposição está no URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Fluxo de dados](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Este é o pipeline do próprio draw: um URL entra, é analisado, escolhe uma apresentação, torna-se um SVG — ou segue para o depósito de ligações curtas.

## 1. Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `n=` | um nó: `id;type;label[;sub][;pos]` | — |
| `e=` | um fluxo: `from;to[;label]` | — |
| `b=` | um grupo: `label;id id …` | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho da tela | tamanho natural |

## 2. O vocabulário

| tipo | o que é | forma |
|---|---|---|
| `process` | algo que transforma os dados | caixa |
| `store` | onde os dados ficam em repouso | cilindro |
| `source` | por onde os dados entram | círculo |
| `sink` | por onde os dados saem | círculo |

A legenda em baixo conta cada tipo, tal como no diagrama de arquitetura.

## 3. Armadilhas

- **O tipo tem de ser um dos quatro** — qualquer outro é um 400 que os enumera.
- **Um nó sem posição é arrumado por si** — linha a linha, no máximo doze colunas. Indique uma posição (`r0c1`) quando quiser um sítio concreto.
- **Ponha o nome do dado na aresta** (`e=parse;store;write parquet`) — a etiqueta da aresta é o que faz disto um *fluxo de dados*, e não uma dependência comum.
