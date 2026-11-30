---
x-title: Datový tok — kam data jdou
x-desc: 'Datový tok x-cmd/draw (`/draw/dataflow`). Uzly jsou procesy, úložiště, zdroje a výstupy; hrany nesou data. Stejný model URL jako u diagramu architektury: `n=` / `e=` / `b=`.'
x-sidebar: datový tok
x-keywords: datový tok, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'datový tok draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 02-dataflow'
---

# Datový tok — kam data jdou

Čtyři druhy uzlů, jeden styl hrany a data pojmenovaná na hraně. Stejný model URL jako u diagramu architektury: rozvržení je v URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Datový tok](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Tohle je vlastní pipeline draw: přijde URL, rozebere se, vybere se vzhled, vznikne SVG — nebo to jde do úložiště krátkých odkazů.

## 1. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `n=` | uzel: `id;type;label[;sub][;pos]` | — |
| `e=` | tok: `from;to[;label]` | — |
| `b=` | skupina: `label;id id …` | — |
| `title=` | název diagramu | — |
| `w=` / `h=` | velikost plátna | přirozená velikost |

## 2. Slovník

| typ | co to je | tvar |
|---|---|---|
| `process` | něco, co data mění | obdélník |
| `store` | místo, kde data spočinou | válec |
| `source` | kudy data vstupují | kruh |
| `sink` | kudy data odcházejí | kruh |

Legenda dole počítá každý druh, stejně jako u diagramu architektury.

## 3. Úskalí

- **Typ musí být jeden ze čtyř** — cokoli jiného je 400, které je vypíše.
- **Uzel bez pozice se srovná sám** — po řádcích, nejvýš dvanáct sloupců. Pozici (`r0c1`) dejte, když chcete konkrétní místo.
- **Jméno dat napište na hranu** (`e=parse;store;write parquet`) — popisek hrany z toho dělá *datový tok*, ne obyčejnou závislost.
