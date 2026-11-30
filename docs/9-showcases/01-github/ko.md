---
x-title: 'GitHub — issue, pull request, release'
x-desc: 'x-cmd/draw 쇼케이스: GitHub issue, pull request, release. 붙일 만한 그림은 유스 케이스 다이어그램, 시퀀스 다이어그램, diff 의 코드 구성, PR 이 건드린 파일, 코드베이스의 아키텍처, 그리고 중요한 폴더예요.'
x-sidebar: GitHub
x-keywords: 'GitHub issue, pull request, release 노트, draw 쇼케이스, 코드에서 나온 아키텍처'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 의 GitHub 쇼케이스'
      inLanguage: 'ko'
      about: 'x-cmd/draw 01-github'
---

# GitHub — issue, pull request, release

스타 수 차트는 아무도 읽지 않아요. 독자가 issue, pull request, release 에서 원하는 것은 그 자체에 대한 그림이에요. 무엇을 하는지, 무엇이 바뀌었는지, 코드가 지금 어떻게 보이는지요.

## 왜 스크린샷이 아니라 링크인가

GitHub 은 차트 링크가 가장 먼저 속할 곳이에요. 거기서 예뻐 보여서가 아니에요. GitHub 위의 모든 것이 이미 텍스트이기 때문이에요. diff, 댓글, release 노트. URL 은 습관을 바꾸라고 하지 않고 그 세계로 들어가고, 스크린샷이 가질 수 없는 세 가지를 사요.

- **리뷰할 수 있어요.** pull request 에서 매개변수 하나를 고치면 그림도 같이 바뀌어요. 스크린샷은 갈아끼울 수밖에 없어요.
- **차이를 볼 수 있어요.** 매개변수 하나가 다른 두 링크는 글자 하나만 달라요. 그래서 pull request 안의 차트는 사람이 읽을 수 있는 변경이에요.
- **봇이 읽어요.** issue 를 읽는 에이전트는 픽셀에서 숫자를 읽는 대신 링크를 가져와 숫자를 꺼낼 수 있어요. SVG 는 그릴 때 쓴 데이터를 품고 있어서, 링크는 나온 명세로 다시 풀려요.

그래서 기계와 사람이 같은 페이지를 읽는 곳에서는 링크가 스크린샷을 이겨요. 이 일반적인 생각에는 이름과 명세 초안이 있어요. [datalink.ac](https://datalink.ac) — *링크 안의 데이터*.

## issue — 무엇을 해야 하나

### 유스 케이스 다이어그램

왼쪽에는 액터, 시스템 안에는 유스 케이스, 시스템 자체를 두르는 경계가 하나:

```text
https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3
```

[![유스 케이스 다이어그램](https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)](https://x-cmd.com/draw/explore/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)

### 시퀀스 다이어그램

시간은 왼쪽에서 오른쪽으로 흘러요. 객체는 상자이고, 메시지는 화살표예요.

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560
```

[![시퀀스 다이어그램](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)

## PR — 무엇이 바뀌었나

### 코드 구성

diff 가 건드리는 파일에 `tokei` 를 돌려 바로 차트로:

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![코드 구성](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

막대는 `code`, `comments`, `blanks` 로 나뉘어요. 리뷰어가 정말 원하는 증가분이지, 저장소 전체가 아니에요.

### 건드린 파일

```text
https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560
```

[![바뀐 파일](https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)

## release — 코드베이스는 지금 어떤 모습인가

### 아키텍처

코드를 읽고, 상자를 격자에 놓은 다음 변에 이름을 붙여요.

```text
https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles
```

[![아키텍처 다이어그램](https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)](https://x-cmd.com/draw/explore/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)

### 중요한 폴더

```text
https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560
```

[![저장소 배치](https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)

## 어떤 질문에 어떤 그림인가

| 질문 | 차트 | 참고 |
| --- | --- | --- |
| 이것은 무엇을 하고, 누구를 위한가? | 아키텍처 다이어그램 | [archmap](../../5-architecture/01-archmap/en.md) |
| 누가 무엇을 하나? | 유스 케이스 다이어그램 | [archmap](../../5-architecture/01-archmap/en.md) |
| 무엇이, 어떤 순서로 일어나나? | 흐름도 | [mermaid](../../5-architecture/03-mermaid/en.md) |
| 이 PR 은 무엇을 더했나? | 코드 구성 | [tokei](../../2-data-charts/10-tokei/en.md) |
| 어느 파일을 건드렸나? | 마인드맵 | [mindmap](../../5-architecture/02-mindmap/en.md) |
| 프로젝트는 어떻게 생겼나? | 아키텍처 다이어그램 | [archmap](../../5-architecture/01-archmap/en.md) |
| 프로젝트는 어떻게 놓여 있나? | 마인드맵 | [mindmap](../../5-architecture/02-mindmap/en.md) |
