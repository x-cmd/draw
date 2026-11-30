---
x-title: '버터플라이 차트 — 두 계열을 등지고'
x-desc: 'x-cmd/draw 버터플라이 차트(`/draw?type=butterfly`). 두 막대 계열이 공유 중심축을 두고 마주 보고, 각 쪽은 쌓을 수 있으며 어느 쪽이든 자기 눈금의 선을 얹을 수 있습니다. 매개변수: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: '버터플라이 차트'
x-keywords: '버터플라이 차트, butterfly chart, 토네이도 차트, 인구 피라미드, 발산 막대, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 버터플라이 차트'
      inLanguage: 'ko'
      about: 'x-cmd/draw 11-butterfly'
---

# 버터플라이 차트 — 두 계열을 등지고

가로 막대 차트는 «어느 쪽이 더 긴가»만 답합니다. 두 가지를 나란히 비교하려면
차트가 두 장입니다. **버터플라이 차트**는 두 계열을 하나의 중심축 양쪽에 등지고
놓습니다. 길이를 바로 견줄 수 있고, 자리는 절반만 씁니다.

같은 꼴에는 다른 이름도 있습니다. 범주를 크기로 줄 세우면 **토네이도 차트**,
나이 × 성별이면 **인구 피라미드**, 더 넓게는 영점 기준선 주변의 무엇이든
**발산 막대 차트**입니다. draw 는 이것을 버터플라이 차트라고 부릅니다.

## 예 (보이는 것이 URL 이 준 것입니다. 누르면 대화형 페이지로 갑니다)

### 나이별, 열린 것과 닫힌 것

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### 두 엔진: 최고 메모리 대 디스크의 데이터

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### 나이별 인구 — 같은 차트를 세운 것

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### 막대 대 선 — 단위가 다르고 눈금도 다름

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### 같은 차트, 네 가지 모습 — 깨끗함 / 트랙 / 눈금선 / 둘 다

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. 쪽마다 자기 이름 (래더용)

기본으로는 양쪽이 한 벌의 행 이름을 나눕니다. 왼쪽 날개가 NVIDIA 카드이고 오른쪽
날개가 AMD 카드인 래더에는 **한 행에 서로 다른 모델 이름 둘**이 필요합니다.
각 쪽에 제 이름을 주십시오.

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

어느 쪽이든 자기 이름을 가지면 공유 라벨 열은 사라집니다. 각 쪽은 바깥 가장자리에
라벨이 붙습니다. JSON 형태에서는 `left.labels` / `right.labels` 입니다.

## 1. 매개변수

| 매개변수 | 뜻 | 기본 |
|---|---|---|
| `labels=` | 범주. `lr` 이면 행, `tb` 이면 열 | — |
| `llabels=` | **왼쪽**의 자체 행 이름 (한 행이 NVIDIA 카드와 AMD 카드인 래더) | 공유 `labels` |
| `rlabels=` | **오른쪽**의 자체 행 이름 | 공유 `labels` |
| `left=` | 첫 계열. `Name:v,v,v`. 쌓으려면 `name:v,v;name:v,v` | — |
| `right=` | 둘째 계열, 같은 꼴 | — |
| `line=` | 자기 눈금의 선. `Name:v,v,v` | — |
| `lineside=` | 선이 앉는 절반. `left` / `right` | `right` |
| `dir=` | `lr` (막대가 좌우로) 또는 `tb` (막대가 상하로) | `lr` |
| `title=` | 차트 제목 | — |
| `unit=` | 단위. 범례에 나타남 | — |
| `w=` / `h=` | 캔버스 크기 | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | 스타일 가족. `base` (기본. 깨끗함: 트랙 없음, 눈금선 없음), `track` (막대마다 옅은 트랙), `grid` (세로 눈금선), `scale` (둘 다) | `base` |
| `d=` | JSON 형태 (아래) | — |

**JSON 형태** — 짧은 형태가 말하지 못하는 것을 위해:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

구간이 여러 개인 쪽은 `"segments": [{"name": "code", "values": [...]}, …]` 를 씁니다.
중심에서 밖으로 쌓입니다.

## 2. 네 가지 변종

데이터 꼴 하나로 모두 덮습니다.

| 변종 | 요청하는 법 |
|---|---|
| **단순** — 두 계열을 등지고 | `left=` + `right=` |
| **누적** — 각 쪽이 구간의 쌓임 | `left=code:1,2;comments:3,4` (구간 사이에 세미콜론) |
| **세움** — 범주가 열이 됨 | `dir=tb` |
| **막대 대 선** — 한쪽이 선 | `line=Name:v,v,v&lineside=right` (그 쪽의 막대는 빼십시오) |
| **막대 위의 선** — 선은 자기 눈금 | `line=…` 를 `left=`/`right=` 와 함께 |

양쪽 막대는 **눈금 하나**를 나눕니다. 길이를 견주는 것이 이 차트의 뜻입니다.
선은 언제나 **자기 눈금**을 받습니다. 단위가 보통 다르기 때문입니다.

## 3. 네 가지 모습 (`t=`)

트랙과 눈금선은 둘 다 «빈 것»입니다. 막대가 닿지 않은 트랙은 회색이고, 눈금선에는
숫자가 없습니다. 읽는 사람은 회색을 데이터의 일부로, 선을 남은 비계로 봅니다.
그래서 **기본은 깨끗합니다**. 막대, 막대 끝의 값, 범례뿐입니다.

| `t=` | 모습 | 언제 |
|---|---|---|
| `base` (기본) | 트랙 없음, 눈금선 없음 | 보통의 경우 |
| `track` | 막대마다 옅은 트랙을 더함 | 이 쪽이 어디까지 닿을 수 있는지 보이려고 |
| `grid` | 양쪽에 세로 눈금선을 더함 | 눈금의 간격을 보이려고 |
| `scale` | 트랙 + 눈금선 | «이것은 눈금자»의 완전한 모습 |

값은 어차피 막대 끝에 있습니다. 트랙과 선을 빼도 **정보는 잃지 않습니다**.
막대만으로도 읽힙니다.

## 4. explore 페이지에서

`/draw/explore?type=butterfly&…` 는 차트와 매개변수를 고칠 수 있는 표로
보여 줍니다. 범주마다 한 행, 구간마다 한 열입니다. 값을 바꾸면 차트가 다시
그려지고 URL 이 따라옵니다.

## 5. 함정

- **단위는 범례에 두고, 축에는 두지 마십시오.** `unit=GB` 가 아니라 `left=peak memory (GB):…` 라고 씁니다. 축 아래에서 «1k» 를 찾아도 그것이 메가바이트인 줄 알 길이 없습니다. 범례가 사람이 보는 유일한 곳입니다.
- **양쪽은 막대 눈금을 나눕니다.** 한쪽이 GB 이고 다른 쪽이 바이트이면 그림이 거짓말을 합니다. 먼저 환산하거나, 두 번째 수를 선 위에 두십시오.
- **URL 의 `+` 는 공백입니다.** 더하기로 시작하는 이름은 `%2B` 로 써야 합니다.
- **이름은 읽는 사람이 견주는 것입니다.** `Opened` 와 `Closed` 가 `계열 A` 와 `계열 B` 보다 낫습니다.
