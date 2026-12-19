---
x-title: 'Plantillas de gráficos y sustitución de parámetros — enlaces cortos, gráficos editables, plantillas abiertas a contribuciones'
x-desc: 'Una plantilla de gráfico es un gráfico completo: paleta, cuadrícula, ejes, tipos de serie, etiquetas y datos. Abrirla ya es un ejemplo en sí mismo; después, la URL solo lleva lo que cambiaste como un mapa plano de rutas a valores. Enlaces cortos, gráficos editables y la misma imagen en ambos casos.'
x-sidebar: 'Plantillas de gráficos'
x-keywords: 'datalink, plantilla, url, enlace corto, datos editables, plantilla de gráfico, x-cmd/draw, agente, contexto ia'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Plantillas de gráficos y sustitución de parámetros — enlaces cortos, gráficos editables, plantillas abiertas a contribuciones'
      inLanguage: 'es'
      about: 'Cómo x-cmd/draw mantiene las URL de gráficos cortas y editables mediante plantillas, y cómo contribuir con una'
---

# Plantillas de gráficos y sustitución de parámetros

> **La plantilla lleva la imagen; el enlace lleva tu cambio.**
> La misma idea, contada desde el lado del enlace: [datalink.ac](https://datalink.ac).

---

## 1. El problema de meter «todo el gráfico en la URL»

Una configuración (`option`) de ECharts no es pequeña. Una razonable — título, subtítulo, dos ejes, tres series, leyenda y línea de fuente — ocupa ya entre 2 y 3 KB de JSON antes de poner un solo dato. Codificada en la URL, se convierte en un enlace de 4–6 KB. Los gráficos que de verdad se publican — una serie temporal de 36 puntos con anotaciones o un gráfico de dispersión de 43 puntos con etiqueta en cada punto — suben a **12–15 KB**.

Un enlace así de largo no cabe en ningún sitio. GitHub lo recorta en los comentarios de un issue. Slack lo parte en varias líneas. Una insignia de README con 15 KB de cadena de consulta rompe el renderizador. El impulso de «compartir el gráfico» deja de funcionar justo donde más falta hace.

El arreglo habitual consiste en acortar el enlace descartando los datos, pero entonces el enlace deja de *ser* el gráfico y pasa a ser un simple puntero. Te quedas con el dibujo de una cifra, pero la cifra en sí desaparece.

## 2. La separación: la plantilla lleva la imagen, el enlace lleva el cambio

Una plantilla de gráfico es **un gráfico completo**: paleta, tipografías, cuadrícula, estilo de ejes, tipos de serie, etiquetas, leyenda *y también los datos*. Si la abres, obtienes ese gráfico: `?tpl=trend-line` lo dibuja tal cual.

A partir de ahí, el enlace solo transporta **lo que has cambiado**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Ese es todo el mecanismo:

- **La plantilla es el valor por defecto.** Abrirla *es* ya un ejemplo: un gráfico listo para usar con una URL de unas pocas decenas de caracteres.
- **Los parámetros sustituyen.** `d=` es un mapa plano de *rutas dentro de la opción* a valores; lo que nombra se reemplaza y todo lo demás se queda como dicta la plantilla.
- **Las rutas usan el vocabulario de ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ un agente no necesita aprender sintaxis nueva y una persona puede editarlas a mano.
- **Cualquier atributo se puede sustituir**: la plantilla indica dónde vive el contenido, no lo encierra.

### El conjunto de parámetros

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Una sola forma, un solo enlace: **la plantilla más lo que cambiaste.** La plantilla siempre está presente — el editor la muestra en el panel junto al gráfico —, de modo que el enlace nunca tiene que repetir los datos base.

## 3. Seis gráficos, seis enlaces cortos

Cada uno de estos ejemplos es un enlace. Ábrelo y tendrás el gráfico; cambia un número en el enlace y el gráfico se actualizará al instante.

**Tendencia con dos series** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Mapa de calor de horarios de lanzamiento** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Barras y proporción en dos ejes** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Dispersión con etiquetas** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Diagrama de flujo (Sankey)** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Línea de tiempo con hitos** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Personalizar cualquiera es cuestión de indicar la ruta:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Plantillas incluidas hoy

| id | Para qué sirve |
|---|---|
| `trend-line` | tendencia de varias series sobre un eje ordenado |
| `bar-compare` | dos o más grupos comparados lado a lado |
| `bar-rank` | clasificación horizontal, ideal para nombres largos |
| `combo-bar-line` | barras y una proporción en dos ejes |
| `radar-compare` | cuadro de puntuación multidimensional |
| `pie-share` | proporción respecto al total |
| `stacked-bar-share` | evolución de la composición a lo largo del tiempo |
| `treemap-share` | proporción respecto al total codificada por área |
| `scatter-labeled` | dos métricas, con nombre en cada punto |
| `heatmap-matrix` | cruce de dos dimensiones discretas |
| `sankey-flow` | hacia dónde va el flujo |
| `funnel-convert` | conversión paso a paso |
| `timeline-milestone` | eje cronológico de eventos fechados |
| `gauge-kpi` | una sola cifra, estado actual |
| `candlestick-price` | precios OHLC (apertura, máximo, mínimo, cierre) en el tiempo |

Los estilos se apilan encima: `tpl=trend-line.compact` (cuadrícula más ajustada, sin leyenda), `tpl=trend-line.labels` (etiquetas de valor), y además se pueden combinar: `tpl=trend-line.compact.labels`.

## 5. Contribuir con una plantilla

Las plantillas viven en este repositorio, dentro de [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart), la misma carpeta desde la que se empaqueta la skill para agentes, de modo que la skill puede leerlas sin conexión a la red.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Un archivo de plantilla es una opción completa de ECharts más un bloque `$tpl`:

```json
{
  "$tpl": {
    "title": "Trend line",
    "cat": "trend",
    "keywords": ["line", "trend", "timeseries"],
    "desc": "Multi-series trend over an ordered axis.",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "Quarterly revenue" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "Revenue", "type": "line", "data": [120, 168] }]
}
```

- `content` es el contrato: **las rutas cuyos valores deben ir en la URL**. El editor siempre las exporta, así que cualquier enlace creado a partir de esta plantilla lleva su propio título, etiquetas, nombres de serie y valores.
- Una capa de estilo es un mapa plano de rutas a valores que se aplica sobre la plantilla base.
- `npm run templates` regenera la copia empaquetada e `index.tsv`; `npm run templates:check` falla si han quedado desactualizados.

Después, abre un pull request. Si quieres que la plantilla aparezca también listada en el sitio web, indícalo en el PR: la galería lee exactamente el mismo índice.

## 6. Dónde está todo esto

- **El sitio web** — <https://www.x-cmd.com/draw> — el editor, la galería y el selector de plantillas.
- **La documentación** — <https://www.x-cmd.com/draw/docs/> — esta página y sus vecinas.
- **El concepto, contado desde el enlace** — <https://datalink.ac> — la misma idea explicada como «datos en el enlace como contexto para agentes y vista para humanos».
- **El repositorio** — <https://github.com/x-cmd/draw> — la biblioteca, las plantillas y la skill.
