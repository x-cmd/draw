---
name: funnel-convert
title: 转化漏斗
cat: flow
keywords: 漏斗, 转化, 转化率, funnel, conversion, funnel chart
styles: 
---
# 转化漏斗(funnel-convert)

一级一级收窄的漏斗。每一层写清楚是哪一步。

**什么时候用**:流程的流失(访问→注册→激活→付费)、每一步的转化率。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(从哪一步到哪一步) |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`funnel`) |
| `series[0].data` | 每一层:`{ "name": "注册", "value": 1800 }` |
| `graphic[0].style.text` | 脚注(来源) |

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "转化漏斗",
  "title.subtext": "从访问到付费",
  "series[0].name": "人数",
  "series[0].type": "funnel",
  "series[0].data": [
    {
      "name": "访问",
      "value": 5200
    },
    {
      "name": "注册",
      "value": 1800
    },
    {
      "name": "激活",
      "value": 760
    },
    {
      "name": "付费",
      "value": 240
    }
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=funnel-convert&d=<把上面那份 JSON 百分号编码>
```
