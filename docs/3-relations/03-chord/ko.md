---
x-title: 현 다이어그램 — 호의 고리, 그 사이의 띠
x-desc: 'x-cmd/draw 현 다이어그램(`/draw/chord`). `links=from,to,value;…` 하나면 된다. 마디는 연결에서 자라고, 각각 호를 가진다(길이 ∝ 총흐름). 연결은 두 호 사이에 띠를 당긴다. 매개변수: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: 현 다이어그램
x-keywords: 현 다이어그램, draw, svg, 쌍 관계, 흐름, 비율
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 현 다이어그램'
      inLanguage: 'ko'
      about: 'x-cmd/draw 03-chord'
---

# 현 다이어그램 — 호의 고리, 그 사이의 띠

현 다이어그램은 **한 무리의 실체 사이 쌍마다의 흐름**을 보여 준다. 각 실체는
고리의 호 하나를 가지며, 길이는 그 실체의 총흐름(들어옴 + 나감)에 비례한다.
각 연결은 출발 호에서 한 조각, 도착 호에서 한 조각을 잘라 그 사이에 띠를 당긴다.
띠가 넓을수록 흐름이 크다. 누가 누구와 얼마나 거래하는지가 한눈에 들어온다.

이 그림은 draw가 직접 그린다. ECharts의 현은 자체 계열(`renderItem` 함수)이 필요하고,
URL에는 순수 JSON만 실을 수 있으며 함수는 실을 수 없다. 생키의 원형 배치는
SSR이 어차피 무시한다. 그래서 현은 독립된 구현이다.

**전형적인 경우**: 서로 영향을 주는 음악 장르, 서로의 일을 검토하는 팀,
서로를 호출하는 모듈, 도시 사이의 여객 흐름. 「모두가 모두와 거래하는」 관계라면 무엇이든,
생키보다 더 대칭인 짝이다.

## 매개변수

| 매개변수 | 의미 | 기본값 |
|---|---|---|
| `links=` | 연결: `from,to,value;from,to,value;…` (세미콜론으로 구분, 값은 > 0) | — |
| `title=` | 제목 (왼쪽 위에 그린다) | — |
| `w=` / `h=` | 캔버스 크기 | 560×460 |

**마디 목록은 필요 없다.** `links=`에 나온 이름은 모두 마디가 되고,
총흐름 순으로 정렬되며, 돌아가는 8색 팔레트에서 색이 붙는다.

## 예

### 서로 영향을 주는 음악 장르

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![현 · 장르](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Rock → Metal 띠가 단일 연결 가운데 가장 넓다(34). Classical의 호에는
들어오는 띠가 세 개(Metal 21, Jazz 16, Folk 9)이고 돌아가는 것은 적다.
누가 누구에게 영향을 주는지는 띠에 보인다.

### 제목을 달고, 다른 크기로

같은 데이터에 `title=`을 더하고, 760×620 캔버스에 놓는다.

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![현 · 제목이 있는 장르](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## 한계

- **값은 > 0이어야 한다.** 0, 음수, 숫자가 아닌 항목은 조용히 건너뛴다. 오류는 없고, 그려지지 않을 뿐이다.
- **마디는 20개 안쪽으로.** 이름은 `links=`에서 모은다. 20을 넘으면 호가 얇아지고 이름이 붐빈다. 더 촘촘한 관계는 생키(`type=sankey`)가 낫다. 왼쪽에서 오른쪽으로 가는 구조가 더 잘 늘어난다.
- **방향은 생키보다 약하다.** 띠는 양쪽으로 읽힌다. 「A에서 B로의 전환」이라면 생키의 왼쪽에서 오른쪽 흐름이 더 분명하다. 현이 말하는 것은 「A와 B 사이」이다.
- **이름 안에 쉼표를 넣지 않는다** — 쉼표는 칸의 구분자이다. 쉼표가 든 이름은 갈라진다.

## 다른 종류와의 차이

- **`type=sankey`**: 방향이 있고, 왼쪽에서 오른쪽으로, 중간에 단계가 있다. 깔때기, 전환, 에너지 흐름, 상류와 하류가 분명한 것. 현은 둥글고 대칭이며, 쌍 관계를 말한다.
- **`type=pie`**: 파이는 하나의 전체가 어떻게 나뉘는지 말한다. 현은 무리의 구성원이 서로 어떻게 거래하는지 말한다.

갤러리에 더 있다: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
