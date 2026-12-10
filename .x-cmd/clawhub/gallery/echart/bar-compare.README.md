---
name: bar-compare
title: 分组对比柱
cat: compare
keywords: 柱状图, 对比, 比较, 分组, bar, compare, grouped
styles: labels
---
# 分组对比柱(bar-compare)

每个类目并排两根(或多根)柱子,顶部标数值,底部图例。

**什么时候用**:两组东西摆在一起比(今年 vs 去年、A 方案 vs B 方案、五个团队的完成量)。
**类目名长 ⇒ 改用 `bar-rank`**(横着放)。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(单位) |
| `xAxis.data` | 横轴类目 |
| `yAxis.name` | 纵轴单位 |
| `series[0].name` | 第一组的名字 |
| `series[0].type` | 第一组的图种(`bar`) |
| `series[0].data` | 第一组的数值 |
| `series[1].name` | 第二组的名字 |
| `series[1].type` | 第二组的图种(`bar`) |
| `series[1].data` | 第二组的数值 |
| `graphic[0].style.text` | 脚注(来源) |

> 两组的名字与数值都在链接里 ⇒ 读到链接就知道在比什么、比出了什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "各季度营收",
  "title.subtext": "单位:万元",
  "xAxis.data": [
    "Q1",
    "Q2",
    "Q3",
    "Q4"
  ],
  "yAxis.name": "万元",
  "series[0].name": "2024",
  "series[0].type": "bar",
  "series[0].data": [
    120,
    168,
    145,
    210
  ],
  "series[1].name": "2025",
  "series[1].type": "bar",
  "series[1].data": [
    132,
    150,
    171,
    196
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=bar-compare&d=<把上面那份 JSON 百分号编码>
```

## 样式层

| 后缀 | 效果 |
| --- | --- |
| `.labels` | 每根柱子顶上标数值 |
