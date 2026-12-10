---
name: map-latency
title: 一台香港 VPS，ping 全球要多久
cat: relation
keywords: 延迟, 全球, ping, map, latency
styles: 
---
# 一台香港 VPS，ping 全球要多久(map-latency)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(28,671 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=map-latency&d=<参数> ≈ 3200 字符量级 ✓)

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
- `series[2].name`
- `series[2].type`
- `series[2].data[0].value`
- `series[2].data[0].name`
- `series[2].data[1].value`
- `series[2].data[1].name`
- `series[2].data[2].value`
- `series[2].data[2].name`
- `series[2].data[3].value`
- `series[2].data[3].name`
- `series[3].name`
- `series[3].type`
- `series[3].data[0].value`
- `series[3].data[0].name`
- `series[3].data[1].value`
- `series[3].data[1].name`
- `series[3].data[2].value`
- `series[3].data[2].name`
- `series[3].data[3].value`
- `series[3].data[3].name`
- `series[4].name`
- `series[4].type`
- `series[4].data`
- `legend.data`
- `graphic[48].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "一台香港 VPS，ping 全球要多久",
  "title.subtext": "从香港出发的演示延迟 · 脱敏示例数据，点开可换成实测值",
  "series[0].type": "lines",
  "series[1].name": "< 60 ms",
  "series[1].type": "scatter",
  "series[1].data[0].value": [
    139.7,
    35.7
  ],
  "series[1].data[0].name": "东京 46ms",
  "series[1].data[1].value": [
    127,
    37.5
  ],
  "series[1].data[1].name": "首尔 53ms",
  "series[1].data[2].value": [
    103.8,
    1.4
  ],
  "series[1].data[2].name": "新加坡 39ms",
  "series[1].data[3].value": [
    100.5,
    13.8
  ],
  "series[1].data[3].name": "曼谷 44ms",
  "series[2].name": "60–150 ms",
  "series[2].type": "scatter",
  "series[2].data[0].value": [
    72.9,
    19.1
  ],
  "series[2].data[0].name": "孟买 78ms",
  "series[2].data[1].value": [
    55.3,
    25.2
  ],
  "series[2].data[1].name": "迪拜 91ms",
  "series[2].data[2].value": [
    151.2,
    -33.9
  ],
  "series[2].data[2].name": "悉尼 129ms",
  "series[2].data[3].value": [
    -118.2,
    34.1
  ],
  "series[2].data[3].name": "洛杉矶 138ms",
  "series[3].name": "> 150 ms",
  "series[3].type": "scatter",
  "series[3].data[0].value": [
    8.7,
    50.1
  ],
  "series[3].data[0].name": "法兰克福 171ms",
  "series[3].data[1].value": [
    -0.1,
    51.5
  ],
  "series[3].data[1].name": "伦敦 189ms",
  "series[3].data[2].value": [
    28.1,
    -26.2
  ],
  "series[3].data[2].name": "约翰内斯堡 188ms",
  "series[3].data[3].value": [
    -46.6,
    -23.6
  ],
  "series[3].data[3].name": "圣保罗 226ms",
  "series[4].name": "香港（源点）",
  "series[4].type": "scatter",
  "series[4].data": [
    {
      "value": [
        114.2,
        22.3
      ]
    }
  ],
  "legend.data": [
    "< 60 ms",
    "60–150 ms",
    "> 150 ms",
    "香港（源点）"
  ],
  "graphic[48].style.text": "脱敏演示数据 · 颜色与弧线仅表示空间节点与延迟量级，不代表实际海缆与骨干路由走向"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=map-latency&d=<把上面那份 JSON 百分号编码>
```
