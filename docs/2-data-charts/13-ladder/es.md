---
x-title: Escalera y escalera mariposa — dos modelos por fila
x-desc: 'La escalera (type=ladder) y la escalera mariposa (type=butterfly-ladder) de x-cmd/draw: dos modelos por fila, con niveles (S/A/B/C) que agrupan filas seguidas. Los datos pueden vivir en un archivo (src=), así mil filas no revientan la URL.'
x-sidebar: Escalera
x-keywords: escalera, escalera mariposa, nivel, ranking de hardware, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Escalera y escalera mariposa — dos modelos por fila'
      inLanguage: 'es'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Escalera y escalera mariposa — dos modelos por fila

## Dos gráficos

| gráfico | forma | cuándo |
|---|---|---|
| **Escalera** `type=ladder` | un lado, ordenado | el ranking de un fabricante (GPU, CPU) |
| **Escalera mariposa** `type=butterfly-ladder` | las dos alas forman una escalera | dos fabricantes cara a cara (NVIDIA contra AMD/Intel) |

La diferencia con `type=butterfly`: butterfly es un gráfico **general** de dos series (pirámides de población, «encendido frente a apagado» por edad) y los dos lados **comparten un solo juego de etiquetas de fila**. Una escalera necesita **dos modelos por fila** y puede ir **por niveles** — otra semántica y otra manera de leer.

## El modelo de datos: cada lado es una lista de nombre y valor

Los nombres y los valores ya no viven separados (el antiguo `labels=` era un array paralelo, así que una fila solo podía mostrar un nombre):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` son obligatorios en cada elemento, `tier` es opcional
- También hay una forma corta (nombres y valores separados por comas; evita comas dentro de los nombres):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Niveles: una propiedad de la fila

`tier` no forma parte del nombre — las filas del mismo nivel **van juntas**, entre niveles corre una línea separadora y el nombre del nivel (S / A / B / C) se imprime en la columna de la izquierda.

Se lee como «primero el nivel, luego quién es más fuerte dentro».

## El orden es global, pero se parte en dos grupos

Las tarjetas de las dos alas forman **una escalera** — ordenada **en conjunto** por fuerza, no dos rankings aparte:

| `match=` | cómo se ordena | qué se lee |
|---|---|---|
| `rank` (predeterminado) | **del todo desfasada**: una escalera, el más fuerte primero; **cada fila lleva una sola tarjeta**, en su propio lado, el otro lado vacío | una escalera que se recorre de arriba abajo |
| `value` | **emparejada**: cada tarjeta de la derecha se **sube** a la fila cuya tarjeta izquierda es justo más fuerte (`left[n] >= right > left[n+1]`); la derecha conserva su orden | «estas dos andan parejas — ¿cuál es más rápida?» |
| `tier` | **por nivel**: primero se ordena todo en conjunto y luego el ala derecha se sube **bloque a bloque**, de modo que las tarjetas del mismo nivel comparten fila; un bloque ocupa tantas filas como su lado más largo, así que **cualquier ala puede dejar huecos** | «mismo nivel, una junto a la otra — y donde un ala no tiene nada, la fila queda vacía» |

| `ticks=` | qué líneas de escala dibujar (`1000,2000,3000`); si no se dan, se eligen solas | dónde están los números |
| `stripbrand=1` | quitar la marca de los nombres (`GeForce RTX 5090` → `RTX 5090`) — el color ya dice NVIDIA | nombres más cortos |
| `color=` | el color de un lado (o de una sola tarjeta); por defecto lo decide el nombre: **NVIDIA verde, AMD rojo, Intel azul** | colores de marca |

En el modo `rank` las dos alas **comparten una escala**, así que sus longitudes se pueden comparar de un ala a la otra.

## Datos en un archivo: `src=`

Una escalera puede tener mil filas — demasiado para una URL (los navegadores cortan en unos miles de caracteres, los proxies en unos KB). Así que la especificación puede vivir en un archivo JSON y la URL solo lleva el enlace:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Las mismas reglas que el `?src=` de onepage: los enlaces blob de github se convierten a raw solos; se rechazan las direcciones de loopback y las privadas; máximo 1MB.

## Relacionado

- [gráfico mariposa](../11-butterfly/en.md) — el gráfico general de dos series
- [barra horizontal](../03-hbar/en.md) — un ranking de un solo lado
