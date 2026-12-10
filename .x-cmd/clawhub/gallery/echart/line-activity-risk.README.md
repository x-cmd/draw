---
name: line-activity-risk
title: 每日累计剧烈活动时长四档对应的全因死亡风险降低幅度（%）
cat: trend
keywords: 剧烈活动, 死亡风险, activity, risk
styles: 
---
# 每日累计剧烈活动时长四档对应的全因死亡风险降低幅度（%）(line-activity-risk)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(4,624 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=line-activity-risk&d=<参数> ≈ 1700 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `xAxis.data`
- `series[0].name`
- `series[0].type`
- `series[0].data`
- `series[1].name`
- `series[1].type`
- `series[1].data`
- `series[2].name`
- `series[2].type`
- `series[2].data[0].value`
- `series[2].data[1].value`
- `series[2].data[2].value`
- `series[2].data[3].value`
- `graphic[0].style.text`
- `graphic[1].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "每日累计剧烈活动时长四档对应的全因死亡风险降低幅度（%）",
  "xAxis.data": [
    "几乎不动",
    "1–<3 分/天",
    "3–<5 分/天",
    "5–<10 分/天"
  ],
  "series[0].name": "置信下界",
  "series[0].type": "line",
  "series[0].data": [
    0,
    19,
    31,
    41
  ],
  "series[1].name": "95% 置信区间",
  "series[1].type": "line",
  "series[1].data": [
    0,
    28,
    23,
    20
  ],
  "series[2].name": "全因死亡风险降幅",
  "series[2].type": "line",
  "series[2].data[0].value": 0,
  "series[2].data[1].value": 34,
  "series[2].data[2].value": 44,
  "series[2].data[3].value": 52,
  "graphic[0].style.text": "参照组为每天不到 1 分钟；曲线按原文点估计连线，原文未发布连续曲线",
  "graphic[1].style.text": "数据源：Ahmadi MN 等，The Lancet Public Health 2023"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=line-activity-risk&d=<把上面那份 JSON 百分号编码>
```
