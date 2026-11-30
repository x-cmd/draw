---
x-title: Diagrama de Gantt v2 — la misma fuente, otra cara
x-desc: 'Diagrama de Gantt v2 de x-cmd/draw (`/draw/gantt2`). La misma fuente Gantt de Mermaid que `/draw/gantt`, dibujada con el estilo del diagrama de arquitectura: barras coloreadas por estado, una insignia por fila, una leyenda debajo.'
x-sidebar: diagrama de Gantt v2
x-keywords: diagrama de Gantt, 甘特图, draw, svg, plan de proyecto, hito
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de Gantt v2 de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 02-gantt2'
---

# Diagrama de Gantt v2 — la misma fuente, otra cara

`/draw/gantt2` toma **exactamente la misma entrada** que `/draw/gantt` — una fuente Gantt de Mermaid en `m=` — y la dibuja con el estilo del diagrama de arquitectura: barras coloreadas por estado, una insignia en cada fila, una leyenda debajo.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `m=` | la fuente Gantt | — |
| `scale=` | eje de tiempo: `day`, `week` o `month` | automático |
| `t=` | aspecto (familia de color) | — |
| `title=` | título del gráfico | — |
| `w=` / `h=` | tamaño del lienzo | tamaño natural |

## 2. Qué cambia respecto de `/draw/gantt`

La misma fuente, las mismas tareas, las mismas fechas. Lo que cambió:

- **Las barras se colorean por estado** — done, active, critical — en lugar de un gris neutro, para que el estado del plan se lea de un vistazo.
- **Cada fila lleva una insignia** — `D` `A` `C` `M` — la misma insignia que el diagrama de arquitectura pone en un nodo.
- **La leyenda cuenta los estados**, como la leyenda del diagrama de arquitectura cuenta los tipos de nodo.

El `/draw/gantt` antiguo sigue intacto y conserva su propio aspecto.

## 3. Tropiezos

- **La fuente es la misma que la de la dirección antigua** — si allí funcionaba, aquí funciona.
- **Solo se leen fechas `YYYY-MM-DD`** — la misma regla de antes.
- **Un `+` en el nombre de la tarea debe ir codificado** (`%2B`) — en la consulta, un `+` pelado significa un espacio.
