---
x-title: 다이어그램 URL — 하나의 문법, 여덟 종류
x-desc: 'draw 다이어그램 URL을 쓰는 법: `n=` 노드(`id;type;label[;sub][;pos]`), `e=` 간선(`from;to[;label][;variant]`), `b=` 그룹(`label;id id`). archmap, arch2, seq, uc, dataflow, lifecycle, erd, class가 이 문법 하나를 쓴다 — 종류별 노드 타입 표까지.'
x-sidebar: 다이어그램 URL
x-keywords: 다이어그램 URL, 아키텍처 다이어그램, 시퀀스 다이어그램, 유스케이스, ERD, 클래스 다이어그램, 생명 주기, 데이터 흐름, 노드 문법, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 다이어그램 URL — 하나의 문법, 여덟 종류'
      inLanguage: 'ko'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# 다이어그램 URL — 하나의 문법, 여덟 종류

데이터 차트는 평평한 매개변수(`labels=`, `values=`, `series=`)를 받는다.
다이어그램은 **속성 표**를 받는다. 노드, 간선, 그룹은 모두 세미콜론으로 나눈
`id;type;label` 한 줄이다.

이 페이지의 요점: **한 번만 배우면 된다.** 아키텍처 다이어그램, 시퀀스 다이어그램,
유스케이스 다이어그램, 데이터 흐름, 생명 주기, ERD, 클래스 다이어그램은 같은 매개변수
세 개를, 같은 순서로, 같은 구분자로 읽는다. 바뀌는 것은 *어휘*뿐이다 — 그 종류가
받아들이는 타입 이름이다.

## 1. 세 줄

```text
n=id;type;label[;sub][;pos]     one node     (repeat it)
e=from;to[;label][;variant]      one edge     (repeat it)
b=label;id id …                  one group    (repeat it)
```

### n= — 노드

