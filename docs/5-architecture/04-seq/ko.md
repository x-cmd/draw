---
x-title: 시퀀스 다이어그램 — 누가 누구와, 어떤 순서로 말하나
x-desc: 'x-cmd/draw 시퀀스 다이어그램(`/draw/seq`). 참여자는 위에 놓고, 메시지는 한 줄에 하나, 시간은 아래로 흐릅니다. 매개변수 `e=`의 순서가 메시지의 순서입니다. 매개변수: `n=` 참여자, `e=` 메시지(`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: 시퀀스 다이어그램
x-keywords: 시퀀스 다이어그램, draw, svg, uml, 상호작용, 생명선
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 시퀀스 다이어그램'
      inLanguage: 'ko'
      about: 'x-cmd/draw 04-seq'
---

# 시퀀스 다이어그램 — 누가 누구와, 어떤 순서로 말하나

진짜 시퀀스 다이어그램입니다. 참여자는 위에 한 줄로 앉고, 메시지는 한 줄에 하나씩
떨어지며, 시간은 아래로 흐릅니다. **URL에서 매개변수 `e=`의 순서가 메시지의
순서입니다.** 일어난 대로 쓰세요.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![요청 하나](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. 매개변수

| 매개변수 | 뜻 | 기본값 |
|---|---|---|
| `n=` | 참여자: `id;type;label[;sub][;pos]` — 참여자마다 하나 | — |
| `e=` | 메시지: `from;to[;label][;dash]` — 일어난 순서로 반복 | — |
| `f=` | 분기: `kind;guard;start;end` — 메시지 인덱스, 양 끝 포함 | — |
| `title=` | 다이어그램 제목 | — |
| `w=` / `h=` | 캔버스 크기 | 자연 크기 |
| `v=` | 응답을 한 버전에 고정 | 최신 |

참여자 유형은 다른 곳과 같습니다. `fe`(당신의 앱), `be`(서비스), `db`(저장소),
`cloud`, `ext`, `sec`, `bus`, `svc`. 이들이 머리 상자의 색을 정합니다.

## 2. 어떻게 그려지나

- **참여자**는 한 줄에 앉습니다. `pos`(`r0c0`, `r0c1`, …)가 열을 말합니다.
- **생명선**은 각 참여자 상자에서 아래로 내려갑니다.
- **메시지**는 한 생명선에서 다른 생명선으로 가는 화살표이며, 자기 줄을 차지합니다.
- **회신**은 같은 화살표를 점선으로 그린 것입니다. 마지막 필드에 `dash`를 씁니다. `e=worker;app;200 with metadata;dash`.
- **활성 막대** — 생명선 위의 가는 막대 — 는 그 참여자가 바쁜 구간을 표시합니다. 받은 메시지부터 다음에 보내는 메시지까지입니다.

## 3. 프래그먼트 — alt / else / opt / loop

분기는 덮는 메시지들을 둘러싼 상자입니다. `f=kind;guard;start;end`가 어느 것인지
말합니다. **메시지 인덱스는 매개변수 `e=`의 순서**이며, 0부터 셉니다.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`**와 뒤따르는 **`else`**는 상자 하나를 나누어 쓰고, 두 분기 사이에 점선 구분선이 있습니다. UML에서 «이 중 하나가 일어난다»고 말하는 방식입니다.
- **`opt`**(선택), **`loop`**, **`par`**, **`break`**는 그냥 상자입니다.
- 종류가 첫 필드이므로 상자 위 라벨은 `alt [ok]`로 읽힙니다.

## 4. 함정

- **URL 순서가 시간 순서입니다.** 엔진은 정렬하지 않습니다. 메시지 1을 첫 줄에, 메시지 2를 둘째 줄에 그립니다.
- **라벨의 `+`는 인코딩해야 합니다**(`%2B`). 쿼리에서 맨 `+`는 공백입니다.
- **모르는 참여자로 가는 메시지는 400입니다.** 화살표가 조용히 빠지는 것이 아닙니다.
- **참여자에게는 `pos`가 필요합니다**(`r0c0`, `r0c1`, …). 없으면 다른 참여자 위에 겹칩니다.
- **프래그먼트의 인덱스는 존재해야 합니다.** 메시지가 세 개인데 `f=alt;ok;0;9`이면 400이고, 상자가 조용히 잘리지 않습니다.
