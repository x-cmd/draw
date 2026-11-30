---
x-title: Diagrama de casos de uso — quién lo usa y para qué
x-desc: 'Diagrama de casos de uso de x-cmd/draw (`/draw/uc`). Actores de palitos, casos de uso en óvalo, un límite del sistema y dependencias `<<include>>` / `<<extend>>`. Parámetros: `n=` elemento (`id;actor|label` o `id;uc|label`), `e=` asociación, `b=` límite, `title=`, `w=/h=`.'
x-sidebar: diagrama de casos de uso
x-keywords: 'diagrama de casos de uso, draw, svg, uml, actor, límite del sistema'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de casos de uso de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 03-uc'
---

# Diagrama de casos de uso — quién lo usa y para qué

Actores a la izquierda como figuras de palitos, casos de uso a la derecha como óvalos, y el propio sistema enmarcado alrededor.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![Para qué sirve draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parámetros

| parámetro | significado | predeterminado |
| --- | --- | --- |
| `n=` | un elemento: `id;actor\|label[;sub]` o `id;uc\|label[;sub]` | — |
| `e=` | una asociación: `from;to[;label]` | — |
| `b=` | el límite del sistema: `label;id id …` | — |
| `actors=` | poner los actores a la derecha en vez de a la izquierda | `left` |
| `title=` | título del diagrama | — |
| `w=` / `h=` | tamaño del lienzo | tamaño natural |
| `v=` | congelar la respuesta en una versión | la última |

## 2. Cómo se dibuja

- Los **actores** son figuras de palitos en una columna; los **casos de uso** son óvalos en una columna propia. `actors=right` intercambia los dos lados.
- **Las asociaciones son ortogonales** — salen del actor, bajan por el hueco entre las dos columnas y entran en el óvalo, así un actor que llega a varios casos de uso nunca dibuja encima de un óvalo.
- **Una asociación** es una línea continua. Una etiqueta `<<include>>` o `<<extend>>` la vuelve una dependencia discontinua — así dice UML «este caso de uso siempre necesita aquel».
- **El límite del sistema** (`b=`) es el recuadro discontinuo alrededor de los casos de uso.

## 3. Trampas

- **El tipo es `actor` o `uc`** — cualquier otra cosa es un 400.
- **Un límite solo enmarca casos de uso** — si metes un actor, el recuadro lo rodea también.
- **Los casos de uso van en una columna** — el orden en la URL es el orden desde arriba.
- **Un `+` en una etiqueta hay que codificarlo** (`%2B`), como en todas partes.
