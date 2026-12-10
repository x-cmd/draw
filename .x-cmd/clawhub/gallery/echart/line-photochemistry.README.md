---
name: line-photochemistry
title: 盛夏晴天的“光化学接力赛”
cat: trend
keywords: 光化学, 接力, photochemistry
styles: 
---
# 盛夏晴天的“光化学接力赛”(line-photochemistry)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(7,407 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=line-photochemistry&d=<参数> ≈ 2200 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `xAxis.data`
- `yAxis[0].name`
- `yAxis[1].name`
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
  "title.text": "盛夏晴天的“光化学接力赛”",
  "title.subtext": "上海 2026.7.13—7.19 晴热 7 天 · 逐小时均值",
  "xAxis.data": [
    "0时",
    "1时",
    "2时",
    "3时",
    "4时",
    "5时",
    "6时",
    "7时",
    "8时",
    "9时",
    "10时",
    "11时",
    "12时",
    "13时",
    "14时",
    "15时",
    "16时",
    "17时",
    "18时",
    "19时",
    "20时",
    "21时",
    "22时",
    "23时"
  ],
  "yAxis[0].name": "µg/m³",
  "yAxis[1].name": "UV 指数",
  "series[0].name": "NO₂ 前体物（左轴）",
  "series[0].type": "line",
  "series[0].data": [
    68.2,
    62.5,
    58.6,
    58.4,
    60.1,
    61.6,
    63,
    64.1,
    52.7,
    46.2,
    37.1,
    29.7,
    24.5,
    20.9,
    20.6,
    24.5,
    31.6,
    41.1,
    55.5,
    72.3,
    90.2,
    89,
    87,
    84.2
  ],
  "series[1].name": "紫外线指数（右轴）",
  "series[1].type": "line",
  "series[1].data": [
    0,
    0,
    0,
    0,
    0,
    0,
    0.3,
    1.1,
    3,
    5.2,
    7.3,
    8.4,
    8.5,
    7.5,
    5.8,
    3.8,
    2,
    0.7,
    0.1,
    0,
    0,
    0,
    0,
    0
  ],
  "series[2].name": "地面臭氧（左轴）",
  "series[2].type": "line",
  "series[2].data": [
    60.6,
    59,
    56.3,
    50.4,
    43.7,
    39.7,
    38.4,
    39.7,
    63.6,
    84.7,
    114.4,
    143,
    170.3,
    196.1,
    210,
    205.4,
    188.6,
    167.9,
    142.3,
    113,
    80,
    74,
    65.1,
    58
  ],
  "graphic[0].style.text": "数据源：Open-Meteo Air Quality (CAMS) · 本地时间"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=line-photochemistry&d=<把上面那份 JSON 百分号编码>
```
