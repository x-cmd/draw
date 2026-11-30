---
x-title: 래더와 버터플라이 래더 — 한 줄에 모델 둘
x-desc: 'x-cmd/draw 의 래더(type=ladder)와 버터플라이 래더(type=butterfly-ladder). 한 줄에 모델이 둘이고, 등급(S/A/B/C)이 잇따른 줄을 묶는다. 데이터는 파일에 둘 수 있어(src=) 천 줄이어도 URL 이 터지지 않는다.'
x-sidebar: 래더
x-keywords: 래더, 버터플라이 래더, 등급, 하드웨어 순위, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: '래더와 버터플라이 래더 — 한 줄에 모델 둘'
      inLanguage: 'ko'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# 래더와 버터플라이 래더 — 한 줄에 모델 둘

## 두 가지 그림

| 그림 | 형태 | 언제 |
|---|---|---|
| **래더** `type=ladder` | 한쪽을 순위로 배열 | 한 제조사의 순위 (GPU, CPU) |
| **버터플라이 래더** `type=butterfly-ladder` | 양쪽 날개가 사다리 하나 | 두 제조사의 맞대결 (NVIDIA 대 AMD/Intel) |

`type=butterfly` 와의 차이. butterfly 는 **범용** 두 계열 그림(인구 피라미드, 나이별 「켬 대 끔」)이고 양쪽이 **행 이름 한 벌을 같이 쓴다**. 래더가 필요한 것은 **한 줄에 모델 둘**이고 **등급으로 나눌 수 있다**는 점이다. 의미도 읽는 법도 다르다.

## 데이터 모형: 한쪽은 이름과 값의 목록

이름과 값은 더 이상 떨어져 있지 않다 (예전 `labels=` 는 나란한 배열이라 한 줄에 이름이 하나만 나왔다):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- 각 항목에 `label` / `value` 는 필수, `tier` 는 선택
- 짧은 형태도 있다 (이름과 값은 쉼표로 구분. 이름 안의 쉼표는 피한다):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## 등급: 줄의 성질

`tier` 는 이름의 일부가 아니다. 같은 등급의 줄은 **붙어 앉고**, 등급 사이에 구분선이 가며, 등급 이름(S / A / B / C)은 왼쪽 칸에 찍힌다.

읽는 법은 「먼저 등급, 그다음 그 안에서 누가 강한가」이다.

## 정렬은 전체이되 두 무리로 나뉜다

양쪽 날개의 카드는 **사다리 하나**가 된다. 세기로 **전체를** 정렬하고, 순위표 둘로 나누지 않는다:

| `match=` | 어떻게 정렬하나 | 무엇을 읽나 |
|---|---|---|
| `rank` (기본) | **완전히 어긋남**: 사다리 하나, 강한 것이 앞. **한 줄에는 카드 하나**, 자기 쪽에만, 반대쪽은 비움 | 위에서 아래로 훑는 사다리 하나 |
| `value` | **맞추기**: 오른쪽 카드를, 왼쪽이 막 더 강한 줄로 **들어 올린다** (`left[n] >= right > left[n+1]`). 오른쪽 순서는 유지 | 「이 둘은 비슷하다. 어느 쪽이 빠른가」 |
| `tier` | **등급별**: 먼저 전체를 정렬한 뒤 오른쪽 날개를 **덩어리마다** 들어 올려, 같은 등급이 한 줄을 같이 쓴다. 한 덩어리의 줄 수는 더 긴 쪽에 맞추므로 **어느 날개든 빈칸을 남길 수 있다** | 「같은 등급을 나란히. 한쪽에 없으면 그 줄은 빈다」 |

| `ticks=` | 어떤 눈금선을 그릴지 (`1000,2000,3000`). 없으면 골라 준다 | 숫자가 서는 곳 |
| `stripbrand=1` | 이름에서 브랜드를 뺀다 (`GeForce RTX 5090` → `RTX 5090`). 색이 이미 NVIDIA 를 말한다 | 이름이 짧아진다 |
| `color=` | 한쪽(또는 카드 하나)의 색. 기본은 이름이 정한다: **NVIDIA 초록, AMD 빨강, Intel 파랑** | 브랜드 색 |

`rank` 에서는 양쪽 날개가 **눈금 하나를 같이 쓰므로** 날개를 가로질러 길이를 견줄 수 있다.

## 파일에 두는 데이터: `src=`

래더는 천 줄이 될 수 있다. URL 에는 많다 (브라우저는 몇천 자, 프록시는 몇 KB 에서 자른다). 그래서 사양은 JSON 파일에 두고 URL 은 링크만 가진다:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

onepage 의 `?src=` 와 같은 규칙. github blob 링크는 알아서 raw 가 된다. 루프백과 사설 주소는 거절한다. 상한은 1MB.

## 관련

- [버터플라이 그림](../11-butterfly/en.md) — 범용 두 계열 그림
- [가로 막대](../03-hbar/en.md) — 한쪽의 순위
