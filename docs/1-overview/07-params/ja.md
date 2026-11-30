---
x-title: パラメータ —— 一つのセット、三つの入口（URL / CLI / npm）
x-desc: 'x-cmd/draw のパラメータ対照:同じ図を URL・CLI・npm の三通りで書く。URL エンコード規則と、図種ごとの呼び出し口。'
x-sidebar: パラメータ
x-keywords: パラメータ, URL, CLI, npm, エンコード, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のパラメータ'
      inLanguage: 'ja'
      about: 'x-cmd/draw 07-params'
---

# パラメータ —— 一つのセット、三つの入口（URL / CLI / npm）

**同じパラメータを、三通りに書く。** 意味も出力も同一です。入口を替えても、頭を切り替えなくて済みます。

## 三つの入口

| 入口 | 呼び出し方 | 向いている用途 |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | README、issue、PR に貼る。`format=png` で画像を保存 |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | 手元で描く。`.png` 拡張子ならラスタライズする |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | 自分のプログラムの中で描く。通信しない |

## 同じ図、三通りの書き方

| パラメータ | URL | CLI | npm |
|---|---|---|---|
| 図種 | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| 分類 | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| 数値 | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| タイトル | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| 単位 | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| スタイル | `t=evil` | `--theme evil`（または `--t evil`） | `{ t: 'evil' }` |
| 明暗 | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| サイズ | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| 数値ラベル | `num=all` | `--num all` | `{ num: 'all' }` |
| 繰り返しパラメータ | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> CLI の長いフラグはクエリパラメータ名そのものです（`--theme` = `t=`、`--width` = `w=`）。
> 知らないフラグはそのままクエリパラメータとして通り、繰り返したフラグは繰り返したパラメータになります。
> CLI は生のクエリ文字列も受け取れます:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`。

## URL エンコードの規則

| 文字 | 書き方 | 理由 |
|---|---|---|
| 空白 | `%20` | `+` ではない。クエリ文字列の `+` は空白として読まれる |
| `+`（本当のプラス） | `%2B` | 名前がプラスで始まるとき（`C++`） |
| `&` | `%26` | パラメータの区切りだから |
| `=` | `%3D` | キーと値の区切りだから |
| `;` | `%3B` | アーキテクチャのノード構文がセミコロンを使う。名前の中ではエスケープする |
| `#` | `%23` | フラグメントの始まりだから |
| `<` `>` | `%3C` `%3E` | `<<include>>` のような UML 記法のため |
| 中国語 | パーセントエンコード | ブラウザが行う。手書きの URL は UTF-8 にする |

`;` `=` `,` `:` `/` `@` はエスケープ不要です。アーキテクチャの `n=` `e=` `b=` 構文が、これらでフィールドを分けます。

## 図種ごとのエンドポイント

| 入口 | エンドポイント | 図種 |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | ECharts の重ね層:力指向グラフ、円環の関係、サンバースト、ツリーマップ、ファネル、テーマリバー、地図… |
| **arch2** | `/draw/arch2?n=…&e=…` | アーキテクチャ v2（型で色分け、凡例つき） |
| **archmap** | `/draw/archmap?n=…&e=…` | アーキテクチャ（素の箱） |
| **mermaid** | `/draw/mermaid?m=…` | Mermaid のフローチャート |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | シーケンス、ユースケース、ERD、クラス、データフロー、ライフサイクル |
| **gantt / gantt2** | `/draw/gantt?…` | ガント |
| **mindmap** | `/draw/mindmap?n=…` | マインドマップ |
| **tokei** | `/draw/tokei?langs=…` | コードの構成 |

## 二つのリンク、二つの仕事

| リンク | 何か |
|---|---|
| `https://x-cmd.com/draw?type=…` | **画像** — SVG/PNG。そのまま埋め込める |
| `https://x-cmd.com/draw/explore?type=…` | **エディタ** — 表の横に図。セルを変えると描き直し、そこから画像 URL をコピーする |

デモページ（`/draw/demo`）の各カードには「画像 URL をコピー」ボタンがあり、コピーされるのは一つ目です。
