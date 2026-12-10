---
name: line-map-wilderness
title: GTA VI 的地图，七成是荒野
cat: trend
keywords: 地图, 荒野, GTA, map, wild
styles: 
---
# GTA VI 的地图，七成是荒野(line-map-wilderness)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(4,211 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=line-map-wilderness&d=<参数> ≈ 1000 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `xAxis.data`
- `yAxis.name`
- `series[0].name`
- `series[0].type`
- `series[0].data`
- `series[1].name`
- `series[1].type`
- `series[1].data`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "GTA VI 的地图，七成是荒野",
  "xAxis.data": [
    "GTA III\n(自由城)",
    "Vice City\n(罪恶城)",
    "GTA IV\n(自由城)",
    "San Andreas\n(三城荒野)",
    "GTA V\n(洛圣都)",
    "GTA VI\n(Leonida州)"
  ],
  "yAxis.name": "占比 (%)",
  "series[0].name": "城市建成区 (%)",
  "series[0].type": "line",
  "series[0].data": [
    85,
    72,
    88,
    45,
    32,
    28
  ],
  "series[1].name": "自然荒野 / 湿地 / 水域 (%)",
  "series[1].type": "line",
  "series[1].data": [
    15,
    28,
    12,
    55,
    68,
    72
  ]
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=line-map-wilderness&d=<把上面那份 JSON 百分号编码>
```
