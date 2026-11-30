---
x-title: 화학 — SMILES 한 줄, 분자 하나
x-desc: 'x-cmd/draw 화학(`/draw/chem`). SMILES 를 구조식으로, 배치는 smilesdrawer(서비스에 포함, 외부 API 없음). 매개변수는 `smiles=`(필수, 별칭 `s=`), `w=`(120–1600), `h=`(120–1200), `theme=dark|light`. 에탄올은 CCO, 아스피린과 파라세타몰도 있다.'
x-sidebar: 화학
x-keywords: 화학 구조, 분자 그림, SMILES, 화학, draw, svg, 아스피린, 에탄올
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 화학'
      inLanguage: 'ko'
      about: 'x-cmd/draw 02-chemistry'
---

# 화학 — SMILES 한 줄, 분자 하나

SMILES 문자열을 주면 분자가 돌아온다. `/draw/chem?smiles=CCO` 는 에탄올이다. 배치는 smilesdrawer (MIT)가 하고 그림은 서비스가 그린다. 외부 화학 API 는 없고, ~200 KB 배치 라이브러리는 늦게 읽히며 이 주소만 그 값을 치른다.

사이트에는 팔레트가 둘이다. 어두운 쪽(기본값)은 어두운 카드를 깔고, 밝은 쪽은 페이지를 하얗게 둔다. 원자는 원소 색을 가진다(산소는 빨강, 질소는 파랑, 황은 노랑, …). 탐색 페이지에서 원자를 누르면 이름이 보인다.

## 매개변수

| 매개변수 | 의미 | 기본값 |
|---|---|---|
| `smiles=` | SMILES 문자열(필수, 별칭 `s=`) | — |
| `w=` / `h=` | 캔버스 크기(w 는 120–1600, h 는 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` 는 `theme=light` 와 같다.

## 예시

### 에탄올

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![에탄올](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### 아스피린

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![아스피린](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### 파라세타몰

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![파라세타몰](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### 다른 분자(갤러리 링크)

[벤젠](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[아세트산](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[카페인](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[이부프로펜](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[니코틴](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[도파민](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[글루코스](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[수크로스](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[페니실린](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[콜레스테롤](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## 한계

- **SMILES 는 해석되어야 한다.** 나쁜 문자열은 smilesdrawer 자신의 오류와 함께 400 을 돌려준다. 공백, `#`, `%` 같은 문자는 URL 인코딩을 잊지 말 것(`%3DO` 가 인코딩된 `=O`).
- **큰 분자는 붐빈다.** 원자 수십 개(콜레스테롤, ATP)는 빽빽해진다. 기본값보다 큰 캔버스(`w=760&h=560`)를 준다.
- **`theme` 는 페이지를 따른다.** 어두운 README 에는 기본 dark. 흰 문서 페이지에는 `theme=light`(또는 `scheme=light`).

## 다른 종류와 다른 점

이것은 통계 차트가 아니라 **구조 그림**이다. 데이터는 값이 아니라 원자가 어떻게 이어지는지다. SMILES 는 텍스트 한 줄이라 그림 전체가 URL 하나가 된다. 약품 설명서, 화학 교재, README 의 분자 스케치는 붙이면 나온다.

갤러리에 더 있다: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
