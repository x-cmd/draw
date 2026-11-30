---
x-title: Diagrama de flujo de datos — a dónde van los datos
x-desc: 'Diagrama de flujo de datos de x-cmd/draw (`/draw/dataflow`). Los nodos son procesos, almacenes, fuentes y sumideros; las aristas llevan los datos. El mismo modelo de URL que el diagrama de arquitectura: `n=` / `e=` / `b=`.'
x-sidebar: flujo de datos
x-keywords: diagrama de flujo de datos, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de flujo de datos de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 02-dataflow'
---

# Diagrama de flujo de datos — a dónde van los datos

Cuatro clases de nodo, un solo estilo de arista, y el dato nombrado en la arista. El mismo modelo de URL que el diagrama de arquitectura: la disposición va en la URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Flujo de datos](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Este es el propio pipeline de draw: entra una URL, se analiza, elige una apariencia, se vuelve un SVG — o va al almacén de enlaces cortos.

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `n=` | un nodo: `id;type;label[;sub][;pos]` | — |
| `e=` | un flujo: `from;to[;label]` | — |
| `b=` | un grupo: `label;id id …` | — |
| `title=` | título del diagrama | — |
| `w=` / `h=` | tamaño del lienzo | tamaño natural |

## 2. El vocabulario

| tipo | qué es | forma |
|---|---|---|
| `process` | algo que transforma los datos | caja |
| `store` | donde los datos se quedan | cilindro |
| `source` | por donde entran los datos | círculo |
| `sink` | por donde salen los datos | círculo |

La leyenda de abajo cuenta cada clase, igual que en el diagrama de arquitectura.

## 3. Tropiezos

- **El tipo tiene que ser uno de los cuatro** — cualquier otro es un 400 que los enumera.
- **Un nodo sin posición se acomoda solo** — fila por fila, hasta doce columnas. Dé una posición (`r0c1`) cuando quiera un sitio concreto.
- **Ponga el nombre del dato en la arista** (`e=parse;store;write parquet`) — la etiqueta de la arista es lo que lo hace un *flujo de datos* y no una dependencia cualquiera.
