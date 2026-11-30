---
x-title: 弦図 — 弧の輪、その間の帯
x-desc: 'x-cmd/draw の弦図（`/draw/chord`）。`links=from,to,value;…` 一本で足りる。節は接続から生え、それぞれが弧を持つ（長さ ∝ 総流量）。接続は二つの弧の間に帯を張る。パラメータ: `links=`、`title=`、`w=`/`h=`。'
x-sidebar: 弦図
x-keywords: 弦図, draw, svg, 対の関係, 流量, 割合
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の弦図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 03-chord'
---

# 弦図 — 弧の輪、その間の帯

弦図が示すのは、**一群の実体のあいだの対ごとの流量**である。各実体は
輪の弧を一つ持ち、その長さは実体の総流量（入り + 出）に比例する。
各接続は源の弧から一切れ、先の弧から一切れを切り、その二つに帯を張る。
帯が太いほど流量は大きい。誰が誰とどれだけやり取りするかが、一目でわかる。

この図は draw が自分で描く。ECharts の弦は独自系列（`renderItem` 関数）が要り、
URL に載せられるのは素の JSON だけで、関数は載せられない。サンキーの円形配置は
SSR がそもそも無視する。だから弦図は独立した実装である。

**典型**: 互いに影響する音楽ジャンル、互いの仕事をレビューするチーム、
互いを呼ぶモジュール、都市間の旅客流。「誰もが誰かとやり取りする」関係なら何でも、
サンキーより対称な相手である。

## パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `links=` | 接続: `from,to,value;from,to,value;…`（セミコロン区切り、値は > 0） | — |
| `title=` | タイトル（左上に描く） | — |
| `w=` / `h=` | キャンバスの大きさ | 560×460 |

**節の一覧は要らない**。`links=` に現れた名前はみな節になり、
総流量の順に並び、8 色の回るパレットから色が付く。

## 例

### 互いに影響する音楽ジャンル

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![弦図 · ジャンル](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Rock → Metal の帯が単一の接続ではいちばん太い（34）。Classical の弧には
入ってくる帯が三本（Metal 21、Jazz 16、Folk 9）あり、戻りは少ない。
誰が誰に影響するかは帯を見ればわかる。

### タイトル付き、別の大きさ

同じデータに `title=` を足し、760×620 のキャンバスにする。

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![弦図 · タイトル付きジャンル](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## 限界

- **値は > 0 でなければならない。** ゼロ、負、数値でない項目は黙って飛ばす。エラーにはならず、描かれないだけである。
- **節は 20 個ほどまで。** 名前は `links=` から集める。20 を超えると弧が細くなり、名前が詰まる。もっと密な関係はサンキー（`type=sankey`）のほうがよい。左から右の構造のほうが伸びる。
- **向きはサンキーより弱い。** 帯は双方向に読める。「A から B への転換」なら、サンキーの左から右の流れのほうがはっきりする。弦図が語るのは「A と B のあいだ」である。
- **名前にカンマは入れない** — カンマはフィールドの区切りである。カンマ入りの名前は割れる。

## ほかの種類との違い

- **`type=sankey`**: 向きがあり、左から右、途中に段階がある。ファネル、転換、エネルギーの流れ、上流と下流がはっきりしたもの。弦図は丸く対称で、対の関係を語る。
- **`type=pie`**: 円は一つの全体がどう分かれるかを言う。弦図は、群れのメンバーが互いにどうやり取りするかを言う。

ギャラリーにほかもある: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey)。
