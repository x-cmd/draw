---
name: combo-bar-line
title: 柱线双轴
cat: compare
keywords: 组合图, 双轴, 柱线, 比率, combo, dual axis, bar line
styles: 
---
# 柱线双轴(combo-bar-line)

左边一轴走柱子(绝对量:营收、产量),右边一轴走折线(比率:利润率、增速)。
两个量纲不一样的时候用这个。

**什么时候用**:量与率一起看(营收 + 利润率)、规模 + 增速。
只有个量纲就别用双轴 —— 两根轴的刻度对不上,容易读错。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(哪个是柱、哪个是线) |
| `xAxis.data` | 横轴类目 |
| `yAxis[0].name` | 左轴的名字(柱子的单位) |
| `yAxis[1].name` | 右轴的名字(线的单位) |
| `series[0].name` | 柱子的名字 |
| `series[0].type` | 柱子的图种(`bar`) |
| `series[0].data` | 柱子的数值 |
| `series[1].name` | 折线的名字 |
| `series[1].type` | 折线的图种(`line`) |
| `series[1].data` | 折线的数值 |
| `graphic[0].style.text` | 脚注(来源) |

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "营收与利润率",
  "title.subtext": "柱:营收 · 线:利润率",
  "xAxis.data": [
    "Q1",
    "Q2",
    "Q3",
    "Q4"
  ],
  "yAxis[0].name": "万元",
  "yAxis[1].name": "%",
  "series[0].name": "营收",
  "series[0].type": "bar",
  "series[0].data": [
    120,
    168,
    145,
    210
  ],
  "series[1].name": "利润率",
  "series[1].type": "line",
  "series[1].data": [
    12.5,
    14.2,
    13.1,
    16.8
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=combo-bar-line&d=<把上面那份 JSON 百分号编码>
```
