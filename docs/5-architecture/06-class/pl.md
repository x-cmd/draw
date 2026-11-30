---
x-title: "Diagram klas — typy i to, jak się trzymają razem"
x-desc: "Diagram klas w x-cmd/draw (`/draw/class`). Klasy, interfejsy i wyliczenia; składowe są w węźle, po jednej w wierszu. Ten sam model URL co diagram architektury."
x-sidebar: "diagram klas"
x-keywords: "diagram klas, class diagram, 类图, draw, svg, uml, typy"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw diagram klas"
      inLanguage: "pl"
      about: "x-cmd/draw 06-class"
---

# Diagram klas — typy i to, jak się trzymają razem

Publiczne typy biblioteki, narysowane tak, jak wstawiłoby się je do
dokumentu projektu: składowe w każdej ramce, relacje na strzałkach.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Diagram klas](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

To własne wejścia draw: `draw()`, części rysujące poszczególne diagramy
oraz `DrawResult`, który wszystkie zwracają.

## 1. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `n=` | klasa: `id;type;label;members;pos` | — |
| `e=` | relacja: `from;to[;label]` | — |
| `b=` | grupa: `label;id id …` | — |
| `title=` | tytuł diagramu | — |
| `w=` / `h=` | rozmiar płótna | rozmiar naturalny |

## 2. Zapisywanie składowych

Lista składowych jest czwartym polem węzła, **po jednej w wierszu, rozdzielone `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Dwa wiersze: `spec: object` i `returns: DrawResult`. Metoda czyta się tak, jak
pisałoby się ją w kodzie — `greet(): void`.

Każdy wiersz jest rysowany jako **wiersz składowej**: nazwa po lewej, typ po
prawej (czcionka o stałej szerokości, żeby typy zrównały się w kolumnie).
Podział wypada na pierwszym dwukropku *poza* nawiasami, więc metoda zachowuje
parametry: `charge(amount: Money): Result` jest składową
`charge(amount: Money)` typu `Result`.

**Widoczność** — Wiersz zaczynający się od `+`, `-` lub `#` dostaje ten znacznik z przodu.
Dosłowne `+` zapisuje się jako `%2B` (w ciągu zapytania gołe `+` oznacza
spację).

**Relacje** — Etykieta krawędzi decyduje o notacji: `extends` rysuje linię ciągłą z pustym
trójkątem (dziedziczenie), `implements` linię przerywaną z pustym trójkątem.
Każda inna etykieta to zwykłe powiązanie.

## 3. Słownik

| typ | to jest |
|---|---|
| `class` | klasa |
| `iface` | interfejs |
| `enum` | wyliczenie |

## 4. Pułapki

- **Lista składowych jest czwartym polem** — `id;type;name;members;pos`.
- **`%0A` jest znakiem nowej linii** — zwykła spacja składa całą listę w jeden wiersz.
- **Relacje są krawędziami, a etykieta jest własna** — `e=user;repo;implements`.
  draw nie zna słów kluczowych danego języka.
