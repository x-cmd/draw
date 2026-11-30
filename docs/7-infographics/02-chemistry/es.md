---
x-title: Química — una cadena SMILES, una molécula
x-desc: 'Química de x-cmd/draw (`/draw/chem`): de SMILES a fórmula estructural, compuesta por smilesdrawer (viaja con el servicio — sin API externa). Parámetros: `smiles=` (obligatorio, alias `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Pruebe CCO para etanol, aspirina y paracetamol.'
x-sidebar: química
x-keywords: estructura química, diagrama de molécula, SMILES, química, draw, svg, aspirina, etanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'química de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 02-chemistry'
---

# Química — una cadena SMILES, una molécula

Se le da una cadena SMILES y vuelve la molécula: `/draw/chem?smiles=CCO` es etanol. La disposición la hace smilesdrawer (MIT) y el dibujo lo hace el servicio — sin API química externa, y la biblioteca de disposición de ~200 KB se carga con pereza: solo esta dirección la paga.

Con el sitio van dos paletas: oscura (la predeterminada) pone una tarjeta oscura, clara deja la página blanca. Los átomos llevan colores de elemento (oxígeno rojo, nitrógeno azul, azufre amarillo, …) y en la página de exploración se puede pulsar un átomo para ver su nombre.

## Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `smiles=` | la cadena SMILES (obligatoria; alias `s=`) | — |
| `w=` / `h=` | tamaño del lienzo (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` equivale a `theme=light`.

## Ejemplos

### Etanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Etanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirina

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirina](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Paracetamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Paracetamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Más moléculas (enlaces a la galería)

[Benceno](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Ácido acético](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Cafeína](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofeno](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nicotina](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamina](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glucosa](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Sacarosa](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penicilina](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Colesterol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Límites

- **El SMILES tiene que analizarse.** Una cadena mala devuelve 400 con el error propio de smilesdrawer; hay que codificar para URL caracteres como el espacio, `#` y `%` (`%3DO` es el `=O` codificado).
- **Las moléculas grandes se aprietan.** Decenas de átomos (colesterol, ATP) se vuelven densas; déles un lienzo mayor (`w=760&h=560`) que el predeterminado.
- **`theme` sigue a la página.** El predeterminado dark sirve para un README oscuro; `theme=light` (o `scheme=light`) para una página de documento blanca.

## En qué se distingue de los otros tipos

Esto no es un gráfico estadístico, es un **diagrama de estructura**: los datos no son valores, sino cómo se conectan los átomos. Y como una cadena SMILES es una línea de texto, toda la imagen es una URL — prospectos, material de química, un boceto de molécula en un README, todo se pega y listo.

Hay más en la galería: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
