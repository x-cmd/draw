---
x-title: Parámetros — un conjunto, tres entradas (URL / CLI / npm)
x-desc: 'Referencia de parámetros de x-cmd/draw: el mismo gráfico en tres formas, las reglas de codificación de URL y qué extremo usa cada tipo.'
x-sidebar: parámetros
x-keywords: parámetros, URL, CLI, npm, codificación, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'parámetros de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 07-params'
---

# Parámetros — un conjunto, tres entradas (URL / CLI / npm)

**Los mismos parámetros, tres formas de escribirlos.** La semántica y la salida son
idénticas: cambiar de entrada no debería costar ningún pensamiento.

## Tres entradas

| entrada | cómo | sirve para |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | pegar en un README, una issue o una PR; `format=png` guarda la imagen |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | renderizar en local; un sufijo `.png` rasteriza por usted |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | dibujar dentro del propio programa; sin red |

## El mismo gráfico, tres formas

| parámetro | URL | CLI | npm |
|---|---|---|---|
| tipo de gráfico | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| categorías | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| valores | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| título | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| unidad | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| estilo | `t=evil` | `--theme evil` (o `--t evil`) | `{ t: 'evil' }` |
| claro/oscuro | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| tamaño | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| etiquetas de valor | `num=all` | `--num all` | `{ num: 'all' }` |
| parámetros repetidos | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Una opción larga de la CLI es el nombre del parámetro de consulta (`--theme` = `t=`,
> `--width` = `w=`), y una opción desconocida pasa tal cual como parámetro de
> consulta; una opción repetida es un parámetro repetido. La CLI también acepta una
> cadena de consulta desnuda:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Reglas de codificación de URL

| carácter | escríbalo como | por qué |
|---|---|---|
| espacio | `%20` | no `+`: un `+` en una cadena de consulta se lee como espacio |
| `+` (un más real) | `%2B` | cuando un nombre empieza por uno (`C++`) |
| `&` | `%26` | separa parámetros |
| `=` | `%3D` | separa la clave del valor |
| `;` | `%3B` | la sintaxis de nodos de arquitectura usa punto y coma; escápelos dentro de los nombres |
| `#` | `%23` | abre el fragmento |
| `<` `>` | `%3C` `%3E` | para notación UML como `<<include>>` |
| chino | codificación porcentual | el navegador lo hace; una URL escrita a mano necesita UTF-8 |

`;` `=` `,` `:` `/` `@` no necesitan escape: la sintaxis de arquitectura `n=` `e=` `b=`
depende de ellos para partir los campos.

## Qué extremo usa cada tipo

| entrada | extremo | tipos |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | la capa ECharts: grafo de fuerzas, relaciones circulares, sunburst, treemap, embudo, theme river, mapas… |
| **arch2** | `/draw/arch2?n=…&e=…` | arquitectura v2 (coloreada por tipo, con leyenda) |
| **archmap** | `/draw/archmap?n=…&e=…` | arquitectura (cajas lisas) |
| **mermaid** | `/draw/mermaid?m=…` | diagramas de flujo Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | secuencia, caso de uso, ERD, clase, flujo de datos, ciclo de vida |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | mapa mental |
| **tokei** | `/draw/tokei?langs=…` | composición del código |

## Dos enlaces, dos trabajos

| enlace | qué es |
|---|---|
| `https://x-cmd.com/draw?type=…` | **la imagen** — SVG/PNG, lista para incrustar |
| `https://x-cmd.com/draw/explore?type=…` | **el editor** — el gráfico junto a una tabla; cambie una celda y se redibuja, luego copie la URL de la imagen |

Cada tarjeta de la página de demostración (`/draw/demo`) tiene un botón
«Copiar URL de la imagen», y copia el primero.
