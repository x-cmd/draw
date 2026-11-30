---
x-title: 'バタフライチャート — 二つの系列を背中合わせに'
x-desc: 'x-cmd/draw のバタフライチャート（`/draw?type=butterfly`）。二つの棒系列が共通の中心軸を挟んで向かい合い、左右はそれぞれ積み上げられ、どちらかに独自の目盛りを持つ折れ線を載せられます。パラメータ: `labels=`、`left=`、`right=`、`line=`、`lineside=`、`dir=lr|tb`、`title=`、`unit=`、`w=/h=`。'
x-sidebar: 'バタフライチャート'
x-keywords: 'バタフライチャート, butterfly chart, トルネードチャート, 人口ピラミッド, 発散棒グラフ, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw バタフライチャート'
      inLanguage: 'ja'
      about: 'x-cmd/draw 11-butterfly'
---

# バタフライチャート — 二つの系列を背中合わせに

横棒グラフが答えられるのは「どちらが長いか」だけです。二つのものを並べて比べる
なら、図が二枚要ります。**バタフライチャート**は二つの系列を一本の中心軸の左右に
背中合わせで置きます。長さがそのまま比べられ、場所は半分で済みます。

同じ形には別の名前もあります。カテゴリを大きさ順に並べたものは**トルネードチャート**、
年齢 × 性別なら**人口ピラミッド**、ゼロの基準線の周りに広がるものは広く
**発散棒グラフ**と呼ばれます。draw ではバタフライチャートと呼びます。

## 例（見えているのは URL が渡したものです。クリックで対話ページへ）

### 経過日数ごとの、開いた件数と閉じた件数

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### 二つのエンジン: ピークメモリとディスク上のデータ

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### 年齢別の人口 — 同じ図を立てたもの

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### 棒と折れ線 — 単位が違い、目盛りも違う

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### 同じ図の四つの見た目 — すっきり / トラック / 目盛り線 / 両方

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. 左右で別の名前（ラダー用）

既定では左右が一行ぶんの名前を共有します。左翼が NVIDIA のカード、右翼が AMD の
カードというラダーでは、**一行に二つの別の型番**が要ります。左右それぞれに名前を
渡します。

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

どちらかに独自の名前を付けると、共有のラベル列は描かれません。各側の外側の縁に
ラベルが付きます。JSON 形式では `left.labels` / `right.labels` です。

## 1. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `labels=` | カテゴリ。`lr` では行、`tb` では列 | — |
| `llabels=` | **左側**独自の行名（一行が NVIDIA のカードと AMD のカードになるラダー） | 共有の `labels` |
| `rlabels=` | **右側**独自の行名 | 共有の `labels` |
| `left=` | 一方の系列。`Name:v,v,v`。積み上げは `name:v,v;name:v,v` | — |
| `right=` | もう一方。書き方は同じ | — |
| `line=` | 独自の目盛りを持つ折れ線。`Name:v,v,v` | — |
| `lineside=` | 折れ線が座る半分。`left` / `right` | `right` |
| `dir=` | `lr`（左右に伸びる）または `tb`（上下に伸びる） | `lr` |
| `title=` | 図の題 | — |
| `unit=` | 単位。凡例に出る | — |
| `w=` / `h=` | キャンバスの大きさ | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | スタイルの族。`base`（既定。すっきり: トラックなし、目盛り線なし）、`track`（各棒の背後に薄いトラック）、`grid`（左右の縦の目盛り線）、`scale`（両方） | `base` |
| `d=` | JSON 形式（下記） | — |

**JSON 形式** — 短い形式では言えないときに使います。

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

複数の区間を持つ側は `"segments": [{"name": "code", "values": [...]}, …]` と書きます。
中心から外へ積み上がります。

## 2. 四つの変種

データの形は一つで全部をカバーします。

| 変種 | 指定のしかた |
|---|---|
| **素の形** — 二つの系列を背中合わせ | `left=` + `right=` |
| **積み上げ** — 各側が区間の積み重ね | `left=code:1,2;comments:3,4`（区間のあいだはセミコロン） |
| **立てる** — カテゴリが列になる | `dir=tb` |
| **棒と折れ線** — 一方を折れ線にする | `line=Name:v,v,v&lineside=right`（その側の棒は渡さない） |
| **棒の上に折れ線** — 折れ線は独自の目盛り | `line=…` を `left=` / `right=` と一緒に |

左右の棒は**目盛りを一つ**共有します。長さを比べられるのが、この図の意味です。
折れ線はいつも**自分の目盛り**を持ちます。単位が違うことが多いからです。

## 3. 四つの見た目（`t=`）

トラックも目盛り線も「空のものです」。棒が届かないトラックの残りは灰色で、
目盛り線には数字がありません。読む人は灰色をデータの一部、線を残った足場と
取ります。だから**既定はすっきり**です。棒と、棒の端の値と、凡例だけです。

| `t=` | 見た目 | いつ |
|---|---|---|
| `base`（既定） | トラックなし、目盛り線なし | ふだんはこれ |
| `track` | 各棒の背後に薄いトラックを足す | この側がどこまで届きうるかを見せる |
| `grid` | 両側に縦の目盛り線を足す | 目盛りの間隔を見せる |
| `scale` | トラック + 目盛り線 | 「これは定規だ」という完全な見た目 |

値はもともと棒の端に書いてあります。トラックと線を外しても**情報は減りません**。
棒だけでも読めます。

## 4. explore のページで

`/draw/explore?type=butterfly&…` は図とパラメータを編集できる表にします。
カテゴリごとに一行、区間ごとに一列です。値を変えると図が描き直され、URL も
追従します。

## 5. 落とし穴

- **単位は凡例に書き、軸には置かない。** `unit=GB` ではなく `left=peak memory (GB):…` と書きます。軸の下に「1k」を見つけても、それがメガバイトだとは分かりません。見る場所は凡例だけです。
- **左右は棒の目盛りを共有する。** 一方が GB、もう一方がバイトだと、図は嘘をつきます。先に換算するか、二つ目の数を折れ線に載せてください。
- **URL の `+` は空白。** プラスで始まる名前は `%2B` と書きます。
- **名前は、読む人が比べるものです。** `Opened` と `Closed` は `系列 A` と `系列 B` に勝ります。
