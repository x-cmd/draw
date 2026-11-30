---
x-title: Diagram životního cyklu — stavy a přechody mezi nimi
x-desc: 'Diagram životního cyklu x-cmd/draw (`/draw/lifecycle`). Stavy, rozhodnutí a konce; každá hrana říká, co přechod spouští. Stejný model URL jako diagram architektury.'
x-sidebar: diagram životního cyklu
x-keywords: 'diagram životního cyklu, stavový automat, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram životního cyklu draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 04-lifecycle'
---

# Diagram životního cyklu — stavy a přechody mezi nimi

Stavový automat nakreslený tak, jak byste ho načrtli: stavy, rozhodnutí mezi nimi a spouštěč napsaný na každé šipce.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Životní cyklus](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Tohle je život jednoho pull requestu: otevřen, v revizi, rozhoduje CI.

## 1. Parametry

| parametr | význam | výchozí |
| --- | --- | --- |
| `n=` | uzel: `id;type;label[;sub][;pos]` | — |
| `e=` | přechod: `from;to[;trigger]` | — |
| `b=` | skupina: `label;id id …` | — |
| `title=` | titulek diagramu | — |
| `w=` / `h=` | velikost plátna | přirozená velikost |

## 2. Slovník

| typ | je to | tvar |
| --- | --- | --- |
| `state` | stav, ve kterém věc může být | kruh |
| `decision` | místo větvení | kosočtverec |
| `terminal` | kde to začíná nebo končí | kruh |

Popisek šipky je spouštěč — `payment ok`, `fail`, `reopen`. Právě ten dělá z obrázku stavový automat, a ne vývojový diagram.

## 3. Nástrahy

- **Typ musí být jeden ze tří** — `state`, `decision` nebo `terminal`.
- **Spouštěč pište na hranu** — bez něj čtenář nepozná, co přechod způsobilo.
- **Cyklus je v pořádku** — `e=closed;open;reopen` kreslí čáru zpět a router ji vede kolem rámečků.
