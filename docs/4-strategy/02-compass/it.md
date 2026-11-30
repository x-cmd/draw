---
x-title: Bussola a quattro frecce — etichette che si irradiano
x-desc: 'Riferimento rapido di x-cmd/draw `type=compass`. Un punto al centro con quattro frecce etichettate (su / destra / giù / sinistra) — l''altro diagramma di business della famiglia dei quadranti, accanto alla matrice 2×2. Parametri: `up=`, `right=`, `down=`, `left=` (ciascuno `label` o `label:note`), `center=`, `title=`.'
x-sidebar: grafico a bussola
x-keywords: 'grafico a bussola, quattro frecce, draw, svg, decisione di business, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'grafico a bussola di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw grafico a bussola'
---

# Bussola a quattro frecce — etichette che si irradiano

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Grafico a bussola](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Un punto al centro, quattro frecce verso l'esterno (su / destra / giù / sinistra), ciascuna con un'etichetta. Il grafico a quadranti taglia il piano in quattro regioni, questo manda quattro frecce dal centro — stessa famiglia, forma diversa.

Un uso di business: le quattro opzioni per un'unità di business (investire, tenere, ridurre, uscire), con l'unità stessa al centro.

---

## Parametri

| parametro | significato | predefinito |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | l'etichetta di quella direzione; `label:note` per una seconda riga | — |
| `center=` | la parola al centro | — |
| `title=` | titolo del grafico | — |
| `d=` | l'intera specifica come JSON | — |

Una direzione senza contenuto non viene disegnata.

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

## Insidie

- **Almeno una direzione** — una bussola vuota è un 400.
- **`up=Self:from within`** — i due punti separano l'etichetta dalla nota; i due punti dentro l'etichetta non sono possibili.
- **Non è il grafico a quadranti**: il quadrante taglia un piano in quattro regioni lungo due assi, la bussola manda quattro frecce da un centro.
