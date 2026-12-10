---
name: heatmap-matrix
title: 矩阵热力
cat: relation
keywords: 热力图, 矩阵, 色块, 分布, heatmap, matrix, density
styles: 
---
# 矩阵热力(heatmap-matrix)

行 × 列的色块,深浅表示强度,右边一条色标。

**什么时候用**:两个离散维度的交叉(星期 × 小时、地区 × 品类、用户群 × 功能)、
活跃度矩阵、时段分布。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(行列各是什么) |
| `xAxis.data` | 列的类目 |
| `yAxis.data` | 行的类目 |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`heatmap`) |
| `series[0].data` | 每个格子:`[列下标, 行下标, 数值]` |
| `graphic[0].style.text` | 脚注(来源) |

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "发版时段分布",
  "title.subtext": "星期 × 小时",
  "xAxis.data": [
    "一",
    "二",
    "三",
    "四",
    "五"
  ],
  "yAxis.data": [
    "00",
    "04",
    "08",
    "12",
    "16"
  ],
  "series[0].name": "发布数",
  "series[0].type": "heatmap",
  "series[0].data": [
    [
      0,
      0,
      2
    ],
    [
      0,
      1,
      4
    ],
    [
      0,
      2,
      1
    ],
    [
      0,
      3,
      3
    ],
    [
      0,
      4,
      6
    ],
    [
      1,
      0,
      1
    ],
    [
      1,
      1,
      5
    ],
    [
      1,
      2,
      2
    ],
    [
      1,
      3,
      4
    ],
    [
      1,
      4,
      8
    ],
    [
      2,
      0,
      3
    ],
    [
      2,
      1,
      6
    ],
    [
      2,
      2,
      4
    ],
    [
      2,
      3,
      7
    ],
    [
      2,
      4,
      12
    ],
    [
      3,
      0,
      2
    ],
    [
      3,
      1,
      7
    ],
    [
      3,
      2,
      5
    ],
    [
      3,
      3,
      9
    ],
    [
      3,
      4,
      16
    ],
    [
      4,
      0,
      1
    ],
    [
      4,
      1,
      2
    ],
    [
      4,
      2,
      3
    ],
    [
      4,
      3,
      5
    ],
    [
      4,
      4,
      7
    ]
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=heatmap-matrix&d=<把上面那份 JSON 百分号编码>
```
