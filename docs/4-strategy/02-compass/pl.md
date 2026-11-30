---
x-title: Kompas czterech strzałek — etykiety promieniujące na zewnątrz
x-desc: 'Skrót x-cmd/draw `type=compass`. Punkt w środku i cztery podpisane strzałki (góra / prawo / dół / lewo) — drugi diagram biznesowy z rodziny ćwiartek, obok macierzy 2×2. Parametry: `up=`, `right=`, `down=`, `left=` (każdy jako `label` albo `label:note`), `center=`, `title=`.'
x-sidebar: wykres kompasowy
x-keywords: 'wykres kompasowy, cztery strzałki, draw, svg, decyzja biznesowa, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'wykres kompasowy draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw wykres kompasowy'
---

# Kompas czterech strzałek — etykiety promieniujące na zewnątrz

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Wykres kompasowy](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Punkt w środku, cztery strzałki na zewnątrz (góra / prawo / dół / lewo), każda z etykietą. Wykres ćwiartkowy tnie płaszczyznę na cztery obszary, ten wysyła cztery strzałki ze środka — ta sama rodzina, inny kształt.

Zastosowanie biznesowe: cztery opcje dla jednostki biznesowej (inwestować, utrzymać, zmniejszyć, wyjść), a sama jednostka w środku.

---

## Parametry

| parametr | znaczenie | domyślnie |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | etykieta tego kierunku; `label:note` na drugi wiersz | — |
| `center=` | słowo w środku | — |
| `title=` | tytuł wykresu | — |
| `d=` | cała specyfikacja jako JSON | — |

Kierunek bez treści po prostu nie jest rysowany.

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

## Pułapki

- **Co najmniej jeden kierunek** — pusty kompas to 400.
- **`up=Self:from within`** — dwukropek oddziela etykietę od notki; dwukropek wewnątrz etykiety nie jest możliwy.
- **To nie jest ćwiartka**: ćwiartka tnie płaszczyznę na cztery obszary wzdłuż dwóch osi, kompas wysyła cztery strzałki ze środka.
