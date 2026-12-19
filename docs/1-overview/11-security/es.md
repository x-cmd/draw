---
x-title: 'Dónde están las defensas — datos, URLs y peticiones salientes'
x-desc: 'draw mete todo el gráfico en la URL, así que la URL es el contenido. Por eso las defensas no van de «bloquear ataques» en abstracto, sino de tres puntos: dónde se insertan cadenas en el HTML, dónde llega una URL a la navegación y dónde descargamos algo en nombre del usuario. Esta página recoge el trabajo ya hecho y lo convierte en una lista de comprobación para cada nueva salida.'
x-sidebar: 'Dónde están las defensas'
x-keywords: 'seguridad, defensa, xss, ssrf, escapado, codificación, csp, referrer, privacidad, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Dónde están las defensas — datos, URLs y peticiones salientes'
      inLanguage: 'es'
      about: 'Dónde concentra x-cmd/draw su esfuerzo de seguridad: inserción en HTML, URLs que llegan a la navegación y peticiones salientes en nombre del usuario'
---

# Dónde están las defensas — datos, URLs y peticiones salientes

---

## 0. Lo único que hay que recordar: **la URL son los datos**

Un enlace de draw lleva **todo el gráfico** (`?d=<the full chart JSON>` / `?tpl=<template>&d=<your change>`)
⇒ **el enlace es el contenido** ⇒ y eso tiene consecuencias:

