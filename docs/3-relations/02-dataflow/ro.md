---
x-title: Diagramă de flux de date — unde se duc datele
x-desc: 'Diagramă de flux de date din x-cmd/draw (`/draw/dataflow`). Nodurile sunt procese, depozite, surse și ieșiri; muchiile duc datele. Același model de URL ca diagrama de arhitectură: `n=` / `e=` / `b=`.'
x-sidebar: flux de date
x-keywords: diagramă de flux de date, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de flux de date draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 02-dataflow'
---

# Diagramă de flux de date — unde se duc datele

Patru feluri de noduri, un singur stil de muchie, iar data este numită pe muchie. Același model de URL ca diagrama de arhitectură: așezarea stă în URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Flux de date](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Aceasta este pipeline-ul propriu al lui draw: intră un URL, este analizat, alege o înfățișare, devine un SVG — sau merge la depozitul de legături scurte.

## 1. Parametri

| parametru | sens | implicit |
|---|---|---|
| `n=` | un nod: `id;type;label[;sub][;pos]` | — |
| `e=` | un flux: `from;to[;label]` | — |
| `b=` | un grup: `label;id id …` | — |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | mărimea pânzei | mărime naturală |

## 2. Vocabularul

| tip | ce este | formă |
|---|---|---|
| `process` | ceva care transformă datele | casetă |
| `store` | unde datele se opresc | cilindru |
| `source` | pe unde intră datele | cerc |
| `sink` | pe unde ies datele | cerc |

Legenda de jos numără fiecare fel, la fel ca la diagrama de arhitectură.

## 3. Capcane

- **Tipul trebuie să fie unul dintre cele patru** — orice altceva este un 400 care le enumeră.
- **Un nod fără poziție este așezat singur** — rând cu rând, cel mult douăsprezece coloane. Dați o poziție (`r0c1`) când vreți un loc anume.
- **Puneți numele datei pe muchie** (`e=parse;store;write parquet`) — eticheta muchiei face din ea un *flux de date*, nu o simplă dependență.
