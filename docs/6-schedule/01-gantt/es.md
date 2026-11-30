---
x-title: Diagrama de Gantt — un calendario en unos pocos renglones
x-desc: 'Diagrama de Gantt de x-cmd/draw (`/draw/gantt`). El calendario se escribe como texto: secciones, tareas, duraciones, dependencias. Parámetros: fuente `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: diagrama de Gantt
x-keywords: 'diagrama de Gantt, calendario de proyecto, draw, svg, plan de sprint, hito'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de Gantt de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 01-gantt'
---

# Diagrama de Gantt — un calendario en unos pocos renglones

El calendario se escribe como texto: secciones, tareas, duraciones y dependencias. El motor lo convierte en un diagrama.

## Ejemplos (lo que ves es lo que da la URL; pulsa para abrir explore)

### Un plan de sprint

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Plan de sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` está hecho, `Build` está activo y empieza en el momento en que acaba `a1`, `Ship` es un hito y `Regression` es la ruta crítica.

### Un plan de lanzamiento en dos secciones

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Plan de lanzamiento](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parámetros

| parámetro | significado | predeterminado |
| --- | --- | --- |
| `m=` | la fuente del Gantt | — |
| `scale=` | eje de tiempo: `day`, `week` o `month` | automático |
| `t=` | piel (familia de color) | — |
| `title=` | título del diagrama | — |
| `w=` / `h=` | ancho / alto mínimos | tamaño natural |
| `v=` | congelar la respuesta en una versión | la última |

## 2. El formato de la fuente

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — solo se entiende `YYYY-MM-DD`. Declarar otro formato se ignora; las fechas mismas tienen que seguir siendo `YYYY-MM-DD`.
- **`section <name>`** — una banda de tareas en el diagrama.
- **Una línea de tarea** — `Name :status, id, start, duration`. Todo lo que va tras los dos puntos es opcional, salvo la tarea misma.

| parte | significado |
| --- | --- |
| estado | `done`, `active`, `crit` (o `critical`), `milestone` |
| identificador | el nombre con el que otras tareas dependen de ella |
| inicio | una fecha (`2026-11-01`), o `after <id>` para empezar cuando esa tarea acaba |
| duración | `3d`, `2w`, `8h` — o una fecha de fin |

El orden de las marcas y del identificador es flexible, y también puedes añadir un porcentaje de avance en cualquier sitio tras los dos puntos:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Trampas

- **La fuente va en `m=` con codificación URL** — los saltos de línea pasan a `%0A` y los espacios a `%20`; un `&` o una `,` crudos en el nombre de la tarea rompen el análisis.
- **Los identificadores de tarea tienen que ser únicos** — `after <id>` apunta a una tarea definida antes.
- **Un `milestone` tiene longitud cero** — escribe `0d`.
- **Solo se analizan fechas `YYYY-MM-DD`** — cualquier otra cosa es un 400, no una suposición.
- **De una tarea sin identificador no se puede depender** — se dibuja igual, solo que no tiene nombre al que apuntar.

## 4. Relacionado

El mismo motor dibuja una fuente Mermaid `gantt` entregada a [el extremo del diagrama de flujo](../../5-architecture/03-mermaid).
