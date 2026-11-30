---
x-title: Boussole à quatre flèches — des libellés qui rayonnent
x-desc: 'Aide-mémoire x-cmd/draw `type=compass`. Un point central et quatre flèches légendées (haut / droite / bas / gauche) — l''autre diagramme d''affaires de la famille des quadrants, à côté de la matrice 2×2. Paramètres : `up=`, `right=`, `down=`, `left=` (chacun `label` ou `label:note`), `center=`, `title=`.'
x-sidebar: graphique boussole
x-keywords: 'graphique boussole, quatre flèches, draw, svg, décision d''affaires, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'graphique boussole de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw graphique boussole'
---

# Boussole à quatre flèches — des libellés qui rayonnent

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Graphique boussole](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Un point au centre, quatre flèches vers l'extérieur (haut / droite / bas / gauche), chacune avec un libellé. Le graphique en quadrants découpe le plan en quatre régions ; celui-ci envoie quatre flèches depuis le milieu — même famille, autre forme.

Un usage métier : les quatre options d'une unité d'affaires (investir, maintenir, réduire, sortir), l'unité elle-même au centre.

---

## Paramètres

| paramètre | sens | défaut |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | le libellé de cette direction ; `label:note` pour une seconde ligne | — |
| `center=` | le mot au milieu | — |
| `title=` | titre du graphique | — |
| `d=` | toute la spécification en JSON | — |

Une direction sans contenu n'est tout simplement pas dessinée.

## La forme `d=`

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

## Pièges

- **Au moins une direction** — une boussole vide est un 400.
- **`up=Self:from within`** — les deux-points séparent le libellé de la note ; un deux-points dans le libellé est impossible.
- **Pas la même chose que le quadrant** : le quadrant découpe un plan en quatre régions le long de deux axes, la boussole envoie quatre flèches depuis un centre.
