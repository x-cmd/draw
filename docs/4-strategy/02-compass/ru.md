---
x-title: Компас из четырёх стрелок — подписи расходятся от центра
x-desc: 'Краткая справка x-cmd/draw `type=compass`. Точка в центре и четыре подписанные стрелки (вверх / вправо / вниз / влево) — вторая деловая диаграмма из семейства квадрантов, рядом с матрицей 2×2. Параметры: `up=`, `right=`, `down=`, `left=` (каждый `label` или `label:note`), `center=`, `title=`.'
x-sidebar: диаграмма-компас
x-keywords: 'диаграмма-компас, четыре стрелки, draw, svg, деловое решение, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'диаграмма-компас draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw диаграмма-компас'
---

# Компас из четырёх стрелок — подписи расходятся от центра

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Диаграмма-компас](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Точка в центре, четыре стрелки наружу (вверх / вправо / вниз / влево), у каждой подпись. Квадрантная диаграмма режет плоскость на четыре области, эта выпускает четыре стрелки из середины — одно семейство, другая форма.

Деловое применение: четыре варианта для бизнес-единицы (вложить, удержать, сократить, выйти), а сама единица в середине.

---

## Параметры

| параметр | смысл | по умолчанию |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | подпись этого направления; `label:note` для второй строки | — |
| `center=` | слово в середине | — |
| `title=` | заголовок диаграммы | — |
| `d=` | вся спецификация как JSON | — |

Направление без содержимого просто не рисуется.

## Форма `d=`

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

## Ловушки

- **Хотя бы одно направление** — пустой компас даёт 400.
- **`up=Self:from within`** — двоеточие отделяет подпись от примечания; двоеточие внутри подписи невозможно.
- **Это не квадрант**: квадрант режет плоскость на четыре области вдоль двух осей, компас выпускает четыре стрелки из центра.
