---
x-title: Diagrama de flujo — fuente Mermaid dentro, diagrama fuera
x-desc: 'Diagrama de flujo de x-cmd/draw (`/draw/mermaid`). Sintaxis Mermaid dentro, SVG fuera. Parámetros: `m=` fuente, `t=` estilo (mono/soft), `title=`, `w=/h=`.'
x-sidebar: diagrama de flujo
x-keywords: diagrama de flujo, 流程图, mermaid, draw, svg, árbol de decisión, diagrama
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de flujo de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 03-mermaid'
---

# Diagrama de flujo — fuente Mermaid dentro, diagrama fuera

El diagrama se escribe en sintaxis Mermaid y el motor lo dibuja — sin navegador, sin paso de captura de pantalla, y el resultado es la misma maquinaria SVG que cualquier otro gráfico.

## Ejemplos (lo que se ve es lo que da la URL; pulse para explorar)

### Un flujo de decisión de acceso

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![flujo de acceso](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` es una decisión, `[Send code]` una caja, `|yes|` una etiqueta de arista.

### Un flujo de pedido

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![flujo de pedido](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Un grupo de nodos

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![grupo Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

El bloque `subgraph` pasó a ser la caja `EDGE` alrededor de los dos nodos.

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `m=` | la fuente Mermaid | — |
| `t=` | estilo: `mono` para trazo, `soft` para pastel | — |
| `title=` | título del diagrama | — |
| `w=` / `h=` | ancho / alto mínimos | tamaño natural |
| `v=` | congelar la respuesta en una versión | la última |

## 2. Qué diagramas se admiten

Una entrada, repartida por la primera palabra clave de la fuente — cada familia se traduce a los parámetros del tipo draw que le corresponde y la dibuja ese motor (estilos, interactividad, PNG y caché son los mismos):

| primera palabra clave | se dibuja como |
|---|---|
| `graph` / `flowchart` | diagrama de flujo (formas de nodo, aristas, límites de subgraph) |
| `gantt` | [diagrama de Gantt](../../6-schedule/01-gantt) |
| `sequenceDiagram` | diagrama de secuencia (participantes, mensajes, cajas alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | diagrama de estados (estados, transiciones, `[*]` inicio/fin, estados compuestos) |
| `erDiagram` | diagrama ER (tablas de campos, PK/FK, patas de cuervo 1:N) |
| `classDiagram` | diagrama de clases (tablas de miembros, visibilidad, triángulos huecos para extends/implements) |
| `mindmap` | mapa mental (árbol con sangría) |
| `pie` | gráfico de tarta |
| `sankey-beta` | diagrama sankey |
| `quadrantChart` | gráfico de cuadrantes |
| `xychart-beta` | gráfico de barras / líneas |
| `radar-beta` | gráfico de radar |
| `timeline` | línea de tiempo (tramos + sucesos) |
| `journey` | viaje del usuario (tramos + tareas + satisfacción) |
| `gitGraph` | grafo git (commits, ramas, fusiones, etiquetas) |
| `kanban` | tablero kanban (columnas + tarjetas) |
| `block-beta` | diagrama de bloques (rejilla, grupos, flechas) |
| `packet-beta` | diagrama de paquete (rejilla de campos de bits) |
| `requirementDiagram` | diagrama de requisitos (cajas + satisfies/verifies) |
| `C4Context` y afines | C4 contexto / contenedor / componente / dinámico / despliegue |

Para los diagramas de flujo el subconjunto es este:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — la dirección. `LR` va de izquierda a derecha, `TD` de arriba abajo. `RL` y `BT` también valen.
- **Formas de nodo** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Aristas** — `-->` para una flecha, `---` para una línea simple, `-.->` punteada, `==>` gruesa. `-->|label|` pone texto en la arista.
- **Subgrafos** — `subgraph Name … end` se vuelve un grupo de frontera alrededor de los nodos de dentro.

En los diagramas de secuencia: `participant` / `actor` declaran las partes, `->>` y `-->>` dibujan mensajes (uno discontinuo es una respuesta), y `alt` / `else` / `loop` / `opt` / `par` / `break` se vuelven cajas de rama. `note`, `autonumber` y `activate` se ignoran por ahora.

Con eso quedan cubiertas las familias de diagramas de mermaid v12 (solo faltan las raras `treemap`, `zenuml` e `info` — fallan con un 400 en lugar de dibujar algo equivocado).

## 3. Tropiezos

- **La fuente va en `m=` codificada para URL** — `>` pasa a `%3E`, un espacio a `%20`, un salto de línea a `%0A`. Un `&` crudo dentro de la fuente parte el parámetro.
- **La primera palabra clave elige el diagrama** — lo que diga la primera línea es lo que se dibuja; una familia desconocida es un 400 con la lista de las admitidas.
- **Un bloque `subgraph` es un grupo** — los nodos de dentro se enmarcan juntos, aristas incluidas; una arista que sale del bloque sigue contando como suya.
- **La sintaxis de formas es estricta** — `{…}` para un rombo, `[(…)]` para un cilindro; un corchete sobrante cambia la forma o el análisis.

## 4. Relacionado

El mismo motor dibuja el [diagrama de arquitectura](../01-archmap) — si quiere colocar las cajas en una rejilla usted mismo, escriba `n=` / `e=` en lugar de Mermaid.
