---
x-title: Diagramma di Gantt v2 — la stessa fonte, un altro volto
x-desc: 'Diagramma di Gantt v2 di x-cmd/draw (`/draw/gantt2`). La stessa fonte Gantt Mermaid di `/draw/gantt`, disegnata nello stile del diagramma di architettura: barre colorate per stato, un contrassegno per riga, una legenda sotto.'
x-sidebar: diagramma di Gantt v2
x-keywords: diagramma di Gantt, 甘特图, draw, svg, piano di progetto, pietra miliare
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramma di Gantt v2 di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 02-gantt2'
---

# Diagramma di Gantt v2 — la stessa fonte, un altro volto

`/draw/gantt2` prende **esattamente lo stesso ingresso** di `/draw/gantt` — una fonte Gantt Mermaid in `m=` — e la disegna nello stile del diagramma di architettura: barre colorate per stato, un contrassegno su ogni riga, una legenda sotto.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `m=` | la fonte Gantt | — |
| `scale=` | asse temporale: `day`, `week` o `month` | automatico |
| `t=` | aspetto (famiglia di colori) | — |
| `title=` | titolo del grafico | — |
| `w=` / `h=` | dimensione della tela | dimensione naturale |

## 2. Che cosa cambia rispetto a `/draw/gantt`

Stessa fonte, stessi compiti, stesse date. Che cosa è cambiato:

- **Le barre sono colorate per stato** — done, active, critical — invece di un grigio neutro, così lo stato del piano si legge a colpo d'occhio.
- **Ogni riga porta un contrassegno** — `D` `A` `C` `M` — lo stesso contrassegno che il diagramma di architettura mette su un nodo.
- **La legenda conta gli stati**, come la legenda del diagramma di architettura conta i tipi di nodo.

Il vecchio `/draw/gantt` è intatto e tiene il proprio aspetto.

## 3. Insidie

- **La fonte è la stessa del vecchio indirizzo** — se lì funzionava, funziona anche qui.
- **Si leggono solo date `YYYY-MM-DD`** — la stessa regola di prima.
- **Un `+` nel nome del compito va codificato** (`%2B`) — nella richiesta, un `+` nudo significa uno spazio.
