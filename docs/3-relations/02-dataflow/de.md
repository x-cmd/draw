---
x-title: Datenflussdiagramm — wohin die Daten gehen
x-desc: 'Datenflussdiagramm von x-cmd/draw (`/draw/dataflow`). Knoten sind Prozesse, Speicher, Quellen und Senken; Kanten tragen die Daten. Dasselbe URL-Modell wie beim Architekturdiagramm: `n=` / `e=` / `b=`.'
x-sidebar: Datenfluss
x-keywords: Datenflussdiagramm, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Datenflussdiagramm von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 02-dataflow'
---

# Datenflussdiagramm — wohin die Daten gehen

Vier Arten von Knoten, ein Kantenstil, und die Daten stehen auf der Kante. Dasselbe URL-Modell wie beim Architekturdiagramm: das Layout steckt in der URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Datenfluss](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Das hier ist die eigene Pipeline von draw: eine URL kommt herein, wird zerlegt, wählt eine Gestaltung, wird zu einem SVG — oder geht in den Speicher der Kurzlinks.

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `n=` | ein Knoten: `id;type;label[;sub][;pos]` | — |
| `e=` | ein Fluss: `from;to[;label]` | — |
| `b=` | eine Gruppe: `label;id id …` | — |
| `title=` | Titel des Diagramms | — |
| `w=` / `h=` | Größe der Zeichenfläche | natürliche Größe |

## 2. Das Vokabular

| Typ | was es ist | Form |
|---|---|---|
| `process` | etwas, das Daten umformt | Kasten |
| `store` | wo Daten zur Ruhe kommen | Zylinder |
| `source` | wo Daten eintreten | Kreis |
| `sink` | wo Daten austreten | Kreis |

Die Legende unten zählt jede Art, genau wie beim Architekturdiagramm.

## 3. Stolpersteine

- **Der Typ muss einer der vier sein** — alles andere ist eine 400, die sie aufzählt.
- **Ein Knoten ohne Position wird von selbst gepackt** — Zeile für Zeile, höchstens zwölf Spalten. Geben Sie eine Position (`r0c1`) an, wenn Sie einen bestimmten Platz wollen.
- **Den Datennamen auf die Kante schreiben** (`e=parse;store;write parquet`) — die Kantenbeschriftung macht daraus einen *Datenfluss* und keine bloße Abhängigkeit.
