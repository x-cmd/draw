---
x-title: 'HTML レポートにグラフを描く — `<script>` 一行'
x-desc: 'draw のブラウザ入口。スクリプトを一行入れるとグラフが自分で描かれる — **バックエンドへのリクエストはない**。パラメータは /draw が受け取るものとまったく同じ — URL にあるものがグラフのすべて。'
x-sidebar: 'レポートにグラフ'
x-keywords: 'html レポート, script タグ, クライアントサイドレンダリング, csr, data-draw, グラフ埋め込み, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'HTML レポートにグラフを描く — draw のブラウザ入口'
      inLanguage: 'ja'
      about: 'x-cmd/draw のクライアントサイドレンダリング（CSR）ライブラリ'
---

# HTML レポートにグラフを描く

---

スクリプトを一行入れると、グラフは自分で描かれる — **バックエンドへのリクエストはない**。

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

それだけです。ページを開けばグラフはそこにある。レポートは素の静的 HTML でよい — サーバも、ネットワーク待ちも要らない。

---

## 1. 使い方は二つ

### A. 要素にパラメータを書く（いちばん簡単）

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

読み込み時にスクリプトは `[data-draw]` を走査して一つずつ描く。**あとから足した要素も描かれる**（実行時に組み立てるレポート向き）。

### B. 自分で呼ぶ（描く前に何かしたいとき）

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. パラメータは `/draw` が受け取るものと**まったく同じ**

ここが肝心です。**URL がデータ**。アドレスバーにあるもの*が*グラフです — レポートにそのまま写してください。

| パラメータ | 例 | 意味 |
|---|---|---|
| `type` | `type=bar` | グラフの種類（下記） |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | 単純なグラフのデータ |
| `series` | `series=App:1,2&series=Web:3,4` | 複数系列（コロンのあとが名前） |
| `title` / `unit` | `title=Monthly` | グラフ上のタイトルと単位 |
| `t` | `t=macaron` | スタイル族（`?t=` と同じ） |
| `scheme` | `scheme=light` | 明暗（既定はシステムに従う） |
| `w` / `h` | `w=760&h=420` | キャンバスの大きさ（省略すると種類の既定） |

⇒ アドレスバー（`/draw?type=bar&…`）と要素上（`data-draw="type=bar&…"`）で同じパラメータなら、**同じグラフ**になる。

v1 の種類（グラフ族）:

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. 絵ではなく、操作できる

- **ホバー**で値 / 名前 / その行が出る
- **凡例の項目をクリック**するとその系列が隠れる
- **凡例の項目をホバー**すると系列全体が光る

⇒ レポートのグラフは読めて調べられる。スクリーンショットではない。

---

## 4. ページを汚さない

- スキンの色変数は `svg.chart` に載る — ページへは**漏れない**
- 「Edit @X-CMD」のバッジはない（あれはサイト自身のページ用）
- 見た目は好きに。コンテナはあなたのものです

---

## 5. 自分で配る（オフライン / 社内網）

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ インターネットがなくても描ける。

---

## 6. 自分でビルドする（レンダラーを変えるとき）

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

レンダラーは `src/render/` にある。文字列を組み立てるので環境に依存しない（Worker では小さな DOM シム、ブラウザでは本物の DOM）。

---

**関連**: [パラメータ](/draw/docs/1-overview/07-params/) · [データ形式](/draw/docs/1-overview/04-data-and-api/)

---

## 7. どこから読むか（CDN）

| CDN | URL | 向き |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | 全世界 |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | 全世界 |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | 控え |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / バンドラー（**TS ソース**。ブラウザ用バンドルではない） |

ブラウザが要るのは **npm tarball の IIFE**（`dist/*.iife.js`）。JSR が配るのは TypeScript ソースで、Deno / Node / バンドラー向け。

大きさ: 球面の下地図（GeoJSON、0.5 MB ほど）と世界のデータは主バンドルに**入っていない**。球面を描くときは `@x-cmd/draw/globe`（投影 + 下地図）、必要なのが「どの国が、どの年に、どれだけか」だけなら `@x-cmd/draw/world`（数 KB）。
