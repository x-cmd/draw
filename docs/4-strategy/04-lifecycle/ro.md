---
x-title: Diagramă a ciclului de viață — stările și trecerile dintre ele
x-desc: 'Diagramă a ciclului de viață x-cmd/draw (`/draw/lifecycle`). Stări, decizii și capete; fiecare muchie spune ce declanșează trecerea. Același model de URL ca diagrama de arhitectură.'
x-sidebar: diagramă a ciclului de viață
x-keywords: 'diagramă a ciclului de viață, automat de stări, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramă a ciclului de viață draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 04-lifecycle'
---

# Diagramă a ciclului de viață — stările și trecerile dintre ele

Un automat de stări desenat așa cum l-ați schița: stări, decizia dintre ele și declanșatorul scris pe fiecare săgeată.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Ciclu de viață](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Aceasta este viața unui pull request: deschis, în revizie, CI decide.

## 1. Parametri

| parametru | sens | implicit |
| --- | --- | --- |
| `n=` | un nod: `id;type;label[;sub][;pos]` | — |
| `e=` | o tranziție: `from;to[;trigger]` | — |
| `b=` | un grup: `label;id id …` | — |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | dimensiunea pânzei | dimensiune naturală |

## 2. Vocabularul

| tip | este | formă |
| --- | --- | --- |
| `state` | o stare în care lucrul poate fi | cerc |
| `decision` | un punct de ramificare | romb |
| `terminal` | unde începe sau se termină | cerc |

Eticheta săgeții este declanșatorul — `payment ok`, `fail`, `reopen`. Asta transformă desenul într-un automat de stări, nu într-o schemă logică.

## 3. Capcane

- **Tipul trebuie să fie unul dintre cele trei** — `state`, `decision` sau `terminal`.
- **Puneți declanșatorul pe muchie** — fără el cititorul nu poate spune ce a cauzat trecerea.
- **Un ciclu este în regulă** — `e=closed;open;reopen` desenează o linie înapoi, iar routerul o ocolește pe lângă casete.
