---
x-title: 'Diagrama de arquitectura — las celdas se colocan, las líneas las traza el motor'
x-desc: 'Diagrama de arquitectura de x-cmd/draw (`/draw/archmap`). Nodos en una cuadrícula, aristas trazadas por el motor, grupos con frontera. Parámetros: `n=` nodo (`id;type;label[;sub][;pos]`), `e=` arista (`from;to[;label][;variant]`), `b=` frontera (`label;id id`), `t=` estilo (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagrama de arquitectura'
x-keywords: 'diagrama de arquitectura, architecture diagram, draw, svg, topología, diseño de sistemas, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagrama de arquitectura'
      inLanguage: 'es'
      about: 'x-cmd/draw 01-archmap'
---

# Diagrama de arquitectura — las celdas se colocan, las líneas las traza el motor

Se da nombre a las cajas y se dice cuál apunta a cuál. El motor mide las cajas,
las acomoda en la cuadrícula indicada, traza las líneas alrededor y dibuja los
grupos con frontera. Nada se coloca a mano.

## Ejemplos (lo que se ve es lo que entrega la URL; un clic abre la página interactiva)

### Una aplicación web de tres capas

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

La caja `Data Layer` es una **frontera**: los dos nodos nombrados en ella quedan
encerrados juntos, y se ve qué capa es de quién.

### El mismo diagrama en los otros dos estilos

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` quita los rellenos y deja el dibujo a línea — el que sobrevive a una
fotocopia. `soft` (abajo) es la versión en tonos suaves:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Una topología de Kubernetes con una frontera de espacio de nombres

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `n=` | un nodo: `id;type;label[;sublabel][;position]` — uno por nodo | — |
| `e=` | una arista: `from;to[;label][;variant]` | — |
| `b=` | una frontera: `label;id id …` | — |
| `t=` | estilo: `base`, `mono` (dibujo a línea) o `soft` (tonos suaves) | `base` |
| `grid=` | fuerza la cuadrícula a 1–12 columnas | automático |
| `title=` | título del diagrama | — |
| `w=` / `h=` | ancho mínimo / alto mínimo | tamaño natural |
| `v=` | fija la respuesta en una versión | la última |

## 2. Una cara más nueva: `/draw/arch2`

El mismo modelo de URL (`n=` / `e=` / `b=`), otra cara: los tipos de nodo
reciben color, cada nodo lleva una insignia de tipo y el diagrama termina con
una leyenda:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` no cambia y sigue en su sitio; `/draw/arch2` es el que se toma
cuando el diagrama va a verse. En v2 los marcos de frontera tienen color — se
elige con un tercer campo opcional (`b=AWS Region;cdn lb api;9`), o draw escoge
un color que los tipos de nodo no usan. Las aristas que tienen que rodear una
caja se quedan dentro del marco al que pertenecen.

## 3. La línea del nodo

```
n=id;type;label[;sublabel][;position]
```

- **id** — el nombre que se usa en `e=` y `b=`. Letras, dígitos, punto, guion, guion bajo; no puede empezar por un dígito ni por un signo de puntuación.
- **type** — qué es la caja; decide el color y el icono:

| tipo | es |
|---|---|
| `fe` | interfaz — navegador, aplicación, pantalla |
| `be` | servidor — servicio, proceso, API |
| `db` | base de datos — Postgres, Redis, un almacén |
| `cloud` | nube o servicio gestionado |
| `ext` | sistema externo — un tercero |
| `sec` | seguridad — autenticación, puerta de enlace, WAF |
| `bus` | bus — cola, tema, flujo |
| `svc` | servicio genérico |

- **label** — el texto de la caja.
- **sublabel** — la segunda línea, más pequeña, opcional.
- **position** — dónde va la caja, opcional. Una celda `r0c1` (fila 0, columna 1) o `r0c1w2` para abarcar dos columnas; o píxeles `p40,80` o `p40,80,120x48` para una caja exacta.

Sin posición, el motor acomoda las cajas solo, en el orden indicado
(`/draw/arch2` lo hace mejor: dispone el grafo en capas — ordenadas por
dependencia, pocos cruces — véase
[URL de diagramas](../../1-overview/06-diagram-urls/en.md)).

## 4. La línea de la arista

```
e=from;to[;label][;variant]
```

- **from** / **to** — ids de nodo. Los dos tienen que existir.
- **label** — texto sobre la línea.
- **variant** — `main` para la línea del flujo principal, `dash` para una secundaria.

## 5. La línea de la frontera

```
b=label;id id …
```

Todo lo nombrado después del punto y coma queda encerrado junto bajo ese
nombre. Una frontera sin miembros es un 400.

## 6. Tropiezos

- **Una arista solo puede apuntar a un nodo que existe** — un id mal escrito es un 400, no una línea que desaparece en silencio.
- **Un `n=` por nodo.** Los ids repetidos son un 400; cada caja necesita su propio id.
- **Una frontera enumera miembros por id**, separados por espacios — no crea los nodos.
- **Las posiciones son celdas, no píxeles**, salvo que se escriba la forma `p`. Un nodo sin posición lo acomoda el motor.
- **`grid=` fija el número de columnas** (1–12) de los nodos acomodados; los nodos con una celda explícita conservan su sitio.
