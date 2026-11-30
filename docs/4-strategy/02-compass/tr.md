---
x-title: Dört oklu pusula — merkezden yayılan etiketler
x-desc: 'x-cmd/draw `type=compass` kısa başvurusu. Ortada bir nokta ve dört etiketli ok (yukarı / sağ / aşağı / sol) — 2×2 matrisin yanında, çeyrek ailesinin öteki iş diyagramı. Parametreler: `up=`, `right=`, `down=`, `left=` (her biri `label` ya da `label:note`), `center=`, `title=`.'
x-sidebar: pusula grafik
x-keywords: 'pusula grafik, dört ok, draw, svg, iş kararı, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw pusula grafiği'
      inLanguage: 'tr'
      about: 'x-cmd/draw pusula grafik'
---

# Dört oklu pusula — merkezden yayılan etiketler

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Pusula grafik](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Ortada bir nokta, dışarı dört ok (yukarı / sağ / aşağı / sol), her birinin etiketi var. Çeyrek grafik düzlemi dört bölgeye keser; bu grafik ortadan dört ok çıkarır — aynı aile, başka biçim.

Bir iş kullanımı: bir iş biriminin dört seçeneği (yatırım, tutma, daraltma, çıkış), birimin kendisi ortada.

---

## Parametreler

| parametre | anlamı | varsayılan |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | o yönün etiketi; ikinci satır için `label:note` | — |
| `center=` | ortadaki sözcük | — |
| `title=` | grafik başlığı | — |
| `d=` | tüm belirtim JSON olarak | — |

İçeriği olmayan yön hiç çizilmez.

## `d=` biçimi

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

## Tuzaklar

- **En az bir yön** — boş bir pusula 400 döner.
- **`up=Self:from within`** — iki nokta etiketi nottan ayırır; etiketin içinde iki nokta olamaz.
- **Çeyrekle aynı şey değildir**: çeyrek iki eksen boyunca düzlemi dört bölgeye keser, pusula bir merkezden dört ok çıkarır.
