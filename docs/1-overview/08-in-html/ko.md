---
x-title: 'HTML 리포트에 차트 그리기 — `<script>` 한 줄'
x-desc: 'draw의 브라우저 입구. 스크립트 한 줄을 넣으면 차트가 스스로 그려진다 — **백엔드 요청은 없다**. 파라미터는 /draw가 받는 것과 똑같다 — URL에 있는 것이 차트 전부다.'
x-sidebar: '리포트 속 차트'
x-keywords: 'html 리포트, script 태그, 클라이언트 렌더링, csr, data-draw, 차트 삽입, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'HTML 리포트에 차트 그리기 — draw 브라우저 입구'
      inLanguage: 'ko'
      about: 'x-cmd/draw 클라이언트 사이드 렌더링(CSR) 라이브러리'
---

# HTML 리포트에 차트 그리기

---

스크립트 한 줄을 넣으면 차트가 스스로 그려진다 — **백엔드 요청은 없다**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

그게 전부다. 페이지를 열면 차트가 이미 있다. 리포트는 평범한 정적 HTML이어도 된다 — 서버도, 네트워크를 기다릴 일도 없다.

---

## 1. 쓰는 방법은 두 가지

### A. 요소에 파라미터를 적기 (가장 단순)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

스크립트는 로드 때 `[data-draw]`를 훑어 하나씩 그린다. **나중에 더한 요소도 그려진다** (실행 중에 만드는 리포트에 맞다).

### B. 직접 호출 (그리기 전에 할 일이 있을 때)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. 파라미터는 `/draw`가 받는 것과 **똑같다**

핵심은 이것이다. **URL이 데이터**다. 주소창에 있는 것이 *곧* 차트다 — 리포트에 그대로 옮기면 된다.

| 파라미터 | 예 | 뜻 |
|---|---|---|
| `type` | `type=bar` | 차트 종류 (아래) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | 단순한 차트의 데이터 |
| `series` | `series=App:1,2&series=Web:3,4` | 여러 시리즈 (콜론 뒤가 이름) |
| `title` / `unit` | `title=Monthly` | 차트 위의 제목과 단위 |
| `t` | `t=macaron` | 스타일 패밀리 (`?t=`와 같음) |
| `scheme` | `scheme=light` | 밝음/어두움 (기본: 시스템을 따름) |
| `w` / `h` | `w=760&h=420` | 캔버스 크기 (비우면 종류별 기본값) |

⇒ 주소창의 (`/draw?type=bar&…`)와 요소의 (`data-draw="type=bar&…"`) 파라미터가 같으면 **같은 차트**가 나온다.

v1의 종류 (차트 패밀리):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. 그림이 아니라 조작된다

- **올리면** 값 / 이름 / 그 행이 보인다
- **범례 항목을 클릭**하면 그 시리즈가 숨는다
- **범례 항목에 올리면** 시리즈 전체가 밝아진다

⇒ 리포트 안의 차트는 읽고 짚어볼 수 있다. 스크린샷이 아니다.

---

## 4. 페이지를 더럽히지 않는다

- 스킨의 색 변수는 `svg.chart`에 있다 — 페이지로 **새지 않는다**
- "Edit @X-CMD" 배지는 없다 (그건 사이트 자신의 페이지용이다)
- 모양은 마음대로. 컨테이너는 당신의 것이다

---

## 5. 직접 호스트 (오프라인 / 인트라넷)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ 인터넷이 없어도 그려진다.

---

## 6. 직접 빌드 (렌더러를 바꿀 때)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

렌더러는 `src/render/`에 있다. 문자열을 조립하므로 환경에 묶이지 않는다 (Worker에서는 작은 DOM 심, 브라우저에서는 진짜 DOM).

---

**함께 보기**: [파라미터](/draw/docs/1-overview/07-params/) · [데이터 형식](/draw/docs/1-overview/04-data-and-api/)

---

## 7. 어디서 불러오나 (CDN)

| CDN | URL | 알맞은 곳 |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | 전 세계 |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | 전 세계 |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | 예비 |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / 번들러 (**TS 소스**. 브라우저 번들이 아님) |

브라우저가 원하는 것은 **npm tarball 안의 IIFE**(`dist/*.iife.js`)다. JSR이 배포하는 것은 TypeScript 소스이며 Deno / Node / 번들러용이다.

크기: 구의 바탕 지도(GeoJSON, 0.5MB쯤)와 세계 데이터는 메인 번들에 **없다**. 구를 그릴 때는 `@x-cmd/draw/globe`(투영 + 바탕 지도)를, 필요한 것이 "어느 나라, 어느 해, 얼마"뿐이면 `@x-cmd/draw/world`(몇 KB)를 불러라.
