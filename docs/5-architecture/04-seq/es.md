---
x-title: Diagrama de secuencia — quién habla con quién, y en qué orden
x-desc: 'Diagrama de secuencia de x-cmd/draw (`/draw/seq`). Participantes arriba, un mensaje por línea, el tiempo baja — el orden de los parámetros `e=` es el orden de los mensajes. Parámetros: `n=` participante, `e=` mensaje (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: diagrama de secuencia
x-keywords: diagrama de secuencia, draw, svg, uml, interacción, línea de vida
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de secuencia de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 04-seq'
---

# Diagrama de secuencia — quién habla con quién, y en qué orden

Un diagrama de secuencia de verdad: los participantes se sientan arriba, cada
mensaje cae en una línea, el tiempo corre hacia abajo. **El orden de los
parámetros `e=` en la URL es el orden de los mensajes** — escríbalos tal como
ocurren.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Una petición](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `n=` | un participante: `id;type;label[;sub][;pos]` — uno por participante | — |
| `e=` | un mensaje: `from;to[;label][;dash]` — repita en el orden en que ocurren | — |
| `f=` | una rama: `kind;guard;start;end` — índices de mensaje, ambos extremos incluidos | — |
| `title=` | título del diagrama | — |
| `w=` / `h=` | tamaño del lienzo | tamaño natural |
| `v=` | congelar la respuesta en una versión | la última |

Los tipos de participante son los mismos que en el resto — `fe` (su
aplicación), `be` (un servicio), `db` (un almacén), `cloud`, `ext`, `sec`,
`bus`, `svc` — y colorean la caja del encabezado.

## 2. Cómo se dibuja

- **Los participantes** van en una fila; `pos` (`r0c0`, `r0c1`, …) dice qué columna.
- **Las líneas de vida** bajan desde la caja de cada participante.
- **Un mensaje** es una flecha de una línea de vida a la otra, en su propia línea.
- **Un retorno** es la misma flecha en trazo discontinuo — escriba `dash` como último campo: `e=worker;app;200 with metadata;dash`.
- **Las barras de activación** — la barra fina sobre una línea de vida — marcan el tramo en que ese participante está ocupado: va desde el mensaje que recibió hasta el siguiente que envía.

## 3. Fragmentos — alt / else / opt / loop

Una rama es una caja alrededor de los mensajes que cubre.
`f=kind;guard;start;end` dice cuáles: **los índices de mensaje son el orden de
los parámetros `e=`**, contados desde cero.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** con un **`else`** a continuación comparten una caja, con un divisor discontinuo entre las dos ramas — la forma UML de decir «ocurre una de estas».
- **`opt`** (opcional), **`loop`**, **`par`** y **`break`** son cajas simples.
- El tipo es el primer campo, así que la etiqueta del recuadro se lee `alt [ok]`.

## 4. Tropiezos

- **El orden de la URL es el orden temporal.** El motor no ordena; dibuja el mensaje 1 en la primera línea y el mensaje 2 en la segunda.
- **Un `+` en una etiqueta debe ir codificado** (`%2B`) — en una query un `+` desnudo significa un espacio.
- **Un mensaje a un participante desconocido es un 400**, no una flecha omitida.
- **Un participante necesita un `pos`** (`r0c0`, `r0c1`, …) o cae encima de otro.
- **Los índices de un fragmento deben existir** — `f=alt;ok;0;9` con tres mensajes es un 400, no una caja recortada en silencio.
