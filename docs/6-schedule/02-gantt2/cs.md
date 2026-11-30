---
x-title: Ganttův diagram v2 — stejný zdroj, jiná tvář
x-desc: 'Ganttův diagram v2 od x-cmd/draw (`/draw/gantt2`). Stejný zdroj Ganttu v Mermaid jako `/draw/gantt`, vykreslený ve stylu diagramu architektury: pruhy obarvené podle stavu, odznak na každém řádku, legenda vespod.'
x-sidebar: Ganttův diagram v2
x-keywords: Ganttův diagram, 甘特图, draw, svg, plán projektu, milník
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Ganttův diagram v2 v draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 02-gantt2'
---

# Ganttův diagram v2 — stejný zdroj, jiná tvář

`/draw/gantt2` bere **přesně stejný vstup** jako `/draw/gantt` — zdroj Ganttu v Mermaid v `m=` — a kreslí ho ve stylu diagramu architektury: pruhy obarvené podle stavu, odznak na každém řádku, legenda vespod.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `m=` | zdroj Ganttu | — |
| `scale=` | časová osa: `day`, `week` nebo `month` | automaticky |
| `t=` | vzhled (rodina barev) | — |
| `title=` | název grafu | — |
| `w=` / `h=` | velikost plátna | přirozená velikost |

## 2. Čím se liší od `/draw/gantt`

Stejný zdroj, stejné úkoly, stejná data. Co se změnilo:

- **Pruhy se barví podle stavu** — done, active, critical — místo neutrální šedi, takže stav plánu je vidět na první pohled.
- **Každý řádek nese odznak** — `D` `A` `C` `M` — stejný odznak, který diagram architektury dává na uzel.
- **Legenda počítá stavy**, jako legenda diagramu architektury počítá typy uzlů.

Starý `/draw/gantt` je nedotčený a drží si vlastní vzhled.

## 3. Úskalí

- **Zdroj je stejný jako u staré adresy** — když to fungovalo tam, funguje to i tady.
- **Čtou se jen data `YYYY-MM-DD`** — stejné pravidlo jako dřív.
- **`+` v názvu úkolu se musí kódovat** (`%2B`) — v dotazu holé `+` znamená mezeru.
