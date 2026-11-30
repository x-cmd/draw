---
x-title: 'Gráficos en un informe HTML — una línea `<script>`'
x-desc: 'La entrada de draw en el navegador: incluya un script y el gráfico se dibuja solo — **sin petición al backend**. Los parámetros son exactamente los de /draw — lo que hay en la URL es el gráfico entero.'
x-sidebar: 'Gráficos en informes'
x-keywords: 'informe html, etiqueta script, renderizado en el cliente, csr, data-draw, incrustar gráfico, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Gráficos en un informe HTML — entrada de draw en el navegador'
      inLanguage: 'es'
      about: 'biblioteca de renderizado en el cliente (CSR) de x-cmd/draw'
---

# Gráficos en un informe HTML

---

Incluya un script y el gráfico se dibuja solo — **sin petición al backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

Eso es todo: abra la página y el gráfico ya está. El informe puede ser un HTML estático — sin servidor y sin esperar a la red.

---

## 1. Dos formas de usarlo

### A. Parámetros en el elemento (lo más simple)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Al cargar, el script recorre `[data-draw]` y dibuja cada uno; **los elementos añadidos después también se dibujan** (útil en informes generados en tiempo de ejecución).

### B. Llamarlo usted (cuando antes hay que hacer algo)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Los parámetros son **exactamente** los de `/draw`

Esto es lo importante: **la URL son los datos**. Lo que hay en la barra de direcciones *es* el gráfico — cópielo en el informe.

| Parámetro | Ejemplo | Significado |
|---|---|---|
| `type` | `type=bar` | tipo de gráfico (véase abajo) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | datos para gráficos simples |
| `series` | `series=App:1,2&series=Web:3,4` | varias series (el nombre va tras los dos puntos) |
| `title` / `unit` | `title=Monthly` | el título y la unidad del gráfico |
| `t` | `t=macaron` | familia de estilo (igual que `?t=`) |
| `scheme` | `scheme=light` | claro/oscuro (predeterminado: seguir al sistema) |
| `w` / `h` | `w=760&h=420` | tamaño del lienzo (los predeterminados salen del tipo) |

⇒ Los mismos parámetros en la barra de direcciones (`/draw?type=bar&…`) y en un elemento (`data-draw="type=bar&…"`) producen **el mismo gráfico**.

Tipos en v1 (la familia de gráficos):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Es interactivo, no una imagen

- **Pasar el cursor** muestra el valor / el nombre / la fila
- **Clic en un elemento de la leyenda** oculta esa serie
- **Pasar el cursor por un elemento de la leyenda** ilumina toda la serie

⇒ un gráfico en un informe que se puede leer y consultar, no una captura.

---

## 4. No ensucia la página

- Las variables de color de la piel viven en `svg.chart` — **no** se filtran a la página
- Sin la insignia «Edit @X-CMD» (esa pertenece a las páginas del propio sitio)
- Estilícelo como quiera: el contenedor es suyo

---

## 5. Alojarlo usted (sin red / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Dibuja bien sin internet.

---

## 6. Compilar el suyo (cuando cambie los renderizadores)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Los renderizadores están en `src/render/` — construyen cadenas, así que no dependen del entorno (un pequeño shim de DOM en el Worker, el DOM real en el navegador).

---

**Véase también**: [parámetros](/draw/docs/1-overview/07-params/) · [formatos de datos](/draw/docs/1-overview/04-data-and-api/)

---

## 7. De dónde cargarlo (CDN)

| CDN | URL | Sirve para |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | todo el mundo |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | todo el mundo |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | respaldo |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / empaquetadores (**el fuente TS**, no el paquete del navegador) |

El navegador quiere el **IIFE del tarball de npm** (`dist/*.iife.js`); JSR sirve el fuente TypeScript, para Deno / Node / empaquetadores.

Tamaño del paquete: el mapa base del globo (GeoJSON, medio megabyte) y los datos del mundo **no** van en el paquete principal — cargue `@x-cmd/draw/globe` cuando dibuje un globo (proyección + mapa base), y `@x-cmd/draw/world` cuando solo necesite «qué país, qué año, cuánto» (unos pocos KB).
