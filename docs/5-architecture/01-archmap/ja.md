---
x-title: 'アーキテクチャ図 — マスは人が置き、線は描画側が引く'
x-desc: 'x-cmd/draw のアーキテクチャ図（`/draw/archmap`）。ノードは格子に置き、辺は描画側が通し、境界でグループにします。パラメータ: `n=` ノード（`id;type;label[;sub][;pos]`）、`e=` 辺（`from;to[;label][;variant]`）、`b=` 境界（`label;id id`）、`t=` スタイル（base/mono/soft）、`grid=`、`title=`、`w=/h=`。'
x-sidebar: 'アーキテクチャ図'
x-keywords: 'アーキテクチャ図, architecture diagram, draw, svg, トポロジ, システム設計, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw アーキテクチャ図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 01-archmap'
---

# アーキテクチャ図 — マスは人が置き、線は描画側が引く

箱に名前を付け、どれがどれを指すかを書きます。描画側が箱の大きさを測り、渡した
格子に詰め、線を回り道させ、境界のグループを描きます。位置を手で計算する必要は
ありません。

## 例（見えているのは URL が渡したものです。クリックで対話ページへ）

### 三層のウェブアプリ

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`Data Layer` の箱は**境界**です。そこに名を挙げた二つのノードが一緒に枠取られ、
どの層が誰のものかが一目で分かります。

### 同じ図を、残りの二つのスタイルで

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` は塗りを落として線画だけにします。コピーしても潰れません。`soft`（下）は
淡い色の版です。

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### 名前空間の境界を持つ Kubernetes のトポロジ

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `n=` | ノード一つ。`id;type;label[;sublabel][;position]`。ノードごとに一回 | — |
| `e=` | 辺一つ。`from;to[;label][;variant]` | — |
| `b=` | 境界一つ。`label;id id …` | — |
| `t=` | スタイル。`base`、`mono`（線画）、`soft`（淡色） | `base` |
| `grid=` | 格子を 1–12 列に固定する | 自動 |
| `title=` | 図の題 | — |
| `w=` / `h=` | 最小の幅 / 高さ | 自然な大きさ |
| `v=` | 応答をある版に固定する | 最新 |

## 2. 新しい顔: `/draw/arch2`

URL の型は同じ（`n=` / `e=` / `b=`）で、顔が違います。ノードの種類に色が付き、
各ノードに種類の印が乗り、図の末尾に凡例が付きます。

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` は一行も変わらず、元の場所にあります。人に見せる図は
`/draw/arch2` を使います。v2 では境界の枠に色が付きます。任意の第三フィールドで
色番号を指定でき（`b=AWS Region;cdn lb api;9`）、書かなければ draw が、ノードの
種類が使っていない色を選びます。箱を回り込む辺は、自分が属する枠の中に留まります。

## 3. ノードの行

```
n=id;type;label[;sublabel][;position]
```

- **id** — `e=` と `b=` で参照する名前。文字、数字、ドット、ハイフン、アンダースコア。数字や句読点では始められません。
- **type** — 箱が何か。色とアイコンが決まります。

| 種類 | 何か |
|---|---|
| `fe` | 画面側 — ブラウザ、アプリ、画面 |
| `be` | サーバ側 — サービス、プロセス、API |
| `db` | データベース — Postgres、Redis、保管庫 |
| `cloud` | クラウドまたは管理されたサービス |
| `ext` | 外部のシステム — 第三者 |
| `sec` | セキュリティ — 認証、ゲートウェイ、WAF |
| `bus` | バス — キュー、トピック、ストリーム |
| `svc` | 汎用のサービス |

- **label** — 箱の中の文字。
- **sublabel** — 二行目の小さい文字。省ける。
- **position** — 箱の位置。省ける。格子のマス `r0c1`（0 行 1 列）か、二列にまたがる `r0c1w2`。ピクセルなら `p40,80`、大きさまで指定するなら `p40,80,120x48`。

位置を省くと、描画側が渡した順に箱を詰めます（`/draw/arch2` はもう一段うまく、
依存関係で層に分け、交差を少なく配置します。
[図種の URL](../../1-overview/06-diagram-urls/en.md) を参照）。

## 4. 辺の行

```
e=from;to[;label][;variant]
```

- **from** / **to** — ノードの id。両方とも存在しなければなりません。
- **label** — 線の上の文字。
- **variant** — 本流の線は `main`、脇の線は `dash`。

## 5. 境界の行

```
b=label;id id …
```

セミコロンの後に名を挙げたものは、その名前の下にまとめて枠取られます。メンバーの
ない境界は 400 です。

## 6. 落とし穴

- **辺は存在するノードにしか向けられない** — id の打ち間違いは 400 で、線が静かに消えるのではありません。
- **ノードごとに `n=` 一つ。** id の重複は 400 です。箱にはそれぞれ自分の id が要ります。
- **境界はメンバーを id で列挙する**。空白区切り。ノードは作りません。
- **位置は、`p` の形を書かない限りマスであってピクセルではない。** 位置のないノードは描画側が詰めます。
- **`grid=` は列数を決める**（1–12）。詰めたノードに対してです。マスを明示したノードは場所を保ちます。
