---
name: boxplot-inference
title: 不同推理模式下模型首答案等待时间分布（2026-12 实测，秒）
cat: relation
keywords: 推理模式, 分布, boxplot, inference
styles: 
---
# 不同推理模式下模型首答案等待时间分布（2026-12 实测，秒）(boxplot-inference)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(4,812 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=boxplot-inference&d=<参数> ≈ 2000 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `xAxis.data`
- `yAxis.name`
- `series[0].name`
- `series[0].type`
- `series[0].data[0].value`
- `series[0].data[1].value`
- `series[0].data[2].value`
- `legend.data`
- `graphic[0].style.text`
- `graphic[1].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "不同推理模式下模型首答案等待时间分布（2026-12 实测，秒）",
  "xAxis.data": [
    "非推理模型\n(n=34)",
    "推理模型 Low/Medium 档\n(n=34)",
    "推理模型 High/Max 档\n(n=55)"
  ],
  "yAxis.name": "首答案等待时间（秒，对数）",
  "series[0].name": "首答案等待时间（箱体=四分位，须线=极值）",
  "series[0].type": "boxplot",
  "series[0].data[0].value": [
    0.52,
    1.3,
    1.71,
    2.87,
    5
  ],
  "series[0].data[1].value": [
    1.27,
    4.65,
    8.11,
    12.48,
    30.6
  ],
  "series[0].data[2].value": [
    4.55,
    16.95,
    36.92,
    68.03,
    368.4
  ],
  "legend.data": [
    "首答案等待时间（箱体=四分位，须线=极值）"
  ],
  "graphic[0].style.text": "数据来源：Artificial Analysis 基准实测（2026-12-01），n=各组模型配置数；纵轴对数刻度；箱体为中位数与四分位区间",
  "graphic[1].style.text": "最大 368s = Claude Opus 5.5 Max 档"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=boxplot-inference&d=<把上面那份 JSON 百分号编码>
```
