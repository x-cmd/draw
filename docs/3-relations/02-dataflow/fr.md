---
x-title: Diagramme de flux de données — où vont les données
x-desc: 'Diagramme de flux de données de x-cmd/draw (`/draw/dataflow`). Les nœuds sont des processus, des réserves, des sources et des puits ; les arêtes portent les données. Le même modèle d''URL que le diagramme d''architecture : `n=` / `e=` / `b=`.'
x-sidebar: flux de données
x-keywords: diagramme de flux de données, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramme de flux de données de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 02-dataflow'
---

# Diagramme de flux de données — où vont les données

Quatre sortes de nœuds, un seul style d'arête, et la donnée nommée sur l'arête. Le même modèle d'URL que le diagramme d'architecture : la disposition est dans l'URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Flux de données](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Celui-ci est le pipeline propre de draw : une URL entre, est analysée, choisit un habillage, devient un SVG — ou part vers la réserve des liens courts.

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `n=` | un nœud : `id;type;label[;sub][;pos]` | — |
| `e=` | un flux : `from;to[;label]` | — |
| `b=` | un groupe : `label;id id …` | — |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | taille du canevas | taille naturelle |

## 2. Le vocabulaire

| type | ce que c'est | forme |
|---|---|---|
| `process` | quelque chose qui transforme les données | boîte |
| `store` | là où les données se posent | cylindre |
| `source` | par où les données entrent | rond |
| `sink` | par où les données sortent | rond |

La légende en bas compte chaque sorte, comme pour le diagramme d'architecture.

## 3. Pièges

- **Le type doit être l'un des quatre** — tout le reste est un 400 qui les énumère.
- **Un nœud sans position est rangé pour vous** — ligne par ligne, douze colonnes au plus. Donnez une position (`r0c1`) quand vous voulez un endroit précis.
- **Mettez le nom de la donnée sur l'arête** (`e=parse;store;write parquet`) — l'étiquette de l'arête est ce qui en fait un *flux de données*, et non une simple dépendance.
