---
x-title: 'チャートテンプレートとパラメータ置換 — 短いリンク、編集できるチャート、コントリビュートできるテンプレート'
x-desc: 'チャートテンプレートはそれ自体が一つの完成したチャートである — 配色、グリッド、軸、系列の種類、ラベル、そしてデータまで揃っている。開くだけでそのまま実例になり、URL には変更した箇所だけを「パス → 値」のフラットなマップとして載せる。短いリンク、編集できるチャート、そしてどちらで開いても同じ一枚の絵。'
x-sidebar: 'チャートテンプレート'
x-keywords: 'datalink, テンプレート, url, 短縮リンク, 編集可能なデータ, チャートテンプレート, x-cmd/draw, エージェント, ai コンテキスト'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'チャートテンプレートとパラメータ置換 — 短いリンク、編集できるチャート、コントリビュートできるテンプレート'
      inLanguage: 'ja'
      about: 'x-cmd/draw がチャートテンプレートで URL を短く編集可能に保つ仕組みと、テンプレートの追加方法'
---

# チャートテンプレートとパラメータ置換

> **テンプレートが絵を持ち、リンクが変更分を持つ。**
> 同じ考え方をリンクの側から語ったのが [datalink.ac](https://datalink.ac)。

---

## 1. 「チャート丸ごと URL に入れる」が破綻する理由

ECharts の `option` は小さくない。タイトル、サブタイトル、2 本の軸、3 つの系列、凡例、出典行を備えたまともな構成なら、値を一つ入れる前の JSON だけで 2〜3 KB ある。URL エンコードすれば 4〜6 KB のリンクだ。実際に公開されるチャート — 注釈付きの 36 点の時系列や、全点にラベルが付いた 43 点の散布図 — ともなれば **12〜15 KB** に達する。

それだけ長いリンクは、どこにも貼れない。GitHub の Issue コメントでは切り詰められ、Slack では何行にも折り返され、README バッジに 15 KB のクエリ文字列を渡せばレンダラーが壊れる。「この図をそのまま共有したい」という当たり前の動きが、いちばん欲しい場面で静かに動かなくなる。

よくある対処法は、データを削ってリンクを短くすることだ。だがそうすると、リンクはもはやチャート*そのもの*ではなく、チャートを指すただのポインタになる。手元に残るのは数字の「絵」だけで、数字そのものは失われる。

## 2. 役割を分ける — テンプレートが絵を持ち、リンクが変更分を持つ

チャートテンプレートは**それ自体が完成した一つのチャート**だ。配色、フォント、グリッド、軸のスタイル、系列の種類、ラベル、凡例、*そしてデータ*まで入っている。開けばそのままそのチャートが出る。`?tpl=trend-line` は定義どおりの図をそのまま描画する。

だからリンクには**変更した箇所だけ**を載せればいい。

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

仕組みはこれだけだ。

- **テンプレートがデフォルトになる。** 開くこと自体が*そのまま実例*になる — 数十文字の URL で既製のチャートが手に入る。
- **パラメータが値を置き換える。** `d=` は *option 内のパス*から値へのフラットなマップだ。指定されたパスだけが置き換わり、残りはすべてテンプレートの値を保つ。
- **パスは ECharts の語彙そのまま**（`title.text`、`xAxis.data`、`series[0].data`）⇒ エージェントは新しい記法を覚える必要がなく、人間も手で直接書き換えられる。
- **どの属性でも置換できる** — テンプレートはコンテンツの居場所を示すだけで、変更範囲を閉じ込めたりはしない。

### パラメータセットの例

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

形は一つ、リンクも一本 — **テンプレート＋変更分**。テンプレートは常にそこにある（エディタではチャートの横のパネルに表示される）ため、リンク側でベースのデータを繰り返す必要はない。

## 3. 6 つのチャート、6 本の短いリンク

どれも 1 本のリンクだ。開けばそのチャートが表示され、リンク内の数値を一つ変えればチャートも追従する。

**2 系列のトレンド** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**リリース時間帯のヒートマップ** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**棒グラフと比率の 2 軸チャート** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**ラベル付き散布図** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**フロー（サンキー図）** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**マイルストーンのタイムライン** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

カスタマイズするときは、変えたいパスを指定するだけでいい。

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. 現在同梱されているテンプレート

| id | 用途 |
|---|---|
| `trend-line` | 順序付き軸上の複数系列トレンド |
| `bar-compare` | 2 つ以上のグループを並べて比較 |
| `bar-rank` | 横向きのランキング（長い項目名向き） |
| `combo-bar-line` | 棒と比率の 2 軸表示 |
| `radar-compare` | 多次元のスコアカード |
| `pie-share` | 全体に占める割合 |
| `stacked-bar-share` | 時間経過に伴う構成比の変化 |
| `treemap-share` | 面積で表す全体に対する割合 |
| `scatter-labeled` | 2 指標の散布図（全点に名前付き） |
| `heatmap-matrix` | 2 つの離散次元のクロス集計 |
| `sankey-flow` | 流量の行き先 |
| `funnel-convert` | 段階ごとのコンバージョン |
| `timeline-milestone` | 日付付きイベントの時系列軸 |
| `gauge-kpi` | いま現在の単一指標値 |
| `candlestick-price` | 時系列の四本値（OHLC） |

上からスタイルを重ねることもできる。`tpl=trend-line.compact`（余白を詰め、凡例を省く）や `tpl=trend-line.labels`（値ラベルを表示）があり、`tpl=trend-line.compact.labels` のように重ね掛けもできる。

## 5. テンプレートをコントリビュートする

テンプレートはこのリポジトリの [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) にある。エージェント用スキルがパッケージングされるのと同じフォルダなので、スキルはネットワークなしでもテンプレートを読み取れる。

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

テンプレートファイルは、完全な ECharts の `option` に `$tpl` ブロックを足したものだ。

```json
{
  "$tpl": {
    "title": "Trend line",
    "cat": "trend",
    "keywords": ["line", "trend", "timeseries"],
    "desc": "Multi-series trend over an ordered axis.",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "Quarterly revenue" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "Revenue", "type": "line", "data": [120, 168] }]
}
```

- `content` が契約になる — **URL に値を含めるべきパスの一覧**だ。エディタはこれらを必ず書き出すため、このテンプレートから作られたリンクはタイトル、ラベル、系列名、数値を自前で持つ。
- スタイルレイヤーはパスから値へのフラットなマップで、ベーステンプレートの上に重ねて適用される。
- `npm run templates` でバンドル用のコピーと `index.tsv` を再生成する。古いまま残っていると `npm run templates:check` が失敗する。

あとは Pull Request を開けばいい。サイトのテンプレート一覧にも載せたい場合は PR で一言添えてほしい — ギャラリーも同じインデックスを読んでいる。

## 6. 関連リンク

- **サイト** — <https://www.x-cmd.com/draw> — エディタ、ギャラリー、テンプレートピッカー。
- **ドキュメント** — <https://www.x-cmd.com/draw/docs/> — このページと周辺の解説。
- **リンク側から見たコンセプト** — <https://datalink.ac> — 「リンク内のデータをエージェントにはコンテキストとして、人間には視覚として届ける」という同じ発想の解説。
- **リポジトリ** — <https://github.com/x-cmd/draw> — ライブラリ、テンプレート、スキル。
