---
x-title: マーケティング — ファネル、チャネル、その背後の数字
x-desc: 'x-cmd/draw の実例: マーケティング。登録ファネル、ブラウザシェア、チャネル帰属、支出と ROI、CAC の推移、顧客セグメントへの実 URL。'
x-sidebar: マーケティング
x-keywords: マーケティングの図, ファネル図, 施策レポート, draw の実例, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の実例 マーケティング'
      inLanguage: 'ja'
      about: 'x-cmd/draw showcase 04-marketing'
---

# マーケティング — ファネル、チャネル、その背後の数字

成長レビューや施策レビューを組み立てる図。

### 登録ファネル — 予算はどこから漏れるか

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![登録ファネル](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

三つのチャネルから入り、登録と購入へ出る。帯の幅が人数だ。

### ブラウザのシェア — 見出しの数字

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![ブラウザの市場シェア](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

`evil` の様式: 角の丸い扇形で、値は環の中に置く。

### チャネル帰属 — 今年と昨年

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![チャネル別の登録](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

チャネルごとに二本、今年と昨年。`rank` の様式はまさにこのためにある。

### 支出と ROI — 財務が毎回求める一組

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![支出と ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

柱が支出、線がその見返り。

### 顧客獲得コスト — 下がっているか

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![CAC の推移](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

一本の下降線が、成長レビューでいちばん説得力のあるスライドになる。

### セグメント — 価値とサービス費用

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![顧客セグメント](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

`cross` の枠: 二本の軸、セグメントごとに一点、埋める升はない。

## どの図を何に

| 問い | 図 | 参照 |
|---|---|---|
| 登録はどこから来てどこへ行くか? | サンキー | [sankey](../../3-relations/01-sankey/en.md) |
| 市場のシェアはどれだけか? | 円 | [pie](../../2-data-charts/01-pie/en.md) |
| どのチャネルが伸びているか? | 横棒 | [hbar](../../2-data-charts/03-hbar/en.md) |
| 支出の見返りはどれだけか? | 複合 | [combo](../../2-data-charts/09-combo/en.md) |
| 獲得は安くなっているか? | 折れ線 | [line](../../2-data-charts/04-line/en.md) |
| 予算をどのセグメントに回すか? | 四象限 | [quadrant](../../4-strategy/01-quadrant/en.md) |