| 필드 | 필수 | 무엇인가 |
|---|---|---|
| `id` | 예 | `e=`와 `b=`에서 쓰는 이름. 문자, 숫자, 점, 대시, 밑줄. 문장 부호로 시작할 수 없다 |
| `type` | 예 | 노드가 *무엇인가* — 색, 배지, 모양을 정한다. 종류마다 어휘가 있다(§3) |
| `label` | 예 | 노드 위의 글 |
| `sub` | 아니오 | 더 작은 둘째 줄. 안의 `%0A`가 줄을 더 만든다 — ERD 표가 필드를 나열하는 방식 |
| `pos` | 아니오 | 놓는 곳. 격자 칸 `r0c1`, 범위 `r0c1w2`, 또는 픽셀 `p40,80[,120x48]`. 빼면 엔진이 그래프를 층으로 배치한다(§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
위치 = 1행 0열, 너비는 두 열.

끝의 세미콜론은 무시된다 — `n=api;be;API Gateway;;`는 같은 노드이다.

### e= — 간선

```text
e=from;to[;label][;variant]
```

`from`과 `to`는 노드 id이다. 둘 다 있어야 하고, 없으면 400이다. `label`은
선 위의 글이다. `variant`는 선을 어떻게 그릴지 정한다.

| 종류 | variant | 그리는 것 |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | 주 흐름을 나르는 선(더 진하고, 더 굵다) |
| 같은 종류 | `dash` | 보조 선(점선) |
| seq | `dash` | 응답 — 메시지 줄의 마지막 필드 |
| uc | — | 레이블 `<<include>>` / `<<extend>>`는 선을 점선으로 그린다 |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — 그룹

```text
b=label;id id …
```

세미콜론 뒤에 적은 것은 그 레이블 아래로 함께 묶인다. 아키텍처 다이어그램에서는
시스템 경계, 시퀀스 다이어그램에서는 스윔레인, 유스케이스 다이어그램에서는 시스템 상자이다.
id는 이미 있어야 한다 — 그룹은 노드를 만들지 않는다. `b=`를 두 번 이상 쓰면 그룹도 둘 이상이다.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

선택인 **셋째 필드**가 프레임 색을 고른다 — 팔레트 번호 1–10
(`b=AWS Region;cdn lb api;9`). 빼면 draw가 그 다이어그램의 노드 타입이 쓰지 않는 색을 고른다.
프레임이 둘러싼 상자와 섞여 보이지 않는다.

## 2. 위치

| 형식 | 뜻 |
|---|---|
| `r0c1` | 0행, 1열 |
| `r0c1w2` | 0행, 1열, 너비는 두 열 |
| `r1c0h2` | 1행, 0열, 높이는 두 행 |
| `p40,80` | 왼쪽에서 40픽셀, 위에서 80픽셀 |
| `p40,80,120x48` | 같고, 정확히 120×48 상자 |

격자 칸은 0부터 센다. 같은 칸에 노드가 둘이면 400이다.

**위치를 빼면** 엔진이 노드를 직접 놓는다. 아키텍처, 생명 주기, 데이터 흐름, 클래스
화면에서는 그것이 **계층 레이아웃**이다. 의존으로 순위를 매기고(소스가 먼저, 싱크가 나중),
층 안에서는 간선이 교차하지 않게 정렬하고, 이웃에 맞춘다. 그룹(`b=`)은 각자 단단한
상자가 되고, 상관없는 노드는 안으로 쓸려 들어가지 않는다. 위치를 하나도 안 쓴 다이어그램도 읽을 수 있다.

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr`(기본값)은 층을 나란히 놓는다 — 아키텍처는 왼쪽에서 오른쪽으로 읽는다.
- `dir=tb`는 층을 쌓는다 — 상태 기계는 위에서 아래로 읽는다.
- `grid=N`은 대신 격자를 요구한다. 한 줄에 N개, 쓴 순서대로.
- 일부 노드에만 위치를 주면 나머지는 왼쪽 위가 아니라 이웃 옆에 앉는다.

> **라이브러리 사용자에게**: 패키지 `@x-cmd/draw`가 싣는 배치는 *일반* 배치이다
> (쓴 순서대로 격자를 채운다). 더 나은 알고리즘은 라이브러리와 함께 공개되지 않는다.
> 라이브러리는 마운트 지점을 남겨 둔다. 호출자는 자기 엔진을 끼울 수 있다
> (`renderArchCore({ layout })`). URL에는 엔진 매개변수가 없다.
> 엔진을 고르는 일은 호출자의 일이다.

**시퀀스 다이어그램**에서 위치는 참여자가 서는 열이다(`r0c0`, `r0c1`, … — 한 행, 여러 열).
**유스케이스 다이어그램**에서 위치는 선택이다. 빼면 액터는 왼쪽, 유스케이스는 오른쪽 한 열에 늘어선다.

## 3. 종류별 어휘

문법은 같고 타입 이름만 다르다. 종류마다 찾아봐야 하는 것은 이것뿐이다.

| 종류 | 경로 | 노드 타입 | 모양 |
|---|---|---|---|
| 아키텍처 | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | 색이 있는 상자 + 타입 배지 |
| 아키텍처(v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | 민무늬 상자 |
| 시퀀스 | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | 생명선 위의 헤더 상자 |
| 유스케이스 | `/draw/uc` | `actor` `uc` | 막대기 사람 / 타원 |
| 데이터 흐름 | `/draw/dataflow` | `process` `store` `source` `sink` | 직사각형 / 원기둥 / 원 |
| 생명 주기 | `/draw/lifecycle` | `state` `decision` `terminal` | 원 / 마름모 / 원 |
| ERD | `/draw/erd` | `table` `view` | 필드 목록이 있는 상자 |
| 클래스 | `/draw/class` | `class` `iface` `enum` | 멤버 목록이 있는 상자 |

아키텍처의 여덟 타입:

| 타입 | 무엇인가 |
|---|---|
| `fe` | 프론트엔드 — 브라우저, 앱, UI |
| `be` | 백엔드 — 서비스, worker, API |
| `db` | 데이터베이스 — Postgres, Redis, 저장소 |
| `cloud` | 클라우드 또는 관리형 서비스 |
| `sec` | 보안 — auth, gateway, WAF |
| `bus` | 버스 — 큐, 토픽, 스트림 |
| `svc` | 일반 서비스 |
| `ext` | 외부 시스템 — 제3자 |

그 종류가 모르는 타입을 쓰면 400이 나고, 아는 타입 목록이 붙는다. 오류가 무엇을 쓸지 알려 준다.

## 4. 따라 하는 예

데이터 흐름. 노드 넷, 간선 셋, 저장소 하나.

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — source. 둘째 줄은 없고, 0행 0열.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — 보조 줄이 있는 process.
- `e=raw;extract;rows` — 레이블이 있는 간선. 두 id가 있으므로 그려진다.
- `store`는 `store`라서 원기둥이 된다. `dash`는 `process`라서 직사각형이 된다.

같은 문법에 어휘만 바꾸면 유스케이스 다이어그램이다.

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. 여러 줄 텍스트

`sub` 안의 `%0A`가 줄을 끊는다. ERD 표가 필드를 나열하고 클래스가 멤버를 나열하는 방식이다.

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

**ERD**와 **class**에서 각 줄은 한 행으로 그려진다. 이름은 왼쪽, 타입은 오른쪽의 고정폭,
앞에는 키 배지. 줄은 괄호 *밖*의 첫 콜론에서 갈라진다. 그래서 메서드는 매개변수를 유지한다.
`charge(amount: Money): Result`는 멤버 `charge(amount: Money)`이고 타입은 `Result`이다.

| 줄 | 읽는 법 |
|---|---|
| `id:int (pk)` | 이름 `id`, 타입 `int`, 기본 키 |
| `user_id:int (fk)` | 이름 `user_id`, 타입 `int`, 외래 키 |
| `slug:text (uk)` | 이름 `slug`, 타입 `text`, 고유 키 |
| `greet(): void` | 이름 `greet()`, 타입 `void` |
| `+ id:int` | `+`는 UML 가시성 표시이다(URL에는 `%2B`로 쓴다) |

## 6. 인코딩

구분자 `;` `=` `,` `:` `/` `@`와 `-`는 그대로 둔다. URL에서 의미가 있는 나머지는 이스케이프한다.

| 문자 | 쓰는 법 | 이유 |
|---|---|---|
| 공백 | `%20` | 쿼리 문자열에서 `+`도 공백이므로, 날것의 `+`는 쓰지 않는다 |
| `+` | `%2B` | 리터럴 더하기 |
| `&` | `%26` | 매개변수를 가른다 |
| `#` | `%23` | 프래그먼트를 시작한다 |
| `<` `>` | `%3C` `%3E` | `<<include>>`를 위해 |
| 줄바꿈 | `%0A` | 여러 줄 텍스트를 위해 |

## 7. 브라우저에서 시험

다이어그램 종류마다 explore 페이지가 있다. `/draw/explore/arch2?n=…` (`seq`, `uc`, `erd`,
`class`, `dataflow`, `lifecycle`, `archmap`, `mindmap`도 같다).

페이지는 다이어그램과 **편집 가능한 표로 된 매개변수**를 보여 준다. `n=` / `e=` / `b=`가 한 줄씩이다.
값을 바꾸면 입력하는 대로 다이어그램이 다시 그려진다. 줄을 더하면 노드나 간선이 늘고, 줄을 지우면 하나가 빠진다.
틀리면 서버가 직접 내는 불만이 그대로 보인다("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)"). 다이어그램은 마지막으로 그려진 버전을 유지한다.

**Copy Markdown** / **Copy HTML**이 주는 것은 방금 만든 URL이다. 다이어그램은 링크이지, 그림의 사진이 아니다.

## 8. 렌더링 플래그

| 매개변수 | 하는 일 |
|---|---|
| `legend=0` | 아래 범례 없음 |
| `paper=1` | 다이어그램 아래에 옅은 네모 격자를 깐다 — 큰 다이어그램이 앉을 "종이 한 장"을 얻는다 |
| `dir=lr\|tb` | 자동 레이아웃의 방향. 층을 나란히(기본값) 또는 쌓아서 |
| `bstyle=tint\|dash\|faint\|glow\|plain` | 그룹(`b=`)을 그리는 법. 색이 깔린 영역(기본값, 테두리 없음) / 점선 테두리 / 더 옅은 점선 / 빛나는 선 / 레이블만 |
| `title=` | 다이어그램의 제목 |
| `w=` / `h=` | 최소 너비 / 높이 |
| `v=N` | 응답을 한 버전에 고정 |

**제목이 가는 곳.** 모든 차트 종류 — 핵심과 ECharts 오버레이 모두 — 제목을 **왼쪽 위**에 두고,
그 아래 띠를 비워 플롯이 제목 아래에서 시작하지 않게 한다. ECharts 층에서는 제목 위치를
재정의할 수 있다(`title.left` / `title.top`). 그렇게 하면 띠는 제목을 둔 곳에서부터 비워진다.

## 9. 다른 종류, 다른 문법

세 다이어그램 경로는 속성 표를 쓰지 않는다. 자체 표준이 있기 때문이다.

| 경로 | 매개변수 | 받는 것 |
|---|---|---|
| `/draw/mindmap` | `n=` | 경로. `n=Root/Child/Grandchild`, 가지마다 하나 |
| `/draw/mermaid` | `m=` | Mermaid 플로차트 소스 |
| `/draw/gantt`, `/draw/gantt2` | `m=` | Mermaid Gantt 소스 |

## 10. 함정

- **간선은 존재하는 노드만 가리킬 수 있다.** id의 오타는 400이고, 선이 조용히 버려지지 않는다.
- **노드마다 `n=`은 하나.** 반복된 id는 400이다.
- **그룹은 id를 나열할 뿐, 만들지 않는다.**
- **위치는 격자 칸이지 픽셀이 아니다.** `p` 형식을 쓸 때만 다르다.
- **타입 어휘는 종류마다 다르다.** `process`는 아키텍처 다이어그램의 타입이 아니다. `fe`는 데이터 흐름 다이어그램의 타입이 아니다.
- **두 노드 사이 간격보다 넓은 레이블은 열을 벌린다** — 엔진은 레이블이 노드 위에 겹치지 않도록 열을 넓혀 자리를 만든다.
