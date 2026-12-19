---
x-title: '차트 템플릿과 파라미터 치환 — 짧은 링크, 수정 가능한 차트, 기여할 수 있는 템플릿'
x-desc: '차트 템플릿은 팔레트, 그리드, 축, 시리즈 종류, 라벨, 데이터까지 모두 갖춘 완성된 차트다. 여는 것 자체가 곧 예제이며, URL에는 바꾼 부분만 경로에서 값으로 이어지는 평면 맵으로 담는다. 링크는 짧고 차트는 고칠 수 있으며, 어느 쪽으로 열어도 같은 그림이 나온다.'
x-sidebar: '차트 템플릿'
x-keywords: 'datalink, 템플릿, url, 짧은 링크, 수정 가능한 데이터, 차트 템플릿, x-cmd/draw, 에이전트, ai 컨텍스트'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: '차트 템플릿과 파라미터 치환 — 짧은 링크, 수정 가능한 차트, 기여할 수 있는 템플릿'
      inLanguage: 'ko'
      about: 'x-cmd/draw가 차트 템플릿으로 차트 URL을 짧고 수정 가능하게 유지하는 방법과 새 템플릿을 기여하는 방법'
---

# 차트 템플릿과 파라미터 치환

> **템플릿이 그림을 담고, 링크는 바꾼 내용만 담는다.**
> 같은 생각을 링크 쪽에서 풀어낸 글: [datalink.ac](https://datalink.ac).

---

## 1. "차트 전체를 URL에 넣기"의 한계

ECharts `option`은 작지 않다. 제목, 부제목, 축 두 개, 시리즈 세 개, 범례, 출처 줄까지 갖춘 번듯한 차트라면 값을 하나도 넣기 전에 벌써 JSON 2–3 KB가 된다. URL 인코딩을 거치면 4–6 KB짜리 링크다. 실제로 사람들이 공개하는 차트 — 주석이 달린 36개 점의 시계열이나 모든 점에 이름이 붙은 43개 점의 산점도 — 는 **12–15 KB**까지 커진다.

그렇게 긴 링크는 어디에도 쓸 수 없다. GitHub 이슈 댓글에서는 잘리고, Slack에서는 줄이 끝없이 넘어가며, README 배지에 15 KB짜리 쿼리 문자열을 넣으면 렌더러가 깨진다. "그림을 바로 공유하자"는 감각이 정작 가장 필요한 자리에서 조용히 멈춰 버린다.

흔한 해법은 데이터를 버려서 링크를 줄이는 것이다. 하지만 그러면 링크는 더 이상 차트 *그 자체*가 아니라 차트를 가리키는 포인터가 된다. 손에 남는 것은 숫자를 그린 그림뿐이고, 숫자 자체는 사라진다.

## 2. 역할 나누기: 템플릿이 그림을 담고, 링크는 바꾼 부분만 담는다

차트 템플릿은 팔레트, 글꼴, 그리드, 축 스타일, 시리즈 종류, 라벨, 범례, *그리고 데이터까지* 갖춘 **완성된 차트**다. 열면 바로 그 차트가 나온다. `?tpl=trend-line`은 정의된 그대로를 바로 그린다.

그다음 링크에는 **바꾼 부분만** 싣는다.

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

구조는 이게 전부다.

- **템플릿이 기본값이다.** 여는 것 자체가 *곧 예제*다 — 글자 몇십 개짜리 URL로 완성된 차트가 열린다.
- **파라미터가 치환한다.** `d=`는 *옵션 안의 경로*를 값에 대응시키는 평면 맵이다. 지정한 경로만 바뀌고 나머지는 템플릿 그대로 남는다.
- **경로는 ECharts 어휘 그대로다** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ 에이전트는 새 문법을 배울 필요가 없고, 사람도 손으로 바로 고칠 수 있다.
- **어떤 속성이든 바꿀 수 있다** — 템플릿은 내용이 놓인 자리를 알려 줄 뿐, 울타리를 쳐서 가두지 않는다.

### 파라미터 묶음

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

형태는 하나, 링크도 하나다: **템플릿 더하기 바꾼 내용.** 템플릿은 늘 자리에 있으므로(에디터에서는 차트 옆 패널에 보인다) 링크가 기본 데이터를 다시 적을 필요가 없다.

## 3. 여섯 가지 차트, 여섯 개의 짧은 링크

아래 항목은 각각 링크 하나다. 열면 그 차트가 나오고, 링크 안의 숫자 하나만 바꾸면 차트도 따라 바뀐다.

**두 시리즈 추세선** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**배포 시간대 히트맵** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**막대와 비율의 이중 축** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**라벨이 붙은 산점도** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**흐름도 (Sankey)** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**마일스톤 타임라인** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

원하는 대로 고치려면 바꿀 경로만 짚어 주면 된다.

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. 현재 기본 제공되는 템플릿

| id | 용도 |
|---|---|
| `trend-line` | 순서가 있는 축 위의 다중 시리즈 추세 |
| `bar-compare` | 두 개 이상의 그룹을 나란히 비교 |
| `bar-rank` | 가로 순위표, 긴 항목 이름에 적합 |
| `combo-bar-line` | 막대와 비율을 두 축에 함께 표시 |
| `radar-compare` | 다차원 점수표 |
| `pie-share` | 전체에서 차지하는 비중 |
| `stacked-bar-share` | 시간에 따른 구성비 변화 |
| `treemap-share` | 면적으로 나타내는 전체 대비 비중 |
| `scatter-labeled` | 두 지표 비교, 모든 점에 이름 표시 |
| `heatmap-matrix` | 두 이산 차원의 교차 행렬 |
| `sankey-flow` | 흐름이 어디로 가는지 표시 |
| `funnel-convert` | 단계별 전환율 |
| `timeline-milestone` | 날짜가 붙은 사건의 시간축 |
| `gauge-kpi` | 지금 시점의 단일 핵심 수치 |
| `candlestick-price` | 시간에 따른 시가·고가·저가·종가(OHLC) |

스타일은 그 위에 겹쳐진다. `tpl=trend-line.compact`(더 촘촘한 그리드, 범례 숨김), `tpl=trend-line.labels`(값 라벨 표시)가 있으며, `tpl=trend-line.compact.labels`처럼 조합할 수도 있다.

## 5. 템플릿 기여하기

템플릿은 이 저장소의 [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) 아래에 있다. 에이전트 스킬을 패키징하는 바로 그 폴더이므로, 스킬은 네트워크 없이도 템플릿을 읽을 수 있다.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

템플릿 파일은 완전한 ECharts `option`에 `$tpl` 블록을 더한 구조다.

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

- `content`가 약속이다: **URL에 값이 들어가야 하는 경로 목록**이다. 에디터가 이 경로들을 항상 내보내므로, 이 템플릿으로 만든 링크는 고유한 제목, 라벨, 시리즈 이름, 값을 스스로 지닌다.
- 스타일 레이어는 경로에서 값으로 이어지는 평면 맵이며, 기본 템플릿 위에 덧씌워진다.
- `npm run templates`는 번들 사본과 `index.tsv`를 다시 생성하고, `npm run templates:check`는 산출물이 오래되었을 때 실패를 반환한다.

그다음 Pull Request를 열면 된다. 사이트의 템플릿 목록에도 함께 올리고 싶다면 PR에 한마디 남겨 달라 — 갤러리도 같은 인덱스를 읽는다.

## 6. 어디에 있나

- **사이트** — <https://www.x-cmd.com/draw> — 에디터, 갤러리, 템플릿 선택기.
- **문서** — <https://www.x-cmd.com/draw/docs/> — 이 페이지와 이웃 문서들.
- **링크 쪽에서 본 개념** — <https://datalink.ac> — "링크 속 데이터를 에이전트에게는 컨텍스트로, 사람에게는 화면으로" 풀어낸 같은 아이디어.
- **저장소** — <https://github.com/x-cmd/draw> — 라이브러리, 템플릿, 스킬.
