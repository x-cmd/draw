---
x-title: 図の URL —— 一つの文法、八種類
x-desc: 'draw の図の URL の書き方:`n=` ノード(`id;type;label[;sub][;pos]`)、`e=` エッジ(`from;to[;label][;variant]`)、`b=` グループ(`label;id id`)。archmap、arch2、seq、uc、dataflow、lifecycle、erd、class がこの一組を共有する —— 加えて種類ごとのノード型の対照表。'
x-sidebar: 図の URL
x-keywords: 図の URL, アーキテクチャ図, シーケンス図, ユースケース, ERD, クラス図, ライフサイクル, データフロー, ノード構文, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の図の URL —— 一つの文法、八種類'
      inLanguage: 'ja'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# 図の URL —— 一つの文法、八種類

データチャートはフラットなパラメーター(`labels=`、`values=`、`series=`)を取る。
図は**プロパティ表**を取る。ノード、エッジ、グループはどれも、セミコロンで区切った
`id;type;label` の一行である。

このページの要点は、**一度学べば足りる**ことだ。アーキテクチャ図、シーケンス図、
ユースケース図、データフロー、ライフサイクル、ERD、クラス図は、同じ三つのパラメーターを、
同じ順序で、同じ区切りで読む。変わるのは*語彙*だけ —— その種類が受け付ける型名である。

## 1. 三つの行

```text
n=id;type;label[;sub][;pos]     one node     (repeat it)
e=from;to[;label][;variant]      one edge     (repeat it)
b=label;id id …                  one group    (repeat it)
```

### n= —— ノード

