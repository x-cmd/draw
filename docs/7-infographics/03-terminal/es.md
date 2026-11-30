---
x-title: Terminal — una sesión de línea de órdenes, dibujada como ventana de macOS
x-desc: 'Terminal de x-cmd/draw (`/draw/tty`): una línea de órdenes y su salida, dibujadas como una ventana al estilo Apple (semáforos y barra de título), con las secuencias ANSI devueltas a colores. Parámetros: `cmd=` (un mini shell integrado la ejecuta de verdad), `out=` (salida ANSI en bruto), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminal
x-keywords: captura de terminal, tty, ANSI, draw, svg, imagen de README, línea de órdenes, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminal de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 03-terminal'
---

# Terminal — una sesión de línea de órdenes, dibujada como ventana de macOS

El viejo problema de pegar una «captura de terminal» en un README: los mapas
de bits envejecen, hay que volver a disparar en cada cambio de tema y nada se
puede editar. `/draw/tty` **dibuja una sesión de línea de órdenes como SVG**:
una ventana redondeada con las luces roja, amarilla y verde y una barra de
título, debajo una línea de órdenes (con el indicador `$` y un cursor), luego
la salida — y las **secuencias ANSI de la salida vuelven a ser colores**
(negrita, tenue, 256 colores y color real, todos reconocidos).

Dé `out=` y su salida se usa tal cual; omítalo y un **mini shell integrado
ejecuta de verdad la orden**: `help` para el uso, `echo` para el eco, `clear`
para limpiar (en una imagen estática eso es una línea de comentario) y
`draw <kind> --labels A,B --values 1,2` para graficar datos como arte Unicode.
Las órdenes desconocidas reciben la regla de siempre: `command not found: xxx`
— y también es una imagen perfectamente válida.

## Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `cmd=` | la línea de órdenes (la línea de la ventana) | — |
| `out=` | la salida (puede llevar secuencias ANSI); si se da, se omite el mini shell | el mini shell ejecuta `cmd=` |
| `cols=` | ancho de la ventana en columnas de caracteres (20–200) | 72 |
| `rows=` | alto de la ventana en líneas (1–200; el sobrante se corta) | 24 |
| `title=` | texto de la barra de título | la orden misma |
| `theme=` | `dark` / `light` | dark |

## Ejemplos

### Un gráfico dentro del shell

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminal · gráfico en un shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

El mini shell conoce seis tipos de gráfico — `bar hbar pie line area gauge` —
así que la misma imagen cambia cuando cambian `--labels`/`--values`.

### El mini shell, describiéndose

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Ventana de terminal · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Su propia salida, ANSI y barra de título

Con `out=` pasa la salida en bruto (codifíquela en la URL: salto de línea
`%0A`, ESC `%1B`) y las secuencias ANSI vuelven como colores — la forma
correcta de pegar registros de CI y ejecuciones de pruebas:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminal · salida de CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` cambia la barra de título (si falta, se usa la orden); `rows=12`
encoge la ventana a doce líneas.

## Límites

- **El mini shell solo hace unas pocas cosas**: `help` / `echo` / `clear` /
  `draw …`. Para una salida real, pase la impresión real de la orden con
  `out=`.
- **`rows=` trunca.** El sobrante se corta por abajo — para una captura
  completa suba `rows=` o recorte la salida.
- **Los caracteres anchos de Asia oriental cuentan como dos columnas**, y las
  líneas se parten en un espacio cuando se puede (si no, corte duro) — la
  salida CJK queda alineada.
- **`out=` tiene que ir codificado.** `%` mismo es `%25`, el salto de línea
  `%0A`, ESC `%1B`; los caracteres de control en bruto no sobreviven a una URL.

## En qué se aparta de los otros tipos

Cualquier otro tipo dibuja **datos**; el terminal dibuja una **sesión** — no
un gráfico estadístico, sino la prueba de una orden. Su compañera es la página
interactiva [/draw/explore/tty](https://x-cmd.com/draw/explore/tty): la ventana
a la izquierda, la orden y la salida editables a la derecha, y la URL de la
imagen para copiar cuando ya se ve bien.

Más en la galería: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
