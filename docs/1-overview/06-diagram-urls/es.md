---
x-title: URL de diagramas — una gramática, ocho tipos
x-desc: 'Cómo escribir la URL de un diagrama draw: `n=` nodo (`id;type;label[;sub][;pos]`), `e=` arista (`from;to[;label][;variant]`), `b=` grupo (`label;id id`). Una gramática para archmap, arch2, seq, uc, dataflow, lifecycle, erd y class — más la tabla de tipos de nodo de cada tipo.'
x-sidebar: URL de diagramas
x-keywords: url de diagrama, diagrama de arquitectura, diagrama de secuencia, caso de uso, ERD, diagrama de clases, ciclo de vida, flujo de datos, sintaxis de nodos, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL de diagramas draw — una gramática, ocho tipos'
      inLanguage: 'es'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URL de diagramas — una gramática, ocho tipos

Los gráficos de datos toman parámetros planos (`labels=`, `values=`, `series=`).
Los diagramas toman una **tabla de propiedades**: cada nodo, cada arista y cada
grupo es una línea de `id;type;label` separada por punto y coma.

El sentido de esta página: **esto se aprende una sola vez.** Los diagramas de
arquitectura, de secuencia, de casos de uso, el flujo de datos, el ciclo de vida,
el ERD y los diagramas de clases leen los mismos tres parámetros, en el mismo
orden, con los mismos separadores. Solo cambia el *vocabulario* — qué nombres
de tipo acepta cada clase de diagrama.

## 1. Las tres líneas

```text
n=id;type;label[;sub][;pos]     one node     (repeat it)
e=from;to[;label][;variant]      one edge     (repeat it)
b=label;id id …                  one group    (repeat it)
```

### n= — un nodo

