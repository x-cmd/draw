---
x-title: 四象限図 — 2×2 の意思決定マトリクス
x-desc: 'x-cmd/draw `type=quadrant` の早見表。事業判断の図の一群です。2×2 マトリクス（BCG、アイゼンハワー）と二軸の十字（優先順位づけ）。パラメータ: `quadrants=` 四つのセル名、`quaddescs=` 四つの注記、`quadlabels=` セルごとの追加ラベル、`frame=box|cross`、`xlabel=`/`ylabel=` 軸の題、`xlow=`/`xhigh=`/`ylow=`/`yhigh=` 軸端、`items=` 点（`name@x,y`、0..1）。'
x-sidebar: 四象限図
x-keywords: 四象限図, draw, svg, BCGマトリクス, アイゼンハワーマトリクス, 意思決定マトリクス, 2x2マトリクス, 優先順位
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の四象限図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 01-quadrant'
---

# 四象限図 — 2×2 の意思決定マトリクス

枠は二つ、図の種類は一つです。

**マトリクス枠**（`frame=box`。セルを渡したときの既定）— 角を丸めたパネルに
ラベル付きのセルが四つ、矢印つきの軸が二本。BCG の成長・シェア・マトリクス:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![BCGマトリクス](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

アイゼンハワーの緊急・重要マトリクス:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![アイゼンハワー・マトリクス](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**十字枠**（`frame=cross`）— 中央で交差する矢印つきの二軸だけです。四つの端に
ラベルがあり、点は座標で置きます。セルがなく、軸と項目だけのときに使います。
たとえば施策をコストと戦略的価値で並べるときです:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![優先順位づけ](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## パラメータ

| パラメータ | 意味 | 既定 |
| --- | --- | --- |
| `quadrants=` | セル名四つ、カンマ区切り — **左上、右上、左下、右下** | — |
| `quaddescs=` | セルの注記四つ、**セミコロン**区切り（同じ順） | — |
| `quadlabels=` | セルごとの追加ラベル。四つの組を `;` で分け、組の中のラベルは `\|` | — |
| `frame=` | `box`（マトリクス）または `cross`（軸のみ） | セルがあれば `box`、なければ `cross` |
| `xlabel=` / `ylabel=` | 軸の題。正の端のそばに描く | — |
| `xlow=` / `xhigh=` | 横軸の端のラベル | `低` / `高` |
| `ylow=` / `yhigh=` | 縦軸の端のラベル | `低` / `高` |
| `items=` | 点: `name@x,y`、セミコロン区切り。`x`/`y` は 0..1 | — |
| `d=` | 仕様全体を JSON で | — |
| `title=` | 図の題 | — |

セルは**任意**です。軸ラベルだけの図は十字枠を描き、`items=` だけの図は軸と点を描きます。

## `d=` の形

```json
{
  "title": "BCG 增长-份额矩阵",
  "xlabel": "相对市场份额", "ylabel": "市场增长率",
  "xlow": "低", "xhigh": "高", "ylow": "低", "yhigh": "高",
  "groups": [
    { "name": "问题业务", "note": "高增长 · 低份额 —— 要么投钱翻盘,要么及时止损" },
    { "name": "明星业务", "note": "高增长 · 高份额 —— 加投资源守住份额" },
    { "name": "瘦狗业务", "note": "低增长 · 低份额 —— 收缩或剥离,别再投钱" },
    { "name": "现金牛", "note": "低增长 · 高份额 —— 收割现金,反哺主业" }
  ],
  "items": [{ "name": "新业务", "x": 0.82, "y": 0.86 }]
}
```

セルには名前、注記、脇の追加ラベルを持たせられます:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## 落とし穴

- **セルの順は固定**です。左上、右上、左下、右下 — 読む順です。順を間違えてもエラーにはならず、別の図になるだけです。
- **セルを渡すならちょうど四つ**です。少ないか多いと 400 になります。セルをまったく渡さないと十字枠（軸のみ）になります。
- **`quaddescs=` はセミコロン区切り**です。注記にはしばしばカンマがあり、カンマはセル名のために取ってあります。
- **点の座標は 0..1**（0 = 軸の低い端、1 = 高い端）です。範囲外は切り詰められ、拒否はされません。
- **軸端のラベルの既定は 低/高**です。中国語以外の読者には `xlow`/`xhigh`/`ylow`/`yhigh` を設定します。
