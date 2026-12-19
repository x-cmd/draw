---
x-title: 'URLs legibles — muéstralas decodificadas, envíalas codificadas'
x-desc: 'Una URL tiene dos formas: la que lee una persona usa los caracteres originales (chino como chino, JSON como JSON); la que recibe una máquina va siempre con codificación porcentual — la cadena de consulta no admite no-ASCII en crudo, y un paréntesis sin escapar dentro de un enlace Markdown se come el enlace. Conclusión: todo lo que se envía va codificado; la forma legible se queda en el editor.'
x-sidebar: 'URLs legibles'
x-keywords: 'url, codificación, percent-encoding, codificación porcentual, legible, urlencode, query string, utf-8, mostrar, enviar'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URLs legibles — muéstralas decodificadas, envíalas codificadas'
      inLanguage: 'es'
      about: 'Por qué una URL puede parecer JSON con caracteres chinos y aun así tiene que viajar con codificación porcentual por la red'
---

# URLs legibles — muéstralas decodificadas, envíalas codificadas

---

## 1. Una URL, dos lectores

Una URL la **lee** una persona y la **envía** una máquina. Cada una necesita algo distinto.

| | qué necesita | por qué |
|---|---|---|
| **leer** (mostrar) | los caracteres originales — chino como chino, `{"title.text":"…"}` como JSON | una persona tiene que poder entender de un vistazo qué muestra el enlace |
| **enviar** (por la red) | codificación porcentual | la cadena de consulta no admite no-ASCII en crudo, y `&`, `=`, `#` se interpretarían como delimitadores |

La buena noticia: **el navegador ya hace ambas cosas** ✓
En la barra de direcciones te muestra la forma decodificada y por la red envía la codificada.
Nunca has tenido que pensar en ello — y un enlace que publiques tampoco debería obligar a nadie a hacerlo.

## 2. Qué se rompe si omites la codificación

Dos límites estrictos, ambos medidos en este servicio:

```
?d={"title.text":"季度营收"}          →  400   (chino sin codificar en la query: rechazado en el borde)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (chino sin codificar)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Ese 400 lo devuelve el borde (edge) con el **cuerpo vacío** — la petición ni siquiera llega al
renderizador. Así que «dejar el UTF-8 tal cual» no es una cuestión de estilo: pasado cierto
punto, el enlace sencillamente no abre.

Los caracteres `{`, `}`, `[`, `]`, `"` en crudo dentro de una ruta no dan problemas, pero esos mismos caracteres en una
**cadena de consulta** un proxy los interpreta como estructura — y algunos clientes (`curl`, entre
ellos) se niegan directamente a enviar una URL con un `[` sin codificar.

### Quién codifica

En el fondo toda la cuestión se reduce a esto: **¿sabe el programa que descarga el enlace
que tiene que codificarlo antes?**

