---
x-title: '유스케이스 다이어그램 — 누가 쓰고, 무엇에 쓰나'
x-desc: 'x-cmd/draw 유스케이스 다이어그램(`/draw/uc`). 막대기 사람 액터, 타원 유스케이스, 시스템 경계, 그리고 `<<include>>` / `<<extend>>` 의존입니다. 매개변수는 `n=` 요소(`id;actor|label` 또는 `id;uc|label`), `e=` 연관, `b=` 경계, `title=`, `w=/h=`입니다.'
x-sidebar: 유스케이스 다이어그램
x-keywords: '유스케이스 다이어그램, draw, svg, uml, 액터, 시스템 경계'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 유스케이스 다이어그램'
      inLanguage: 'ko'
      about: 'x-cmd/draw 03-uc'
---

# 유스케이스 다이어그램 — 누가 쓰고, 무엇에 쓰나

왼쪽은 막대기 사람 액터, 오른쪽은 타원 유스케이스, 그 주위를 시스템 자체가 상자로 감쌉니다.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![draw가 하는 일](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. 매개변수

| 매개변수 | 의미 | 기본값 |
| --- | --- | --- |
| `n=` | 요소: `id;actor\|label[;sub]` 또는 `id;uc\|label[;sub]` | — |
| `e=` | 연관: `from;to[;label]` | — |
| `b=` | 시스템 경계: `label;id id …` | — |
| `actors=` | 액터를 왼쪽 대신 오른쪽에 둡니다 | `left` |
| `title=` | 다이어그램 제목 | — |
| `w=` / `h=` | 캔버스 크기 | 자연 크기 |
| `v=` | 응답을 한 버전에 고정합니다 | 최신 |

## 2. 그리는 방식

- **액터**는 한 열의 막대기 사람이고, **유스케이스**는 자기 열의 타원이에요. `actors=right` 가 양쪽을 바꿉니다.
- **연관은 직교해요** — 액터에서 나와 두 열 사이 틈을 따라 내려가 타원으로 들어갑니다. 액터 하나가 여러 유스케이스에 닿아도 타원 위를 가로지르지 않아요.
- **연관**은 실선이에요. 라벨이 `<<include>>` 또는 `<<extend>>` 이면 파선 의존이 됩니다. UML에서 «이 유스케이스는 언제나 저것이 필요하다»고 말하는 방식이에요.
- **시스템 경계**(`b=`)는 유스케이스를 둘러싼 파선 상자예요.

## 3. 함정

- **종류는 `actor` 또는 `uc`** — 그 밖은 400이에요.
- **경계는 유스케이스만 감싸요** — 액터를 넣으면 상자도 액터를 감쌉니다.
- **유스케이스는 한 열로 쌓여요** — URL의 순서가 위에서부터의 순서예요.
- **라벨의 `+` 는 인코드해야 해요**(`%2B`). 다른 곳과 같아요.
