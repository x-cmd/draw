---
x-title: Diagramma del ciclo di vita — gli stati e i passaggi fra loro
x-desc: 'Diagramma del ciclo di vita di x-cmd/draw (`/draw/lifecycle`). Stati, decisioni e terminali; ogni arco dice che cosa scatena il passaggio. Lo stesso modello di URL del diagramma di architettura.'
x-sidebar: diagramma del ciclo di vita
x-keywords: 'diagramma del ciclo di vita, macchina a stati, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramma del ciclo di vita di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 04-lifecycle'
---

# Diagramma del ciclo di vita — gli stati e i passaggi fra loro

Una macchina a stati disegnata come la schizzereste: stati, la decisione fra loro e l'innesco scritto su ogni freccia.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Ciclo di vita](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Questa è la vita di una pull request: aperta, in revisione, decide CI.

## 1. Parametri

| parametro | significato | predefinito |
| --- | --- | --- |
| `n=` | un nodo: `id;type;label[;sub][;pos]` | — |
| `e=` | una transizione: `from;to[;trigger]` | — |
| `b=` | un gruppo: `label;id id …` | — |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | dimensione del canvas | dimensione naturale |

## 2. Il vocabolario

| tipo | è | forma |
| --- | --- | --- |
| `state` | uno stato in cui la cosa può trovarsi | cerchio |
| `decision` | un punto di diramazione | rombo |
| `terminal` | dove inizia o finisce | cerchio |

L'etichetta della freccia è l'innesco — `payment ok`, `fail`, `reopen`. È ciò che trasforma il disegno in una macchina a stati anziché in un diagramma di flusso.

## 3. Insidie

- **Il tipo deve essere uno dei tre** — `state`, `decision` o `terminal`.
- **Mettete l'innesco sull'arco** — senza, il lettore non capisce che cosa ha causato il passaggio.
- **Un ciclo va bene** — `e=closed;open;reopen` disegna una linea di ritorno, e il router la fa passare intorno alle caselle.
