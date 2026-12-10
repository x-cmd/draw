---
name: scatter-ai-decomposition
title: 
cat: relation
keywords: AI, 拆解, 象限, decomposition
styles: 
---
# (scatter-ai-decomposition)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(14,040 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-ai-decomposition&d=<参数> ≈ 3600 字符量级 ✓)

## 参数:内容都在这几条路径上

- `series[0].type`
- `series[0].data[0].value`
- `series[0].data[1].value`
- `series[0].data[2].value`
- `series[0].data[3].value`
- `series[0].data[4].value`
- `series[0].data[5].value`
- `series[0].data[6].value`
- `series[0].data[7].value`
- `series[0].data[8].value`
- `series[0].data[9].value`
- `series[0].data[10].value`
- `series[0].data[11].value`
- `series[0].data[12].value`
- `series[0].data[13].value`
- `graphic[0].style.text`
- `graphic[1].style.text`
- `graphic[3].style.text`
- `graphic[4].style.text`
- `graphic[5].style.text`
- `graphic[6].style.text`
- `graphic[7].style.text`
- `graphic[9].style.text`
- `graphic[10].style.text`
- `graphic[11].style.text`
- `graphic[12].style.text`
- `graphic[13].style.text`
- `graphic[15].style.text`
- `graphic[16].style.text`
- `graphic[17].style.text`
- `graphic[18].style.text`
- `graphic[19].style.text`
- `graphic[21].style.text`
- `graphic[22].style.text`
- `graphic[23].style.text`
- `graphic[24].style.text`
- `graphic[25].style.text`
- `graphic[26].style.text`
- `graphic[28].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "series[0].type": "scatter",
  "series[0].data[0].value": [
    14.499999999999998,
    75
  ],
  "series[0].data[1].value": [
    6,
    54.46428571428571
  ],
  "series[0].data[2].value": [
    6,
    43.392857142857146
  ],
  "series[0].data[3].value": [
    38.166666666666664,
    75
  ],
  "series[0].data[4].value": [
    29.666666666666668,
    54.46428571428571
  ],
  "series[0].data[5].value": [
    29.666666666666668,
    43.392857142857146
  ],
  "series[0].data[6].value": [
    61.83333333333333,
    75
  ],
  "series[0].data[7].value": [
    53.333333333333336,
    54.46428571428571
  ],
  "series[0].data[8].value": [
    53.333333333333336,
    43.392857142857146
  ],
  "series[0].data[9].value": [
    85.5,
    75
  ],
  "series[0].data[10].value": [
    77,
    54.46428571428571
  ],
  "series[0].data[11].value": [
    77,
    43.392857142857146
  ],
  "series[0].data[12].value": [
    43.666666666666664,
    8.571428571428571
  ],
  "series[0].data[13].value": [
    89.5,
    8.571428571428571
  ],
  "graphic[0].style.text": "AI 拆解职业的思路",
  "graphic[1].style.text": "下面以程序员为例",
  "graphic[3].style.text": "1",
  "graphic[4].style.text": "可标准化",
  "graphic[5].style.text": "写常规业务代码",
  "graphic[6].style.text": "写单元测试",
  "graphic[7].style.text": "AI 直接接手",
  "graphic[9].style.text": "2",
  "graphic[10].style.text": "信息处理与知识检索",
  "graphic[11].style.text": "查文档",
  "graphic[12].style.text": "排查常见报错",
  "graphic[13].style.text": "AI 提效，人做取舍",
  "graphic[15].style.text": "3",
  "graphic[16].style.text": "深入理解业务",
  "graphic[17].style.text": "拆解模糊需求",
  "graphic[18].style.text": "设计系统边界",
  "graphic[19].style.text": "人主导，AI 当副驾",
  "graphic[21].style.text": "4",
  "graphic[22].style.text": "人承担判断与责任",
  "graphic[23].style.text": "审查代码风险",
  "graphic[24].style.text": "生产环境决策",
  "graphic[25].style.text": "短期内难以外包",
  "graphic[26].style.text": "AI 接手 · 标准化执行，工时快速下降",
  "graphic[28].style.text": "人来做主 · 判断与责任，价值上升"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-ai-decomposition&d=<把上面那份 JSON 百分号编码>
```
