---
name: stacked-bar-share
title: 占比堆叠条
cat: part
keywords: 堆叠, 占比, 构成, 百分比, stacked, share, composition
styles: 
---
# 占比堆叠条(stacked-bar-share)

每根柱子切成几段,段与段比的是**构成**。纵轴是百分比(0~100)。

**什么时候用**:构成随时间怎么变(每个季度的渠道占比)。
比单个时间点的占比 ⇒ 用 `pie-share`;比绝对量的多少 ⇒ 用 `bar-compare`。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(单位) |
| `xAxis.data` | 横轴类目(时间点) |
| `yAxis.name` | 纵轴单位(%) |
| `series[0].name` / `.type` / `.data` | 第一段(线上) |
| `series[1].name` / `.type` / `.data` | 第二段(门店) |
| `series[2].name` / `.type` / `.data` | 第三段(其他) |
| `graphic[0].style.text` | 脚注(来源) |

> 三段的百分比加起来是 100 ⇒ 读链接就能算出构成 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "营收构成",
  "title.subtext": "各渠道占比(%)",
  "xAxis.data": [
    "Q1",
    "Q2",
    "Q3",
    "Q4"
  ],
  "yAxis.name": "%",
  "series[0].name": "线上",
  "series[0].type": "bar",
  "series[0].data": [
    30,
    28,
    35,
    31
  ],
  "series[1].name": "门店",
  "series[1].type": "bar",
  "series[1].data": [
    45,
    50,
    42,
    48
  ],
  "series[2].name": "其他",
  "series[2].type": "bar",
  "series[2].data": [
    25,
    22,
    23,
    21
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=stacked-bar-share&d=<把上面那份 JSON 百分号编码>
```
