---
name: map-cables
title: 洲际流量高度挤在少数海峡与枢纽
cat: relation
keywords: 海缆, 登陆点, cable, map
styles: 
---
# 洲际流量高度挤在少数海峡与枢纽(map-cables)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(25,076 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=map-cables&d=<参数> ≈ 7500 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `series[0].type`
- `series[1].name`
- `series[1].type`
- `series[1].data[0].value`
- `series[1].data[0].name`
- `series[1].data[1].value`
- `series[1].data[1].name`
- `series[1].data[2].value`
- `series[1].data[2].name`
- `series[1].data[3].value`
- `series[1].data[3].name`
- `series[1].data[4].value`
- `series[1].data[4].name`
- `series[1].data[5].value`
- `series[1].data[5].name`
- `series[1].data[6].value`
- `series[1].data[6].name`
- `series[1].data[7].value`
- `series[1].data[7].name`
- `series[1].data[8].value`
- `series[1].data[8].name`
- `series[1].data[9].value`
- `series[1].data[9].name`
- `series[1].data[10].value`
- `series[1].data[10].name`
- `series[2].name`
- `series[2].type`
- `series[2].data`
- `series[3].name`
- `series[3].type`
- `series[4].name`
- `series[4].type`
- `series[4].data`
- `legend.data`
- `graphic[0].style.text`
- `graphic[1].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "洲际流量高度挤在少数海峡与枢纽",
  "title.subtext": "516 套海缆 · 1405 个登陆点 · 气泡越大接入越多",
  "series[0].type": "line",
  "series[1].name": "≥10 条",
  "series[1].type": "scatter",
  "series[1].data[0].value": [
    104.02,
    1.07
  ],
  "series[1].data[0].name": "巴淡 15",
  "series[1].data[1].value": [
    72.88,
    19.08
  ],
  "series[1].data[1].name": "孟买 16",
  "series[1].data[2].value": [
    56.33,
    25.12
  ],
  "series[1].data[2].name": "富查伊拉 13",
  "series[1].data[3].value": [
    144.69,
    13.46
  ],
  "series[1].data[3].name": "关岛 10",
  "series[1].data[4].value": [
    39.18,
    21.48
  ],
  "series[1].data[4].name": "吉达 14",
  "series[1].data[5].value": [
    43.15,
    11.59
  ],
  "series[1].data[5].name": "吉布提 11",
  "series[1].data[6].value": [
    -38.54,
    -3.72
  ],
  "series[1].data[6].name": "福塔雷萨 10",
  "series[1].data[7].value": [
    136.87,
    34.34
  ],
  "series[1].data[7].name": "志摩 11",
  "series[1].data[8].value": [
    103.65,
    1.34
  ],
  "series[1].data[8].name": "Tuas 15",
  "series[1].data[9].value": [
    67.03,
    24.89
  ],
  "series[1].data[9].name": "卡拉奇 10",
  "series[1].data[10].value": [
    5.37,
    43.29
  ],
  "series[1].data[10].name": "马赛 13",
  "series[2].name": "5–9 条",
  "series[2].type": "scatter",
  "series[2].data": [
    {
      "value": [
        129,
        35.17
      ],
      "symbolSize": 11.9
    },
    {
      "value": [
        139.95,
        34.98
      ],
      "symbolSize": 11.9
    },
    {
      "value": [
        103.99,
        1.39
      ],
      "symbolSize": 13
    },
    {
      "value": [
        100.6,
        7.2
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        139.98,
        35.01
      ],
      "symbolSize": 12.5
    },
    {
      "value": [
        121.46,
        25.18
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        -43.21,
        -22.9
      ],
      "symbolSize": 12.5
    },
    {
      "value": [
        -46.33,
        -23.96
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        80.24,
        13.06
      ],
      "symbolSize": 11.9
    },
    {
      "value": [
        57.89,
        23.68
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        -86.77,
        21.1
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -80.09,
        26.35
      ],
      "symbolSize": 11.9
    },
    {
      "value": [
        51.52,
        25.29
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        121.8,
        24.86
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        -68.9,
        12.1
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        107.12,
        -5.98
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        32.53,
        29.97
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        37.22,
        19.62
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        178.44,
        -18.12
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        -75.51,
        10.39
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        106.83,
        -6.17
      ],
      "symbolSize": 13,
      "name": "雅加达 9",
      "label": {
        "show": true,
        "formatter": "{b}",
        "position": "left",
        "color": "#6E675C",
        "fontSize": 10,
        "distance": 4
      }
    },
    {
      "value": [
        33.6,
        34.83
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        73.54,
        4.21
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        103.85,
        2.3
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        -56.7,
        -36.47
      ],
      "symbolSize": 11.9
    },
    {
      "value": [
        32.65,
        29.12
      ],
      "symbolSize": 12.5
    },
    {
      "value": [
        39.67,
        -4.05
      ],
      "symbolSize": 11.9
    },
    {
      "value": [
        114.2,
        22.22
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        103.99,
        1.39
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -155.83,
        20.04
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -4.54,
        50.83
      ],
      "symbolSize": 12.5
    },
    {
      "value": [
        24.93,
        60.17
      ],
      "symbolSize": 12.5
    },
    {
      "value": [
        151.21,
        -33.87
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        1.73,
        52.47
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -74.06,
        40.15
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        124.84,
        1.49
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        12.59,
        37.65
      ],
      "symbolSize": 12.5
    },
    {
      "value": [
        115.86,
        -31.95
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        32.47,
        34.77
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        29.89,
        31.19
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        24.01,
        35.51
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        98.68,
        3.75
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -9.1,
        38.44
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        100.07,
        6.61
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        29.7,
        31.07
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        35.7,
        27.35
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        38.11,
        24.07
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -71.62,
        -33.05
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -61.65,
        10.69
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -23.52,
        14.92
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -118.25,
        34.05
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        3.42,
        6.44
      ],
      "symbolSize": 12.5
    },
    {
      "value": [
        101.45,
        1.67
      ],
      "symbolSize": 11.9
    },
    {
      "value": [
        -66.11,
        18.47
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        -9.33,
        38.69
      ],
      "symbolSize": 11.9
    },
    {
      "value": [
        15.07,
        37.51
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -17.45,
        14.69
      ],
      "symbolSize": 10.7
    },
    {
      "value": [
        -4.03,
        5.32
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        -0.2,
        5.56
      ],
      "symbolSize": 11.3
    },
    {
      "value": [
        9.45,
        0.39
      ],
      "symbolSize": 10.7
    }
  ],
  "series[3].name": "3–4 条",
  "series[3].type": "scatter",
  "series[4].name": "straits",
  "series[4].type": "scatter",
  "series[4].data": [],
  "legend.data": [
    "≥10 条",
    "5–9 条",
    "3–4 条"
  ],
  "graphic[0].style.text": "咽喉高度集中：\n新加坡两岸 29 套 · 红海走廊 33 条",
  "graphic[1].style.text": "数据源：TeleGeography 公开数据镜像（快照 2023-10）· 海岸线为低精度示意 · 仅绘制接入 ≥3 条海缆的登陆点"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=map-cables&d=<把上面那份 JSON 百分号编码>
```
