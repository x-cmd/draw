---
name: bar-rank
title: 横向排行柱
cat: compare
keywords: 排行, 排名, top, 横向, 条形图, rank, hbar, leaderboard
styles: 
---
# 横向排行柱(bar-rank)

横着放的柱状图 —— 类目在**纵轴**上,数值在横轴上,柱子右侧直接标数值。
名次从上往下排(第一行就是第一名)。

**什么时候用**:排行、Top-N、名字长(语言名、产品名)放不下的那种。
类目名长 ⇒ 一定要用横的,竖着排会挤成一团。

## 参数:内容都在这几条路径上

| 路径 | 是什么 |
| --- | --- |
| `title.text` | 标题 |
| `title.subtext` | 副标题(口径、统计范围) |
| `yAxis.data` | 排行项(**纵轴**上的类目) |
| `xAxis.name` | 数值轴的名字(单位) |
| `series[0].name` | 这一串的名字 |
| `series[0].type` | 图种(`bar`) |
| `series[0].data` | 每一项的数值(跟 `yAxis.data` 一一对应) |
| `graphic[0].style.text` | 脚注(来源) |

> 这七条都要写 —— 排行这种图,类目名和数值就是全部内容。

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "下载量排行",
  "title.subtext": "前 8 名",
  "yAxis.data": [
    "TypeScript",
    "Python",
    "Go",
    "Rust",
    "Java",
    "C++",
    "Ruby",
    "Elixir"
  ],
  "xAxis.name": "次",
  "series[0].name": "下载量",
  "series[0].type": "bar",
  "series[0].data": [
    4821,
    2312,
    980,
    760,
    640,
    520,
    410,
    300
  ],
  "graphic[0].style.text": "来源:示例数据"
}
```
<!-- example:end -->

## 用法

```
https://x-cmd.com/draw/echarts?tpl=bar-rank&d=<把上面那份 JSON 百分号编码>
```
