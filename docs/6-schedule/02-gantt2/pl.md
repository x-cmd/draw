---
x-title: Wykres Gantta v2 — to samo źródło, inna twarz
x-desc: 'Wykres Gantta v2 x-cmd/draw (`/draw/gantt2`). To samo źródło Gantta w Mermaid co `/draw/gantt`, rysowane w stylu diagramu architektury: paski barwione według stanu, odznaka w każdym wierszu, legenda pod spodem.'
x-sidebar: wykres Gantta v2
x-keywords: wykres Gantta, 甘特图, draw, svg, plan projektu, kamień milowy
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'wykres Gantta v2 w draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 02-gantt2'
---

# Wykres Gantta v2 — to samo źródło, inna twarz

`/draw/gantt2` bierze **dokładnie to samo wejście** co `/draw/gantt` — źródło Gantta w Mermaid w `m=` — i rysuje je w stylu diagramu architektury: paski barwione według stanu, odznaka w każdym wierszu, legenda pod spodem.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `m=` | źródło Gantta | — |
| `scale=` | oś czasu: `day`, `week` lub `month` | automatycznie |
| `t=` | wygląd (rodzina kolorów) | — |
| `title=` | tytuł wykresu | — |
| `w=` / `h=` | rozmiar płótna | naturalny rozmiar |

## 2. Czym różni się od `/draw/gantt`

To samo źródło, te same zadania, te same daty. Co się zmieniło:

- **Paski są barwione według stanu** — done, active, critical — zamiast neutralnej szarości, żeby stan planu dało się odczytać od razu.
- **Każdy wiersz niesie odznakę** — `D` `A` `C` `M` — tę samą odznakę, którą diagram architektury kładzie na węźle.
- **Legenda liczy stany**, tak jak legenda diagramu architektury liczy typy węzłów.

Stary `/draw/gantt` jest nietknięty i zachowuje własny wygląd.

## 3. Pułapki

- **Źródło jest takie samo jak przy starym adresie** — jeśli działało tam, działa i tutaj.
- **Czytane są tylko daty `YYYY-MM-DD`** — ta sama reguła co wcześniej.
- **`+` w nazwie zadania trzeba zakodować** (`%2B`) — w zapytaniu goły `+` oznacza spację.
