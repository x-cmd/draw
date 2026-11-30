---
x-title: Adresy URL diagramów — jedna gramatyka, osiem rodzajów
x-desc: 'Jak zapisać URL diagramu draw: `n=` węzeł (`id;type;label[;sub][;pos]`), `e=` krawędź (`from;to[;label][;variant]`), `b=` grupa (`label;id id`). Jedna gramatyka dla archmap, arch2, seq, uc, dataflow, lifecycle, erd i class — plus tabela typów węzłów dla każdego rodzaju.'
x-sidebar: adresy URL diagramów
x-keywords: adres url diagramu, diagram architektury, diagram sekwencji, przypadek użycia, erd, diagram klas, cykl życia, przepływ danych, składnia węzła, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Adresy URL diagramów draw — jedna gramatyka, osiem rodzajów'
      inLanguage: 'pl'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# Adresy URL diagramów — jedna gramatyka, osiem rodzajów

Wykresy danych biorą płaskie parametry (`labels=`, `values=`, `series=`).
Diagramy biorą **tabelę właściwości**: każdy węzeł, każda krawędź i każda
grupa to jeden wiersz `id;type;label` oddzielony średnikami.

Po co ta strona: **uczysz się tego tylko raz.** Diagramy architektury,
diagramy sekwencji, diagramy przypadków użycia, przepływ danych, cykl życia,
ERD i diagramy klas czytają te same trzy parametry, w tej samej kolejności,
z tymi samymi separatorami. Zmienia się wyłącznie *słownictwo* — które nazwy
typów dany rodzaj uznaje.

## 1. Trzy wiersze

```text
n=id;type;label[;sub][;pos]     jeden węzeł    (powtarzaj)
e=from;to[;label][;variant]      jedna krawędź  (powtarzaj)
b=label;id id …                  jedna grupa    (powtarzaj)
```

### n= — węzeł

