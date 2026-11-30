---
x-title: "클래스 다이어그램 — 타입과 그것들이 어떻게 붙는지"
x-desc: "x-cmd/draw 클래스 다이어그램(`/draw/class`). 클래스, 인터페이스, 열거. 멤버는 노드 안에 한 줄에 하나. 아키텍처 다이어그램과 같은 URL 모형입니다."
x-sidebar: "클래스 다이어그램"
x-keywords: "클래스 다이어그램, class diagram, 类图, draw, svg, uml, 타입"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw 클래스 다이어그램"
      inLanguage: "ko"
      about: "x-cmd/draw 06-class"
---

# 클래스 다이어그램 — 타입과 그것들이 어떻게 붙는지

라이브러리의 공개 타입을, 설계 문서에 넣듯 그립니다. 멤버는 각 상자 안,
관계는 화살표 위입니다.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![클래스 다이어그램](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

이것은 draw 자신의 입구입니다. `draw()`, 각 다이어그램을 그리는 부분,
그리고 그것들이 모두 돌려주는 `DrawResult`입니다.

## 1. 매개변수

| 매개변수 | 뜻 | 기본 |
|---|---|---|
| `n=` | 클래스: `id;type;label;members;pos` | — |
| `e=` | 관계: `from;to[;label]` | — |
| `b=` | 묶음: `label;id id …` | — |
| `title=` | 다이어그램 제목 | — |
| `w=` / `h=` | 캔버스 크기 | 자연 크기 |

## 2. 멤버 적기

멤버 목록은 노드의 네 번째 칸이며, **한 줄에 하나, `%0A`로 나눕니다**.

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

두 줄입니다. `spec: object`와 `returns: DrawResult`. 메서드는 코드에 적듯
읽힙니다 — `greet(): void`.

각 줄은 **멤버 줄**로 그려집니다. 이름은 왼쪽, 타입은 오른쪽(고정폭이라
타입이 열에서 맞습니다). 끊는 자리는 괄호 *바깥*의 첫 콜론입니다. 그래서
메서드는 매개변수를 유지합니다. `charge(amount: Money): Result`는 타입이
`Result`인 멤버 `charge(amount: Money)`입니다.

**가시성** — 줄이 `+`, `-`, `#`로 시작하면 draw가 그 표시를 앞에 붙입니다. 글자
그대로의 `+`는 `%2B`로 씁니다(요청 문자열에서 맨 `+`는 빈칸입니다).

**관계** — 변의 글자가 표기를 정합니다. `extends`는 빈 삼각형이 달린 실선(상속),
`implements`는 빈 삼각형이 달린 점선입니다. 다른 글자는 보통의 연관입니다.

## 3. 어휘

| 타입 | 무엇인가 |
|---|---|
| `class` | 클래스 |
| `iface` | 인터페이스 |
| `enum` | 열거 |

## 4. 함정

- **멤버 목록은 네 번째 칸** — `id;type;name;members;pos`.
- **`%0A`는 줄바꿈** — 보통 빈칸은 목록 전체를 한 줄에 놓습니다.
- **관계는 변이고, 글자는 직접 적는다** — `e=user;repo;implements`.
  draw는 그 언어의 핵심어를 모릅니다.
