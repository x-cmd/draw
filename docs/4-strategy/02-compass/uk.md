---
x-title: Компас із чотирьох стрілок — підписи розходяться від центра
x-desc: 'Короткий довідник x-cmd/draw `type=compass`. Точка в центрі й чотири підписані стрілки (вгору / праворуч / вниз / ліворуч) — друга ділова діаграма з родини квадрантів, поруч із матрицею 2×2. Параметри: `up=`, `right=`, `down=`, `left=` (кожен `label` або `label:note`), `center=`, `title=`.'
x-sidebar: діаграма-компас
x-keywords: 'діаграма-компас, чотири стрілки, draw, svg, ділове рішення, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'діаграма-компас draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw діаграма-компас'
---

# Компас із чотирьох стрілок — підписи розходяться від центра

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Діаграма-компас](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Точка в центрі, чотири стрілки назовні (вгору / праворуч / вниз / ліворуч), у кожної підпис. Квадрантна діаграма ріже площину на чотири області, ця випускає чотири стрілки з середини — одна родина, інша форма.

Ділове застосування: чотири варіанти для бізнес-одиниці (вкласти, утримати, скоротити, вийти), а сама одиниця посередині.

---

## Параметри

| параметр | значення | типово |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | підпис цього напряму; `label:note` для другого рядка | — |
| `center=` | слово посередині | — |
| `title=` | заголовок діаграми | — |
| `d=` | уся специфікація як JSON | — |

Напрям без вмісту просто не малюється.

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

## Пастки

- **Хоча б один напрям** — порожній компас дає 400.
- **`up=Self:from within`** — двокрапка відділяє підпис від примітки; двокрапка всередині підпису неможлива.
- **Це не квадрант**: квадрант ріже площину на чотири області вздовж двох осей, компас випускає чотири стрілки з центра.
