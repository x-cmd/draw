---
x-title: Diagram cyklu życia — stany i przejścia między nimi
x-desc: 'Diagram cyklu życia x-cmd/draw (`/draw/lifecycle`). Stany, decyzje i końce; każda krawędź mówi, co wywołuje przejście. Ten sam model URL co diagram architektury.'
x-sidebar: diagram cyklu życia
x-keywords: 'diagram cyklu życia, automat stanów, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram cyklu życia draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 04-lifecycle'
---

# Diagram cyklu życia — stany i przejścia między nimi

Automat stanów narysowany tak, jak byście go naszkicowali: stany, decyzja między nimi i wyzwalacz napisany na każdej strzałce.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Cykl życia](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

To życie jednego pull requesta: otwarty, w przeglądzie, decyduje CI.

## 1. Parametry

| parametr | znaczenie | domyślnie |
| --- | --- | --- |
| `n=` | węzeł: `id;type;label[;sub][;pos]` | — |
| `e=` | przejście: `from;to[;trigger]` | — |
| `b=` | grupa: `label;id id …` | — |
| `title=` | tytuł diagramu | — |
| `w=` / `h=` | rozmiar płótna | rozmiar naturalny |

## 2. Słownik

| typ | to jest | kształt |
| --- | --- | --- |
| `state` | stan, w którym rzecz może się znaleźć | koło |
| `decision` | punkt rozgałęzienia | romb |
| `terminal` | gdzie się zaczyna albo kończy | koło |

Etykieta strzałki to wyzwalacz — `payment ok`, `fail`, `reopen`. To właśnie zamienia rysunek w automat stanów, a nie w schemat blokowy.

## 3. Pułapki

- **Typ musi być jednym z trzech** — `state`, `decision` albo `terminal`.
- **Wyzwalacz piszcie na krawędzi** — bez niego czytelnik nie pozna, co spowodowało przejście.
- **Cykl jest w porządku** — `e=closed;open;reopen` rysuje linię z powrotem, a router prowadzi ją wokół ramek.
