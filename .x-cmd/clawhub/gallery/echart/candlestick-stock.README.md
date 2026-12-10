---
name: candlestick-stock
title: 
cat: finance
keywords: K线, 蜡烛图, 股价, 行情, candlestick, ohlc
styles: 
---
# (candlestick-stock)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(9,743 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=candlestick-stock&d=<参数> ≈ 4000 字符量级 ✓)

## 参数:内容都在这几条路径上

- `xAxis.data`
- `series[0].type`
- `series[0].data`
- `graphic[0].style.text`
- `graphic[1].style.text`
- `graphic[4].style.text`
- `graphic[5].style.text`
- `graphic[6].style.text`
- `graphic[7].style.text`
- `graphic[8].style.text`
- `graphic[9].style.text`
- `graphic[10].style.text`
- `graphic[11].style.text`
- `graphic[12].style.text`
- `graphic[15].style.text`
- `graphic[16].style.text`
- `graphic[19].style.text`
- `graphic[20].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "xAxis.data": [
    "09-10",
    "09-11",
    "09-14",
    "09-15",
    "09-16",
    "09-17",
    "09-18",
    "09-21",
    "09-22",
    "09-23",
    "09-24",
    "09-25",
    "09-28",
    "09-29",
    "09-30",
    "10-01",
    "10-02",
    "10-05",
    "10-06",
    "10-07",
    "10-08",
    "10-09",
    "10-12",
    "10-13"
  ],
  "series[0].type": "candlestick",
  "series[0].data": [
    [
      116,
      116,
      113.5,
      119.1
    ],
    [
      120.6,
      121.6,
      117.6,
      124.3
    ],
    [
      101.2,
      101.2,
      99.8,
      105.2
    ],
    [
      104.3,
      102.1,
      100.9,
      105.7
    ],
    [
      107.1,
      103.7,
      100.9,
      109
    ],
    [
      113.1,
      114.5,
      111.9,
      115.2
    ],
    [
      116.8,
      123.5,
      116.5,
      123.7
    ],
    [
      131.9,
      141.7,
      129.5,
      143.6
    ],
    [
      137.5,
      151.7,
      137.3,
      152.4
    ],
    [
      149.7,
      146.1,
      139.5,
      150.8
    ],
    [
      138.2,
      146.1,
      136.8,
      146.9
    ],
    [
      149,
      151.2,
      147.2,
      153.8
    ],
    [
      148,
      142.1,
      135,
      149.7
    ],
    [
      148.8,
      146.8,
      145.4,
      149.4
    ],
    [
      147.7,
      147.7,
      144.4,
      150.6
    ],
    [
      148.3,
      153.5,
      144.1,
      156.4
    ],
    [
      165.2,
      163.6,
      162.3,
      169.5
    ],
    [
      161.4,
      164.27,
      157.9,
      164.3
    ],
    [
      167,
      164.1,
      163.4,
      169.7
    ],
    [
      153.4,
      158.7,
      151.4,
      159.2
    ],
    [
      150.3,
      142.4,
      136.2,
      155.2
    ],
    [
      148,
      139.6,
      137.6,
      150.9
    ],
    [
      134.3,
      128.3,
      127.1,
      134.4
    ],
    [
      118.2,
      127.4,
      115.7,
      127.7
    ]
  ],
  "graphic[0].style.text": "10月8日警报条件出现，J Law开始减仓，第二天SOXL减得最多",
  "graphic[1].style.text": "SOXL 三倍做多芯片股 · 日线 · 2026年9月10日至10月13日",
  "graphic[4].style.text": "OpenAI annualised revenues $20bn less\nthan previously signalled",
  "graphic[5].style.text": "10月8日《金融时报》",
  "graphic[6].style.text": "OpenAI的年化收入\n比之前透露的少200亿美元",
  "graphic[7].style.text": "10月5日收盘164.27\n这一段的最高收盘",
  "graphic[8].style.text": "10月9日 SOXL减得最多",
  "graphic[9].style.text": "前一天台积电，三星都出了好消息\nSOXX的30只芯片股全部收跌",
  "graphic[10].style.text": "整体仓位降到40%左右",
  "graphic[11].style.text": "10月8日 条件出现，先减仓",
  "graphic[12].style.text": "利率降了，大盘却不反弹",
  "graphic[15].style.text": "10月8日上午，他先写下的警报条件",
  "graphic[16].style.text": "利率降下来以后\n股票要是还涨不动，就要警惕",
  "graphic[19].style.text": "10月9日他在会员群贴的SOXL小时图",
  "graphic[20].style.text": "夜盘反弹了一段，开盘后又跌回低点"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=candlestick-stock&d=<把上面那份 JSON 百分号编码>
```
