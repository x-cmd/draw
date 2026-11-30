---
x-title: コード構成 — tokei の数字を図にする
x-desc: 'x-cmd/draw のコード構成図（`/draw/tokei`）。`tokei --output json` の JSON を受け取り、言語ごとに積み上げ棒を一本描く。内訳はコード、コメント、空行。パラメータ: `d=` tokei の json、`title=`、`unit=`、`w=/h=`、`t=`、`scheme=`。'
x-sidebar: コード構成
x-keywords: コード構成, tokei, draw, svg, リポジトリ統計, 言語統計
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のコード構成図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 10-tokei'
---

# コード構成 — tokei の数字を図にする

`/draw/tokei` は `tokei --output json` が印字する JSON を受け取り、こう描く。
言語ごとに一本の棒を、**コード**、**コメント**、**空行** に分ける。

## 例（URL がそのまま絵になる。クリックで操作画面へ）

### 一つのリポジトリの言語

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![コード構成](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

同じ絵を普通の棒グラフの入口で出す —— `stack=1` と三つの系列:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![コード構成 · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. 四つの並べ方

`?layout=` で形を選ぶ。既定は積み上げ棒。残りの三つは
[バタフライチャート](../11-butterfly/en.md) と同じやり方でデータを広げる。

| `layout=` | 描かれるもの |
|---|---|
| `bar`（既定） | 言語ごとに積み上げ棒一本 —— コード、コメント、空行。入力にファイル数があるときは、**ファイル数の折れ線を右の専用軸**に載せる（ファイル数と行数は同じ尺度ではない。一本の軸に載せると嘘になる） |
| `butterfly` | 左がコード、右がコメント＋空行（尺度は一つなので長さを比べられる）。ファイル数は左側に折れ線で重ねる |
| `files` | 左がファイル数、右が三つの行数 —— 尺度は二本。単位が違うため |
| `tb` | 同じデータが立つ。棒は左右ではなく、上下に伸びる |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. 数字の渡し方は二つ

**短い方 —— `langs=`。こちらを推す:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

各項目は `言語:コード:コメント:空行[:ファイル数]` で、カンマ区切り。
後ろの三つは省ける。JSON の形よりおよそ八倍短く、
人でもエージェントでも、エスケープを外さずに読める。任意の四つ目の数は
**ファイル数**で、ファイル数の折れ線と `files` の並べ方がこれを描く。

**機械向け —— `d=`。`tokei --output json` が印字する JSON:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

どちらからも同じ絵が出る。JSON の形は tokei 自身の出力をそのまま受け取る。
ファイルごとの明細も含む。`reports` の件数がファイル数なので、
tokei を一回フルで回せばファイル数の折れ線が付いてくる。プロパティの形は README に置く用。

## 3. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `langs=` | 短い形: `Lang:code:comments:blanks[:files]`、カンマ区切り | — |
| `layout=` | `bar`（既定）、`butterfly`、`files`、または `tb` | `bar` |
| `d=` | JSON の形（tokei 自身の出力、または削った部分集合） | — |
| `title=` | 図のタイトル | — |
| `unit=` | 値の脇に出す単位 | — |
| `w=` / `h=` | キャンバスの大きさ | 760 × 440 |
| `t=` | 見た目（棒の系統） | — |
| `scheme=` | `dark` / `light` | 自動 |

## 4. 入力

`tokei --output json` は言語ごとにオブジェクトを一つ印字する:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

出力全体が使える —— ファイルごとの `reports` と `children` は読んだあと
捨てられ、使うのは言語ごとの三つの合計だけ。言語ごとにその三つの数だけ残した
削ったオブジェクトでも動く。URL を短くしたいときはこちら。

エンドポイントが代わりにやることは二つ:

- tokei が足す `Total` 行は柱として**描かない**。
- 言語は合計の**大きい順**に並ぶ。

## 5. tokei からそのまま POST

POST の本体がその JSON なので、全体が一本のパイプになる:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. PR が変えた分だけ

pull request では、diff が触れたファイルに tokei を走らせる:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

そしてそれを送る。図が示すのはリポジトリ全体ではなく増分 ——
レビューする人が本当に欲しい数。同じやり方で、リリースに
「前のタグから何が変わったか」の図が付く。

## 7. 落とし穴

- **入力は tokei の形でなければならない** —— `言語 → {code, comments, blanks}` のオブジェクト。それ以外は 400 で、メッセージに期待する形が入る。
- **中身のない言語は落とされる** —— コードもコメントも空行もゼロの言語には柱が立たない。
- **数えているのは行で、バイトではない** —— tokei の `code` はコード行数。この図はファイルサイズについて何も言わない。
- **`t=` が決めるのは色で、形ではない** —— 図は常に積み上げ棒。形を変えるなら普通の `type=bar` を使う。
