---
name: trend-line
title: 趋势折线
cat: trend
keywords: 折线, 趋势, 时间序列, 走势, 折线图, line, trend, timeseries
styles: compact, labels
---
# 趋势折线(trend-line)

多序列折线趋势图。类目横轴(时间/季度/月份…)+ 数值纵轴 + 底部图例 + 左下角脚注来源。

**什么时候用**:要看"随时间怎么变"、两条线谁高谁低、拐点在哪。
折线图只适合**有序**的横轴(时间、阶段);类目之间没有先后就别用折线,用 `bar-compare`。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(单位、口径、时间范围写这儿) |
| `xAxis.data` | 横轴类目(时间点) |
| `yAxis.name` | 纵轴名字(单位) |
| `series[0].name` | 第一条线的名字 |
| `series[0].type` | 第一条线的图种(`line` / `area`) |
| `series[0].data` | 第一条线的数值(跟 `xAxis.data` 一一对应) |
| `series[1].name` | 第二条线的名字 |
| `series[1].type` | 第二条线的图种 |
| `series[1].data` | 第二条线的数值 |
| `graphic[0].style.text` | 脚注(来源、算法说明) |

> **这十一个都要写** —— 链接里带着它们,读到链接的人(AI 或人)不用翻模板就知道
> 这张图画的是什么、数是多少;也能自己改(翻译、勘误、换几期数据)。

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "季度营收",
  "title.subtext": "单位:万元",
  "xAxis.data": [
    "Q1",
    "Q2",
    "Q3",
    "Q4"
  ],
  "yAxis.name": "万元",
  "series[0].name": "营收",
  "series[0].type": "line",
  "series[0].data": [
    120,
    168,
    145,
    210
  ],
  "series[1].name": "成本",
  "series[1].type": "line",
  "series[1].data": [
    80,
    96,
    104,
    118
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=trend-line&d=<把上面那份 JSON 百分号编码>
```

- `tpl=trend-line` —— 选模板(骨架、配色、网格都在模板里 ✓)
- `d=` —— 参数(只有内容 ✓ 所以链接短 ✓)

## 样式层

| 后缀 | 效果 |
| --- | --- |
| `.compact` | 收紧网格、去掉图例(给窄版面/嵌在正文里用) |
| `.labels` | 每条线标出数值 |

叠着用:`tpl=trend-line.compact.labels`(先 compact 再 labels ✓)
