---
x-title: Mapa mental — un árbol de rutas, cuatro formas
x-desc: 'Mapa mental de x-cmd/draw (`/draw/mindmap`). El árbol se escribe como rutas separadas por barras; el motor infiere los padres. Parámetros: `n=` ruta (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: mapa mental
x-keywords: mapa mental, 思维导图, draw, svg, diagrama de árbol, hoja de ruta, mapa de funciones
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'mapa mental de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 02-mindmap'
---

# Mapa mental — un árbol de rutas, cuatro formas

El árbol se escribe como rutas separadas por barras. El motor calcula los padres compartidos y lo dispone — en una de cuatro formas.

## Ejemplos (lo que se ve es lo que da la URL; pulse para explorar)

### Un mapa de funciones

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![mapa de funciones de draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### El mismo árbol como lista (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![lista de lanzamiento](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Un panorama como mapa radial (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![proveedores y agentes de IA](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Un mapa con muchas etiquetas cortas (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![mapa del producto](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `n=` | una ruta por hoja: `root/branch/leaf` — repita por cada hoja | — |
| `style=` | forma: `organic`, `tree`, `radial` o `bubble` | `organic` |
| `t=` | piel (familia de color) | — |
| `title=` | título del diagrama | — |
| `w=` / `h=` | ancho / alto mínimos | tamaño natural |
| `v=` | congelar la respuesta en una versión | la última |

## 2. Cómo se escribe el árbol

Un `n=` por hoja, separado por barras:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Las rutas que comparten un prefijo comparten un padre. **Los padres no se escriben nunca** — `Launch` y `Launch/Eng` se infieren, y el motor los ordena por cuántos hijos tienen.

Una hoja también puede llevar su propio `/` si la etiqueta visible debe diferir de la ruta — es el único caso en que la ruta no es el árbol.

## 3. Las cuatro formas

| `style=` | cómo se ve | para qué |
|---|---|---|
| `organic` | ramas que se abren desde una raíz a la izquierda | un mapa de funciones, un panorama |
| `tree` | un árbol de arriba abajo, padres sobre los hijos | una lista, un esquema |
| `radial` | la raíz en el centro, ramas en radios | una taxonomía, un mapa mental |
| `bubble` | cápsulas redondeadas, empaquetado apretado | muchas etiquetas cortas |

## 4. Tropiezos

- **La raíz necesita una rama** — una sola ruta sin profundidad es un 400; el árbol necesita al menos dos niveles.
- **Las rutas son toda la entrada**: un nodo que no comparte prefijo con otra ruta se vuelve una segunda raíz, y eso rara vez es lo que se quería.
- **`style=` no es un tema** — cambia la disposición. Los colores salen de `t=`.
- **El orden no importa** — el motor ordena por el tamaño del subárbol, no por el orden en que se escribieron las rutas.
