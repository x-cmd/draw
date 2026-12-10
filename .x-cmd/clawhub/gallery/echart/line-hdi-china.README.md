---
name: line-hdi-china
title: 中国人类发展指数 35 年轨迹：从 0.492 走到 0.813
cat: trend
keywords: 人类发展指数, HDI, 中国, 趋势, trend
styles: 
---
# 中国人类发展指数 35 年轨迹：从 0.492 走到 0.813(line-hdi-china)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(12,877 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=line-hdi-china&d=<参数> ≈ 3400 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `xAxis.data`
- `series[0].name`
- `series[0].type`
- `series[0].data`
- `series[1].name`
- `series[1].type`
- `series[1].data`
- `series[2].name`
- `series[2].type`
- `series[2].data[0].value`
- `series[2].data[1].value`
- `series[2].data[2].value`
- `series[2].data[3].value`
- `series[2].data[4].value`
- `graphic[1].style.text`
- `graphic[2].style.text`
- `graphic[3].style.text`
- `graphic[4].style.text`
- `graphic[5].style.text`
- `graphic[6].style.text`
- `graphic[8].style.text`
- `graphic[10].style.text`
- `graphic[11].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "中国人类发展指数 35 年轨迹：从 0.492 走到 0.813",
  "xAxis.data": [
    "1990",
    "1991",
    "1992",
    "1993",
    "1994",
    "1995",
    "1996",
    "1997",
    "1998",
    "1999",
    "2000",
    "2001",
    "2002",
    "2003",
    "2004",
    "2005",
    "2006",
    "2007",
    "2008",
    "2009",
    "2010",
    "2011",
    "2012",
    "2013",
    "2014",
    "2015",
    "2016",
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024",
    "2025"
  ],
  "series[0].name": "人类发展指数 HDI",
  "series[0].type": "line",
  "series[0].data": [
    [
      0,
      0.492
    ],
    [
      1,
      0.501
    ],
    [
      2,
      0.512
    ],
    [
      3,
      0.523
    ],
    [
      4,
      0.533
    ],
    [
      5,
      0.544
    ],
    [
      6,
      0.556
    ],
    [
      7,
      0.567
    ],
    [
      8,
      0.578
    ],
    [
      9,
      0.588
    ],
    [
      10,
      0.599
    ],
    [
      11,
      0.609
    ],
    [
      12,
      0.62
    ],
    [
      13,
      0.631
    ],
    [
      14,
      0.643
    ],
    [
      15,
      0.654
    ],
    [
      16,
      0.666
    ],
    [
      17,
      0.679
    ],
    [
      18,
      0.689
    ],
    [
      19,
      0.7
    ],
    [
      20,
      0.709
    ],
    [
      21,
      0.717
    ],
    [
      22,
      0.724
    ],
    [
      23,
      0.732
    ],
    [
      24,
      0.741
    ],
    [
      25,
      0.749
    ],
    [
      26,
      0.757
    ],
    [
      27,
      0.764
    ],
    [
      28,
      0.773
    ],
    [
      29,
      0.781
    ],
    [
      30,
      0.786
    ],
    [
      31,
      0.794
    ],
    [
      32,
      0.8
    ],
    [
      33,
      0.806
    ],
    [
      34,
      0.809
    ],
    [
      35,
      0.813
    ]
  ],
  "series[1].name": "最近三年",
  "series[1].type": "line",
  "series[1].data": [
    [
      32,
      0.8
    ],
    [
      33,
      0.806
    ],
    [
      34,
      0.809
    ],
    [
      35,
      0.813
    ]
  ],
  "series[2].name": "关键节点",
  "series[2].type": "scatter",
  "series[2].data[0].value": [
    0,
    0.492
  ],
  "series[2].data[1].value": [
    10,
    0.599
  ],
  "series[2].data[2].value": [
    20,
    0.709
  ],
  "series[2].data[3].value": [
    32,
    0.8
  ],
  "series[2].data[4].value": [
    35,
    0.813
  ],
  "graphic[1].style.text": "1990–2025 累计增长",
  "graphic[2].style.text": " 65.2%",
  "graphic[3].style.text": "极高人类发展水平 ≥0.800",
  "graphic[4].style.text": "高人类发展水平",
  "graphic[5].style.text": "中等人类发展水平",
  "graphic[6].style.text": "低人类发展水平",
  "graphic[8].style.text": "人类发展指数 HDI",
  "graphic[10].style.text": "关键节点",
  "graphic[11].style.text": "数据来源：UNDP《2026 年人类发展报告》统计附表（2025 年数据）；历史序列为报告修订后口径"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=line-hdi-china&d=<把上面那份 JSON 百分号编码>
```
