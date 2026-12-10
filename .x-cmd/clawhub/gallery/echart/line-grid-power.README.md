---
name: line-grid-power
title: 2025 年 4 月 17 日山东电网逐时出力与实时电价
cat: trend
keywords: 电网, 出力, 电价, power, grid
styles: 
---
# 2025 年 4 月 17 日山东电网逐时出力与实时电价(line-grid-power)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(11,280 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=line-grid-power&d=<参数> ≈ 3900 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `xAxis[0].data`
- `xAxis[1].data`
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
- `series[3].name`
- `series[3].type`
- `series[3].data`
- `series[4].name`
- `series[4].type`
- `series[4].data`
- `series[5].name`
- `series[5].type`
- `series[5].data`
- `graphic[1].style.text`
- `graphic[3].style.text`
- `graphic[5].style.text`
- `graphic[7].style.text`
- `graphic[9].style.text`
- `graphic[10].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "2025 年 4 月 17 日山东电网逐时出力与实时电价",
  "xAxis[0].data": [
    "00:00",
    "01:00",
    "02:00",
    "03:00",
    "04:00",
    "05:00",
    "06:00",
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
    "23:00"
  ],
  "xAxis[1].data": [
    "00:00",
    "01:00",
    "02:00",
    "03:00",
    "04:00",
    "05:00",
    "06:00",
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
    "23:00"
  ],
  "yAxis[0].name": "出力（万千瓦）",
  "yAxis[1].name": "实时电价（元/MWh）",
  "series[0].name": "净负荷",
  "series[0].type": "line",
  "series[0].data": [
    6044,
    5966,
    5927,
    5949,
    6015,
    6386,
    6858,
    6865,
    7124,
    6726,
    6016,
    5388,
    4922,
    5190,
    5502,
    5955,
    7059,
    7754,
    8251,
    8347,
    8140,
    7802,
    7398,
    6693
  ],
  "series[1].name": "风电",
  "series[1].type": "line",
  "series[1].data": [
    1089,
    1033,
    986,
    901,
    879,
    799,
    807,
    745,
    595,
    460,
    433,
    342,
    338,
    348,
    360,
    394,
    428,
    437,
    501,
    521,
    573,
    632,
    723,
    780
  ],
  "series[2].name": "光伏",
  "series[2].type": "line",
  "series[2].data": [
    0,
    0,
    0,
    0,
    0,
    1,
    97,
    300,
    570,
    959,
    1378,
    1627,
    1395,
    1257,
    1264,
    1144,
    669,
    260,
    42,
    0,
    0,
    0,
    0,
    0
  ],
  "series[3].name": "扣除风光后的净负荷",
  "series[3].type": "line",
  "series[3].data": [
    6044,
    5966,
    5927,
    5949,
    6015,
    6386,
    6858,
    6865,
    7124,
    6726,
    6016,
    5388,
    4922,
    5190,
    5502,
    5955,
    7059,
    7754,
    8251,
    8347,
    8140,
    7802,
    7398,
    6693
  ],
  "series[4].name": "用电负荷",
  "series[4].type": "line",
  "series[4].data": [
    7132,
    6997,
    6912,
    6849,
    6893,
    7187,
    7762,
    7911,
    8288,
    8145,
    7828,
    7357,
    6655,
    6795,
    7126,
    7493,
    8156,
    8452,
    8794,
    8868,
    8712,
    8433,
    8120,
    7472
  ],
  "series[5].name": "实时电价",
  "series[5].type": "line",
  "series[5].data": [
    433.8,
    441.5,
    452.6,
    445.4,
    462.8,
    501.9,
    554.6,
    513.1,
    512.8,
    444.8,
    331.4,
    -80,
    -80,
    -80,
    -87,
    222.1,
    404.9,
    526.5,
    581.4,
    545.7,
    555,
    555.7,
    557.8,
    533.4
  ],
  "graphic[1].style.text": "扣除风光后的净负荷",
  "graphic[3].style.text": "用电负荷",
  "graphic[5].style.text": "风电",
  "graphic[7].style.text": "光伏",
  "graphic[9].style.text": "实时电价",
  "graphic[10].style.text": "数据来源：山东电力交易中心现货市场运行数据（15 分钟粒度，2024-01-01 ~ 2026-01-14）"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=line-grid-power&d=<把上面那份 JSON 百分号编码>
```
