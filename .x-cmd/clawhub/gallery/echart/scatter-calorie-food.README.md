---
name: scatter-calorie-food
title: 常见高热量饮食与慢跑单次热量消耗对比
cat: relation
keywords: 热量, 饮食, 慢跑, calorie, food
styles: 
---
# 常见高热量饮食与慢跑单次热量消耗对比(scatter-calorie-food)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(15,611 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-calorie-food&d=<参数> ≈ 3500 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `xAxis.name`
- `yAxis.data`
- `series[0].type`
- `series[0].data[0].value`
- `series[0].data[1].value`
- `series[0].data[2].value`
- `series[0].data[3].value`
- `series[0].data[4].value`
- `series[0].data[5].value`
- `series[0].data[6].value`
- `series[1].type`
- `series[1].data[0].value`
- `series[1].data[1].value`
- `series[1].data[2].value`
- `series[1].data[3].value`
- `series[1].data[4].value`
- `series[1].data[5].value`
- `series[1].data[6].value`
- `graphic[0].style.text`
- `graphic[1].style.text`
- `graphic[2].style.text`
- `graphic[3].style.text`
- `graphic[4].style.text`
- `graphic[5].style.text`
- `graphic[6].style.text`
- `graphic[7].style.text`
- `graphic[8].style.text`
- `graphic[9].style.text`
- `graphic[10].style.text`
- `graphic[11].style.text`
- `graphic[12].style.text`
- `graphic[13].style.text`
- `graphic[14].style.text`
- `graphic[16].style.text`
- `graphic[18].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "常见高热量饮食与慢跑单次热量消耗对比",
  "xAxis.name": "千卡",
  "yAxis.data": [
    "一份汉堡快餐套餐",
    "60 分钟慢跑",
    "一杯全糖奶茶",
    "一块奶油蛋糕",
    "一份中份薯条",
    "30 分钟慢跑",
    "一罐可乐"
  ],
  "series[0].type": "scatter",
  "series[0].data[0].value": [
    -46,
    0
  ],
  "series[0].data[1].value": [
    -46,
    1
  ],
  "series[0].data[2].value": [
    -46,
    2
  ],
  "series[0].data[3].value": [
    -46,
    3
  ],
  "series[0].data[4].value": [
    -46,
    4
  ],
  "series[0].data[5].value": [
    -46,
    5
  ],
  "series[0].data[6].value": [
    -46,
    6
  ],
  "series[1].type": "bar",
  "series[1].data[0].value": 750,
  "series[1].data[1].value": 525,
  "series[1].data[2].value": 450,
  "series[1].data[3].value": 350,
  "series[1].data[4].value": 340,
  "series[1].data[5].value": 263,
  "series[1].data[6].value": 140,
  "graphic[0].style.text": "一份汉堡快餐套餐",
  "graphic[1].style.text": "≈ 86 分钟慢跑",
  "graphic[2].style.text": "60 分钟慢跑",
  "graphic[3].style.text": "7.5 METs × 60 分钟",
  "graphic[4].style.text": "一杯全糖奶茶",
  "graphic[5].style.text": "500ml，≈ 51 分钟慢跑",
  "graphic[6].style.text": "一块奶油蛋糕",
  "graphic[7].style.text": "≈ 40 分钟慢跑",
  "graphic[8].style.text": "一份中份薯条",
  "graphic[9].style.text": "≈ 39 分钟慢跑",
  "graphic[10].style.text": "30 分钟慢跑",
  "graphic[11].style.text": "7.5 METs × 30 分钟",
  "graphic[12].style.text": "一罐可乐",
  "graphic[13].style.text": "330ml，≈ 16 分钟慢跑",
  "graphic[14].style.text": "来源：慢跑按 2024 Adult Compendium of Physical Activities METs 换算（70kg 体重）；饮食热量为常见食品包装与公开营养数据的典型值",
  "graphic[16].style.text": "慢跑",
  "graphic[18].style.text": "高热量饮食"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-calorie-food&d=<把上面那份 JSON 百分号编码>
```
