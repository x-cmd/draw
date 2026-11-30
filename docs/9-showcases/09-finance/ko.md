---
x-title: "금융 — 배분, 위험, 거래 깔때기"
x-desc: "x-cmd/draw 의 전시입니다. 금융. 자산 배분, 기준 대비 수익, 위험 대비 수익, 매출과 이익률, 한 사업의 네 갈래, 거래 깔때기에 실제로 여는 주소가 있습니다."
x-sidebar: "금융"
x-keywords: "금융 그림, 포트폴리오 보고, 위험 그림, draw, 전시, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw 전시 금융"
      inLanguage: "ko"
      about: "x-cmd/draw showcase 09-finance"
---

# 금융 — 배분, 위험, 거래 깔때기

분기 투자 검토를 이루는 그림과, 한 사업의 향방을 정하는 한 장입니다.

### 자산 배분 — 나누기

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![자산 배분](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

고리 하나, 칸 다섯. 회색 단계는 인쇄됩니다.

### 기준 대비 누적 수익

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![기준 대비 누적 수익](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

거의 겹치는 두 줄입니다. 포트폴리오가 조금 더 오릅니다.

### 위험 대비 수익 — 효율이 좋은 끝은 어디인가

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![위험 대비 수익](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

점 하나가 조합 하나입니다. 왼쪽 위가 효율이 좋은 것들입니다.

### 매출과 이익률 — 이사회가 찾는 짝

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![매출과 이익률](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

매출은 막대, 이익률은 선입니다.

### 한 사업의 네 갈래

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![네 갈래](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

나침반입니다. 넣기, 지키기, 줄이기, 나가기. 가운데에서 퍼집니다.

### 거래 깔때기 — 어디서 새는가

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![거래 깔때기](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

흐름이 어디서 좁아지고, 얼마나 좁아지는지입니다.


## 무엇에 어느 그림인가

| 질문 | 그림 | 참조 |
|---|---|---|
| 포트폴리오는 어떻게 나뉩니까 | 원 | [pie](../../2-data-charts/01-pie/en.md) |
| 기준을 앞섭니까 | 꺾은선 | [line](../../2-data-charts/04-line/en.md) |
| 위험에 대한 대가는 무엇입니까 | 산점 | [scatter](../../2-data-charts/08-scatter/en.md) |
| 매출과 이익률을 함께 | 혼합 | [combo](../../2-data-charts/09-combo/en.md) |
| 이 사업을 어떻게 합니까 | 나침반 | [compass](../../4-strategy/02-compass/en.md) |
| 흐름은 어디서 샙니까 | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