| フィールド | 必須 | 何か |
|---|---|---|
| `id` | はい | `e=` と `b=` で使う名前。文字、数字、ドット、ダッシュ、アンダースコア。句読点で始めてはならない |
| `type` | はい | ノードが*何であるか* —— 色、バッジ、形を決める。種類ごとに語彙がある(§3) |
| `label` | はい | ノード上の文字 |
| `sub` | いいえ | 小さめの二行目。中の `%0A` でさらに改行する —— ERD の表がフィールドを並べるやり方 |
| `pos` | いいえ | 置く場所。格子 `r0c1`、またぎ `r0c1w2`、またはピクセル `p40,80[,120x48]`。省くとエンジンがグラフを層で並べる(§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`、`type` = `be`、`label` = `API Gateway`、`sub` = `auth`、
位置 = 1 行 0 列、幅は二列。

末尾のセミコロンは無視される —— `n=api;be;API Gateway;;` は同じノードである。

### e= —— エッジ

```text
e=from;to[;label][;variant]
```

`from` と `to` はノードの id で、両方とも存在しなければならない。なければ 400 である。
`label` は線上の文字。`variant` は線の描き方を決める。

| 種類 | variant | 描くもの |
|---|---|---|
| archmap、arch2、dataflow、lifecycle、erd、class | `main` | メインフローを運ぶ線(より濃く、より太い) |
| 同じ種類 | `dash` | 副次の線(破線) |
| seq | `dash` | 返信 —— メッセージ行の最後のフィールド |
| uc | — | ラベル `<<include>>` / `<<extend>>` は線を破線にする |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= —— グループ

```text
b=label;id id …
```

セミコロンの後に書いたものは、そのラベルの下にまとめて枠で囲まれる。アーキテクチャ図では
システム境界、シーケンス図ではスイムレーン、ユースケース図ではシステムの箱である。
id は既に存在していなければならない —— グループはノードを作らない。`b=` を二度以上書けば、
グループも二つ以上になる。

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

任意の**第三フィールド**で枠の色を選ぶ —— パレット番号 1–10
(`b=AWS Region;cdn lb api;9`)。省くと draw は、その図のノード型が使っていない色を選ぶ。
枠が、囲んでいる箱に溶け込むことはない。

## 2. 位置

| 書き方 | 意味 |
|---|---|
| `r0c1` | 0 行、1 列 |
| `r0c1w2` | 0 行、1 列、幅は二列 |
| `r1c0h2` | 1 行、0 列、高さは二行 |
| `p40,80` | 左から 40 ピクセル、上から 80 ピクセル |
| `p40,80,120x48` | 同じ位置で、ちょうど 120×48 の箱 |

格子はゼロから数える。同じマスに二つのノードがあると 400 になる。

**位置を省くと**、エンジンが自分でノードを置く。アーキテクチャ、ライフサイクル、
データフロー、クラスの各面では、それが**階層レイアウト**になる。依存で順位を付け
(ソースが先、シンクが後)、層の中ではエッジが交差しないよう並べ、隣のノードに揃える。
グループ(`b=`)はそれぞれきつい箱になり、無関係なノードが中へ掃き込まれることはない。
位置を一つも書かない図でも、まだ読める。

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr`(既定)は層を横に並べる —— アーキテクチャは左から右へ読む。
- `dir=tb` は層を縦に積む —— 状態機械は上から下へ読む。
- `grid=N` は代わりに格子を求める。一行に N 個、書いた順に埋める。
- 一部のノードだけに位置を付けると、残りは左上ではなく隣のそばに着地する。

> **ライブラリ利用者へ**: パッケージ `@x-cmd/draw` が同梱するのは*汎用*の配置
> (書いた順に格子を埋める)である。より良いアルゴリズムはライブラリと一緒には公開されない。
> ライブラリはマウントポイントを残している。呼び出し側は自分のエンジンを差し込める
> (`renderArchCore({ layout })`)。URL にエンジンのパラメーターはない。
> エンジンを選ぶのは呼び出し側の仕事である。

**シーケンス図**では、位置は参加者が立つ列である(`r0c0`、`r0c1`、… —— 一行に多くの列)。
**ユースケース図**では位置は省ける。省くとアクターは左に、ユースケースは右の一列に並ぶ。

## 3. 種類ごとの語彙

文法は同じで、型名が違う。種類ごとに調べる必要があるのは、これだけである。

| 種類 | パス | ノード型 | 見た目 |
|---|---|---|---|
| アーキテクチャ | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | 色付きの箱 + 型バッジ |
| アーキテクチャ(v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | 無地の箱 |
| シーケンス | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | ライフラインの上の見出し箱 |
| ユースケース | `/draw/uc` | `actor` `uc` | 棒人間 / 楕円 |
| データフロー | `/draw/dataflow` | `process` `store` `source` `sink` | 長方形 / 円柱 / 円 |
| ライフサイクル | `/draw/lifecycle` | `state` `decision` `terminal` | 円 / ひし形 / 円 |
| ERD | `/draw/erd` | `table` `view` | フィールド一覧のある箱 |
| クラス | `/draw/class` | `class` `iface` `enum` | メンバー一覧のある箱 |

アーキテクチャの八つの型:

| 型 | 何か |
|---|---|
| `fe` | フロントエンド —— ブラウザ、アプリ、UI |
| `be` | バックエンド —— サービス、worker、API |
| `db` | データベース —— Postgres、Redis、ストア |
| `cloud` | クラウドまたはマネージドサービス |
| `sec` | セキュリティ —— auth、gateway、WAF |
| `bus` | バス —— キュー、トピック、ストリーム |
| `svc` | 汎用サービス |
| `ext` | 外部システム —— 第三者 |

その種類が知らない型を使うと 400 になり、知っている型の一覧が付く。エラーが、何を書けばよいかを示す。

## 4. 実例

データフロー。ノード四つ、エッジ三つ、ストア一つ。

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` —— source。二行目はなく、0 行 0 列。
- `n=extract;process;Extract rows;read %2B validate;r1c0` —— 副行のある process。
- `e=raw;extract;rows` —— ラベル付きのエッジ。両方の id があるので描ける。
- `store` は `store` なので円柱になる。`dash` は `process` なので長方形になる。

同じ文法で語彙を変えると、ユースケース図になる。

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. 複数行の文字

`sub` の中の `%0A` が行を折る。ERD の表がフィールドを並べ、クラスがメンバーを並べるのはこれである。

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

**ERD** と **class** では、各行が一つの段になる。名前は左、型は右で等幅、前にキーのバッジ。
行は括弧の*外*にある最初のコロンで分かれる。だからメソッドはパラメーターを保てる。
`charge(amount: Money): Result` は、メンバー `charge(amount: Money)`、型は `Result` である。

| 行 | 読み方 |
|---|---|
| `id:int (pk)` | 名前 `id`、型 `int`、主キー |
| `user_id:int (fk)` | 名前 `user_id`、型 `int`、外部キー |
| `slug:text (uk)` | 名前 `slug`、型 `text`、一意キー |
| `greet(): void` | 名前 `greet()`、型 `void` |
| `+ id:int` | `+` は UML の可視性マーカー(URL では `%2B` と書く) |

## 6. エンコーディング

区切り `;` `=` `,` `:` `/` `@` と `-` はそのまま残す。URL で意味を持つそれ以外はエスケープする。

| 文字 | 書き方 | 理由 |
|---|---|---|
| 空白 | `%20` | クエリ文字列では `+` も空白を意味するので、生の `+` は書かない |
| `+` | `%2B` | 文字としてのプラス |
| `&` | `%26` | パラメーターを分ける |
| `#` | `%23` | フラグメントの始まり |
| `<` `>` | `%3C` `%3E` | `<<include>>` のため |
| 改行 | `%0A` | 複数行の文字のため |

## 7. ブラウザで試す

図の種類ごとに explore ページがある。`/draw/explore/arch2?n=…`(`seq`、`uc`、`erd`、
`class`、`dataflow`、`lifecycle`、`archmap`、`mindmap` も同じ)。

ページは図と、**編集できる表にしたパラメーター**を示す。`n=` / `e=` / `b=` が一行ずつである。
値を変えると、入力と同時に図が描き直される。行を足せばノードかエッジが増え、行を消せば一つ減る。
間違えると、サーバー自身の苦情が原文のまま出る("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)")。図は最後に描けた版を残す。

**Copy Markdown** / **Copy HTML** が渡すのは、今組み立てた URL である。図はリンクであり、図の絵ではない。

## 8. 描画フラグ

| パラメーター | すること |
|---|---|
| `legend=0` | 下の凡例を出さない |
| `paper=1` | 図の下に薄い方眼を敷く —— 大きな図に、載せる「一枚の紙」を与える |
| `dir=lr\|tb` | 自動レイアウトの向き。層を横並び(既定)か、縦積みか |
| `bstyle=tint\|dash\|faint\|glow\|plain` | グループ(`b=`)の描き方。色のついた領域(既定、枠線なし) / 破線の枠 / さらに薄い破線 / 光る線 / ラベルのみ |
| `title=` | 図のタイトル |
| `w=` / `h=` | 最小の幅 / 高さ |
| `v=N` | 応答をある版に固定する |

**タイトルの位置。** どのチャート種も —— 中核のものも ECharts の層も —— タイトルを**左上**に置き、
その下の帯を空けて、描画領域がタイトルの下から始まらないようにする。ECharts の層では
タイトル位置を上書きできる(`title.left` / `title.top`)。上書きしたら、置いた場所から帯を空ける。

## 9. 別の種類、別の文法

三つの図パスはプロパティ表を使わない。それぞれ独自の標準があるからである。

| パス | パラメーター | 受け取るもの |
|---|---|---|
| `/draw/mindmap` | `n=` | パス。`n=Root/Child/Grandchild`。枝ごとに一つ |
| `/draw/mermaid` | `m=` | Mermaid フローチャートのソース |
| `/draw/gantt`、`/draw/gantt2` | `m=` | Mermaid Gantt のソース |

## 10. 落とし穴

- **エッジは、存在するノードにしか向けられない。** id の打ち間違いは 400 であり、線が黙って捨てられることはない。
- **ノードごとに `n=` は一つ。** id の重複は 400 である。
- **グループは id を列挙するだけで、作らない。**
- **位置は格子であり、ピクセルではない。** `p` の形を書いたときだけ別である。
- **型の語彙は種類ごとである。** `process` はアーキテクチャ図の型ではない。`fe` はデータフロー図の型ではない。
- **二つのノードの隙間より広いラベルは、列を押し広げる。** エンジンはラベルがノードの上に重ならないよう、列を広げて場所を作る。
