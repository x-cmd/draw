---
name: scatter-labeled
title: 带标注散点
cat: relation
keywords: 散点, 相关, 象限, 标注, scatter, bubble, quadrant
styles: 
---
# 带标注散点(scatter-labeled)

散点图。每个点旁边标出名字,横纵两轴各一个量纲。

**什么时候用**:两个指标之间的关系(相关性)、四象限定位(横轴=成本纵轴=效果,
找出又便宜又好的那一块)。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(两个轴分别是什么) |
| `xAxis.name` | 横轴的名字 |
| `yAxis.name` | 纵轴的名字 |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`scatter`) |
| `series[0].data` | 每个点:`{ "name": "名字", "value": [横, 纵] }` |
| `graphic[0].style.text` | 脚注(来源) |

> 点的**名字**也在 `series[0].data` 里 ✓ ⇒ 链接自带"哪个点是谁" ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "终端模拟器评分",
  "title.subtext": "横轴:配置分 · 纵轴:易用分",
  "xAxis.name": "配置分",
  "yAxis.name": "易用分",
  "series[0].name": "终端",
  "series[0].type": "scatter",
  "series[0].data": [
    {
      "name": "Ghostty",
      "value": [
        65,
        88
      ]
    },
    {
      "name": "Warp",
      "value": [
        88,
        66
      ]
    },
    {
      "name": "iTerm2",
      "value": [
        60,
        74
      ]
    },
    {
      "name": "Kitty",
      "value": [
        35,
        70
      ]
    }
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=scatter-labeled&d=<把上面那份 JSON 百分号编码>
```
