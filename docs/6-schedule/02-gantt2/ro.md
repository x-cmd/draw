---
x-title: Diagramă Gantt v2 — aceeași sursă, altă față
x-desc: 'Diagramă Gantt v2 de la x-cmd/draw (`/draw/gantt2`). Aceeași sursă Gantt Mermaid ca `/draw/gantt`, desenată în stilul diagramei de arhitectură: bare colorate după stare, o insignă pe rând, o legendă dedesubt.'
x-sidebar: diagramă Gantt v2
x-keywords: diagramă Gantt, 甘特图, draw, svg, plan de proiect, jalon
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramă Gantt v2 draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 02-gantt2'
---

# Diagramă Gantt v2 — aceeași sursă, altă față

`/draw/gantt2` ia **exact aceeași intrare** ca `/draw/gantt` — o sursă Gantt Mermaid în `m=` — și o desenează în stilul diagramei de arhitectură: bare colorate după stare, o insignă pe fiecare rând, o legendă dedesubt.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parametri

| parametru | sens | implicit |
|---|---|---|
| `m=` | sursa Gantt | — |
| `scale=` | axa timpului: `day`, `week` sau `month` | automat |
| `t=` | înfățișare (familie de culori) | — |
| `title=` | titlul graficului | — |
| `w=` / `h=` | mărimea pânzei | mărime naturală |

## 2. Ce diferă față de `/draw/gantt`

Aceeași sursă, aceleași sarcini, aceleași date. Ce s-a schimbat:

- **Barele sunt colorate după stare** — done, active, critical — în loc de un gri neutru, ca starea planului să se citească dintr-o privire.
- **Fiecare rând poartă o insignă** — `D` `A` `C` `M` — aceeași insignă pe care diagrama de arhitectură o pune pe un nod.
- **Legenda numără stările**, cum legenda diagramei de arhitectură numără tipurile de noduri.

Vechiul `/draw/gantt` este neatins și își păstrează înfățișarea.

## 3. Capcane

- **Sursa este aceeași ca la vechea adresă** — dacă a mers acolo, merge și aici.
- **Se citesc doar date `YYYY-MM-DD`** — aceeași regulă ca înainte.
- **Un `+` în numele sarcinii trebuie codat** (`%2B`) — într-o interogare, un `+` gol înseamnă un spațiu.
