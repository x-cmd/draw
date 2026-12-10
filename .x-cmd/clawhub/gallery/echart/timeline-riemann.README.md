---
name: timeline-riemann
title: 黎曼猜想时间线
cat: other
keywords: timeline-riemann
styles: 
---
# 黎曼猜想时间线(timeline-riemann)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(9,999 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=timeline-riemann&d=<参数> ≈ 2600 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `series[0].type`
- `series[0].data`
- `series[1].type`
- `series[1].data`
- `series[2].type`
- `series[2].data`
- `series[3].type`
- `series[3].data`
- `series[4].type`
- `series[4].data`
- `series[5].type`
- `series[5].data`
- `series[6].type`
- `series[6].data`
- `series[7].type`
- `series[7].data`
- `series[8].type`
- `series[8].data[0].value`
- `series[8].data[1].value`
- `series[8].data[2].value`
- `series[8].data[3].value`
- `series[8].data[4].value`
- `series[8].data[5].value`
- `series[8].data[6].value`
- `series[9].type`
- `series[9].data[0].value`
- `series[9].data[1].value`
- `series[9].data[2].value`
- `series[9].data[3].value`
- `series[9].data[4].value`
- `series[9].data[5].value`
- `series[9].data[6].value`
- `series[10].type`
- `series[10].data`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "黎曼猜想时间线",
  "title.subtext": "示意，非等比 · 线上为相邻节点的实际间隔",
  "series[0].type": "line",
  "series[0].data": [
    [
      0.45,
      0
    ],
    [
      7.55,
      0
    ]
  ],
  "series[1].type": "line",
  "series[1].data": [
    [
      1,
      0
    ],
    [
      1,
      0.9
    ]
  ],
  "series[2].type": "line",
  "series[2].data": [
    [
      2,
      0
    ],
    [
      2,
      -0.9
    ]
  ],
  "series[3].type": "line",
  "series[3].data": [
    [
      3,
      0
    ],
    [
      3,
      0.9
    ]
  ],
  "series[4].type": "line",
  "series[4].data": [
    [
      4,
      0
    ],
    [
      4,
      -0.9
    ]
  ],
  "series[5].type": "line",
  "series[5].data": [
    [
      5,
      0
    ],
    [
      5,
      0.9
    ]
  ],
  "series[6].type": "line",
  "series[6].data": [
    [
      6,
      0
    ],
    [
      6,
      -0.9
    ]
  ],
  "series[7].type": "line",
  "series[7].data": [
    [
      7,
      0
    ],
    [
      7,
      0.9
    ]
  ],
  "series[8].type": "scatter",
  "series[8].data[0].value": [
    1,
    0
  ],
  "series[8].data[1].value": [
    2,
    0
  ],
  "series[8].data[2].value": [
    3,
    0
  ],
  "series[8].data[3].value": [
    4,
    0
  ],
  "series[8].data[4].value": [
    5,
    0
  ],
  "series[8].data[5].value": [
    6,
    0
  ],
  "series[8].data[6].value": [
    7,
    0
  ],
  "series[9].type": "scatter",
  "series[9].data[0].value": [
    1,
    0.9
  ],
  "series[9].data[1].value": [
    2,
    -0.9
  ],
  "series[9].data[2].value": [
    3,
    0.9
  ],
  "series[9].data[3].value": [
    4,
    -0.9
  ],
  "series[9].data[4].value": [
    5,
    0.9
  ],
  "series[9].data[5].value": [
    6,
    -0.9
  ],
  "series[9].data[6].value": [
    7,
    0.9
  ],
  "series[10].type": "scatter",
  "series[10].data": [
    {
      "name": "66 年",
      "value": [
        1.5,
        0
      ]
    },
    {
      "name": "141 年",
      "value": [
        2.5,
        0
      ]
    },
    {
      "name": "约 26 年",
      "value": [
        3.5,
        0
      ]
    },
    {
      "name": "约 1 个月",
      "value": [
        4.5,
        0
      ]
    },
    {
      "name": "两个多月",
      "value": [
        5.5,
        0
      ]
    },
    {
      "name": "进行中",
      "value": [
        6.5,
        0
      ]
    }
  ]
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=timeline-riemann&d=<把上面那份 JSON 百分号编码>
```
