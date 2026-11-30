---
x-title: 순서도 — Mermaid 소스를 넣으면 그림이 나온다
x-desc: 'x-cmd/draw 순서도(`/draw/mermaid`). Mermaid 구문을 넣으면 SVG가 나온다. 매개변수는 `m=` 소스, `t=` 스타일(mono/soft), `title=`, `w=/h=`.'
x-sidebar: 순서도
x-keywords: 순서도, 流程图, mermaid, draw, svg, 결정 나무, 다이어그램
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 순서도'
      inLanguage: 'ko'
      about: 'x-cmd/draw 03-mermaid'
---

# 순서도 — Mermaid 소스를 넣으면 그림이 나온다

그림은 Mermaid 구문으로 쓰고 엔진이 그린다. 브라우저도 없고, 화면 캡처 단계도 없으며, 결과는 다른 모든 차트와 같은 SVG 장치다.

## 예시 (보이는 것이 URL이 주는 것이다. 눌러서 살펴본다)

### 로그인 판단 흐름

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![로그인 흐름](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` 는 판단이고, `[Send code]` 는 상자이며, `|yes|` 는 변의 꼬리표다.

### 주문 흐름

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![주문 흐름](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### 노드 묶음

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![Edge 묶음](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

`subgraph` 블록은 두 노드를 둘러싼 `EDGE` 상자가 되었다.

## 1. 매개변수

| 매개변수 | 의미 | 기본값 |
|---|---|---|
| `m=` | Mermaid 소스 | — |
| `t=` | 스타일. `mono` 는 선화, `soft` 는 파스텔 | — |
| `title=` | 그림 제목 | — |
| `w=` / `h=` | 최소 너비 / 높이 | 자연 크기 |
| `v=` | 응답을 한 버전에 고정한다 | 최신 |

## 2. 어떤 그림이 지원되는가

입구는 하나이고, 소스의 첫 키워드로 나뉜다. 각 계열은 맞는 draw 종류의 매개변수로 옮긴 뒤 그 엔진이 그린다(스타일, 상호작용, PNG, 캐시는 모두 같다).

| 첫 키워드 | 그려지는 형태 |
|---|---|
| `graph` / `flowchart` | 순서도(노드 모양, 변, subgraph 경계) |
| `gantt` | [간트 차트](../../6-schedule/01-gantt) |
| `sequenceDiagram` | 시퀀스 다이어그램(참여자, 메시지, alt/else/loop/opt/par/break 상자) |
| `stateDiagram` / `stateDiagram-v2` | 상태 다이어그램(상태, 전이, 시작과 끝 `[*]`, 복합 상태) |
| `erDiagram` | ER 다이어그램(필드 표, PK/FK, 1:N 까마귀발) |
| `classDiagram` | 클래스 다이어그램(멤버 표, 가시성, extends/implements 의 빈 삼각형) |
| `mindmap` | 마인드맵(들여쓴 나무) |
| `pie` | 원그래프 |
| `sankey-beta` | 생키 다이어그램 |
| `quadrantChart` | 사분면 차트 |
| `xychart-beta` | 막대 / 꺾은선 차트 |
| `radar-beta` | 레이더 차트 |
| `timeline` | 타임라인(구간 + 사건) |
| `journey` | 사용자 여정(구간 + 작업 + 만족도) |
| `gitGraph` | git 그래프(커밋, 브랜치, 병합, 태그) |
| `kanban` | 칸반 보드(열 + 카드) |
| `block-beta` | 블록 다이어그램(격자, 묶음, 화살표) |
| `packet-beta` | 패킷 다이어그램(비트 필드 격자) |
| `requirementDiagram` | 요구 다이어그램(상자 + satisfies/verifies) |
| `C4Context` 및 같은 계열 | C4 컨텍스트 / 컨테이너 / 컴포넌트 / 다이내믹 / 디플로이 |

순서도의 부분집합은 이렇다.

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — 방향. `LR` 은 왼쪽에서 오른쪽, `TD` 는 위에서 아래. `RL` 과 `BT` 도 된다.
- **노드 모양** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **변** — `-->` 는 화살표, `---` 는 평범한 선, `-.->` 는 점선, `==>` 는 굵은 선. `-->|label|` 은 변에 글을 올린다.
- **서브그래프** — `subgraph Name … end` 는 안의 노드를 둘러싼 경계 묶음이 된다.

시퀀스 다이어그램에서는 `participant` / `actor` 가 당사자를 선언하고, `->>` 와 `-->>` 가 메시지를 그린다(파선은 답장). `alt` / `else` / `loop` / `opt` / `par` / `break` 는 갈림 상자가 된다. `note`, `autonumber`, `activate` 는 당분간 무시된다.

이것으로 mermaid v12 의 그림 계열을 덮는다(빠진 것은 드문 `treemap`, `zenuml`, `info` 뿐이며, 잘못된 그림을 그리지 않고 400 으로 실패한다).

## 3. 함정

- **소스는 URL 인코딩해서 `m=` 에 넣는다** — `>` 는 `%3E`, 공백은 `%20`, 줄바꿈은 `%0A`. 소스 안의 날것의 `&` 는 매개변수를 가른다.
- **첫 키워드가 그림을 고른다** — 첫 줄이 말하는 것이 그려진다. 알 수 없는 계열은 지원 목록이 붙은 400 이다.
- **`subgraph` 블록은 하나의 묶음** — 안의 노드는 변까지 함께 상자에 들어간다. 블록 밖으로 나가는 변도 그 묶음에 속한 채로 센다.
- **모양 구문은 엄격하다** — 마름모는 `{…}`, 원기둥은 `[(…)]`. 엇나간 괄호는 모양이나 해석을 바꾼다.

## 4. 관련

같은 엔진이 [아키텍처 다이어그램](../01-archmap)도 그린다. 상자를 격자에 직접 놓으려면 Mermaid 대신 `n=` / `e=` 를 쓴다.
