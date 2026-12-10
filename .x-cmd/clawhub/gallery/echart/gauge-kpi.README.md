---
name: gauge-kpi
title: 单值仪表
cat: kpi
keywords: 仪表盘, 仪表, 进度, 达成率, kpi, gauge, progress
styles: 
---
# 单值仪表(gauge-kpi)

一个数占满一张图:达成率、覆盖率、完成度。

**什么时候用**:就一个指标要看进度。
有多个数 ⇒ 用 `bar-compare`;要看走势 ⇒ 用 `trend-line`。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(什么口径的达成率) |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`gauge`) |
| `series[0].data` | 值:`[{ "value": 87, "name": "通过率" }]` |
| `graphic[0].style.text` | 脚注(来源) |

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "通过率",
  "title.subtext": "最近一次评测",
  "series[0].name": "通过率",
  "series[0].type": "gauge",
  "series[0].data": [
    {
      "value": 87,
      "name": "通过率"
    }
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=gauge-kpi&d=<把上面那份 JSON 百分号编码>
```
