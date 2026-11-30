---
x-title: シーケンス図 — 誰が誰に、どの順で話すか
x-desc: 'x-cmd/draw のシーケンス図（`/draw/seq`）。参加者は上に並び、メッセージは一行に一つ、時間は下へ進みます。パラメータ `e=` の順がメッセージの順です。パラメータ: `n=` 参加者、`e=` メッセージ（`from;to[;label][;dash]`）、`title=`、`w=/h=`。'
x-sidebar: シーケンス図
x-keywords: シーケンス図, draw, svg, uml, 相互作用, ライフライン
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のシーケンス図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 04-seq'
---

# シーケンス図 — 誰が誰に、どの順で話すか

本物のシーケンス図です。参加者は上に並び、メッセージはそれぞれ一行に落ち、時間は
下へ進みます。**URL のパラメータ `e=` の順がメッセージの順です** — 起きた順に
書いてください。

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![一つの要求](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `n=` | 参加者: `id;type;label[;sub][;pos]` — 参加者ごとに一つ | — |
| `e=` | メッセージ: `from;to[;label][;dash]` — 起きた順に繰り返す | — |
| `f=` | 分岐: `kind;guard;start;end` — メッセージの添字、両端を含む | — |
| `title=` | 図の題 | — |
| `w=` / `h=` | キャンバスの大きさ | 自然な大きさ |
| `v=` | 応答をある版で固定する | 最新 |

参加者の型は他と同じです。`fe`（あなたのアプリ）、`be`（サービス）、`db`
（ストア）、`cloud`、`ext`、`sec`、`bus`、`svc`。これらがヘッダの箱の色を決めます。

## 2. どう描かれるか

- **参加者**は一列に並びます。`pos`（`r0c0`、`r0c1`、…）が列を決めます。
- **ライフライン**は各参加者の箱から下へ伸びます。
- **メッセージ**は一方のライフラインから他方への矢印で、自分の行を占めます。
- **戻り**は同じ矢印を破線にしたものです。最後のフィールドに `dash` を書きます: `e=worker;app;200 with metadata;dash`。
- **活性化バー** — ライフライン上の細い棒 — はその参加者が忙しい区間を示します。受け取ったメッセージから、次に送るメッセージまでです。

## 3. フラグメント — alt / else / opt / loop

分岐は、覆うメッセージを囲む箱です。`f=kind;guard;start;end` がどれかを示します。
**メッセージの添字はパラメータ `e=` の順**で、ゼロから数えます。

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** と続く **`else`** は一つの箱を共有し、二つの分岐の間に破線の仕切りがあります。UML で「このうち一つが起こる」と言う書き方です。
- **`opt`**（任意）、**`loop`**、**`par`**、**`break`** はただの箱です。
- 種類は最初のフィールドなので、箱のラベルは `alt [ok]` と読めます。

## 4. 落とし穴

- **URL の順が時間の順です。** エンジンは並べ替えません。メッセージ 1 を一行目に、メッセージ 2 を二行目に描きます。
- **ラベルの `+` は符号化が必要です**（`%2B`）。クエリでは裸の `+` が空白になります。
- **未知の参加者へのメッセージは 400 です。** 矢印が黙って消えるのではありません。
- **参加者には `pos` が必要です**（`r0c0`、`r0c1`、…）。ないと別の参加者の上に重なります。
- **フラグメントの添字は存在しなければなりません。** メッセージが三つしかないのに `f=alt;ok;0;9` とすると 400 で、箱が黙って切られることはありません。
