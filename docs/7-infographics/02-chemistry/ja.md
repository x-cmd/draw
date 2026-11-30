---
x-title: 化学 — SMILES 一本で分子一つ
x-desc: 'x-cmd/draw の化学（`/draw/chem`）。SMILES から構造式へ。配置は smilesdrawer（サービスに同梱、外部 API は使わない）。パラメータは `smiles=`（必須、別名 `s=`）、`w=`（120–1600）、`h=`（120–1200）、`theme=dark|light`。エタノールは CCO、ほかにアスピリンとパラセタモール。'
x-sidebar: 化学
x-keywords: 化学構造, 分子図, SMILES, 化学, draw, svg, アスピリン, エタノール
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の化学'
      inLanguage: 'ja'
      about: 'x-cmd/draw 02-chemistry'
---

# 化学 — SMILES 一本で分子一つ

SMILES の文字列を渡すと分子が返る。`/draw/chem?smiles=CCO` はエタノール。配置は smilesdrawer (MIT) で、絵はサービスが描く。外部の化学 API は使わず、~200 KB の配置ライブラリは遅延読込で、このアドレスだけがそれを払う。

サイトには二つのパレットがある。暗色（既定）は暗いカードを敷き、明色はページを白のままにする。原子は元素の色を持つ（酸素は赤、窒素は青、硫黄は黄、…）。探索ページでは原子をクリックすると名前が見える。

## パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `smiles=` | SMILES 文字列（必須。別名 `s=`） | — |
| `w=` / `h=` | キャンバスの大きさ（w は 120–1600、h は 120–1200） | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` は `theme=light` と同じ。

## 例

### エタノール

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![エタノール](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### アスピリン

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![アスピリン](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### パラセタモール

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![パラセタモール](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### ほかの分子（ギャラリーへのリンク）

[ベンゼン](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[酢酸](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[カフェイン](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[イブプロフェン](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[ニコチン](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[ドーパミン](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[グルコース](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[スクロース](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[ペニシリン](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[コレステロール](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## 限界

- **SMILES は解析できなければならない。** 悪い文字列は smilesdrawer 自身のエラー付きで 400 を返す。空白、`#`、`%` のような文字は URL 符号化を忘れない（`%3DO` が符号化された `=O`）。
- **大きい分子は詰まる。** 数十個の原子（コレステロール、ATP）は密になる。既定より大きいキャンバス（`w=760&h=560`）を与える。
- **`theme` はページに従う。** 暗い README には既定の dark。白い文書ページには `theme=light`（または `scheme=light`）。

## ほかの種類との違い

これは統計グラフではなく、**構造図**である。データは値ではなく、原子がどうつながるかだ。SMILES はテキスト一行なので、絵全体が一つの URL になる。薬品の添付文書、化学の教材、README の分子スケッチは、貼れば出る。

ギャラリーにはさらに: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
