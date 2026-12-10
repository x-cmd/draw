---
name: scatter-exercise-fatigue
title: 34 项常见运动的疲劳评分与单次训练净消耗散点图
cat: relation
keywords: 运动, 疲劳, 热量, exercise, scatter
styles: 
---
# 34 项常见运动的疲劳评分与单次训练净消耗散点图(scatter-exercise-fatigue)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(26,302 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-exercise-fatigue&d=<参数> ≈ 3600 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `series[0].type`
- `series[0].data[0].value`
- `series[0].data[1].value`
- `series[1].type`
- `series[1].data[0].value`
- `series[2].type`
- `series[2].data[0].value`
- `series[2].data[1].value`
- `series[2].data[2].value`
- `series[3].type`
- `series[3].data[0].value`
- `series[3].data[1].value`
- `series[3].data[2].value`
- `series[3].data[3].value`
- `series[4].type`
- `series[4].data[0].value`
- `series[4].data[1].value`
- `series[4].data[2].value`
- `series[4].data[3].value`
- `series[5].type`
- `series[5].data[0].value`
- `series[5].data[1].value`
- `series[6].type`
- `series[6].data[0].value`
- `series[7].type`
- `series[7].data[0].value`
- `series[7].data[1].value`
- `series[8].type`
- `series[8].data[0].value`
- `series[8].data[1].value`
- `series[9].type`
- `series[9].data[0].value`
- `series[9].data[1].value`
- `series[10].type`
- `series[10].data[0].value`
- `series[10].data[1].value`
- `series[11].type`
- `series[11].data[0].value`
- `series[12].type`
- `series[12].data[0].value`
- `series[13].type`
- `series[13].data[0].value`
- `series[14].type`
- `series[14].data[0].value`
- `series[14].data[1].value`
- `series[15].type`
- `series[15].data[0].value`
- `series[15].data[1].value`
- `series[15].data[2].value`
- `series[16].type`
- `series[16].data[0].value`
- `series[17].type`
- `series[17].data`
- `graphic[0].style.text`
- `graphic[1].style.text`
- `graphic[2].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "34 项常见运动的疲劳评分与单次训练净消耗散点图",
  "series[0].type": "scatter",
  "series[0].data[0].value": [
    1,
    196
  ],
  "series[0].data[1].value": [
    3,
    224
  ],
  "series[1].type": "scatter",
  "series[1].data[0].value": [
    2,
    122.5
  ],
  "series[2].type": "scatter",
  "series[2].data[0].value": [
    2,
    134.2
  ],
  "series[2].data[1].value": [
    3,
    141.8
  ],
  "series[2].data[2].value": [
    4,
    186.7
  ],
  "series[3].type": "scatter",
  "series[3].data[0].value": [
    2,
    280
  ],
  "series[3].data[1].value": [
    4,
    277.7
  ],
  "series[3].data[2].value": [
    4,
    420
  ],
  "series[3].data[3].value": [
    6,
    262.5
  ],
  "series[4].type": "scatter",
  "series[4].data[0].value": [
    3,
    203
  ],
  "series[4].data[1].value": [
    3,
    247.3
  ],
  "series[4].data[2].value": [
    5,
    228.7
  ],
  "series[4].data[3].value": [
    6,
    161
  ],
  "series[5].type": "scatter",
  "series[5].data[0].value": [
    3,
    233.3
  ],
  "series[5].data[1].value": [
    5,
    210
  ],
  "series[6].type": "scatter",
  "series[6].data[0].value": [
    4,
    13.1
  ],
  "series[7].type": "scatter",
  "series[7].data[0].value": [
    4,
    145.8
  ],
  "series[7].data[1].value": [
    6,
    192.5
  ],
  "series[8].type": "scatter",
  "series[8].data[0].value": [
    5,
    102.1
  ],
  "series[8].data[1].value": [
    7,
    140
  ],
  "series[9].type": "scatter",
  "series[9].data[0].value": [
    5,
    192.5
  ],
  "series[9].data[1].value": [
    7,
    262.5
  ],
  "series[10].type": "scatter",
  "series[10].data[0].value": [
    6,
    79.3
  ],
  "series[10].data[1].value": [
    8,
    86.8
  ],
  "series[11].type": "scatter",
  "series[11].data[0].value": [
    6,
    87.5
  ],
  "series[12].type": "scatter",
  "series[12].data[0].value": [
    6,
    280
  ],
  "series[13].type": "scatter",
  "series[13].data[0].value": [
    6,
    280
  ],
  "series[14].type": "scatter",
  "series[14].data[0].value": [
    6,
    350
  ],
  "series[14].data[1].value": [
    7,
    271.2
  ],
  "series[15].type": "scatter",
  "series[15].data[0].value": [
    7,
    193.7
  ],
  "series[15].data[1].value": [
    9,
    143.5
  ],
  "series[15].data[2].value": [
    9,
    206.5
  ],
  "series[16].type": "scatter",
  "series[16].data[0].value": [
    9,
    154
  ],
  "series[17].type": "scatter",
  "series[17].data": [],
  "graphic[0].style.text": "数据来源：2024 Adult Compendium of Physical Activities；单次净消耗 = METs × 70kg × 有效做功分钟",
  "graphic[1].style.text": "单次训练净消耗（千卡）",
  "graphic[2].style.text": "主观疲劳评分（0–10）"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-exercise-fatigue&d=<把上面那份 JSON 百分号编码>
```
