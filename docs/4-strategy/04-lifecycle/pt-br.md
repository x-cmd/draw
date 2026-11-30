---
x-title: Diagrama de ciclo de vida — os estados e as passagens entre eles
x-desc: 'Diagrama de ciclo de vida do x-cmd/draw (`/draw/lifecycle`). Estados, decisões e terminais; cada aresta diz o que dispara a passagem. O mesmo modelo de URL do diagrama de arquitetura.'
x-sidebar: diagrama de ciclo de vida
x-keywords: 'diagrama de ciclo de vida, máquina de estados, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de ciclo de vida do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 04-lifecycle'
---

# Diagrama de ciclo de vida — os estados e as passagens entre eles

Uma máquina de estados desenhada do jeito que você rabiscaria: estados, a decisão entre eles e o gatilho escrito em cada seta.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Ciclo de vida](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Esta é a vida de um pull request: aberto, em revisão, o CI decide.

## 1. Parâmetros

| parâmetro | significado | padrão |
| --- | --- | --- |
| `n=` | um nó: `id;type;label[;sub][;pos]` | — |
| `e=` | uma transição: `from;to[;trigger]` | — |
| `b=` | um grupo: `label;id id …` | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho da tela | tamanho natural |

## 2. O vocabulário

| tipo | é | forma |
| --- | --- | --- |
| `state` | um estado em que a coisa pode estar | círculo |
| `decision` | um ponto de ramificação | losango |
| `terminal` | onde começa ou termina | círculo |

O rótulo da seta é o gatilho — `payment ok`, `fail`, `reopen`. É isso que transforma o desenho numa máquina de estados, e não num fluxograma.

## 3. Armadilhas

- **O tipo tem de ser um dos três** — `state`, `decision` ou `terminal`.
- **Ponha o gatilho na aresta** — sem ele o leitor não sabe o que causou a passagem.
- **Um ciclo está bem** — `e=closed;open;reopen` desenha uma linha de volta, e o roteador a contorna as caixas.
