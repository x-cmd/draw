---
name: candlestick-price
title: 价格 K 线
cat: finance
keywords: k线, 蜡烛图, 股价, 行情, candlestick, ohlc, stock, price
styles: 
---
# 价格 K 线(candlestick-price)

日 K 线:每一根是开、高、低、收四价,底下带一条缩放条(可以拖,拖了也不会写回链接 —— 缩放是看图用的)。

**什么时候用**:行情、标的走势。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(周期) |
| `xAxis.data` | 交易日的标签 |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`candlestick`) |
| `series[0].data` | 每根 K 线:`[开, 收, 低, 高]` |
| `graphic[0].style.text` | 脚注(来源) |

> 四价与日期全在链接里 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "标的价格",
  "title.subtext": "日 K",
  "xAxis.data": [
    "09-10",
    "09-11",
    "09-14",
    "09-15",
    "09-16",
    "09-17"
  ],
  "series[0].name": "价格",
  "series[0].type": "candlestick",
  "series[0].data": [
    [
      116,
      119,
      113,
      116
    ],
    [
      120,
      124,
      117,
      121
    ],
    [
      101,
      105,
      99,
      102
    ],
    [
      104,
      105,
      100,
      102
    ],
    [
      107,
      109,
      100,
      103
    ],
    [
      113,
      115,
      111,
      114
    ]
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=candlestick-price&d=<把上面那份 JSON 百分号编码>
```
