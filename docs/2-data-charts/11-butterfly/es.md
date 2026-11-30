---
x-title: 'Gráfico de mariposa — dos series, espalda con espalda'
x-desc: 'Gráfico de mariposa de x-cmd/draw (`/draw?type=butterfly`). Dos series de barras se reflejan alrededor de un eje central compartido; cada lado puede apilarse y cualquiera puede llevar una línea en su propia escala. Parámetros: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'gráfico de mariposa'
x-keywords: 'gráfico de mariposa, butterfly chart, gráfico de tornado, pirámide de población, barras divergentes, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico de mariposa'
      inLanguage: 'es'
      about: 'x-cmd/draw 11-butterfly'
---

# Gráfico de mariposa — dos series, espalda con espalda

Un gráfico de barras horizontales solo responde «cuál es más largo». Comparar
dos cosas lado a lado exige dos gráficos. Un **gráfico de mariposa** coloca las
dos series espalda con espalda alrededor de un mismo eje central: las longitudes
se comparan directamente y ocupa la mitad del espacio.

La misma construcción tiene otros nombres: **gráfico de tornado** cuando las
categorías se ordenan por magnitud, **pirámide de población** para edad × sexo,
y de forma más general **gráfico de barras divergentes** para cualquier cosa
alrededor de una línea de cero. draw lo llama gráfico de mariposa.

## Ejemplos (lo que se ve es lo que entrega la URL; un clic abre la página interactiva)

### Abiertos frente a cerrados, por antigüedad

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Dos motores: memoria pico frente a datos en disco

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Población por edad — el mismo gráfico en vertical

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Barras frente a una línea — unidades distintas, escalas distintas

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### El mismo gráfico, cuatro estilos — limpio / carril / marcas / ambos

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Nombres propios de cada lado (para una clasificación)

Por defecto los dos lados comparten un solo conjunto de nombres de fila. Una
clasificación cuya ala izquierda son tarjetas NVIDIA y cuya ala derecha son
tarjetas AMD necesita **dos nombres de modelo distintos por fila**. Dé a cada
lado los
suyos:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

En cuanto un lado tiene nombres propios, desaparece la columna de etiquetas
compartida: cada lado se rotula en su borde exterior. En la forma JSON son
`left.labels` / `right.labels`.

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `labels=` | las categorías — filas en `lr`, columnas en `tb` | — |
| `llabels=` | los nombres de fila propios del lado **izquierdo** (una clasificación en la que una fila es una tarjeta NVIDIA y una AMD) | los `labels` compartidos |
| `rlabels=` | los nombres de fila propios del lado **derecho** | los `labels` compartidos |
| `left=` | la primera serie: `Name:v,v,v`, o `name:v,v;name:v,v` para apilar | — |
| `right=` | la segunda serie, con la misma forma | — |
| `line=` | una línea en su propia escala: `Name:v,v,v` | — |
| `lineside=` | en qué mitad se sienta la línea: `left` / `right` | `right` |
| `dir=` | `lr` (barras a izquierda y derecha) o `tb` (barras hacia arriba y hacia abajo) | `lr` |
| `title=` | título del gráfico | — |
| `unit=` | unidad, mostrada en la leyenda | — |
| `w=` / `h=` | tamaño del lienzo | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | familia de estilo: `base` (predeterminado — limpio: sin carril, sin marcas), `track` (un carril tenue detrás de cada barra), `grid` (las marcas verticales), `scale` (las dos cosas) | `base` |
| `d=` | la forma JSON (abajo) | — |

**La forma JSON** — para lo que la forma corta no puede decir:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Un lado con varios segmentos usa `"segments": [{"name": "code", "values": [...]}, …]`
— se apilan hacia fuera desde el centro.

## 2. Las cuatro variantes

Una sola forma de datos las cubre todas:

| variante | cómo pedirla |
|---|---|
| **simple** — dos series, espalda con espalda | `left=` + `right=` |
| **apilada** — cada lado, una pila de segmentos | `left=code:1,2;comments:3,4` (punto y coma entre segmentos) |
| **en vertical** — las categorías pasan a ser columnas | `dir=tb` |
| **barras frente a una línea** — un lado es una línea | `line=Name:v,v,v&lineside=right` (y no ponga barras en ese lado) |
| **una línea sobre las barras** — la línea tiene su propia escala | `line=…` junto con `left=`/`right=` |

Los dos lados comparten **una escala** para las barras: ese es el sentido, las
longitudes son comparables. Una línea tiene siempre **su propia escala**, porque
su unidad suele ser otra.

## 3. Los cuatro aspectos (`t=`)

Un carril y un juego de marcas son «cosas vacías»: la parte del carril que la
barra no alcanza es gris, y las marcas no llevan números. Quien lee toma el gris
por parte de los datos y las líneas por andamiaje que sobró. Por eso el
**predeterminado es limpio** — barras, el valor al extremo de cada barra y una
leyenda:

| `t=` | aspecto | cuándo |
|---|---|---|
| `base` (predeterminado) | sin carril, sin marcas | el caso habitual |
| `track` | añade un carril tenue detrás de cada barra | para mostrar hasta dónde podría llegar este lado |
| `grid` | añade las marcas verticales a ambos lados | para mostrar los intervalos de la escala |
| `scale` | carril + marcas | el aspecto completo de «esto es una regla» |

Los valores ya están al extremo de cada barra, así que quitar el carril y las
líneas **no pierde información**: solo con las barras se lee.

## 4. En la página explore

`/draw/explore?type=butterfly&…` muestra el gráfico y sus parámetros como una
tabla editable: una fila por categoría, una columna por segmento. Al cambiar un
valor el gráfico se vuelve a dibujar; la URL lo sigue.

## 5. Tropiezos

- **La unidad va en la leyenda, no en el eje.** Escriba `left=peak memory (GB):…` y no `unit=GB`: quien encuentra «1k» bajo un eje no tiene forma de saber que significa megabytes. La leyenda es el único sitio que mira.
- **Los dos lados comparten la escala de las barras.** Si un lado está en GB y el otro en bytes, la figura miente. Convierta antes, o ponga el segundo número en una línea.
- **`+` en una URL es un espacio.** Un nombre que empieza por un signo más tiene que escribirse `%2B`.
- **Los nombres son lo que se compara.** `Opened` y `Closed` ganan a `serie A` y `serie B`.