| consumidor | ¿codifica por sí solo? |
|---|---|
| **el navegador** | **sí, siempre** — la barra de direcciones muestra la forma decodificada y la petición lleva la codificada |
| `curl` | no por defecto (bytes en crudo ⇒ el 400 de arriba); `-G --data-urlencode` ⇒ 200 |
| un proxy de imágenes (GitHub Camo) | descarga la imagen **desde el servidor**, así que la URL tiene que llegarle ya codificada |
| un script en cualquier lenguaje | tiene que pedirlo explícitamente (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Un enlace legible no es que «se renderice feo»** — es que **no se puede enviar**.
El navegador lo codifica por ti ✓, pero eso ocurre cuando lo abres **tú** ✓
En el instante en que **le pasas el enlace a otra persona** (en un issue, un README o un chat)
⇒ el trabajo de codificar pasa a ser suyo ✗
⇒ un enlace que publicas tiene que **llevar puesta su propia codificación** ✓

## 3. La regla que seguimos

> **Todo lo que se envía va con codificación porcentual; la forma legible se queda en el editor.**

Esta es la decisión fijada en [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Tres motivos, todos comprobados en la práctica:

1. **El borde rechaza no-ASCII en crudo** — una consulta con caracteres chinos sin codificar devuelve
   400 con el cuerpo vacío ⇒ la petición nunca llega al renderizador ✗
   ⇒ «dejar el UTF-8 tal cual» no es una cuestión estética: el enlace directamente
   no abre ✗
2. **No todos los clientes codifican por ti** — el navegador lo hace siempre ✓; `curl` **no** lo hace
   por defecto ✗; proxies, SDK y ventanas de chat fallan cada uno a su manera
   ⇒ «suele abrir» y «abre siempre» no son lo mismo ✓
3. **Markdown se come el enlace** — un `<`, `(` o `)` sin codificar dentro del destino
   corta el enlace o lo rompe del todo ⇒ GitHub acaba imprimiendo la URL cruda como
   texto literal ⇒ **basura en pantalla**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

En concreto, en draw:

- **Toda URL que generamos lleva codificación porcentual.** Cualquier cliente puede usarla:
  navegador, `curl`, proxy o descargador de imágenes. Las URLs de imágenes en un README tienen que
  ir codificadas, porque el proxy de imágenes las solicita **desde el servidor**.
- **El menú de compartir, los fragmentos Markdown, los enlaces en issues, los README ⇒ la
  forma codificada.** Siempre.
- **La forma legible pasa a ser únicamente lo que muestra el editor** ✓ — ahí es donde una
  persona la lee y la modifica ✓
  ¿Quieres copiarla? Es la última fila del menú de compartir, etiquetada como «Readable link» ✓
  ⇒ nadie la pega por accidente ✓
- **«Una persona quiere entenderlo, quiere cambiarlo» ⇒ al editor**
  (`/draw/explore/echarts`) ✓
  Cambias un número allí ⇒ los parámetros de la barra de direcciones se actualizan solos ✓
  ⇒ estás editando **parámetros**, no una cadena de varios KB ✓

Las dos formas son la misma URL. `readableUrl()` en la biblioteca es toda la
implementación de la forma de *visualización*:

```ts
export function readableUrl(u: string): string {
  // Una secuencia de %XX puede formar un solo carácter UTF-8 ⇒ decodificar toda la secuencia junta
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // Ese & es un literal dentro del parámetro; decodificarlo partiría la query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Sirve **solo para mostrar** ✗ — enviarla es caer exactamente en la trampa del punto 3
anterior ✓

Y al codificar conservamos sin tocar todo lo que no hace falta escapar — comas, dos puntos y comillas son
válidos en una cadena de consulta, así que se quedan tal cual; de lo contrario, un JSON de 11 KB
gastaría 9 KB solo en `%2C` y `%22`:

```
enviado:  ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
mostrado: ?d={"title.text":"季度营收"}
```

## 4. Usar un enlace legible desde la línea de comandos

Si tienes copiada una URL, hay dos maneras de descargarla:

**URL ya codificada (la que generamos nosotros) — úsala directamente:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**La forma legible (chino sin codificar) — deja que la herramienta la codifique:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` no tiene `--data-urlencode`, así que pásale la URL ya codificada — o codifica antes
el valor:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Una trampa que conviene conocer: **`encodeURIComponent` no toca `(` ni `)`**, y un
> `)` suelto dentro de un enlace Markdown cierra el enlace antes de tiempo. Por eso la carga útil los codifica
> (`%28` / `%29`) — si no, `[texto](…MB/s (faster…)` deja de ser un enlace válido.

## 5. Por qué importa

Un enlace es **una frase sobre una imagen**. Si esa frase es un muro de
`%E5%AD%A3%E5%BA%A6`, nadie la lee, nadie la edita, y un agente al que le pides
«corrige el título» tiene que decodificarla primero.

⇒ Por eso «una persona quiere entenderlo y cambiarlo» **se descarga de la
URL** y se delega en el editor ✓
El enlace solo tiene que **abrir en cualquier sitio** ✓ — ese es el trabajo que sabe hacer bien ✓

Y una vez que un enlace **se publica** (en un issue, un README, un chat o un proxy)
⇒ ya no está ahí para que lo lea nadie ✗; pasa a ser algo que tiene que abrir una máquina ⇒
así que sigue las reglas de la máquina ⇒ **codificado, siempre** ✓

La forma legible no ha desaparecido ✓ — simplemente se ha mudado al editor ✓
Ese es el lugar pensado para las personas: cambiar un número, corregir un título, traducir una
frase — todo desde ahí ✓

Véase también: [plantillas de gráficos y sustitución de parámetros](09-chart-templates/en.md).
