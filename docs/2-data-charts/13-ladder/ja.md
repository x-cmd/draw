---
x-title: ラダーとバタフライラダー —— 一行に二つの型番
x-desc: 'x-cmd/draw のラダー（type=ladder）とバタフライラダー（type=butterfly-ladder）。一行に型番が二つ、段（S/A/B/C）が隣り合う行をまとめる。データはファイルに置ける（src=）ので、千行でも URL は膨らまない。'
x-sidebar: ラダー
x-keywords: ラダー, バタフライラダー, 段, ハード順位, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ラダーとバタフライラダー —— 一行に二つの型番'
      inLanguage: 'ja'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# ラダーとバタフライラダー —— 一行に二つの型番

## 二つの図

| 図 | 形 | いつ |
|---|---|---|
| **ラダー** `type=ladder` | 片側を順位で並べる | 一社の順位（GPU、CPU） |
| **バタフライラダー** `type=butterfly-ladder` | 両翼で一つの梯子 | 二社の正面対決（NVIDIA 対 AMD/Intel） |

`type=butterfly` との違い。butterfly は**汎用**の二系列図（人口ピラミッド、年齢ごとの「オン対オフ」）で、両側は**行ラベルを一組共有**する。ラダーが要るのは**一行に二つの型番**で、**段に分けられる**こと。意味も読み方も別物です。

## データモデル: 片側は名前と値のリスト

名前と値はもう別れません（昔の `labels=` は平行な配列で、一行に名前は一つしか出ませんでした）:

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- 各項目で `label` / `value` は必須、`tier` は任意
- 短い書き方もある（名前と値はカンマ区切り。名前の中のカンマは避ける）:

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## 段: 行の性質

`tier` は名前の一部ではない。同じ段の行は**並んで座り**、段と段のあいだに区切り線が走り、段の名（S / A / B / C）は左の列に出る。

読み方は「まず段、次にその中でどちらが強いか」。

## 並べ方は全体だが、二つの組に分かれる

両翼のカードは**一つの梯子**になる。強さで**全体を**並べ、別々の順位表にはしない:

| `match=` | 並べ方 | 読み方 |
|---|---|---|
| `rank`（既定） | **完全にずらす**: 一つの梯子、強い者が先。**一行にカードは一枚**、自分の側だけ、反対側は空 | 上から下へ辿る一つの梯子 |
| `value` | **突き合わせ**: 右の各カードを、左がちょうど強い行へ**持ち上げる**（`left[n] >= right > left[n+1]`）。右の順序はそのまま | 「この二枚はほぼ同じ。どちらが速いか」 |
| `tier` | **段ごと**: まず全体を並べ、右翼を**塊ごとに**持ち上げ、同じ段のカードが同じ行に来る。一塊の行数は長い側に合わせるので、**どちらの翼も空きを残せる** | 「同じ段を並べる。片方に無ければ、その行は空のまま」 |

| `ticks=` | どの目盛り線を描くか（`1000,2000,3000`）。無ければ自動で選ぶ | 数字が立つ場所 |
| `stripbrand=1` | 名前からブランドを落とす（`GeForce RTX 5090` → `RTX 5090`）。色がすでに NVIDIA を示している | 名前が短くなる |
| `color=` | 片側（または一枚）の色。既定は名前で決まる: **NVIDIA は緑、AMD は赤、Intel は青** | ブランドの色 |

`rank` では両翼が**一つの目盛りを共有**するので、翼をまたいで長さを比べられる。

## ファイルに置くデータ: `src=`

ラダーは千行になり得る。URL には多すぎる（ブラウザは数千文字、プロキシは数 KB で切る）。仕様は JSON ファイルに置き、URL はリンクだけを持つ:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

onepage の `?src=` と同じ規則。github の blob リンクは自動で raw になる。ループバックと私設アドレスは拒む。上限は 1MB。

## 関連

- [バタフライ図](../11-butterfly/en.md) — 汎用の二系列図
- [横棒](../03-hbar/en.md) — 片側の順位
