---
x-title: Vierpfeil-Kompass — Beschriftungen nach außen
x-desc: 'Kurzreferenz zu x-cmd/draw `type=compass`. Ein Mittelpunkt mit vier beschrifteten Pfeilen (oben / rechts / unten / links) — das andere geschäftliche Diagramm aus der Quadrantenfamilie, neben der 2×2-Matrix. Parameter: `up=`, `right=`, `down=`, `left=` (je `label` oder `label:note`), `center=`, `title=`.'
x-sidebar: Kompassdiagramm
x-keywords: 'Kompassdiagramm, vier Pfeile, draw, svg, Geschäftsentscheidung, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Kompassdiagramm'
      inLanguage: 'de'
      about: 'x-cmd/draw Kompassdiagramm'
---

# Vierpfeil-Kompass — Beschriftungen nach außen

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Kompassdiagramm](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Ein Mittelpunkt, vier Pfeile nach außen (oben / rechts / unten / links), jeder mit einer Beschriftung. Das Quadrantendiagramm schneidet die Fläche in vier Regionen, dieses schickt vier Pfeile aus der Mitte — dieselbe Familie, andere Form.

Ein geschäftlicher Gebrauch: die vier Optionen für eine Geschäftseinheit (investieren, halten, verkleinern, aussteigen), die Einheit selbst in der Mitte.

---

## Parameter

| Parameter | Bedeutung | Vorgabe |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | die Beschriftung dieser Richtung; `label:note` für eine zweite Zeile | — |
| `center=` | das Wort in der Mitte | — |
| `title=` | Diagrammtitel | — |
| `d=` | die ganze Angabe als JSON | — |

Richtungen ohne Inhalt werden einfach nicht gezeichnet.

## Die Form `d=`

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

## Fallstricke

- **Mindestens eine Richtung** — ein leerer Kompass ist ein 400.
- **`up=Self:from within`** — der Doppelpunkt trennt Beschriftung und Notiz; ein Doppelpunkt in der Beschriftung geht nicht.
- **Nicht dasselbe wie der Quadrant**: der Quadrant schneidet eine Fläche entlang zweier Achsen in vier Regionen, der Kompass schickt vier Pfeile aus einer Mitte.
