---
x-title: Ganttův diagram — harmonogram na pár řádků
x-desc: 'Ganttův diagram x-cmd/draw (`/draw/gantt`). Harmonogram se píše jako text: oddíly, úkoly, trvání, závislosti. Parametry: zdroj `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: Ganttův diagram
x-keywords: 'Ganttův diagram, harmonogram projektu, draw, svg, plán sprintu, milník'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Ganttův diagram draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 01-gantt'
---

# Ganttův diagram — harmonogram na pár řádků

Harmonogram se píše jako text: oddíly, úkoly, trvání a závislosti. Engine z něj udělá diagram.

## Příklady (co vidíte, to URL vrátí; kliknutím otevřete explore)

### Plán sprintu

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Plán sprintu](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` je hotový, `Build` běží a začíná v okamžiku, kdy skončí `a1`, `Ship` je milník a `Regression` je kritická cesta.

### Plán vydání přes dva oddíly

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Plán vydání](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parametry

| parametr | význam | výchozí |
| --- | --- | --- |
| `m=` | zdroj Ganttova diagramu | — |
| `scale=` | časová osa: `day`, `week` nebo `month` | automaticky |
| `t=` | vzhled (rodina barev) | — |
| `title=` | nadpis diagramu | — |
| `w=` / `h=` | nejmenší šířka / výška | přirozená velikost |
| `v=` | zmrazit odpověď na verzi | nejnovější |

## 2. Formát zdroje

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — rozumí se jen `YYYY-MM-DD`. Jiný formát se ignoruje; samotná data musí pořád být `YYYY-MM-DD`.
- **`section <name>`** — pás úkolů v diagramu.
- **Řádek úkolu** — `Name :status, id, start, duration`. Všechno za dvojtečkou je volitelné, kromě samotného úkolu.

| část | význam |
| --- | --- |
| stav | `done`, `active`, `crit` (nebo `critical`), `milestone` |
| identifikátor | jméno, kterým se na úkol odkazují ostatní |
| začátek | datum (`2026-11-01`), nebo `after <id>`, aby začal, když ten úkol skončí |
| trvání | `3d`, `2w`, `8h` — nebo koncové datum |

Pořadí příznaků a identifikátoru je volné a za dvojtečku můžete kdekoli doplnit i procento hotovosti:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Nástrahy

- **Zdroj patří do `m=` zakódovaný do URL** — nové řádky se stanou `%0A` a mezery `%20`; holé `&` nebo `,` v názvu úkolu rozbije rozbor.
- **Identifikátory úkolů musí být jedinečné** — `after <id>` míří na úkol definovaný dříve.
- **`milestone` má nulovou délku** — napište `0d`.
- **Rozbor zvládne jen data `YYYY-MM-DD`** — cokoli jiného je 400, ne odhad.
- **Na úkol bez identifikátoru se nedá navázat** — pořád se nakreslí, jen nemá jméno, na které ukázat.

## 4. Související

Tentýž engine vykreslí zdroj Mermaid `gantt` předaný [koncovému bodu vývojového diagramu](../../5-architecture/03-mermaid).
