---
x-title: Diagram przepływu danych — dokąd idą dane
x-desc: 'Diagram przepływu danych x-cmd/draw (`/draw/dataflow`). Węzły to procesy, magazyny, źródła i ujścia; krawędzie niosą dane. Ten sam model URL co diagram architektury: `n=` / `e=` / `b=`.'
x-sidebar: przepływ danych
x-keywords: diagram przepływu danych, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram przepływu danych draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 02-dataflow'
---

# Diagram przepływu danych — dokąd idą dane

Cztery rodzaje węzłów, jeden styl krawędzi i dana nazwana na krawędzi. Ten sam model URL co diagram architektury: układ jest w URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Przepływ danych](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

To własny pipeline draw: wchodzi URL, jest rozbierany, wybiera wygląd, staje się SVG — albo trafia do magazynu krótkich odnośników.

## 1. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `n=` | węzeł: `id;type;label[;sub][;pos]` | — |
| `e=` | przepływ: `from;to[;label]` | — |
| `b=` | grupa: `label;id id …` | — |
| `title=` | tytuł diagramu | — |
| `w=` / `h=` | rozmiar płótna | rozmiar naturalny |

## 2. Słownictwo

| typ | czym jest | kształt |
|---|---|---|
| `process` | coś, co przekształca dane | prostokąt |
| `store` | miejsce, gdzie dane osiadają | walec |
| `source` | skąd dane wchodzą | koło |
| `sink` | którędy dane wychodzą | koło |

Legenda na dole liczy każdy rodzaj, tak jak w diagramie architektury.

## 3. Pułapki

- **Typ musi być jednym z czterech** — wszystko inne to 400, które je wymienia.
- **Węzeł bez pozycji jest układany sam** — wiersz po wierszu, do dwunastu kolumn. Podaj pozycję (`r0c1`), gdy chcesz konkretne miejsce.
- **Nazwę danych umieść na krawędzi** (`e=parse;store;write parquet`) — etykieta krawędzi sprawia, że to *przepływ danych*, a nie zwykła zależność.
