---
x-title: 분석 보고서 — 보고서를 이루는 숫자
x-desc: 'x-cmd/draw 쇼케이스: 분석 보고서. 부하에 대한 지연, CI 통과율 게이지, 레이더 성적표, 양과 비율, 매출과 마진, 테스트 시간 분포의 실제 URL 이에요.'
x-sidebar: 분석 보고서
x-keywords: '분석 보고서 차트, 대시보드, draw 쇼케이스, svg, 지표'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 분석 보고서 쇼케이스'
      inLanguage: 'ko'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# 분석 보고서 — 보고서를 이루는 숫자

분기 보고서, 상태 대시보드, 디자인 리뷰가 자꾸 손을 뻗는 몇 가지 모양이에요.

### 부하에 대한 지연 — 곡선이 꺾이는 곳

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![부하에 대한 지연](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

점 하나가 측정 하나예요. 구름의 모양이 지연이 부드럽게 나빠지는지, 절벽에서 떨어지는지 알려 줘요.

### 지금 숫자 하나 — CI 통과율

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![CI 통과율](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

게이지는 한눈에 읽고 싶은 숫자 하나에 맞는 모양이에요.

### 성적표 — 다섯 축, 그림 하나

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![빌드 품질](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

프로필을 위한 레이더: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — 표 대신 그림 하나예요.

### 양과 비율 — 두 척도, 차트 하나

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![다운로드와 성장](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

절대 수는 막대, 비율은 선이에요. `combo` 차트가 둘을 한 프레임에 담아요.

### 매출과 마진 — 익숙한 짝

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![매출과 마진](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

같은 `combo` 모양을 인쇄용으로 꾸민 거예요. 매출은 기둥, 마진은 선이에요.

### 테스트 시간 — 평균만이 아니라 퍼짐

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![테스트 시간](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

묶음마다 막대 두 개(`p50` 과 `p95`)라서 꼬리가 흔한 경우 옆에 보여요.

## 어떤 질문에 어떤 그림인가

| 질문 | 차트 | 참고 |
| --- | --- | --- |
| 부하에서 나빠지나? | 산점도 | [scatter](../../2-data-charts/08-scatter/en.md) |
| 지금 그 숫자 하나는 무엇인가? | 게이지 | [gauge](../../2-data-charts/07-gauge/en.md) |
| 다섯 축에서 점수는? | 레이더 | [radar](../../2-data-charts/06-radar/en.md) |
| 개수와 비율을 함께 | 혼합 차트 | [combo](../../2-data-charts/09-combo/en.md) |
| 값과 백분율을 함께 | 혼합 차트 | [combo](../../2-data-charts/09-combo/en.md) |
| 중앙값과 꼬리 | 가로 막대 | [hbar](../../2-data-charts/03-hbar/en.md) |
