---
x-title: Parametry — jeden zestaw, trzy wejścia (URL / CLI / npm)
x-desc: 'Opis parametrów x-cmd/draw: ten sam wykres na trzy sposoby, reguły kodowania URL i który punkt końcowy obsługuje dany rodzaj.'
x-sidebar: parametry
x-keywords: parametry, URL, CLI, npm, kodowanie, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'parametry draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 07-params'
---

# Parametry — jeden zestaw, trzy wejścia (URL / CLI / npm)

**Te same parametry, trzy sposoby zapisu.** Semantyka i wynik są identyczne — zmiana
wejścia nie powinna nic kosztować.

## Trzy wejścia

| wejście | jak | do czego |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | wklejenie do README, issue albo PR; `format=png` zapisuje obraz |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | render lokalny; sufiks `.png` rasteryzuje za was |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | rysowanie we własnym programie; bez sieci |

## Ten sam wykres, trzy sposoby

| parametr | URL | CLI | npm |
|---|---|---|---|
| rodzaj wykresu | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| kategorie | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| wartości | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| tytuł | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| jednostka | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| styl | `t=evil` | `--theme evil` (albo `--t evil`) | `{ t: 'evil' }` |
| jasny/ciemny | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| rozmiar | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| etykiety wartości | `num=all` | `--num all` | `{ num: 'all' }` |
| powtórzone parametry | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Długa flaga CLI jest nazwą parametru zapytania (`--theme` = `t=`, `--width` = `w=`),
> a nieznana flaga przechodzi bez zmian jako parametr zapytania; powtórzona flaga to
> powtórzony parametr. CLI przyjmuje też goły ciąg zapytania:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Reguły kodowania URL

| znak | zapisz jako | dlaczego |
|---|---|---|
| spacja | `%20` | nie `+` — `+` w ciągu zapytania czyta się jako spację |
| `+` (prawdziwy plus) | `%2B` | gdy nazwa się od niego zaczyna (`C++`) |
| `&` | `%26` | rozdziela parametry |
| `=` | `%3D` | rozdziela klucz od wartości |
| `;` | `%3B` | składnia węzłów architektury używa średników; w nazwach trzeba je zescapować |
| `#` | `%23` | otwiera fragment |
| `<` `>` | `%3C` `%3E` | dla zapisu UML w rodzaju `<<include>>` |
| chiński | kodowanie procentowe | przeglądarka robi to sama; URL pisany ręcznie wymaga UTF-8 |

`;` `=` `,` `:` `/` `@` nie wymagają escapowania — składnia architektury `n=` `e=` `b=`
polega na nich przy dzieleniu pól.

## Który punkt końcowy obsługuje dany rodzaj

| wejście | punkt końcowy | rodzaje |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | nakładka ECharts: graf sił, relacje kołowe, sunburst, treemap, lejek, theme river, mapy… |
| **arch2** | `/draw/arch2?n=…&e=…` | architektura v2 (kolor według typu, z legendą) |
| **archmap** | `/draw/archmap?n=…&e=…` | architektura (zwykłe ramki) |
| **mermaid** | `/draw/mermaid?m=…` | schematy blokowe Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | sekwencja, przypadek użycia, ERD, klasa, przepływ danych, cykl życia |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | mapa myśli |
| **tokei** | `/draw/tokei?langs=…` | skład kodu |

## Dwa linki, dwa zadania

| link | czym jest |
|---|---|
| `https://x-cmd.com/draw?type=…` | **obraz** — SVG/PNG, gotowy do osadzenia |
| `https://x-cmd.com/draw/explore?type=…` | **edytor** — wykres obok tabeli; zmiana komórki przerysowuje go, potem kopiujecie URL obrazu |

Każda karta na stronie demonstracyjnej (`/draw/demo`) ma przycisk „Kopiuj URL obrazu”
i kopiuje ten pierwszy.
