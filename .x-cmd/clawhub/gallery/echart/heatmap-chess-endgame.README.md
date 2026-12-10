---
name: heatmap-chess-endgame
title: 国际象棋残局 · 白先
cat: relation
keywords: 残局, 棋盘, chess, heatmap
styles: 
---
# 国际象棋残局 · 白先(heatmap-chess-endgame)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(4,517 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=heatmap-chess-endgame&d=<参数> ≈ 2200 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `xAxis.data`
- `yAxis.data`
- `series[0].type`
- `series[0].data`
- `series[1].type`
- `series[1].data`
- `series[2].type`
- `series[2].data`
- `series[3].type`
- `series[3].data`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "国际象棋残局 · 白先",
  "title.subtext": "示意局面（卢塞纳类型）",
  "xAxis.data": [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h"
  ],
  "yAxis.data": [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8"
  ],
  "series[0].type": "heatmap",
  "series[0].data": [
    [
      0,
      0,
      1
    ],
    [
      1,
      0,
      0
    ],
    [
      2,
      0,
      1
    ],
    [
      3,
      0,
      0
    ],
    [
      4,
      0,
      1
    ],
    [
      5,
      0,
      0
    ],
    [
      6,
      0,
      1
    ],
    [
      7,
      0,
      0
    ],
    [
      0,
      1,
      0
    ],
    [
      1,
      1,
      1
    ],
    [
      2,
      1,
      0
    ],
    [
      3,
      1,
      1
    ],
    [
      4,
      1,
      0
    ],
    [
      5,
      1,
      1
    ],
    [
      6,
      1,
      0
    ],
    [
      7,
      1,
      1
    ],
    [
      0,
      2,
      1
    ],
    [
      1,
      2,
      0
    ],
    [
      2,
      2,
      1
    ],
    [
      3,
      2,
      0
    ],
    [
      4,
      2,
      1
    ],
    [
      5,
      2,
      0
    ],
    [
      6,
      2,
      1
    ],
    [
      7,
      2,
      0
    ],
    [
      0,
      3,
      0
    ],
    [
      1,
      3,
      1
    ],
    [
      2,
      3,
      0
    ],
    [
      3,
      3,
      1
    ],
    [
      4,
      3,
      0
    ],
    [
      5,
      3,
      1
    ],
    [
      6,
      3,
      0
    ],
    [
      7,
      3,
      1
    ],
    [
      0,
      4,
      1
    ],
    [
      1,
      4,
      0
    ],
    [
      2,
      4,
      1
    ],
    [
      3,
      4,
      0
    ],
    [
      4,
      4,
      1
    ],
    [
      5,
      4,
      0
    ],
    [
      6,
      4,
      1
    ],
    [
      7,
      4,
      0
    ],
    [
      0,
      5,
      0
    ],
    [
      1,
      5,
      1
    ],
    [
      2,
      5,
      0
    ],
    [
      3,
      5,
      1
    ],
    [
      4,
      5,
      0
    ],
    [
      5,
      5,
      1
    ],
    [
      6,
      5,
      0
    ],
    [
      7,
      5,
      1
    ],
    [
      0,
      6,
      1
    ],
    [
      1,
      6,
      0
    ],
    [
      2,
      6,
      1
    ],
    [
      3,
      6,
      0
    ],
    [
      4,
      6,
      1
    ],
    [
      5,
      6,
      0
    ],
    [
      6,
      6,
      1
    ],
    [
      7,
      6,
      0
    ],
    [
      0,
      7,
      0
    ],
    [
      1,
      7,
      1
    ],
    [
      2,
      7,
      0
    ],
    [
      3,
      7,
      1
    ],
    [
      4,
      7,
      0
    ],
    [
      5,
      7,
      1
    ],
    [
      6,
      7,
      0
    ],
    [
      7,
      7,
      1
    ]
  ],
  "series[1].type": "scatter",
  "series[1].data": [],
  "series[2].type": "scatter",
  "series[2].data": [
    [
      3,
      7,
      "♚︎"
    ],
    [
      3,
      6,
      "♟︎"
    ],
    [
      4,
      0,
      "♜︎"
    ]
  ],
  "series[3].type": "scatter",
  "series[3].data": [
    [
      5,
      6,
      "♚︎"
    ],
    [
      2,
      1,
      "♜︎"
    ]
  ]
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=heatmap-chess-endgame&d=<把上面那份 JSON 百分号编码>
```
