---
x-title: 코드 구성 — tokei 숫자를 차트로
x-desc: 'x-cmd/draw 코드 구성 차트(`/draw/tokei`). `tokei --output json`의 JSON을 받아 언어마다 누적 막대 하나를 그린다. 코드, 주석, 빈 줄. 매개변수: `d=` tokei json, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: 코드 구성
x-keywords: 코드 구성, tokei, draw, svg, 저장소 통계, 언어 통계
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 코드 구성 차트'
      inLanguage: 'ko'
      about: 'x-cmd/draw 10-tokei'
---

# 코드 구성 — tokei 숫자를 차트로

`/draw/tokei`는 `tokei --output json`이 찍는 JSON을 받아 이렇게 그린다.
언어마다 막대 하나, **코드**, **주석**, **빈 줄**로 나뉜다.

## 예 (URL이 곧 그림이다. 클릭하면 조작 화면으로)

### 저장소 하나의 언어

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![코드 구성](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

같은 그림을 일반 막대 끝점으로 — `stack=1`과 계열 세 개:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![코드 구성 · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. 네 가지 배치

`?layout=`이 모양을 고른다. 기본은 누적 막대이고, 나머지 셋은
[나비 차트](../11-butterfly/en.md)처럼 데이터를 펼친다.

| `layout=` | 나오는 것 |
|---|---|
| `bar` (기본) | 언어마다 누적 막대 하나 — 코드, 주석, 빈 줄. 입력에 파일 수가 있으면 **파일 수 꺾은선을 오른쪽 전용 축**에 올린다 (파일 수와 줄 수는 같은 단위가 아니다. 축 하나면 거짓이 된다) |
| `butterfly` | 왼쪽은 코드, 오른쪽은 주석 + 빈 줄 (눈금이 하나라 길이를 견줄 수 있다). 파일 수는 왼쪽 위에 꺾은선 |
| `files` | 왼쪽은 파일 수, 오른쪽은 줄 수 세 가지 — 눈금이 둘. 단위가 다르기 때문이다 |
| `tb` | 같은 데이터가 선다. 막대는 좌우가 아니라 위아래로 자란다 |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. 숫자를 넘기는 두 가지

**짧은 쪽 — `langs=`. 이쪽을 권한다:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

각 항목은 `언어:코드:주석:빈 줄[:파일 수]`이고, 쉼표로 구분한다.
뒤의 셋은 빼도 된다. JSON 형태보다 대략 여덟 배 짧고,
사람이나 에이전트가 이스케이프를 풀지 않고 읽는다. 선택인 네 번째 수는
**파일 수**이며, 파일 수 꺾은선과 `files` 배치가 이것을 그린다.

**기계용 — `d=`. `tokei --output json`이 찍는 JSON:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

어느 쪽이든 같은 그림이 나온다. JSON 형태는 tokei 자신의 출력을 그대로 받는다.
파일별 내역도 포함해서, `reports` 항목 수가 파일 수이므로
tokei를 한 번 통째로 돌리면 파일 수 꺾은선이 따라온다. 속성 형태는 README에 넣는 용도다.

## 3. 매개변수

| 매개변수 | 의미 | 기본값 |
|---|---|---|
| `langs=` | 짧은 형태: `Lang:code:comments:blanks[:files]`, 쉼표로 구분 | — |
| `layout=` | `bar` (기본), `butterfly`, `files` 또는 `tb` | `bar` |
| `d=` | JSON 형태 (tokei 자신의 출력, 또는 잘라 낸 부분집합) | — |
| `title=` | 차트 제목 | — |
| `unit=` | 값 옆에 표시하는 단위 | — |
| `w=` / `h=` | 캔버스 크기 | 760 × 440 |
| `t=` | 겉모습 (막대 계열) | — |
| `scheme=` | `dark` / `light` | 자동 |

## 4. 입력

`tokei --output json`은 언어마다 객체 하나를 찍는다:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

출력 전체가 통한다 — 파일별 `reports`와 `children`은 읽은 뒤
버리고, 언어별 합계 세 개만 쓴다. 언어마다 그 세 숫자만 남긴
자른 객체도 되며, URL을 짧게 유지할 때 이것을 쓴다.

엔드포인트가 대신 해 주는 일은 둘이다:

- tokei가 붙이는 `Total` 행은 막대로 **그리지 않는다**.
- 언어는 합계가 **큰 것부터** 정렬된다.

## 5. tokei에서 바로 POST

POST 본문이 그 JSON이므로, 전부 파이프 하나다:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. PR이 바꾼 것만

pull request에서는 diff가 건드린 파일에 tokei를 돌린다:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

그리고 그것을 보낸다. 차트는 저장소 전체가 아니라 증분을 보여 준다.
검토하는 사람이 실제로 원하는 수다. 같은 방법으로 릴리스에
「지난 태그 이후 무엇이 바뀌었는가」 차트가 붙는다.

## 7. 함정

- **입력은 tokei 모양이어야 한다** — `언어 → {code, comments, blanks}` 객체. 그 밖은 400이고, 메시지에 기대한 모양이 들어 있다.
- **내용이 없는 언어는 빠진다** — 코드, 주석, 빈 줄이 모두 0인 언어는 막대를 받지 않는다.
- **세는 것은 줄이지, 바이트가 아니다** — tokei의 `code`는 코드 줄 수다. 이 차트는 파일 크기에 대해 아무 말도 하지 않는다.
- **`t=`는 색을 고르고, 모양은 고르지 않는다** — 차트는 언제나 누적 막대다. 다른 모양은 일반 `type=bar` 끝점을 쓴다.
