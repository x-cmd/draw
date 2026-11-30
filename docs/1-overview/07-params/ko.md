---
x-title: 매개변수 — 한 세트, 세 진입점 (URL / CLI / npm)
x-desc: 'x-cmd/draw 매개변수 대조: 같은 차트를 URL·CLI·npm 세 가지로 쓰고, URL 인코딩 규칙과 종류별 엔드포인트를 정리합니다.'
x-sidebar: 매개변수
x-keywords: 매개변수, URL, CLI, npm, 인코딩, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 매개변수'
      inLanguage: 'ko'
      about: 'x-cmd/draw 07-params'
---

# 매개변수 — 한 세트, 세 진입점 (URL / CLI / npm)

**같은 매개변수, 세 가지 표기.** 의미도 출력도 같습니다. 진입점을 바꿔도 다시 익힐 것이 없습니다.

## 세 진입점

| 진입점 | 호출 | 알맞은 곳 |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | README, issue, PR에 붙인다. `format=png` 로 이미지를 저장 |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | 로컬에서 그린다. `.png` 확장자는 래스터로 만든다 |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | 자기 프로그램 안에서 그린다. 네트워크가 필요 없다 |

## 같은 차트, 세 가지 표기

| 매개변수 | URL | CLI | npm |
|---|---|---|---|
| 차트 종류 | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| 범주 | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| 값 | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| 제목 | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| 단위 | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| 스타일 | `t=evil` | `--theme evil` (또는 `--t evil`) | `{ t: 'evil' }` |
| 밝기 | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| 크기 | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| 값 레이블 | `num=all` | `--num all` | `{ num: 'all' }` |
| 반복 매개변수 | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> CLI 긴 플래그는 쿼리 매개변수 이름입니다 (`--theme` = `t=`, `--width` = `w=`).
> 모르는 플래그는 그대로 쿼리 매개변수로 통과하고, 반복한 플래그는 반복한 매개변수입니다.
> CLI는 맨 쿼리 문자열도 받습니다.
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## URL 인코딩 규칙

| 문자 | 이렇게 | 이유 |
|---|---|---|
| 공백 | `%20` | `+` 가 아니다. 쿼리 문자열의 `+` 는 공백으로 읽힌다 |
| `+` (진짜 더하기) | `%2B` | 이름이 더하기로 시작할 때 (`C++`) |
| `&` | `%26` | 매개변수를 가르기 때문 |
| `=` | `%3D` | 키와 값을 가르기 때문 |
| `;` | `%3B` | 아키텍처 노드 문법이 세미콜론을 쓴다. 이름 안에서는 이스케이프 |
| `#` | `%23` | 프래그먼트의 시작 |
| `<` `>` | `%3C` `%3E` | `<<include>>` 같은 UML 표기 |
| 중국어 | 퍼센트 인코딩 | 브라우저가 한다. 손으로 쓴 URL 은 UTF-8 |

`;` `=` `,` `:` `/` `@` 는 이스케이프하지 않습니다. 아키텍처 `n=` `e=` `b=` 문법이 이 문자로 필드를 나눕니다.

## 차트 종류별 엔드포인트

| 진입점 | 엔드포인트 | 종류 |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | ECharts 오버레이: 포스 그래프, 원형 관계, 선버스트, 트리맵, 퍼널, 테마 리버, 지도… |
| **arch2** | `/draw/arch2?n=…&e=…` | 아키텍처 v2 (유형별 색, 범례 포함) |
| **archmap** | `/draw/archmap?n=…&e=…` | 아키텍처 (민 상자) |
| **mermaid** | `/draw/mermaid?m=…` | Mermaid 플로차트 |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | 시퀀스, 유스 케이스, ERD, 클래스, 데이터 흐름, 생명주기 |
| **gantt / gantt2** | `/draw/gantt?…` | 간트 |
| **mindmap** | `/draw/mindmap?n=…` | 마인드맵 |
| **tokei** | `/draw/tokei?langs=…` | 코드 구성 |

## 링크 둘, 일 둘

| 링크 | 무엇인가 |
|---|---|
| `https://x-cmd.com/draw?type=…` | **이미지** — SVG/PNG, 바로 넣을 수 있다 |
| `https://x-cmd.com/draw/explore?type=…` | **편집기** — 표 옆의 차트. 칸을 고치면 다시 그리고, 거기서 이미지 URL 을 복사한다 |

데모 페이지(`/draw/demo`)의 카드마다 "이미지 URL 복사" 버튼이 있고, 복사되는 것은 첫 번째입니다.
