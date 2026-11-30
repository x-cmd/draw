---
x-title: Čtyřsměrný kompas — popisky vybíhající ven
x-desc: 'Rychlý přehled x-cmd/draw `type=compass`. Střed a čtyři popsané šipky (nahoru / vpravo / dolů / vlevo) — druhý obchodní diagram z rodiny kvadrantů, vedle matice 2×2. Parametry: `up=`, `right=`, `down=`, `left=` (každý `label` nebo `label:note`), `center=`, `title=`.'
x-sidebar: kompasový graf
x-keywords: 'kompasový graf, čtyři šipky, draw, svg, obchodní rozhodnutí, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'kompasový graf draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw kompasový graf'
---

# Čtyřsměrný kompas — popisky vybíhající ven

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Kompasový graf](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Středový bod a čtyři šipky ven (nahoru / vpravo / dolů / vlevo), každá s popiskem. Kvadrant řeže rovinu na čtyři oblasti, tenhle graf vysílá čtyři šipky ze středu — stejná rodina, jiný tvar.

Obchodní užití: čtyři možnosti pro obchodní jednotku (investovat, držet, zmenšit, odejít) a samotná jednotka uprostřed.

---

## Parametry

| parametr | význam | výchozí |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | popisek daného směru; `label:note` pro druhý řádek | — |
| `center=` | slovo uprostřed | — |
| `title=` | titulek grafu | — |
| `d=` | celá specifikace jako JSON | — |

Směr bez obsahu se prostě nekreslí.

## Tvar `d=`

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

## Nástrahy

- **Alespoň jeden směr** — prázdný kompas je 400.
- **`up=Self:from within`** — dvojtečka odděluje popisek od poznámky; dvojtečka uvnitř popisku není možná.
- **Není to totéž co kvadrant**: kvadrant řeže rovinu na čtyři oblasti podél dvou os, kompas vysílá čtyři šipky ze středu.
