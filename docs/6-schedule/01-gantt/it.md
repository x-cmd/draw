---
x-title: Diagramma di Gantt — un calendario in poche righe
x-desc: 'Diagramma di Gantt di x-cmd/draw (`/draw/gantt`). Il calendario si scrive come testo: sezioni, attività, durate, dipendenze. Parametri: sorgente `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: diagramma di Gantt
x-keywords: 'diagramma di Gantt, calendario di progetto, draw, svg, piano di sprint, pietra miliare'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramma di Gantt di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 01-gantt'
---

# Diagramma di Gantt — un calendario in poche righe

Il calendario si scrive come testo: sezioni, attività, durate e dipendenze. Il motore lo trasforma in un diagramma.

## Esempi (ciò che vedete è ciò che restituisce l'URL; fate clic per aprire explore)

### Un piano di sprint

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Piano di sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` è concluso, `Build` è attivo e inizia nell'istante in cui finisce `a1`, `Ship` è una pietra miliare e `Regression` è il cammino critico.

### Un piano di lancio su due sezioni

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Piano di lancio](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parametri

| parametro | significato | predefinito |
| --- | --- | --- |
| `m=` | la sorgente del Gantt | — |
| `scale=` | asse temporale: `day`, `week` o `month` | automatico |
| `t=` | pelle (famiglia di colori) | — |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | larghezza / altezza minime | dimensione naturale |
| `v=` | congelare la risposta a una versione | la più recente |

## 2. Il formato della sorgente

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — si capisce solo `YYYY-MM-DD`. Dichiarare un altro formato viene ignorato; le date stesse devono restare `YYYY-MM-DD`.
- **`section <name>`** — una fascia di attività nel diagramma.
- **Una riga di attività** — `Name :status, id, start, duration`. Ogni parte dopo i due punti è facoltativa, tranne l'attività stessa.

| parte | significato |
| --- | --- |
| stato | `done`, `active`, `crit` (oppure `critical`), `milestone` |
| identificatore | il nome con cui le altre attività ne dipendono |
| inizio | una data (`2026-11-01`), oppure `after <id>` per iniziare quando quell'attività finisce |
| durata | `3d`, `2w`, `8h` — oppure una data di fine |

L'ordine dei flag e dell'identificatore è libero, e potete anche aggiungere una percentuale di completamento in qualunque punto dopo i due punti:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Insidie

- **La sorgente va in `m=` codificata per l'URL** — gli a capo diventano `%0A` e gli spazi `%20`; una `&` o una `,` crude nel nome dell'attività rompono l'analisi.
- **Gli identificatori delle attività devono essere unici** — `after <id>` indica un'attività definita prima.
- **Un `milestone` ha lunghezza zero** — scrivete `0d`.
- **Si analizzano solo date `YYYY-MM-DD`** — tutto il resto è un 400, non un'ipotesi.
- **Da un'attività senza identificatore non si può dipendere** — viene disegnata lo stesso, solo che non ha un nome a cui puntare.

## 4. Correlato

Lo stesso motore disegna una sorgente Mermaid `gantt` consegnata a [l'estremo del diagramma di flusso](../../5-architecture/03-mermaid).
