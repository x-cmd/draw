---
name: sankey-flow
title: 流向桑基
cat: flow
keywords: 桑基, 流向, 流转, sankey, flow, alluvial
styles: 
---
# 流向桑基(sankey-flow)

节点之间的流量图。带宽就是量。

**什么时候用**:来源→去向(流量从哪来、往哪去)、预算怎么分、用户路径的流失与转化。
节点别超过 24 个 —— 多了就是一团线。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(口径) |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`sankey`) |
| `series[0].data` | 节点:`[{ "name": "广告" }, …]` |
| `series[0].links` | 连线:`[{ "source": "广告", "target": "落地页", "value": 30 }, …]` |
| `graphic[0].style.text` | 脚注(来源) |

> 节点名、连线两端、每条线的量 —— 全在链接里 ✓
> 读链接的人不用开图就知道流量怎么走的 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "流量去向",
  "title.subtext": "从来源到落地页",
  "series[0].name": "流量",
  "series[0].type": "sankey",
  "series[0].data": [
    {
      "name": "广告"
    },
    {
      "name": "自然搜索"
    },
    {
      "name": "直接访问"
    },
    {
      "name": "落地页"
    },
    {
      "name": "注册"
    }
  ],
  "series[0].links": [
    {
      "source": "广告",
      "target": "落地页",
      "value": 30
    },
    {
      "source": "自然搜索",
      "target": "落地页",
      "value": 45
    },
    {
      "source": "直接访问",
      "target": "落地页",
      "value": 25
    },
    {
      "source": "落地页",
      "target": "注册",
      "value": 62
    }
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=sankey-flow&d=<把上面那份 JSON 百分号编码>
```
