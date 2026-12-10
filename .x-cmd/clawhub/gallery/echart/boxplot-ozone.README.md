---
name: boxplot-ozone
title: 阳光有多毒，臭氧就有多狂
cat: relation
keywords: 臭氧, 紫外线, ozone, boxplot
styles: 
---
# 阳光有多毒，臭氧就有多狂(boxplot-ozone)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(4,489 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=boxplot-ozone&d=<参数> ≈ 1500 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `xAxis.data`
- `yAxis.name`
- `series[0].name`
- `series[0].type`
- `series[0].data`
- `series[1].name`
- `series[1].type`
- `series[1].data`
- `series[2].name`
- `series[2].type`
- `series[2].data`
- `graphic[0].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "阳光有多毒，臭氧就有多狂",
  "title.subtext": "四城全年 6—19 时逐小时 · 按紫外线指数分档的臭氧分布",
  "xAxis.data": [
    "UV 0—2",
    "UV 2—4",
    "UV 4—6",
    "UV 6—8",
    "UV 8 "
  ],
  "yAxis.name": "O₃ µg/m³",
  "series[0].name": "箱体：Q25—Q75 · 上须：P90 高值",
  "series[0].type": "boxplot",
  "series[0].data": [
    [
      14,
      14,
      38,
      72,
      113
    ],
    [
      51,
      51,
      75,
      110,
      155
    ],
    [
      76,
      76,
      100,
      132,
      177
    ],
    [
      98,
      98,
      124,
      170,
      215
    ],
    [
      110,
      110,
      148,
      183,
      223.5
    ]
  ],
  "series[1].name": "中位数",
  "series[1].type": "scatter",
  "series[1].data": [
    38,
    75,
    100,
    124,
    148
  ],
  "series[2].name": "P90 高值",
  "series[2].type": "scatter",
  "series[2].data": [
    113,
    155,
    177,
    215,
    223.5
  ],
  "graphic[0].style.text": "数据源：Open-Meteo Air Quality (CAMS) · 本地时间"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=boxplot-ozone&d=<把上面那份 JSON 百分号编码>
```