| Consecuencia | Qué hacemos |
|---|---|
| Enviar el enlace es enviar el contenido | Todo lo que sale va **codificado con porcentaje** (hub#239); la forma legible se queda en el editor, para las personas |
| Un script de terceros en la página puede leer el gráfico entero | **Ningún script de terceros en páginas cuya URL lleve datos** (los anuncios cuentan ⇒ sin anuncios en las páginas del editor) |
| Un enlace que acaba en un registro o en analítica es contenido en el sistema de otro | La telemetría y los registros de errores guardan **la ruta y la categoría, nunca la query** |

Todo lo que sigue parte de ese único hecho.

## 1. Dónde se insertan cadenas en el HTML

Las páginas se ensamblan concatenando cadenas (`views/*.html` tiene los huecos y la parte en TypeScript los rellena)
⇒ **un hueco sin escapar es una inyección**.

**La regla: todo lo que nos da el usuario pasa por `esc()` antes de tocar el HTML.**

- Una sola función de escapado segura tanto en texto como en atributos: `&` `<` `>` `"` `'`
- Los atributos van siempre entre comillas dobles, así que no se pueden cerrar
- «Proporcionado por el usuario» incluye: títulos, subtítulos, nombres de series, nombres de categorías, valores, comandos de terminal, texto de anotaciones, nombres de leyendas — **cualquier cosa que pueda llegar en una URL**

**Los agujeros con los que ya tropezamos** (todos documentados en [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- La página de terminal insertaba la query cruda en `value="…"` ⇒ una sola `"` cerraba el atributo y añadía un manejador de eventos
- La página de anotaciones pegaba un bloque JSON dentro de un `<div>` ⇒ JSON **no** escapa `<` ni `/` ⇒ `</div><script>` cerraba el div
- En el editor de gráficos, los **nombres de series / nombres de categorías / valores** entraban en `innerHTML` sin escapar
- En la tarjeta de Gantt se escapaban todos los campos de la función menos `start` y `end`

⇒ **La lección**: cuando el escapado depende del punto de llamada, el siguiente hueco que añades es el que se te olvida
⇒ por tanto, **añadir un hueco es una revisión de seguridad** (la lista está en la sección 8).

## 2. Dónde llega una URL a la navegación

Una dirección dada por el usuario acaba en `href` / `src` / `location` / `window.open`
⇒ **la regla: solo se permiten `http:` y `https:`.**

- Se rechazan `javascript:` / `data:` / `vbscript:`
  (`new URL('javascript:alert(1)')` los *acepta* ⇒ no comprobarlo es no defender nada)
- Se comprueba una vez en el servidor y otra más en el navegador antes de llegar a un `href` ⇒ defensa en profundidad

**Y la cuestión de fondo**: cualquier script de terceros en la página puede leer `location.href` — la URL completa
⇒ **ningún script de terceros en páginas cuya URL lleve datos** (mucho más sólido que cualquier política de `Referer`).

## 3. Dónde descargamos algo en nombre del usuario

Algunos endpoints descargan un archivo para el usuario (`?src=<a link to a file>`) ⇒ esa es **una petición que hacemos en su nombre**
⇒ **la regla: lista blanca de protocolos + comprobación de rangos de direcciones + nueva comprobación en cada salto + tiempo límite + tope de tamaño.**

| Barrera | Cómo |
|---|---|
| Protocolo | Solo `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` ni siquiera llegan ahí |
| Dirección | Se evalúa **por rango de direcciones**, no por prefijo de cadena ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10` e IPv6 mapeadas desde IPv4 |
| Redirecciones | **No se siguen automáticamente** ⇒ las seguimos nosotros ⇒ **cada salto se vuelve a comprobar** ⇒ una URL pública que haga 302 hacia `169.254.169.254` sigue siendo rechazada |
| Tiempo | Un tiempo límite (timeout) ⇒ un origen lento no puede dejar colgada la página |
| Tamaño | El cuerpo descargado tiene tope ⇒ 1MB |

Esa implementación vive en la **biblioteca**, de modo que el Worker del sitio y la capa HTTP propia de la biblioteca comparten **una sola** copia.

## 4. Barreras de tamaño y forma

Renderizar es el trabajo costoso ⇒ tiene sus propias barreras:

| Barrera | Ejemplo |
|---|---|
| Longitud de parámetros | `?d=` 16000 caracteres · `?m=` (mermaid) 6000 · QR 1000 · especificación descargada 1MB · cuerpo de petición 64KB |
| Tamaño del lienzo | Acotado a 200–1600 × 140–1200 ⇒ no se puede usar como amplificador |
| Tiempo | Las peticiones salientes tienen tiempo límite |

## 5. Caché

Un fallo de caché equivale a **enseñarle el gráfico de una persona a otra**, así que:

- **La clave de caché contiene toda la query** ⇒ dos `?d=` distintos nunca se mezclan
- **Direccionamiento por contenido más verificación de integridad** ⇒ si un archivo guardado se altera, deja de coincidir con su huella ⇒ rechazado
- **La caché negativa está desactivada explícitamente** ⇒ no se puede «calentar» un hash inválido ni dejar congelado un pico pasajero de límite de tasa
- **Las respuestas autenticadas nunca entran en una caché pública** ⇒ `no-store` + `Vary: Authorization`

## 6. Autenticación y privacidad

| | Qué hacemos |
|---|---|
| Autenticación | **Delegada por completo en hub** ⇒ sin comparación local de contraseñas, sin secretos incrustados en el código |
| Cookies | **Ninguna** ⇒ sin fijación de sesión, sin necesidad de token CSRF |
| Telemetría | Solo la **categoría** (página/renderizado/PNG/tipo de gráfico) y el código de estado ⇒ sin query, sin IP, sin user agent, sin cookie |
| Registros de errores | La traza va al registro del servidor; el cliente solo recibe `internal error (ref <rid>)` ⇒ ni trazas ni rutas internas ⇒ y **la query no se registra** |
| Terceros | Sin scripts de terceros en páginas con datos; el `Referer` del script de anuncios es `no-referrer` ⇒ ni siquiera se envía la ruta |

## 7. Cabeceras de respuesta (lo que haría falta antes de poner una CSP)

**Hoy el sitio no tiene CSP / `nosniff` / `X-Frame-Options`** — no por olvido, sino porque una CSP **todavía no es viable**:

1. El editor de gráficos tiene **5 llamadas a `new Function`** (ejecutan **el código fuente estático de funciones de la propia biblioteca** entregado por el servidor, no datos del usuario).
   ⇒ **En el momento en que un parámetro de la URL alcance esa isla de datos, se convierte en RCE en el cliente** ⇒ primero hay que pasarlas a `import` directo.
2. **Dos bloques `<script>` en línea** (una IIFE fija y el código de una función compilada) ⇒ moverlos a un archivo externo o usar nonce/hash.
3. Los scripts de terceros (Scalar desde CDN y el script de estadísticas) necesitan **SRI**.

⇒ La buena noticia: **no hay manejadores de eventos en atributos HTML** en ninguna parte ⇒ `script-src` no necesita `unsafe-inline` por ese motivo.

⇒ Orden: ① eliminar las llamadas a `new Function` ② externalizar los scripts en línea ③ activar la CSP ④ añadir `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Seis preguntas antes de abrir una nueva salida

Esta es la parte de la página pensada para usarse en el día a día.

1. **¿Este valor viene del usuario?** ⇒ ¿se escapa antes de llegar al HTML? ¿se comprueba el esquema antes de llegar a `href`/`src`?
2. **¿La URL de esta página lleva datos?** ⇒ si los lleva, **cero scripts de terceros** (anuncios incluidos).
3. **¿Esta dirección viene del usuario?** ⇒ ¿la vamos a descargar en su nombre? ⇒ ¿se comprueban protocolo, rango de direcciones y cada salto?
4. **¿Este valor tiene tope?** ⇒ longitud, cantidad, profundidad, tiempo límite.
5. **¿Esta respuesta se va a guardar en caché?** ⇒ ¿la clave de caché recoge esa diferencia? ⇒ si lleva datos, no puede entrar en una caché pública.
6. **¿Acabará en un registro o en analítica?** ⇒ si lleva query, estás escribiendo el contenido del usuario en el sistema de otro ⇒ no lo hagas.

⇒ Ante la duda, abre la lista de comprobación en [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ ¿Encontraste un hueco? Regístralo en un issue (con **reproducción** y **medición**) ⇒ corrígelo en la **capa compartida**
(una vez arreglado en la biblioteca, se benefician tanto el sitio como la CLI).

---

Véase también: [URLs legibles](10-readable-urls/en.md) · [Plantillas de gráficos y sustitución de parámetros](09-chart-templates/en.md) · [Despliégalo tú mismo](05-self-hosting/en.md)
