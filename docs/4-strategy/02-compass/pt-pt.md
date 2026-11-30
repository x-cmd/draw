---
x-title: Bússola de quatro setas — etiquetas a irradiar do centro
x-desc: 'Referência rápida do x-cmd/draw `type=compass`. Um ponto no centro com quatro setas legendadas (cima / direita / baixo / esquerda) — o outro diagrama de negócio da família dos quadrantes, a par da matriz 2×2. Parâmetros: `up=`, `right=`, `down=`, `left=` (cada um `label` ou `label:note`), `center=`, `title=`.'
x-sidebar: diagrama de bússola
x-keywords: 'diagrama de bússola, quatro setas, draw, svg, decisão de negócio, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de bússola do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw diagrama de bússola'
---

# Bússola de quatro setas — etiquetas a irradiar do centro

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Diagrama de bússola](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Um ponto no centro, quatro setas para fora (cima / direita / baixo / esquerda), cada uma com uma etiqueta. O diagrama de quadrantes corta o plano em quatro regiões; este envia quatro setas a partir do meio — a mesma família, outro aspecto.

Um uso de negócio: as quatro opções de uma unidade de negócio (investir, manter, reduzir, sair), com a própria unidade no centro.

---

## Parâmetros

| parâmetro | significado | predefinição |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | a etiqueta dessa direção; `label:note` para uma segunda linha | — |
| `center=` | a palavra no centro | — |
| `title=` | título do diagrama | — |
| `d=` | a especificação completa em JSON | — |

Uma direção sem conteúdo não é desenhada.

## A forma `d=`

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

## Cuidados

- **Pelo menos uma direção** — uma bússola vazia dá 400.
- **`up=Self:from within`** — os dois pontos separam a etiqueta da nota; dois pontos dentro da etiqueta não são possíveis.
- **Não é o mesmo que o quadrante**: o quadrante corta um plano em quatro regiões ao longo de dois eixos; a bússola envia quatro setas a partir de um centro.
