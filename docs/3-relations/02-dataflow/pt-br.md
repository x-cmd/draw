---
x-title: Diagrama de fluxo de dados — para onde os dados vão
x-desc: 'Diagrama de fluxo de dados do x-cmd/draw (`/draw/dataflow`). Os nós são processos, depósitos, fontes e saídas; as arestas carregam os dados. O mesmo modelo de URL do diagrama de arquitetura: `n=` / `e=` / `b=`.'
x-sidebar: fluxo de dados
x-keywords: diagrama de fluxo de dados, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de fluxo de dados do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 02-dataflow'
---

# Diagrama de fluxo de dados — para onde os dados vão

Quatro tipos de nó, um estilo de aresta, e o dado nomeado na aresta. O mesmo modelo de URL do diagrama de arquitetura: o arranjo está na URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Fluxo de dados](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Este é o pipeline do próprio draw: uma URL entra, é analisada, escolhe uma aparência, vira um SVG — ou vai para o depósito de links curtos.

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `n=` | um nó: `id;type;label[;sub][;pos]` | — |
| `e=` | um fluxo: `from;to[;label]` | — |
| `b=` | um grupo: `label;id id …` | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho do quadro | tamanho natural |

## 2. O vocabulário

| tipo | o que é | forma |
|---|---|---|
| `process` | algo que transforma os dados | caixa |
| `store` | onde os dados param | cilindro |
| `source` | por onde os dados entram | círculo |
| `sink` | por onde os dados saem | círculo |

A legenda embaixo conta cada tipo, como no diagrama de arquitetura.

## 3. Pegadinhas

- **O tipo tem de ser um dos quatro** — qualquer outro é um 400 que os lista.
- **Um nó sem posição é encaixado sozinho** — linha por linha, no máximo doze colunas. Dê uma posição (`r0c1`) quando quiser um lugar certo.
- **Ponha o nome do dado na aresta** (`e=parse;store;write parquet`) — o rótulo da aresta é o que faz disto um *fluxo de dados*, e não uma dependência comum.
