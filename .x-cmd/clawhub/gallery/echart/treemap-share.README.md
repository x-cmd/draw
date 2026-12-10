---
name: treemap-share
title: 矩形树图
cat: part
keywords: 树图, 矩形, 层级, 占比, treemap, hierarchy, area
styles: 
---
# 矩形树图(treemap-share)

面积就是占比。适合"谁的盘子大"。

**什么时候用**:构成占比,而且类目之间大小差很多(小的会缩成一条)。
类目差不多大 ⇒ 用 `pie-share` 更清楚。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(口径) |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`treemap`) |
| `series[0].data` | 每一块:`{ "name": "前端", "value": 40 }` |
| `graphic[0].style.text` | 脚注(来源) |

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "流量构成",
  "title.subtext": "按业务线",
  "series[0].name": "占比",
  "series[0].type": "treemap",
  "series[0].data": [
    {
      "name": "前端",
      "value": 40
    },
    {
      "name": "后端",
      "value": 35
    },
    {
      "name": "数据",
      "value": 25
    }
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=treemap-share&d=<把上面那份 JSON 百分号编码>
```
