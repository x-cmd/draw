---
x-title: '아키텍처 다이어그램 — 칸은 사람이 놓고, 선은 그리는 쪽이 잇습니다'
x-desc: 'x-cmd/draw 아키텍처 다이어그램(`/draw/archmap`). 노드는 격자에 놓고, 변은 그리는 쪽이 돌리며, 경계로 묶습니다. 매개변수: `n=` 노드(`id;type;label[;sub][;pos]`), `e=` 변(`from;to[;label][;variant]`), `b=` 경계(`label;id id`), `t=` 스타일(base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: '아키텍처 다이어그램'
x-keywords: '아키텍처 다이어그램, architecture diagram, draw, svg, 위상, 시스템 설계, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 아키텍처 다이어그램'
      inLanguage: 'ko'
      about: 'x-cmd/draw 01-archmap'
---

# 아키텍처 다이어그램 — 칸은 사람이 놓고, 선은 그리는 쪽이 잇습니다

상자에 이름을 붙이고 어느 것이 어느 것을 가리키는지 적습니다. 그리는 쪽이 상자를
재고, 넘긴 격자에 담고, 선을 돌아 가게 하고, 경계 묶음을 그립니다. 위치는 손으로
계산하지 않습니다.

## 예 (보이는 것이 URL 이 준 것입니다. 누르면 대화형 페이지로 갑니다)

### 세 층의 웹 앱

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`Data Layer` 상자는 **경계**입니다. 그 안에 이름을 적은 두 노드가 함께 테두리에
들어가고, 어느 층이 누구의 것인지 한눈에 보입니다.

### 같은 다이어그램, 나머지 두 스타일

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` 는 칠을 빼고 선만 남깁니다. 복사해도 뭉개지지 않습니다. `soft`(아래)는
옅은 색 판입니다.

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### 이름공간 경계가 있는 Kubernetes 위상

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. 매개변수

| 매개변수 | 뜻 | 기본 |
|---|---|---|
| `n=` | 노드 하나. `id;type;label[;sublabel][;position]`. 노드마다 한 번 | — |
| `e=` | 변 하나. `from;to[;label][;variant]` | — |
| `b=` | 경계 하나. `label;id id …` | — |
| `t=` | 스타일. `base`, `mono`(선화), `soft`(옅은 색) | `base` |
| `grid=` | 격자를 1–12 열로 고정 | 자동 |
| `title=` | 다이어그램 제목 | — |
| `w=` / `h=` | 최소 너비 / 높이 | 자연 크기 |
| `v=` | 응답을 한 판에 고정 | 최신 |

## 2. 더 새로운 얼굴: `/draw/arch2`

URL 모형은 같고 (`n=` / `e=` / `b=`), 얼굴이 다릅니다. 노드 종류에 색이 칠해지고,
노드마다 종류 표지가 달리며, 다이어그램 끝에 범례가 붙습니다.

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` 은 한 줄도 바뀌지 않고 제자리에 있습니다. 사람에게 보일 그림은
`/draw/arch2` 를 씁니다. v2 에서는 경계 틀에 색이 있습니다. 선택적인 셋째 칸으로
색 번호를 적고 (`b=AWS Region;cdn lb api;9`), 비우면 draw 가 노드 종류가 쓰지
않는 색을 고릅니다. 상자를 돌아가야 하는 변은 자기가 속한 틀 안에 남습니다.

## 3. 노드 줄

```
n=id;type;label[;sublabel][;position]
```

- **id** — `e=` 와 `b=` 에서 부르는 이름. 글자, 숫자, 점, 붙임표, 밑줄. 숫자나 문장 부호로 시작할 수 없습니다.
- **type** — 상자가 무엇인지. 색과 아이콘이 여기서 정해집니다.

| 종류 | 무엇인가 |
|---|---|
| `fe` | 화면 쪽 — 브라우저, 앱, 화면 |
| `be` | 서버 쪽 — 서비스, 프로세스, API |
| `db` | 데이터베이스 — Postgres, Redis, 저장소 |
| `cloud` | 클라우드 또는 관리되는 서비스 |
| `ext` | 바깥 시스템 — 제삼자 |
| `sec` | 보안 — 인증, 게이트웨이, WAF |
| `bus` | 버스 — 대기열, 주제, 흐름 |
| `svc` | 범용 서비스 |

- **label** — 상자 안의 글.
- **sublabel** — 더 작은 둘째 줄. 없어도 됩니다.
- **position** — 상자가 갈 곳. 없어도 됩니다. 칸 `r0c1`(0행 1열) 또는 두 열을 가로지르는 `r0c1w2`. 픽셀이면 `p40,80`, 크기까지면 `p40,80,120x48`.

위치를 빼면 그리는 쪽이 넘긴 순서대로 상자를 담습니다 (`/draw/arch2` 는 한 수
위입니다. 의존으로 층을 나누고 교차가 적게 놓습니다.
[도해 URL](../../1-overview/06-diagram-urls/en.md) 을 보십시오).

## 4. 변 줄

```
e=from;to[;label][;variant]
```

- **from** / **to** — 노드 id. 둘 다 있어야 합니다.
- **label** — 선 위의 글.
- **variant** — 본류의 선은 `main`, 곁의 선은 `dash`.

## 5. 경계 줄

```
b=label;id id …
```

쌍반점 뒤에 이름을 적은 것은 그 이름 아래로 함께 테두리에 들어갑니다. 구성원이
없는 경계는 400 입니다.

## 6. 함정

- **변은 있는 노드만 가리킬 수 있습니다** — id 오타는 400 이고, 선이 조용히 빠지는 것이 아닙니다.
- **노드마다 `n=` 하나.** id 가 겹치면 400 입니다. 상자마다 자기 id 가 필요합니다.
- **경계는 구성원을 id 로 적습니다.** 공백으로 나눕니다. 노드는 만들지 않습니다.
- **위치는 `p` 꼴을 쓰지 않는 한 칸이지 픽셀이 아닙니다.** 위치가 없는 노드는 그리는 쪽이 담습니다.
- **`grid=` 는 열 수를 정합니다** (1–12). 담긴 노드에 대해서입니다. 칸을 명시한 노드는 자리를 지킵니다.
