---
x-title: 'La era del código con IA — una persona, el cuadro entero'
x-desc: 'Escaparate de x-cmd/draw: lo que necesita quien construye en solitario o un equipo pequeño para no soltar el proyecto entero mientras el código llega deprisa. La composición del código de un repositorio y de un diff, la arquitectura, los archivos que tocó un cambio, la forma del trabajo — cada uno es una URL que puedes pegar.'
x-sidebar: código con IA
x-keywords: 'código con IA, quien construye en solitario, vista del proyecto, composición del código, tokei, diagrama de arquitectura, escaparate draw, vista macro'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'escaparate draw de la era del código con IA'
      inLanguage: 'es'
      about: 'x-cmd/draw 11-ai-coding-era'
---

# La era del código con IA — una persona, el cuadro entero

El código llega deprisa. Un agente lo escribe, tú lo revisas, sale. Lo que se pierde es la vista *macro*: ayer escribiste trescientas líneas y ya no tienes la forma del proyecto en la cabeza — y nadie más la sostiene.

Ser a la vez arquitecto, responsable de producto y responsable del proyecto significa que necesitas que te devuelvan el cuadro. Para eso están los gráficos: no el código, la forma del código.

Cada imagen de abajo es un proyecto real — el propio draw — y cada una es una URL que puedes pegar en un issue, en una nota de versión o en un README.

## El proyecto, de un vistazo

### De qué está hecho

La composición de todo el repositorio: código, comentarios y líneas en blanco por lenguaje, con el número de archivos como una línea en su propio eje (archivos y líneas no son la misma medida — un solo eje mentiría).

```text
https://x-cmd.com/draw/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition&w=760
```

[![Composición del código](https://x-cmd.com/draw/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition&w=760)](https://x-cmd.com/draw/explore/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition)

### Archivos frente a líneas

Los mismos datos desplegados: cuántos **archivos** ocupa un lenguaje frente a cuántas **líneas**. Un lenguaje con muchas líneas en pocos archivos es otra cosa que uno al revés — y eso solo se ve cuando los dos números se sientan lado a lado.

```text
https://x-cmd.com/draw/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines&w=760
```

[![Archivos frente a líneas](https://x-cmd.com/draw/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines&w=760)](https://x-cmd.com/draw/explore/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines)

## La forma del código

### Arquitectura

Dónde están las partes y quién llama a quién. Este es el cuadro que te dice si el agente puso lo nuevo en la capa correcta:

```text
https://x-cmd.com/draw/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760
```

[![Arquitectura](https://x-cmd.com/draw/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760)](https://x-cmd.com/draw/explore/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760)

### Las carpetas que importan

El árbol de módulos como mapa mental — el segundo nivel del cuadro, el que te dice dónde pertenece un archivo nuevo:

```text
https://x-cmd.com/draw/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives&w=560
```

[![Las carpetas que importan](https://x-cmd.com/draw/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives)

## Un cambio, comprobado

### Lo que escribió el agente

La composición de los archivos que tocó un cambio — el incremento, no el repositorio entero. Este es el cuadro que responde si volvió a escribir trescientas líneas de comentarios.

```text
https://x-cmd.com/draw/tokei?langs=TypeScript%3A1820%3A420%3A160%3A9%2CTypeScript%20tests%3A240%3A60%3A40%3A2&title=What%20the%20last%20PR%20touched&w=560
```

### Los archivos que tocó

```text
https://x-cmd.com/draw/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched&w=560
```

[![Archivos que tocó el último PR](https://x-cmd.com/draw/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched)

## Hacia dónde va el proyecto

### El plan

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Plan del sprint](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

### Dónde se sienta un cambio en la vida del issue

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life&w=560
```

[![Vida del issue](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life&w=560)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life)

## Qué gráfico responde a qué pregunta

| la pregunta | el gráfico |
| --- | --- |
| ¿De qué está hecho este proyecto? | composición del código — `tokei` |
| ¿Cuántos archivos frente a cuántas líneas? | archivos frente a líneas — `tokei?layout=files` |
| ¿Qué tocó este cambio? | la composición del diff — `tokei` |
| ¿Dónde vive el código? | el árbol de módulos — `mindmap` |
| ¿Cómo encajan las partes? | la arquitectura — `arch2` |
| ¿Qué pasa cuando llega una petición? | la secuencia — `seq` |
| ¿Qué hace el sistema para quién? | los casos de uso — `uc` |
| ¿Dónde está este cambio en el plan? | el gantt — `gantt2` |
| ¿En qué estado está este issue? | el ciclo de vida — `lifecycle` |
| ¿Cómo se comparan los números? | la mariposa — `butterfly` |

Cada uno es una URL. Pégala en el issue y el cuadro está ahí para quien lo lea después — incluido el agente que retoma el trabajo.
