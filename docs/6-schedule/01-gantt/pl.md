---
x-title: Wykres Gantta — harmonogram w kilku wierszach
x-desc: 'Wykres Gantta x-cmd/draw (`/draw/gantt`). Harmonogram pisze się tekstem: sekcje, zadania, czasy trwania, zależności. Parametry: źródło `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: wykres Gantta
x-keywords: 'wykres Gantta, harmonogram projektu, draw, svg, plan sprintu, kamień milowy'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'wykres Gantta draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 01-gantt'
---

# Wykres Gantta — harmonogram w kilku wierszach

Harmonogram pisze się tekstem: sekcje, zadania, czasy trwania i zależności. Silnik zamienia to w wykres.

## Przykłady (to, co widzicie, daje URL; kliknijcie, żeby otworzyć explore)

### Plan sprintu

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Plan sprintu](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` jest skończony, `Build` jest w toku i zaczyna się w chwili, gdy kończy się `a1`, `Ship` jest kamieniem milowym, a `Regression` jest ścieżką krytyczną.

### Plan wydania przez dwie sekcje

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Plan wydania](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parametry

| parametr | znaczenie | domyślnie |
| --- | --- | --- |
| `m=` | źródło Gantta | — |
| `scale=` | oś czasu: `day`, `week` albo `month` | automatycznie |
| `t=` | skórka (rodzina kolorów) | — |
| `title=` | tytuł wykresu | — |
| `w=` / `h=` | najmniejsza szerokość / wysokość | rozmiar naturalny |
| `v=` | zamrozić odpowiedź na wersji | najnowsza |

## 2. Format źródła

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — rozumiany jest tylko `YYYY-MM-DD`. Inny format jest pomijany; same daty muszą zostać `YYYY-MM-DD`.
- **`section <name>`** — pas zadań na wykresie.
- **Wiersz zadania** — `Name :status, id, start, duration`. Wszystko po dwukropku jest opcjonalne, poza samym zadaniem.

| część | znaczenie |
| --- | --- |
| stan | `done`, `active`, `crit` (albo `critical`), `milestone` |
| identyfikator | nazwa, której inne zadania używają, żeby od niego zależeć |
| start | data (`2026-11-01`) albo `after <id>`, żeby zacząć, gdy tamto zadanie się kończy |
| czas trwania | `3d`, `2w`, `8h` — albo data końca |

Kolejność flag i identyfikatora jest swobodna, a za dwukropkiem możecie też dopisać procent ukończenia:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Pułapki

- **Źródło trafia do `m=` zakodowane w URL** — nowe wiersze stają się `%0A`, a spacje `%20`; surowe `&` albo `,` w nazwie zadania psuje rozbiór.
- **Identyfikatory zadań muszą być unikalne** — `after <id>` wskazuje zadanie zdefiniowane wcześniej.
- **`milestone` ma zerową długość** — napiszcie `0d`.
- **Rozbierane są tylko daty `YYYY-MM-DD`** — wszystko inne to 400, nie domysł.
- **Od zadania bez identyfikatora nie da się zależeć** — i tak się rysuje, tylko nie ma nazwy, na którą wskazać.

## 4. Powiązane

Ten sam silnik rysuje źródło Mermaid `gantt` przekazane do [końcówki diagramu przepływu](../../5-architecture/03-mermaid).
