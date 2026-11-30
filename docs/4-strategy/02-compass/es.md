---
x-title: Brújula de cuatro flechas — etiquetas que salen del centro
x-desc: 'Referencia rápida de x-cmd/draw `type=compass`. Un punto central con cuatro flechas etiquetadas (arriba / derecha / abajo / izquierda) — el otro diagrama de negocio del estilo cuadrante, junto a la matriz 2×2. Parámetros: `up=`, `right=`, `down=`, `left=` (cada uno `label` o `label:note`), `center=`, `title=`.'
x-sidebar: gráfico de brújula
x-keywords: 'gráfico de brújula, cuatro flechas, draw, svg, decisión de negocio, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico de brújula de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw gráfico de brújula'
---

# Brújula de cuatro flechas — etiquetas que salen del centro

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Gráfico de brújula](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Un punto en el centro y cuatro flechas hacia fuera (arriba / derecha / abajo / izquierda), cada una con una etiqueta. El gráfico de cuadrantes corta el plano en cuatro regiones; este manda cuatro flechas desde el medio — la misma familia, otra forma.

Un uso de negocio: las cuatro opciones de una unidad de negocio (invertir, mantener, reducir, salir), con la propia unidad en el centro.

---

## Parámetros

| parámetro | significado | predeterminado |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | la etiqueta de esa dirección; `label:note` para una segunda línea | — |
| `center=` | la palabra del centro | — |
| `title=` | título del gráfico | — |
| `d=` | la especificación entera como JSON | — |

Una dirección sin contenido simplemente no se dibuja.

## La forma `d=`

```json
{
  "title": "业务单元的四个选项",
  "center": "核心业务",
  "up": { "label": "加大投入", "note": "抢份额" },
  "right": { "label": "维持现状", "note": "守现金流" },
  "down": { "label": "收缩规模", "note": "降成本" },
  "left": { "label": "退出市场", "note": "腾资源" }
}
```

---

## Trampas

- **Al menos una dirección** — una brújula vacía es un 400.
- **`up=Self:from within`** — los dos puntos separan la etiqueta de la nota; una etiqueta no puede llevar dos puntos dentro.
- **No es lo mismo que el cuadrante**: el cuadrante corta un plano en cuatro regiones a lo largo de dos ejes; la brújula manda cuatro flechas desde un centro.
