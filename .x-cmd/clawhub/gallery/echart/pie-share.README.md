---
name: pie-share
title: 占比环图
cat: part
keywords: 饼图, 环图, 占比, 份额, 比例, pie, donut, share, percent
styles: 
---
# 占比环图(pie-share)

环形占比图。每一块标出名字与百分比,右边一列图例。

**什么时候用**:讲"占整体多少"。**块数别超 5~6** —— 再多就看不见了,
那种场合换 `stacked-bar-share`(占比堆叠条)。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(口径) |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`pie`) |
| `series[0].data` | 每一块:`{ "name": "名字", "value": 数值 }` |
| `graphic[0].style.text` | 脚注(来源) |

> `series[0].data` 是**一整份**放进去的 —— 名字和数值都在里面 ✓
> 读到链接的人一眼就知道每一块叫什么、多少 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "市场份额",
  "title.subtext": "按语言",
  "series[0].name": "占比",
  "series[0].type": "pie",
  "series[0].data": [
    {
      "name": "TypeScript",
      "value": 4821
    },
    {
      "name": "Python",
      "value": 2312
    },
    {
      "name": "Go",
      "value": 980
    },
    {
      "name": "Rust",
      "value": 645
    }
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=pie-share&d=<把上面那份 JSON 百分号编码>
```
