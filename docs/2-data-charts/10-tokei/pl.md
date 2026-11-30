---
x-title: Skład kodu — liczby tokei jako wykres
x-desc: 'Wykres składu kodu x-cmd/draw (`/draw/tokei`). Bierze JSON z `tokei --output json` i rysuje jedną kolumnę skumulowaną na język: kod, komentarze, puste linie. Parametry: `d=` json tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: skład kodu
x-keywords: skład kodu, tokei, draw, svg, statystyki repozytorium, statystyki języków
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'wykres składu kodu draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 10-tokei'
---

# Skład kodu — liczby tokei jako wykres

`/draw/tokei` bierze JSON, który wypisuje `tokei --output json`, i rysuje go:
jedna kolumna na język, podzielona na **kod**, **komentarze** i **puste linie**.

## Przykłady (URL daje to, co widać; klik otwiera widok)

### Języki jednego repozytorium

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Skład kodu](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Ten sam obraz przez zwykły endpoint słupkowy — `stack=1` i trzy serie:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Skład kodu · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Cztery sposoby ułożenia

`?layout=` wybiera kształt. Domyślna jest kolumna skumulowana; trzy pozostałe
rozkładają dane tak jak [wykres motylkowy](../11-butterfly/en.md).

| `layout=` | co z tego wychodzi |
|---|---|
| `bar` (domyślnie) | jedna kolumna skumulowana na język — kod, komentarze, puste linie — a gdy wejście ma liczby plików, **linia plików na własnej prawej osi** (pliki i linie to nie ta sama miara; jedna oś kłamałaby) |
| `butterfly` | kod po lewej, komentarze + puste linie po prawej (jedna skala, więc długości da się porównać), pliki jako linia nad lewą stroną |
| `files` | liczby plików po lewej, trzy liczby linii po prawej — dwie skale, bo jednostki się różnią |
| `tb` | te same dane na stojąco: słupki rosną w górę i w dół zamiast w lewo i w prawo |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Dwa sposoby podania liczb

**Krótki — `langs=`, i ten, który polecamy:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Każda pozycja to `język:kod:komentarze:puste linie[:pliki]`, rozdzielone przecinkami;
trzy ostatnie można pominąć. Jest około ośmiu razy krótsza niż forma JSON,
a człowiek — albo agent — czyta ją bez zdejmowania escape. Opcjonalna czwarta liczba to
**liczba plików**, którą rysują linia plików i układ `files`.

**Maszynowy — `d=`, JSON, który wypisuje `tokei --output json`:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Z obu wychodzi ten sam obraz. Forma JSON bierze własny wynik tokei dosłownie,
łącznie ze szczegółem per plik: liczba wpisów `reports` jest liczbą plików,
więc pełne uruchomienie tokei daje linię plików za darmo. Forma właściwości jest tą do README.

## 3. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `langs=` | krótka forma: `Lang:code:comments:blanks[:files]`, rozdzielone przecinkami | — |
| `layout=` | `bar` (domyślnie), `butterfly`, `files` lub `tb` | `bar` |
| `d=` | forma JSON (własny wynik tokei albo przycięty podzbiór) | — |
| `title=` | tytuł wykresu | — |
| `unit=` | jednostka przy wartościach | — |
| `w=` / `h=` | rozmiar płótna | 760 × 440 |
| `t=` | wygląd (rodziny słupków) | — |
| `scheme=` | `dark` / `light` | automatycznie |

## 4. Wejście

`tokei --output json` wypisuje jeden obiekt na język:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Cały wynik działa — `reports` i `children` per plik są czytane i
pomijane; używane są tylko trzy sumy na język. Przycięty obiekt z
samymi tymi trzema liczbami na język też działa, i tego chcesz,
gdy URL ma zostać krótki.

Endpoint robi za ciebie dwie rzeczy:

- wiersza `Total`, który dokłada tokei, **nie** rysuje jako kolumny;
- języki są sortowane według sumy, **największy pierwszy**.

## 5. POST prosto z tokei

Treść POST to ten JSON, więc całość jest jedną rurą:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Tylko to, co zmienił PR

Dla pull request uruchom tokei na plikach, których dotyka diff:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

i wyślij to. Wykres pokazuje wtedy przyrost, nie całe repozytorium —
liczbę, której recenzent naprawdę chce. Ten sam chwyt daje wydaniu
wykres „co zmieniło się od ostatniego tagu”.

## 7. Pułapki

- **Wejście musi mieć kształt tokei** — obiekt `język → {code, comments, blanks}`. Cokolwiek innego to 400, a komunikat podaje oczekiwany kształt.
- **Języki bez treści wypadają** — język z zerem kodu, zerem komentarzy i zerem pustych linii nie dostaje kolumny.
- **Liczone są linie, nie bajty** — `code` tokei to liczba linii kodu; wykres nic nie mówi o rozmiarze pliku.
- **`t=` wybiera kolory, nie kształt** — wykres jest zawsze kolumną skumulowaną; inny kształt bierze zwykły endpoint `type=bar`.
