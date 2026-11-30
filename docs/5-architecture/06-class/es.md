---
x-title: "Diagrama de clases — los tipos y cómo se articulan"
x-desc: "Diagrama de clases de x-cmd/draw (`/draw/class`). Clases, interfaces y enumeraciones; los miembros van dentro del nodo, uno por línea. El mismo modelo de URL que el diagrama de arquitectura."
x-sidebar: "diagrama de clases"
x-keywords: "diagrama de clases, class diagram, 类图, draw, svg, uml, tipos"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw diagrama de clases"
      inLanguage: "es"
      about: "x-cmd/draw 06-class"
---

# Diagrama de clases — los tipos y cómo se articulan

Los tipos públicos de una biblioteca, dibujados como se pondrían en un
documento de diseño: los miembros dentro de cada caja, las relaciones en las
flechas.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Diagrama de clases](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Son los puntos de entrada del propio draw: `draw()`, las partes que dibujan
cada diagrama y el `DrawResult` que todas devuelven.

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `n=` | una clase: `id;type;label;members;pos` | — |
| `e=` | una relación: `from;to[;label]` | — |
| `b=` | un grupo: `label;id id …` | — |
| `title=` | título del diagrama | — |
| `w=` / `h=` | tamaño del lienzo | tamaño natural |

## 2. Cómo se escriben los miembros

La lista de miembros es el cuarto campo del nodo, **uno por línea, separados por `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Dos líneas: `spec: object` y `returns: DrawResult`. Un método se lee como se
escribiría en el código — `greet(): void`.

Cada línea se dibuja como una **fila de miembro**: el nombre a la izquierda,
el tipo a la derecha (monoespaciado, para que los tipos se alineen en la
columna). El corte está en el primer dos puntos *fuera* de los paréntesis, así
un método conserva sus parámetros: `charge(amount: Money): Result` es el
miembro `charge(amount: Money)` de tipo `Result`.

**Visibilidad** — Si la línea empieza por `+`, `-` o `#`, draw pone esa marca delante. Un `+`
literal se escribe `%2B` (en una cadena de consulta un `+` suelto significa
espacio).

**Relaciones** — La etiqueta de la arista decide la notación: `extends` dibuja una línea
continua con un triángulo hueco (herencia), `implements` una línea
discontinua con un triángulo hueco. Cualquier otra etiqueta es una asociación
ordinaria.

## 3. El vocabulario

| tipo | es |
|---|---|
| `class` | una clase |
| `iface` | una interfaz |
| `enum` | una enumeración |

## 4. Tropiezos

- **La lista de miembros es el cuarto campo** — `id;type;name;members;pos`.
- **`%0A` es un salto de línea** — un espacio normal pone toda la lista en una sola línea.
- **Las relaciones son aristas, y la etiqueta es propia** — `e=user;repo;implements`.
  draw no conoce las palabras clave del lenguaje.
