---
x-title: '마케팅 — 퍼널, 채널, 그 뒤의 숫자'
x-desc: 'x-cmd/draw 사례: 마케팅. 가입 퍼널, 브라우저 점유율, 채널 기여, 지출과 ROI, CAC 추세, 고객 세그먼트의 실제 URL.'
x-sidebar: 마케팅
x-keywords: 마케팅 차트, 퍼널 차트, 캠페인 보고, draw 사례, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 사례 마케팅'
      inLanguage: 'ko'
      about: 'x-cmd/draw showcase 04-marketing'
---

# 마케팅 — 퍼널, 채널, 그 뒤의 숫자

성장 리뷰나 캠페인 리뷰를 이루는 그림.

### 가입 퍼널 — 예산이 새는 곳

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![가입 퍼널](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

세 채널로 들어와 가입과 구매로 나간다. 띠의 너비가 사람 수다.

### 브라우저 점유율 — 표제 숫자

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![브라우저 시장 점유율](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

`evil` 양식: 둥근 부채꼴이고, 값은 고리 안에 둔다.

### 채널 기여 — 올해와 지난해

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![채널별 가입](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

채널마다 막대 두 개, 올해와 지난해. `rank` 양식은 바로 이것을 위해 있다.

### 지출과 ROI — 재무가 매번 찾는 한 쌍

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![지출과 ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

기둥은 지출, 선은 그 대가.

### 고객 획득 비용 — 내려가는가

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![CAC 추세](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

내려가는 선 하나가 성장 리뷰에서 가장 설득력 있는 슬라이드다.

### 세그먼트 — 가치 대 서비스 비용

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![고객 세그먼트](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

`cross` 틀: 축 두 개, 세그먼트마다 점 하나, 채울 칸은 없다.

## 무엇에 어떤 그림

| 질문 | 그림 | 참고 |
|---|---|---|
| 가입은 어디서 와 어디로 가는가? | 생키 | [sankey](../../3-relations/01-sankey/en.md) |
| 시장 점유율은 얼마인가? | 원 | [pie](../../2-data-charts/01-pie/en.md) |
| 어느 채널이 자라는가? | 가로 막대 | [hbar](../../2-data-charts/03-hbar/en.md) |
| 지출의 대가는 얼마인가? | 혼합 | [combo](../../2-data-charts/09-combo/en.md) |
| 획득이 싸지고 있는가? | 꺾은선 | [line](../../2-data-charts/04-line/en.md) |
| 예산을 어느 세그먼트에 줄 것인가? | 사분면 | [quadrant](../../4-strategy/01-quadrant/en.md) |
