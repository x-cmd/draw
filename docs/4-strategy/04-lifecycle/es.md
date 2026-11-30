---
x-title: Diagrama de ciclo de vida — los estados y los pasos entre ellos
x-desc: 'Diagrama de ciclo de vida de x-cmd/draw (`/draw/lifecycle`). Estados, decisiones y terminales; cada arista dice qué dispara el paso. El mismo modelo de URL que el diagrama de arquitectura.'
x-sidebar: diagrama de ciclo de vida
x-keywords: 'diagrama de ciclo de vida, máquina de estados, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de ciclo de vida de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 04-lifecycle'
---

# Diagrama de ciclo de vida — los estados y los pasos entre ellos

Una máquina de estados dibujada como la bosquejarías: estados, la decisión entre ellos y el disparador escrito en cada flecha.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Ciclo de vida](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Esta es la vida de un pull request: abierto, en revisión, CI decide.

## 1. Parámetros

| parámetro | significado | predeterminado |
| --- | --- | --- |
| `n=` | un nodo: `id;type;label[;sub][;pos]` | — |
| `e=` | una transición: `from;to[;trigger]` | — |
| `b=` | un grupo: `label;id id …` | — |
| `title=` | título del diagrama | — |
| `w=` / `h=` | tamaño del lienzo | tamaño natural |

## 2. El vocabulario

| tipo | es | forma |
| --- | --- | --- |
| `state` | un estado en el que la cosa puede estar | círculo |
| `decision` | un punto de ramificación | rombo |
| `terminal` | donde empieza o termina | círculo |

La etiqueta de la flecha es el disparador — `payment ok`, `fail`, `reopen`. Eso convierte el dibujo en una máquina de estados y no en un diagrama de flujo.

## 3. Trampas

- **El tipo tiene que ser uno de los tres** — `state`, `decision` o `terminal`.
- **Pon el disparador en la arista** — sin él el lector no puede saber qué causó el paso.
- **Un ciclo está bien** — `e=closed;open;reopen` dibuja una línea de vuelta, y el enrutador la lleva alrededor de las cajas.
