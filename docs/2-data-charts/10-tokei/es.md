---
x-title: Composición del código — las cifras de tokei como gráfico
x-desc: 'Gráfico de composición del código de x-cmd/draw (`/draw/tokei`). Toma el JSON de `tokei --output json` y dibuja una columna apilada por lenguaje: código, comentarios, líneas en blanco. Parámetros: `d=` el json de tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: composición del código
x-keywords: composición del código, tokei, draw, svg, estadísticas del repositorio, estadísticas de lenguajes
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico de composición del código de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 10-tokei'
---

# Composición del código — las cifras de tokei como gráfico

`/draw/tokei` toma el JSON que imprime `tokei --output json` y lo dibuja:
una columna por lenguaje, partida en **código**, **comentarios** y **líneas en blanco**.

## Ejemplos (la URL da lo que usted ve; el clic abre la vista)

### Los lenguajes de un repositorio

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Composición del código](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

La misma imagen por el endpoint de barras normal — `stack=1` y tres series:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Composición del código · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Cuatro formas de disponerlo

`?layout=` elige la forma. La predeterminada es la columna apilada; las otras tres
extienden los datos como lo hace un [gráfico de mariposa](../11-butterfly/en.md).

| `layout=` | lo que obtiene |
|---|---|
| `bar` (predeterminado) | una columna apilada por lenguaje — código, comentarios, líneas en blanco — y, cuando la entrada trae recuentos de archivos, una **línea de archivos en su propio eje derecho** (archivos y líneas no miden lo mismo; un solo eje mentiría) |
| `butterfly` | código a la izquierda, comentarios + líneas en blanco a la derecha (una escala, para que las longitudes se comparen), archivos como una línea sobre el lado izquierdo |
| `files` | recuentos de archivos a la izquierda, los tres recuentos de líneas a la derecha — dos escalas, porque las unidades difieren |
| `tb` | los mismos datos de pie: las barras crecen hacia arriba y hacia abajo en vez de a izquierda y derecha |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Dos formas de entregarle las cifras

**La corta — `langs=`, y la que recomendamos:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Cada elemento es `lenguaje:código:comentarios:líneas en blanco[:archivos]`, separado por comas;
los tres últimos pueden omitirse. Es unas ocho veces más corta que la forma JSON,
y una persona — o un agente — la lee sin desescapar nada. El cuarto número, opcional, es el
**recuento de archivos**, que es lo que dibujan la línea de archivos y la disposición `files`.

**La de máquina — `d=`, el JSON que imprime `tokei --output json`:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Cualquiera de las dos da la misma imagen. La forma JSON toma la salida propia de tokei tal cual,
incluido el detalle por archivo: el número de entradas `reports` es el recuento de archivos,
así que una ejecución completa de tokei le da la línea de archivos de balde. La forma de propiedades es la que conviene en un README.

## 3. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `langs=` | la forma corta: `Lang:code:comments:blanks[:files]`, separada por comas | — |
| `layout=` | `bar` (predeterminado), `butterfly`, `files` o `tb` | `bar` |
| `d=` | la forma JSON (la salida propia de tokei, o un subconjunto recortado) | — |
| `title=` | título del gráfico | — |
| `unit=` | unidad junto a los valores | — |
| `w=` / `h=` | tamaño del lienzo | 760 × 440 |
| `t=` | apariencia (las familias de barras) | — |
| `scheme=` | `dark` / `light` | automático |

## 4. La entrada

`tokei --output json` imprime un objeto por lenguaje:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

La salida entera sirve — los `reports` y `children` por archivo se leen y
se ignoran; solo se usan los tres totales por lenguaje. Un objeto recortado con
solo esos tres números por lenguaje también sirve, y es el que quiere
cuando la URL tiene que seguir corta.

El endpoint hace dos cosas por usted:

- la fila `Total` que añade tokei **no** se dibuja como columna;
- los lenguajes se ordenan por su total, **el mayor primero**.

## 5. POST directo desde tokei

El cuerpo de un POST es el JSON, así que todo es una tubería:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Solo lo que cambió el PR

En un pull request, ejecute tokei sobre los archivos que toca el diff:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

y envíe eso. El gráfico muestra entonces el incremento, no el repositorio entero —
la cifra que quien revisa de verdad quiere. El mismo truco da a una
publicación su gráfico de «qué cambió desde la última etiqueta».

## 7. Tropiezos

- **La entrada tiene que tener la forma de tokei** — un objeto `lenguaje → {code, comments, blanks}`. Cualquier otra cosa es un 400 con la forma esperada en el mensaje.
- **Los lenguajes vacíos se descartan** — un lenguaje con cero código, cero comentarios y cero líneas en blanco no recibe columna.
- **Las cuentas son líneas, no bytes** — el `code` de tokei es el número de líneas de código; el gráfico no dice nada del tamaño del archivo.
- **`t=` elige los colores, no la forma** — el gráfico es siempre una columna apilada; si quiere otra forma, use el endpoint normal `type=bar`.
