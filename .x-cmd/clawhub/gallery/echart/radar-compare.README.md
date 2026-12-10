---
name: radar-compare
title: 多维雷达
cat: compare
keywords: 雷达图, 多维, 画像, 能力, radar, spider, profile
styles: 
---
# 多维雷达(radar-compare)

几条曲线在若干维度上叠着比。维度名在轴上,数值在每条曲线的 `value` 里。

**什么时候用**:能力画像、多维评分(性能/生态/稳定/易用/成本)。
维度太多(>6)就读不懂了 —— 那种场合用 `heatmap-matrix` 或分组柱。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题 |
| `radar.indicator` | 维度:`[{ "name": "速度", "max": 100 }, …]` |
| `series[0].name` | 第一条曲线的名字 |
| `series[0].type` | 图种(`radar`) |
| `series[0].data` | 第一条曲线的值:`[{ "name": "…", "value": [82, 74, 90, 68, 55] }]` |
| `series[1].name` | 第二条曲线的名字 |
| `series[1].type` | 图种(`radar`) |
| `series[1].data` | 第二条曲线的值 |
| `graphic[0].style.text` | 脚注(来源) |

> `radar.indicator` 整份带上 ⇒ 维度名和满分都在链接里 ✓
> 值的顺序跟 `indicator` 一一对应 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "能力雷达",
  "title.subtext": "五个维度",
  "radar.indicator": [
    {
      "name": "速度",
      "max": 100
    },
    {
      "name": "生态",
      "max": 100
    },
    {
      "name": "稳定",
      "max": 100
    },
    {
      "name": "易用",
      "max": 100
    },
    {
      "name": "成本",
      "max": 100
    }
  ],
  "series[0].name": "产品 A",
  "series[0].type": "radar",
  "series[0].data": [
    {
      "name": "产品 A",
      "value": [
        82,
        74,
        90,
        68,
        55
      ]
    }
  ],
  "series[1].name": "产品 B",
  "series[1].type": "radar",
  "series[1].data": [
    {
      "name": "产品 B",
      "value": [
        70,
        88,
        72,
        84,
        79
      ]
    }
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=radar-compare&d=<把上面那份 JSON 百分号编码>
```
