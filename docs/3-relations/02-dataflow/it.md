---
x-title: Diagramma di flusso dei dati — dove vanno i dati
x-desc: 'Diagramma di flusso dei dati di x-cmd/draw (`/draw/dataflow`). I nodi sono processi, depositi, sorgenti e pozzi; gli archi portano i dati. Lo stesso modello di URL del diagramma di architettura: `n=` / `e=` / `b=`.'
x-sidebar: flusso dei dati
x-keywords: diagramma di flusso dei dati, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramma di flusso dei dati di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 02-dataflow'
---

# Diagramma di flusso dei dati — dove vanno i dati

Quattro tipi di nodo, uno stile di arco, e il dato nominato sull'arco. Lo stesso modello di URL del diagramma di architettura: la disposizione sta nell'URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Flusso dei dati](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Questo è il pipeline di draw: entra un URL, viene analizzato, sceglie una veste grafica, diventa un SVG — oppure va nel deposito dei collegamenti brevi.

## 1. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `n=` | un nodo: `id;type;label[;sub][;pos]` | — |
| `e=` | un flusso: `from;to[;label]` | — |
| `b=` | un gruppo: `label;id id …` | — |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | dimensione della tela | dimensione naturale |

## 2. Il vocabolario

| tipo | che cos'è | forma |
|---|---|---|
| `process` | qualcosa che trasforma i dati | riquadro |
| `store` | dove i dati si fermano | cilindro |
| `source` | da dove i dati entrano | tondo |
| `sink` | da dove i dati escono | tondo |

La legenda in basso conta ogni tipo, come nel diagramma di architettura.

## 3. Trabocchetti

- **Il tipo deve essere uno dei quattro** — tutto il resto è un 400 che li elenca.
- **Un nodo senza posizione viene impacchettato** — riga per riga, fino a dodici colonne. Date una posizione (`r0c1`) quando volete un punto preciso.
- **Mettete il nome del dato sull'arco** (`e=parse;store;write parquet`) — l'etichetta dell'arco è ciò che ne fa un *flusso di dati*, non una semplice dipendenza.
