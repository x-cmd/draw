---
name: timeline-milestone
title: 里程碑时间线
cat: flow
keywords: 时间线, 里程碑, 大事记, timeline, milestone, history
styles: 
---
# 里程碑时间线(timeline-milestone)

一条横轴,一串节点,每个节点顶上写一段说明。

**什么时候用**:大事记、版本演进、方案沿革、路线图。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(时间跨度) |
| `xAxis.data` | 时间点(横轴类目) |
| `series[1].name` | 节点这一串的名字 |
| `series[1].type` | 图种(`scatter`) |
| `series[1].data` | 每个节点:`{ "name": "2019\n立项", "value": [0, 0] }` —— `name` 就是显示出来的那段字 |
| `graphic[0].style.text` | 脚注(来源) |

> 节点上写什么字,在 `series[1].data` 的 `name` 里 ✓ 链接自带 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "项目里程碑",
  "title.subtext": "2019 → 2024",
  "xAxis.data": [
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024"
  ],
  "series[1].name": "节点",
  "series[1].type": "scatter",
  "series[1].data": [
    {
      "name": "2019\n立项",
      "value": [
        0,
        0
      ]
    },
    {
      "name": "2020\n首个原型",
      "value": [
        1,
        0
      ]
    },
    {
      "name": "2021\n内部试用",
      "value": [
        2,
        0
      ]
    },
    {
      "name": "2022\n公开发布",
      "value": [
        3,
        0
      ]
    },
    {
      "name": "2023\n规模化",
      "value": [
        4,
        0
      ]
    },
    {
      "name": "2024\n生态开放",
      "value": [
        5,
        0
      ]
    }
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=timeline-milestone&d=<把上面那份 JSON 百分号编码>
```
