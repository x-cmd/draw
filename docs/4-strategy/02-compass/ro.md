---
x-title: Busolă cu patru săgeți — etichete care radiază
x-desc: 'Referință rapidă x-cmd/draw `type=compass`. Un punct în centru cu patru săgeți etichetate (sus / dreapta / jos / stânga) — celălalt diagram de afaceri din familia cadranelor, lângă matricea 2×2. Parametri: `up=`, `right=`, `down=`, `left=` (fiecare `label` sau `label:note`), `center=`, `title=`.'
x-sidebar: diagramă busolă
x-keywords: 'diagramă busolă, patru săgeți, draw, svg, decizie de afaceri, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramă busolă draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw diagramă busolă'
---

# Busolă cu patru săgeți — etichete care radiază

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Diagramă busolă](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Un punct în centru, patru săgeți spre exterior (sus / dreapta / jos / stânga), fiecare cu o etichetă. Diagrama pe cadrane taie planul în patru regiuni, aceasta trimite patru săgeți din mijloc — aceeași familie, altă formă.

O utilizare de afaceri: cele patru opțiuni pentru o unitate de afaceri (investește, menține, restrânge, ieși), cu unitatea însăși la mijloc.

---

## Parametri

| parametru | sens | implicit |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | eticheta acelei direcții; `label:note` pentru un al doilea rând | — |
| `center=` | cuvântul din mijloc | — |
| `title=` | titlul diagramei | — |
| `d=` | întreaga specificație ca JSON | — |

O direcție fără conținut pur și simplu nu se desenează.

## Forma `d=`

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

## Capcane

- **Cel puțin o direcție** — o busolă goală este un 400.
- **`up=Self:from within`** — două puncte separă eticheta de notă; două puncte în interiorul etichetei nu sunt posibile.
- **Nu este totuna cu cadranul**: cadranul taie un plan în patru regiuni de-a lungul a două axe, busola trimite patru săgeți dintr-un centru.