| campo | obligatorio | qué es |
|---|---|---|
| `id` | sí | el nombre que usas en `e=` y `b=`. Letras, dígitos, punto, guion, guion bajo; no puede empezar por un signo de puntuación |
| `type` | sí | qué *es* el nodo — decide el color, la insignia y la forma. Cada tipo tiene su vocabulario (§3) |
| `label` | sí | el texto sobre el nodo |
| `sub` | no | una segunda línea más pequeña. `%0A` dentro de ella añade más líneas — así una tabla ERD lista sus campos |
| `pos` | no | dónde va. Una celda `r0c1`, un tramo `r0c1w2`, o píxeles `p40,80[,120x48]`. Si lo omites, el motor dispone el grafo en capas (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
posición = fila 1, columna 0, dos columnas de ancho.

Los puntos y coma finales se ignoran — `n=api;be;API Gateway;;` es el mismo nodo.

### e= — una arista

```text
e=from;to[;label][;variant]
```

`from` y `to` son ids de nodo; ambos deben existir, o es un 400. `label` es el
texto sobre la línea. `variant` decide cómo se dibuja la línea:

| tipo | variant | qué dibuja |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | la línea que lleva el flujo principal (más oscura, más gruesa) |
| los mismos | `dash` | una línea secundaria (discontinua) |
| seq | `dash` | una respuesta — el último campo de la línea del mensaje |
| uc | — | una etiqueta `<<include>>` / `<<extend>>` dibuja la línea discontinua |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — un grupo

```text
b=label;id id …
```

Todo lo nombrado después del punto y coma se encuadra junto bajo esa etiqueta:
un límite de sistema en un diagrama de arquitectura, un carril en un diagrama
de secuencia, la caja del sistema en un diagrama de casos de uso. Los ids ya
deben existir — un grupo nunca crea nodos. Escribe `b=` más de una vez para
dibujar más de un grupo.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Un **tercer campo** opcional elige el color del marco — un número de paleta 1–10
(`b=AWS Region;cdn lb api;9`). Si lo omites, draw elige un color que los tipos
de nodo del diagrama no usan, así el marco nunca se confunde con las cajas que rodea.

## 2. Posiciones

| forma | significado |
|---|---|
| `r0c1` | fila 0, columna 1 |
| `r0c1w2` | fila 0, columna 1, dos columnas de ancho |
| `r1c0h2` | fila 1, columna 0, dos filas de alto |
| `p40,80` | 40 píxeles desde la izquierda, 80 desde arriba |
| `p40,80,120x48` | lo mismo, con una caja exacta de 120×48 |

Las celdas se cuentan desde cero. Dos nodos en la misma celda son un 400.

**Si omites la posición**, el motor coloca los nodos solo — en las vistas de
arquitectura, ciclo de vida, flujo de datos y clases eso significa un **diseño
en capas**: ordenados por dependencia (orígenes primero, sumideros al final),
ordenados dentro de la capa para que las aristas no se crucen, y alineados con
sus vecinos. Los grupos (`b=`) se vuelven cajas prietas propias — los nodos
ajenos nunca quedan arrastrados dentro. Un diagrama sin ninguna posición sigue
siendo legible:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (el predeterminado) pone las capas lado a lado — una arquitectura se lee de izquierda a derecha.
- `dir=tb` las apila — una máquina de estados se lee de arriba abajo.
- `grid=N` pide la cuadrícula en su lugar: N por fila, en el orden en que los escribiste.
- Si das posición solo a algunos nodos, el resto cae junto a sus vecinos, no en la esquina superior izquierda.

> **Para quien usa la biblioteca**: el paquete `@x-cmd/draw` trae la colocación
> *genérica* (llenar la cuadrícula en el orden de escritura) — los algoritmos
> mejores no se publican con él. La biblioteca deja un punto de montaje: quien
> llama puede enchufar su propio motor (`renderArchCore({ layout })`). En la
> URL no hay parámetro de motor — elegir el motor es asunto de quien llama.

En un **diagrama de secuencia** la posición es la columna en la que está el
participante (`r0c0`, `r0c1`, … — una fila, muchas columnas). En un **diagrama
de casos de uso** la posición es opcional; si la omites, los actores se alinean
a la izquierda y los casos de uso en una columna a la derecha.

## 3. El vocabulario de cada tipo

La misma gramática, otros nombres de tipo. Es lo único que hay que consultar por tipo.

| tipo | ruta | tipos de nodo | cómo se ven |
|---|---|---|---|
| Arquitectura | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caja coloreada + insignia de tipo |
| Arquitectura (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caja lisa |
| Secuencia | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caja de cabecera sobre una línea de vida |
| Caso de uso | `/draw/uc` | `actor` `uc` | figura de palitos / óvalo |
| Flujo de datos | `/draw/dataflow` | `process` `store` `source` `sink` | rectángulo / cilindro / círculo |
| Ciclo de vida | `/draw/lifecycle` | `state` `decision` `terminal` | círculo / rombo / círculo |
| ERD | `/draw/erd` | `table` `view` | caja con lista de campos |
| Clase | `/draw/class` | `class` `iface` `enum` | caja con lista de miembros |

Los ocho tipos de arquitectura:

| tipo | es |
|---|---|
| `fe` | front end — navegador, app, UI |
| `be` | back end — servicio, worker, API |
| `db` | base de datos — Postgres, Redis, un almacén |
| `cloud` | nube o servicio gestionado |
| `sec` | seguridad — auth, gateway, WAF |
| `bus` | bus — cola, topic, stream |
| `svc` | servicio genérico |
| `ext` | sistema externo — un tercero |

Usar un tipo que esa clase de diagrama no conoce es un 400 con la lista de los
que sí conoce — el error dice qué escribir.

## 4. Un ejemplo desarrollado

Un flujo de datos, cuatro nodos, tres aristas, un almacén:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — un origen, sin segunda línea, en la fila 0 columna 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — un proceso con una línea secundaria.
- `e=raw;extract;rows` — una arista con etiqueta. Ambos ids existen, así que se dibuja.
- `store` es un `store`, así que recibe la forma de cilindro; `dash` es un `process`, así que recibe un rectángulo.

La misma gramática con otro vocabulario es un diagrama de casos de uso:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Texto de varias líneas

Un `%0A` dentro del campo `sub` parte la línea. Así una tabla ERD lista sus
campos y una clase lista sus miembros:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

En **ERD** y **class** cada línea se dibuja como una fila: el nombre a la izquierda,
el tipo a la derecha en una cara monoespaciada, y delante una insignia de clave.
La línea se parte en el primer dos puntos *fuera* de los paréntesis, así un método
conserva sus parámetros — `charge(amount: Money): Result` es el miembro
`charge(amount: Money)` de tipo `Result`.

| línea | se lee como |
|---|---|
| `id:int (pk)` | nombre `id`, tipo `int`, clave primaria |
| `user_id:int (fk)` | nombre `user_id`, tipo `int`, clave foránea |
| `slug:text (uk)` | nombre `slug`, tipo `text`, clave única |
| `greet(): void` | nombre `greet()`, tipo `void` |
| `+ id:int` | el `+` es un marcador de visibilidad UML (escribe `%2B` en una URL) |

## 6. Codificación

Los separadores `;` `=` `,` `:` `/` `@` y `-` se quedan como están. Todo lo
demás que tenga significado en una URL debe escaparse:

| carácter | escríbelo como | por qué |
|---|---|---|
| espacio | `%20` | `+` también significa espacio en una cadena de consulta, así que nunca escribas un `+` crudo |
| `+` | `%2B` | un signo más literal |
| `&` | `%26` | separa parámetros |
| `#` | `%23` | empieza el fragmento |
| `<` `>` | `%3C` `%3E` | para `<<include>>` |
| salto de línea | `%0A` | para texto de varias líneas |

## 7. Pruébalo en el navegador

Cada tipo de diagrama tiene una página explore: `/draw/explore/arch2?n=…` (y
lo mismo para `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

La página muestra el diagrama y sus **parámetros como una tabla editable** —
una fila por `n=` / `e=` / `b=`. Cambia un valor y el diagrama se redibuja
mientras escribes; añade una fila para añadir un nodo o una arista; borra una
fila para quitar uno. Si algo está mal, la queja del propio servidor se muestra
al pie de la letra ("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)") mientras el diagrama
conserva la última versión que se dibujó.

**Copy Markdown** / **Copy HTML** te dan entonces la URL que acabas de armar —
el diagrama como enlace, no como la foto de uno.

## 8. Indicadores de renderizado

| parámetro | qué hace |
|---|---|
| `legend=0` | sin leyenda abajo |
| `paper=1` | pone una cuadrícula tenue de cuadrados bajo el diagrama — un diagrama grande tiene una "hoja de papel" sobre la que sentarse |
| `dir=lr\|tb` | la dirección del diseño automático: capas lado a lado (predeterminado) o apiladas |
| `bstyle=tint\|dash\|faint\|glow\|plain` | cómo se dibujan los grupos (`b=`): región tintada (predeterminado, sin borde) / marco discontinuo / trazos más tenues / línea luminosa / solo la etiqueta |
| `title=` | el título del diagrama |
| `w=` / `h=` | ancho / alto mínimos |
| `v=N` | congelar la respuesta en una versión |

**Dónde va el título.** Todo tipo de gráfico — los del núcleo y la capa ECharts
por igual — pone el título **arriba a la izquierda** y reserva la banda de debajo
para que el trazado nunca empiece debajo. En la capa ECharts la posición del
título se puede anular (`title.left` / `title.top`); si lo haces, la banda se
reserva desde donde lo pongas.

## 9. Otros tipos, otras gramáticas

Tres rutas de diagrama no usan la tabla de propiedades, porque tienen un
estándar propio:

| ruta | parámetro | qué acepta |
|---|---|---|
| `/draw/mindmap` | `n=` | una ruta: `n=Root/Child/Grandchild`, una por rama |
| `/draw/mermaid` | `m=` | una fuente de diagrama de flujo Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | una fuente de Gantt Mermaid |

## 10. Trampas

- **Una arista solo puede apuntar a un nodo que existe.** Una errata en un id es un 400, nunca una línea descartada en silencio.
- **Un `n=` por nodo.** Los ids repetidos son un 400.
- **Un grupo enumera ids, no los crea.**
- **Las posiciones son celdas, no píxeles**, salvo que escribas la forma `p`.
- **El vocabulario de tipos es por clase de diagrama.** `process` no es un tipo en un diagrama de arquitectura; `fe` no es un tipo en un diagrama de flujo de datos.
- **Una etiqueta más ancha que el hueco entre dos nodos separa las columnas** — el motor ensancha la columna para que la etiqueta tenga sitio, en vez de caer encima de un nodo.
