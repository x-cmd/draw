---
x-title: Diagram cięciw — pierścień łuków i pasma między nimi
x-desc: 'Diagram cięciw x-cmd/draw (`/draw/chord`): wystarczy jedno `links=from,to,value;…` — węzły wyrastają z połączeń, każdy ma łuk (długość ∝ łączny przepływ), a każde połączenie ciągnie pasmo między dwa łuki. Parametry: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagram cięciw
x-keywords: diagram cięciw, draw, svg, relacje parami, przepływ, proporcje
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram cięciw draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 03-chord'
---

# Diagram cięciw — pierścień łuków i pasma między nimi

Diagram cięciw pokazuje **przepływy parami wewnątrz grupy bytów**. Każdy byt
ma łuk pierścienia, o długości proporcjonalnej do łącznego przepływu bytu
(do środka + na zewnątrz); każde połączenie odcina kawałek łuku źródłowego i kawałek
łuku docelowego, i ciągnie między nimi pasmo. Im szersze pasmo, tym większy
przepływ — kto z kim ma do czynienia i jak bardzo, jednym spojrzeniem.

draw rysuje to sam: cięciwa ECharts potrzebuje własnej serii (funkcji
`renderItem`), a URL niesie tylko czysty JSON, bez funkcji; kołowy układ
sankeya i tak ignoruje SSR. Cięciwa jest więc osobną implementacją.

**Typowe przypadki**: gatunki muzyczne, które na siebie wpływają, zespoły, które
wzajemnie przeglądają pracę, moduły, które się wywołują, przepływy pasażerów między
miastami — każda relacja „wszyscy mają do czynienia ze wszystkimi”, bardziej symetryczny odpowiednik
sankeya.

## Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `links=` | połączenia: `from,to,value;from,to,value;…` (rozdzielone średnikiem, wartość musi być > 0) | — |
| `title=` | tytuł (rysowany w lewym górnym rogu) | — |
| `w=` / `h=` | rozmiar płótna | 560×460 |

**Lista węzłów nie jest potrzebna**: każda nazwa w `links=` sama staje się węzłem,
uporządkowanym według łącznego przepływu i pokolorowanym z wirującej palety 8 barw.

## Przykłady

### Gatunki muzyczne wpływają na siebie

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Cięciwa · gatunki](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Pasmo Rock → Metal jest najszerszym pojedynczym połączeniem (34), a łuk Classical pokazuje
trzy pasma wchodzące (Metal 21, Jazz 16, Folk 9) i niewiele z powrotem — kto
na kogo wpływa, widać w pasmach.

### Z tytułem, w innym rozmiarze

Te same dane plus `title=`, na płótnie 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Cięciwa · gatunki z tytułem](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Granice

- **Wartości muszą być > 0.** Wpisy z zerem, wartością ujemną albo nieliczbową są cicho pomijane — bez błędu, po prostu się nie rysują.
- **Zostań przy około 20 węzłach.** Nazwy zbierają się z `links=`; powyżej 20 łuki chudną, a nazwy się tłoczą. Gęstsze relacje lepiej niesie sankey (`type=sankey`) — struktura od lewej do prawej lepiej się skaluje.
- **Słabszy kierunek niż sankey.** Pasma czytają się w obie strony; dla „przekształcenia z A do B” przepływ sankeya od lewej do prawej jest wyraźniejszy. Cięciwa mówi o „między A i B”.
- **Bez przecinków w nazwach** — przecinek rozdziela pola; nazwa z przecinkiem zostaje rozcięta.

## Czym różni się od innych rodzajów

- **`type=sankey`**: skierowany, od lewej do prawej, ze stopniami po drodze — lejki, przekształcenia, przepływy energii, wszystko z wyraźnym nurtem górnym i dolnym. Cięciwa jest okrągła i symetryczna; mówi relacjami parami.
- **`type=pie`**: koło mówi, jak dzieli się jedna całość; cięciwa mówi, jak członkowie grupy handlują między sobą.

Więcej w galerii: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
