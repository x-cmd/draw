---
x-title: 四方矢印 — 中心から放射するラベル
x-desc: 'x-cmd/draw `type=compass` の早見表。中心の一点と、ラベル付きの四本の矢印（上 / 右 / 下 / 左）。2×2 のマトリクスと並ぶ、四象限の仲間のもう一つのビジネス図です。パラメータは `up=`、`right=`、`down=`、`left=`（それぞれ `label` または `label:note`）、`center=`、`title=`。'
x-sidebar: 四方矢印図
x-keywords: '四方矢印, コンパスチャート, draw, svg, ビジネス判断, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の四方矢印図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 四方矢印図'
---

# 四方矢印 — 中心から放射するラベル

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![四方矢印図](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

中心に一点、外へ四本の矢印（上 / 右 / 下 / 左）、それぞれにラベルが付きます。四象限は平面を四つの領域に切り、こちらは中央から四本の矢印を出します。同じ一族で、形が違います。

ビジネスでの使い方は、事業単位の四つの選択肢（投資する、維持する、縮小する、撤退する）で、真ん中がその事業単位自体です。

---

## パラメータ

| パラメータ | 意味 | 既定 |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | その方向のラベル。二行目は `label:note` | — |
| `center=` | 中央の語 | — |
| `title=` | 図のタイトル | — |
| `d=` | 仕様全体を JSON で | — |

中身のない方向は、その矢印を描きません。

## `d=` の形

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

## 落とし穴

- **方向は少なくとも一つ** — 空のコンパスは 400 です。
- **`up=Self:from within`** — コロンがラベルと注記を分けます。ラベルの中にコロンは置けません。
- **四象限とは別物です**。四象限は二本の軸で平面を四つの領域に切り、四方矢印は中心から四本の矢印を出します。
