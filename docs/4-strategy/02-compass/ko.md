---
x-title: 사방 화살표 — 중심에서 뻗는 라벨
x-desc: 'x-cmd/draw `type=compass` 빠른 참조. 가운데 점과 라벨이 붙은 네 개의 화살표(위 / 오른쪽 / 아래 / 왼쪽). 2×2 매트릭스 옆의, 사분면 계열의 또 다른 비즈니스 그림입니다. 매개변수는 `up=`, `right=`, `down=`, `left=`(각각 `label` 또는 `label:note`), `center=`, `title=`입니다.'
x-sidebar: 사방 화살표 차트
x-keywords: '사방 화살표, 나침반 차트, draw, svg, 사업 판단, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 사방 화살표 차트'
      inLanguage: 'ko'
      about: 'x-cmd/draw 사방 화살표'
---

# 사방 화살표 — 중심에서 뻗는 라벨

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![사방 화살표 차트](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

가운데 한 점, 밖으로 네 개의 화살표(위 / 오른쪽 / 아래 / 왼쪽), 각각 라벨을 답니다. 사분면 차트는 평면을 네 영역으로 자르고, 이 차트는 가운데에서 화살표 네 개를 보냅니다. 같은 계열이고, 모양이 다릅니다.

사업에서의 쓰임: 사업 단위의 네 가지 선택(투자, 유지, 축소, 철수)이고, 가운데가 그 사업 단위입니다.

---

## 매개변수

| 매개변수 | 의미 | 기본값 |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | 그 방향의 라벨. 두 번째 줄은 `label:note` | — |
| `center=` | 한가운데의 말 | — |
| `title=` | 차트 제목 | — |
| `d=` | 사양 전체를 JSON으로 | — |

내용이 없는 방향은 그 화살표를 그리지 않아요.

## `d=` 형식

```json
{
  "title": "业务单元的四个选项",
  "center": "核心业务",
  "up": { "label": "加大投入", "note": "抢份额" },
  "right": { "label": "维持现状", "note": "守现金流" },
  "down": { "label": "收缩规模", "note": "降成本" },
  "left": { "label": "退出市场", "note": "腾资源" }
}
```

---

## 함정

- **방향은 적어도 하나** — 빈 나침반은 400이에요.
- **`up=Self:from within`** — 콜론이 라벨과 덧글을 가릅니다. 라벨 안에 콜론은 넣을 수 없어요.
- **사분면과는 다릅니다**. 사분면은 두 축을 따라 평면을 네 영역으로 자르고, 사방 화살표는 중심에서 화살표 네 개를 보내요.
