---
x-title: 分析レポート — レポートを形づくる数
x-desc: 'x-cmd/draw のショーケース: 分析レポート。負荷に対するレイテンシ、CI の合格率ゲージ、レーダーの成績表、量と率、売上とマージン、テスト時間の広がり、それぞれの実 URL です。'
x-sidebar: 分析レポート
x-keywords: '分析レポートの図, ダッシュボード, draw ショーケース, svg, メトリクス'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の分析レポートショーケース'
      inLanguage: 'ja'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# 分析レポート — レポートを形づくる数

四半期レポート、健全性ダッシュボード、デザインレビューが繰り返し手を伸ばす、一握りの形です。

### 負荷に対するレイテンシ — 曲線が曲がるところ

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![負荷に対するレイテンシ](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

点は一つが一つの測定です。雲の形が、レイテンシがなだらかに悪くなるのか、崖から落ちるのかを告げます。

### 今すぐ一つの数 — CI の合格率

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![CI の合格率](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

ゲージは、一目で読んでほしい一つの数に合う形です。

### 成績表 — 五つの軸、一枚の絵

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![ビルド品質](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

プロファイルのためのレーダー: `Speed`、`Tests`、`Coverage`、`Docs`、`Release` — 表の代わりの一枚の絵です。

### 量と率 — 二つの尺度、一つの図

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![ダウンロードと成長](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

絶対数は棒、率は線です。`combo` の図が両方を一つの枠に収めます。

### 売上とマージン — 定番の組

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![売上とマージン](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

同じ `combo` の形を印刷向けに整えたものです。売上は柱、マージンは線です。

### テスト時間 — 平均だけでなく広がり

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![テスト時間](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

スイートごとに二本の棒（`p50` と `p95`）なので、典型の隣に裾が見えます。

## どの問いにどの図か

| 質問 | 図 | 参照 |
| --- | --- | --- |
| 負荷で劣化するか? | 散布図 | [scatter](../../2-data-charts/08-scatter/en.md) |
| 今この一つの数は何か? | ゲージ | [gauge](../../2-data-charts/07-gauge/en.md) |
| 五つの軸で何点か? | レーダー | [radar](../../2-data-charts/06-radar/en.md) |
| 個数と率を一緒に | 複合図 | [combo](../../2-data-charts/09-combo/en.md) |
| 値と割合を一緒に | 複合図 | [combo](../../2-data-charts/09-combo/en.md) |
| 中央値と裾 | 横棒 | [hbar](../../2-data-charts/03-hbar/en.md) |
