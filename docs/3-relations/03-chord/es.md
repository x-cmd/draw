---
x-title: Diagrama de cuerdas — un anillo de arcos y bandas entre ellos
x-desc: 'Diagrama de cuerdas de x-cmd/draw (`/draw/chord`): basta un `links=from,to,value;…` — los nodos nacen de los enlaces, cada uno posee un arco (longitud ∝ flujo total) y cada enlace tira una banda entre los dos arcos. Parámetros: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagrama de cuerdas
x-keywords: diagrama de cuerdas, draw, svg, relaciones por pares, flujo, proporciones
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de cuerdas de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 03-chord'
---

# Diagrama de cuerdas — un anillo de arcos y bandas entre ellos

Un diagrama de cuerdas muestra **flujos por pares dentro de un grupo de entidades**. Cada entidad
posee un arco del anillo, de longitud proporcional al flujo total de la entidad
(entrada + salida); cada enlace corta una tajada del arco de origen y otra del
arco de destino, y tira una banda entre ambos. Cuanto más ancha la banda, mayor el
flujo — quién trata con quién, y cuánto, de un vistazo.

draw lo dibuja él mismo: la cuerda de ECharts necesita una serie propia (una
función `renderItem`), y una URL solo puede llevar JSON puro, sin funciones; la
disposición circular del sankey la ignora el SSR de todos modos. La cuerda es, pues, una
implementación aparte.

**Casos típicos**: géneros musicales que se influyen, equipos que se revisan
el trabajo, módulos que se llaman, flujos de pasajeros entre ciudades — cualquier
relación de «todos tratan con todos», la contraparte más simétrica de un
sankey.

## Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `links=` | enlaces: `from,to,value;from,to,value;…` (separados por punto y coma, el valor debe ser > 0) | — |
| `title=` | título (dibujado arriba a la izquierda) | — |
| `w=` / `h=` | tamaño del lienzo | 560×460 |

**No hace falta una lista de nodos**: cada nombre que aparece en `links=` se vuelve nodo
por sí solo, ordenado por el flujo total y coloreado con una paleta rotatoria de 8 colores.

## Ejemplos

### Géneros musicales que se influyen

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Cuerdas · géneros](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

La banda Rock → Metal es el enlace suelto más ancho (34), y el arco de Classical muestra
tres bandas de entrada (Metal 21, Jazz 16, Folk 9) y poco de vuelta — quién
influye a quién se ve en las bandas.

### Con título y en otro tamaño

Los mismos datos, más `title=`, en un lienzo de 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Cuerdas · géneros con título](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Límites

- **Los valores deben ser > 0.** Las entradas con cero, un negativo o un valor no numérico se saltan en silencio — no hay error, simplemente no se dibujan.
- **Quédese en unos 20 nodos.** Los nombres se recogen de `links=`; pasados 20, los arcos se adelgazan y los nombres se aprietan. Para relaciones más densas use un sankey (`type=sankey`) — su estructura de izquierda a derecha escala mejor.
- **Dirección más débil que un sankey.** Las bandas se leen en ambos sentidos; para «conversión de A a B» el flujo de izquierda a derecha del sankey es más claro. La cuerda habla de «entre A y B».
- **Sin comas dentro de los nombres** — la coma separa los campos; un nombre con coma se parte.

## En qué se distingue de los otros tipos

- **`type=sankey`**: dirigido, de izquierda a derecha, con etapas en medio — embudos, conversiones, flujos de energía, todo lo que tenga un arriba y un abajo claros. La cuerda es redonda y simétrica; habla de relaciones por pares.
- **`type=pie`**: un pastel dice cómo se reparte un todo; una cuerda dice cómo los miembros de un grupo comercian entre sí.

Más en la galería: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
