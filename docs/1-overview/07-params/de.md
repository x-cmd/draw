---
x-title: Parameter — ein Satz, drei Einstiege (URL / CLI / npm)
x-desc: 'Referenz der x-cmd/draw-Parameter: dasselbe Diagramm in drei Formen, die URL-Kodierung und welcher Endpunkt zu welcher Diagrammart gehört.'
x-sidebar: Parameter
x-keywords: Parameter, URL, CLI, npm, Kodierung, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Parameter'
      inLanguage: 'de'
      about: 'x-cmd/draw 07-params'
---

# Parameter — ein Satz, drei Einstiege (URL / CLI / npm)

**Dieselben Parameter, drei Arten, sie zu schreiben.** Semantik und Ausgabe sind
identisch — der Wechsel des Einstiegs sollte keinen Gedanken kosten.

## Drei Einstiege

| Einstieg | Aufruf | geeignet für |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | Einfügen in ein README, ein Issue oder eine PR; `format=png` speichert das Bild |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | lokal rendern; eine Endung `.png` rastert für Sie |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | Zeichnen im eigenen Programm; kein Netz |

## Dasselbe Diagramm, drei Arten

| Parameter | URL | CLI | npm |
|---|---|---|---|
| Diagrammart | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| Kategorien | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| Werte | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| Titel | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| Einheit | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| Stil | `t=evil` | `--theme evil` (oder `--t evil`) | `{ t: 'evil' }` |
| hell/dunkel | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| Größe | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| Wertbeschriftungen | `num=all` | `--num all` | `{ num: 'all' }` |
| wiederholte Parameter | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Ein langes CLI-Flag ist der Name des Query-Parameters (`--theme` = `t=`,
> `--width` = `w=`), und ein unbekanntes Flag geht unverändert als
> Query-Parameter durch; ein wiederholtes Flag ist ein wiederholter Parameter.
> Die CLI nimmt auch eine nackte Query-Zeichenfolge:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Regeln zur URL-Kodierung

| Zeichen | schreiben als | warum |
|---|---|---|
| Leerzeichen | `%20` | nicht `+` — ein `+` in einer Query-Zeichenfolge gilt als Leerzeichen |
| `+` (ein echtes Plus) | `%2B` | wenn ein Name damit beginnt (`C++`) |
| `&` | `%26` | es trennt Parameter |
| `=` | `%3D` | es trennt Schlüssel und Wert |
| `;` | `%3B` | die Knotensyntax der Architektur nutzt Semikolons; in Namen escapen |
| `#` | `%23` | es beginnt das Fragment |
| `<` `>` | `%3C` `%3E` | für UML-Notation wie `<<include>>` |
| Chinesisch | prozentkodiert | Browser erledigen das; von Hand geschriebene URLs brauchen UTF-8 |

`;` `=` `,` `:` `/` `@` brauchen kein Escaping — die Architektur-Syntax `n=` `e=` `b=`
verlässt sich darauf, Felder zu trennen.

## Welcher Endpunkt zu welcher Diagrammart gehört

| Einstieg | Endpunkt | Arten |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | die ECharts-Schicht: Kräftegraph, kreisförmige Beziehungen, Sunburst, Treemap, Trichter, Theme River, Karten… |
| **arch2** | `/draw/arch2?n=…&e=…` | Architektur v2 (nach Typ gefärbt, mit Legende) |
| **archmap** | `/draw/archmap?n=…&e=…` | Architektur (schlichte Kästen) |
| **mermaid** | `/draw/mermaid?m=…` | Mermaid-Flussdiagramme |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | Sequenz, Anwendungsfall, ERD, Klasse, Datenfluss, Lebenszyklus |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | Mindmap |
| **tokei** | `/draw/tokei?langs=…` | Zusammensetzung des Codes |

## Zwei Links, zwei Aufgaben

| Link | was es ist |
|---|---|
| `https://x-cmd.com/draw?type=…` | **das Bild** — SVG/PNG, bereit zum Einbetten |
| `https://x-cmd.com/draw/explore?type=…` | **der Editor** — das Diagramm neben einer Tabelle; eine Zelle ändern, und es wird neu gezeichnet, dann die Bild-URL kopieren |

Jede Karte auf der Demo-Seite (`/draw/demo`) hat eine Schaltfläche „Bild-URL kopieren“,
und sie kopiert den ersten Link.