| pole | wymagane | co to jest |
|---|---|---|
| `id` | tak | nazwa używana w `e=` i `b=`. Litery, cyfry, kropka, myślnik, podkreślenie; nie może zaczynać się od znaku przestankowego |
| `type` | tak | czym węzeł *jest* — od tego zależy kolor, plakietka i kształt. Każdy rodzaj ma własne słownictwo (§3) |
| `label` | tak | tekst na węźle |
| `sub` | nie | mniejszy drugi wiersz. `%0A` w środku łamie kolejne linie — tak tabela ERD wypisuje pola |
| `pos` | nie | gdzie stoi. Komórka siatki `r0c1`, rozpiętość `r0c1w2` albo piksele `p40,80[,120x48]`. Pomiń, a silnik ułoży graf warstwami (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
pozycja = wiersz 1, kolumna 0, szerokość dwóch kolumn.

Końcowe średniki są pomijane — `n=api;be;API Gateway;;` to ten sam węzeł.

### e= — krawędź

```text
e=from;to[;label][;variant]
```

`from` i `to` to identyfikatory węzłów; oba muszą istnieć, inaczej jest 400.
`label` to tekst na linii. `variant` mówi, jak linia jest rysowana:

| rodzaj | variant | co rysuje |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | linia głównego przepływu (ciemniejsza, grubsza) |
| to samo | `dash` | linia drugorzędna (przerywana) |
| seq | `dash` | odpowiedź — ostatnie pole wiersza komunikatu |
| uc | — | etykieta `<<include>>` / `<<extend>>` rysuje linię przerywaną |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — grupa

```text
b=label;id id …
```

Wszystko, co stoi po średniku, jest obramowane pod tą etykietą: granica
systemu na diagramie architektury, tor na diagramie sekwencji, ramka systemu
na diagramie przypadków użycia. Identyfikatory muszą już istnieć — grupa
nigdy nie tworzy węzłów. Wpisz `b=` więcej niż raz, aby narysować więcej niż
jedną grupę.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Opcjonalne **trzecie pole** wybiera kolor ramki — numer palety 1–10
(`b=AWS Region;cdn lb api;9`). Pomiń je, a draw dobierze kolor, którego typy
węzłów tego diagramu nie używają, więc ramka nie zlewa się z prostokątami,
które otacza.

## 2. Pozycje

| zapis | znaczenie |
|---|---|
| `r0c1` | wiersz 0, kolumna 1 |
| `r0c1w2` | wiersz 0, kolumna 1, szerokość dwóch kolumn |
| `r1c0h2` | wiersz 1, kolumna 0, wysokość dwóch wierszy |
| `p40,80` | 40 pikseli od lewej, 80 od góry |
| `p40,80,120x48` | to samo, z dokładnym prostokątem 120×48 |

Komórki siatki liczy się od zera. Dwa węzły w tej samej komórce to 400.

**Pomiń pozycję**, a silnik ułoży węzły sam — dla diagramów architektury, cyklu
życia, przepływu danych i klas oznacza to **układ warstwowy**: ranga według
zależności (źródła pierwsze, ujścia ostatnie), kolejność w warstwie taka, by
krawędzie się nie krzyżowały, i wyrównanie do sąsiadów. Grupy (`b=`) stają się
własnymi ciasnymi ramkami — obce węzły nie wpadają do środka. Diagram bez
żadnej pozycji nadal da się czytać:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (domyślnie) stawia warstwy obok siebie — architektura czyta się od lewej do prawej.
- `dir=tb` układa je jedna nad drugą — automat stanów czyta się z góry na dół.
- `grid=N` prosi zamiast tego o siatkę: N na wiersz, w kolejności wpisu.
- Podaj pozycje tylko części węzłów, a reszta stanie obok sąsiadów, nie w lewym górnym rogu.

> **Dla użytkowników biblioteki**: pakiet `@x-cmd/draw` dostarcza *ogólne*
> rozmieszczanie (wypełnia siatkę w kolejności wpisu) — lepsze algorytmy nie
> są z nim publikowane. Biblioteka zostawia punkt montowania: wywołujący może
> podłączyć własny silnik (`renderArchCore({ layout })`). W URL nie ma
> parametru silnika — wybór silnika należy do wywołującego.

Na **diagramie sekwencji** pozycja to kolumna, w której stoi uczestnik
(`r0c0`, `r0c1`, … — jeden wiersz, wiele kolumn). Na **diagramie przypadków
użycia** pozycja jest opcjonalna; pomiń ją, a aktorzy ustawią się po lewej,
a przypadki użycia w kolumnie po prawej.

## 3. Słownictwo każdego rodzaju

Ta sama gramatyka, inne nazwy typów. To jedyna rzecz, którą trzeba sprawdzić
osobno dla rodzaju.

| rodzaj | ścieżka | typy węzłów | jak wyglądają |
|---|---|---|---|
| Architektura | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | kolorowy prostokąt + plakietka typu |
| Architektura (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | zwykły prostokąt |
| Sekwencja | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | nagłówek nad linią życia |
| Przypadek użycia | `/draw/uc` | `actor` `uc` | patyczak / owal |
| Przepływ danych | `/draw/dataflow` | `process` `store` `source` `sink` | prostokąt / walec / zaokrąglenie |
| Cykl życia | `/draw/lifecycle` | `state` `decision` `terminal` | koło / romb / koło |
| ERD | `/draw/erd` | `table` `view` | prostokąt z listą pól |
| Klasa | `/draw/class` | `class` `iface` `enum` | prostokąt z listą składowych |

Osiem typów architektury:

| typ | czym jest |
|---|---|
| `fe` | front-end — przeglądarka, aplikacja, UI |
| `be` | back-end — usługa, worker, API |
| `db` | baza danych — Postgres, Redis, magazyn |
| `cloud` | usługa chmurowa lub zarządzana |
| `sec` | bezpieczeństwo — auth, brama, WAF |
| `bus` | magistrala — kolejka, temat, strumień |
| `svc` | usługa ogólna |
| `ext` | system zewnętrzny — strona trzecia |

Użycie typu, którego rodzaj nie zna, daje 400 z listą tych, które zna —
komunikat błędu mówi, co wpisać.

## 4. Przykład od początku do końca

Przepływ danych, cztery węzły, trzy krawędzie, jeden magazyn:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — źródło, bez drugiego wiersza, wiersz 0 kolumna 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — proces z wierszem podrzędnym.
- `e=raw;extract;rows` — krawędź z etykietą. Oba id istnieją, więc się rysuje.
- `store` jest typu `store`, więc dostaje kształt walca; `dash` jest typu `process`, więc dostaje prostokąt.

Ta sama gramatyka z innym słownictwem to diagram przypadków użycia:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Tekst wielowierszowy

`%0A` wewnątrz pola `sub` łamie wiersz. Tak tabela ERD wypisuje pola, a klasa
swoje składowe:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

W **ERD** i **class** każdy wiersz jest rysowany jako rząd: nazwa po lewej,
typ po prawej krojem o stałej szerokości i plakietka klucza z przodu. Wiersz
dzieli się na pierwszym dwukropku *poza* nawiasami, więc metoda zachowuje
parametry — `charge(amount: Money): Result` to składowa
`charge(amount: Money)` typu `Result`.

| wiersz | czyta się jako |
|---|---|
| `id:int (pk)` | nazwa `id`, typ `int`, klucz główny |
| `user_id:int (fk)` | nazwa `user_id`, typ `int`, klucz obcy |
| `slug:text (uk)` | nazwa `slug`, typ `text`, klucz unikalny |
| `greet(): void` | nazwa `greet()`, typ `void` |
| `+ id:int` | `+` to znacznik widoczności UML (w URL zapisz `%2B`) |

## 6. Kodowanie

Separatory `;` `=` `,` `:` `/` `@` i `-` zostają, jak są. Wszystko inne, co
ma znaczenie w URL, trzeba zapisać ucieczkowo:

| znak | zapisz jako | dlaczego |
|---|---|---|
| spacja | `%20` | `+` też oznacza spację w query stringu, więc nigdy nie pisz surowego `+` |
| `+` | `%2B` | dosłowny plus |
| `&` | `%26` | rozdziela parametry |
| `#` | `%23` | zaczyna fragment |
| `<` `>` | `%3C` `%3E` | dla `<<include>>` |
| nowy wiersz | `%0A` | dla tekstu wielowierszowego |

## 7. Wypróbuj w przeglądarce

Każdy rodzaj diagramu ma stronę explore: `/draw/explore/arch2?n=…` (i tak samo
dla `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

Strona pokazuje diagram i jego **parametry jako edytowalną tabelę** — jeden
wiersz na `n=` / `e=` / `b=`. Zmień wartość, a diagram przerysuje się w trakcie
pisania; dodaj wiersz, aby dodać węzeł lub krawędź; usuń wiersz, aby coś
usunąć. Gdy się pomylisz, skarga serwera pojawia się dosłownie ("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)"), a diagram zostaje przy
ostatniej wersji, która się narysowała.

**Copy Markdown** / **Copy HTML** dają następnie URL, który właśnie powstał —
diagram jako odnośnik, a nie obrazek diagramu.

## 8. Flagi rysowania

| parametr | co robi |
|---|---|
| `legend=0` | bez legendy na dole |
| `paper=1` | kładzie bladą siatkę kwadratów pod diagramem — duży diagram ma „kartkę”, na której siedzi |
| `dir=lr\|tb` | kierunek układu automatycznego: warstwy obok siebie (domyślnie) albo jedna nad drugą |
| `bstyle=tint\|dash\|faint\|glow\|plain` | jak rysowane są grupy (`b=`): zabarwiony obszar (domyślnie, bez obramowania) / ramka przerywana / bledsze kreski / linia z poświatą / sama etykieta |
| `title=` | tytuł diagramu |
| `w=` / `h=` | minimalna szerokość / wysokość |
| `v=N` | zamroź odpowiedź na danej wersji |

**Gdzie ląduje tytuł.** Każdy typ wykresu — te rdzeniowe i nakładka ECharts
tak samo — kładzie tytuł w **lewym górnym rogu** i rezerwuje pas pod nim, żeby
wykres nigdy nie zaczynał się pod spodem. W warstwie ECharts pozycję tytułu
można nadpisać (`title.left` / `title.top`); jeśli się to zrobi, pas jest
rezerwowany od miejsca, w którym tytuł stoi.

## 9. Inne rodzaje, inne gramatyki

Trzy ścieżki diagramów nie używają tabeli właściwości, bo mają własny standard:

| ścieżka | parametr | co przyjmuje |
|---|---|---|
| `/draw/mindmap` | `n=` | ścieżka: `n=Korzeń/Dziecko/Wnuk`, jedna na gałąź |
| `/draw/mermaid` | `m=` | źródło flowchartu Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | źródło Gantta Mermaid |

## 10. Pułapki

- **Krawędź może wskazywać tylko węzeł, który istnieje.** Literówka w id to 400, nigdy po cichu pominięta linia.
- **Jedno `n=` na węzeł.** Powtórzone id to 400.
- **Grupa wymienia id, nie tworzy ich.**
- **Pozycje to komórki siatki, nie piksele**, chyba że zapiszesz formę `p`.
- **Słownictwo typów jest osobne dla rodzaju.** `process` nie jest typem na diagramie architektury; `fe` nie jest typem na diagramie przepływu danych.
- **Etykieta szersza niż odstęp między dwoma węzłami rozpycha kolumny** — silnik poszerza kolumnę, żeby etykieta miała miejsce, zamiast wylądować na węźle.
