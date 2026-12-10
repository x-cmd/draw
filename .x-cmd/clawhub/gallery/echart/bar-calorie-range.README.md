---
name: bar-calorie-range
title: 8 项运动在低强度与高强度模式下的每小时热量消耗区间
cat: compare
keywords: 热量, 区间, 运动, calorie, range
styles: 
---
# 8 项运动在低强度与高强度模式下的每小时热量消耗区间(bar-calorie-range)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(16,352 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=bar-calorie-range&d=<参数> ≈ 3500 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `xAxis.name`
- `yAxis.data`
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
- `series[2].data[5].value`
- `series[2].data[6].value`
- `series[2].data[7].value`
- `series[3].name`
- `series[3].type`
- `series[3].data[0].value`
- `series[3].data[1].value`
- `series[3].data[2].value`
- `series[3].data[3].value`
- `series[3].data[4].value`
- `series[3].data[5].value`
- `series[3].data[6].value`
- `series[3].data[7].value`
- `series[4].name`
- `series[4].type`
- `series[4].data[0].value`
- `series[4].data[1].value`
- `series[4].data[2].value`
- `series[4].data[3].value`
- `series[4].data[4].value`
- `series[4].data[5].value`
- `series[4].data[6].value`
- `series[4].data[7].value`
- `graphic[0].style.text`
- `graphic[1].style.text`
- `graphic[2].style.text`
- `graphic[3].style.text`
- `graphic[4].style.text`
- `graphic[5].style.text`
- `graphic[6].style.text`
- `graphic[7].style.text`
- `graphic[8].style.text`
- `graphic[10].style.text`
- `graphic[12].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "8 项运动在低强度与高强度模式下的每小时热量消耗区间",
  "xAxis.name": "千卡/小时",
  "yAxis.data": [
    "游泳",
    "跳绳",
    "划船机",
    "爬楼梯",
    "骑行",
    "羽毛球",
    "椭圆机",
    "瑜伽"
  ],
  "series[0].name": "base",
  "series[0].type": "bar",
  "series[0].data": [
    371,
    581,
    350,
    476,
    280,
    385,
    350,
    161
  ],
  "series[1].name": "range",
  "series[1].type": "bar",
  "series[1].data": [
    595,
    280,
    420,
    175,
    350,
    245,
    280,
    119
  ],
  "series[2].name": "icons",
  "series[2].type": "scatter",
  "series[2].data[0].value": [
    -52,
    0
  ],
  "series[2].data[1].value": [
    -52,
    1
  ],
  "series[2].data[2].value": [
    -52,
    2
  ],
  "series[2].data[3].value": [
    -52,
    3
  ],
  "series[2].data[4].value": [
    -52,
    4
  ],
  "series[2].data[5].value": [
    -52,
    5
  ],
  "series[2].data[6].value": [
    -52,
    6
  ],
  "series[2].data[7].value": [
    -52,
    7
  ],
  "series[3].name": "低强度",
  "series[3].type": "scatter",
  "series[3].data[0].value": [
    371,
    0
  ],
  "series[3].data[1].value": [
    581,
    1
  ],
  "series[3].data[2].value": [
    350,
    2
  ],
  "series[3].data[3].value": [
    476,
    3
  ],
  "series[3].data[4].value": [
    280,
    4
  ],
  "series[3].data[5].value": [
    385,
    5
  ],
  "series[3].data[6].value": [
    350,
    6
  ],
  "series[3].data[7].value": [
    161,
    7
  ],
  "series[4].name": "高强度",
  "series[4].type": "scatter",
  "series[4].data[0].value": [
    966,
    0
  ],
  "series[4].data[1].value": [
    861,
    1
  ],
  "series[4].data[2].value": [
    770,
    2
  ],
  "series[4].data[3].value": [
    651,
    3
  ],
  "series[4].data[4].value": [
    630,
    4
  ],
  "series[4].data[5].value": [
    630,
    5
  ],
  "series[4].data[6].value": [
    630,
    6
  ],
  "series[4].data[7].value": [
    280,
    7
  ],
  "graphic[0].style.text": "游泳",
  "graphic[1].style.text": "跳绳",
  "graphic[2].style.text": "划船机",
  "graphic[3].style.text": "爬楼梯",
  "graphic[4].style.text": "骑行",
  "graphic[5].style.text": "羽毛球",
  "graphic[6].style.text": "椭圆机",
  "graphic[7].style.text": "瑜伽",
  "graphic[8].style.text": "来源：2024 Adult Compendium of Physical Activities 标准 METs，按 70kg 体重换算",
  "graphic[10].style.text": "低强度模式",
  "graphic[12].style.text": "高强度模式"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=bar-calorie-range&d=<把上面那份 JSON 百分号编码>
```
