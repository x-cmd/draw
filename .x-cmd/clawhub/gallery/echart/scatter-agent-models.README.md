---
name: scatter-agent-models
title: All models
cat: relation
keywords: agent, 模型, 成本, 通过率, pareto, benchmark
styles: 
---
# All models(scatter-agent-models)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(6,725 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-agent-models&d=<参数> ≈ 3200 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `xAxis.name`
- `yAxis.name`
- `series[0].name`
- `series[0].type`
- `series[0].data`
- `series[1].name`
- `series[1].type`
- `series[1].data[0].name`
- `series[1].data[0].value`
- `series[1].data[1].name`
- `series[1].data[1].value`
- `series[1].data[2].name`
- `series[1].data[2].value`
- `series[1].data[3].name`
- `series[1].data[3].value`
- `series[1].data[4].name`
- `series[1].data[4].value`
- `series[1].data[5].name`
- `series[1].data[5].value`
- `series[1].data[6].name`
- `series[1].data[6].value`
- `series[1].data[7].name`
- `series[1].data[7].value`
- `series[1].data[8].name`
- `series[1].data[8].value`
- `series[1].data[9].name`
- `series[1].data[9].value`
- `series[1].data[10].name`
- `series[1].data[10].value`
- `series[1].data[11].name`
- `series[1].data[11].value`
- `series[1].data[12].name`
- `series[1].data[12].value`
- `series[1].data[13].name`
- `series[1].data[13].value`
- `series[1].data[14].name`
- `series[1].data[14].value`
- `series[1].data[15].name`
- `series[1].data[15].value`
- `series[1].data[16].name`
- `series[1].data[16].value`
- `series[1].data[17].name`
- `series[1].data[17].value`
- `series[1].data[18].name`
- `series[1].data[18].value`
- `series[1].data[19].name`
- `series[1].data[19].value`
- `series[1].data[20].name`
- `series[1].data[20].value`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "All models",
  "title.subtext": "FrontierHarness v1.1 · cost / pass rate",
  "xAxis.name": "average cost per task →",
  "yAxis.name": "↑ pass rate",
  "series[0].name": "Pareto frontier",
  "series[0].type": "line",
  "series[0].data": [
    [
      0.563,
      57.7
    ],
    [
      0.573,
      61.1
    ],
    [
      0.659,
      61.9
    ]
  ],
  "series[1].name": "Harness",
  "series[1].type": "scatter",
  "series[1].data[0].name": "Codex CLI",
  "series[1].data[0].value": [
    0.573,
    61.1
  ],
  "series[1].data[1].name": "Pi",
  "series[1].data[1].value": [
    0.563,
    57.7
  ],
  "series[1].data[2].name": "Oh My Pi",
  "series[1].data[2].value": [
    0.564,
    57.3
  ],
  "series[1].data[3].name": "ZCode",
  "series[1].data[3].value": [
    0.659,
    61.9
  ],
  "series[1].data[4].name": "KimiCode",
  "series[1].data[4].value": [
    0.653,
    60.2
  ],
  "series[1].data[5].name": "OpenCode",
  "series[1].data[5].value": [
    0.646,
    57.4
  ],
  "series[1].data[6].name": "Maka",
  "series[1].data[6].value": [
    0.654,
    57.7
  ],
  "series[1].data[7].name": "MiniMax Code",
  "series[1].data[7].value": [
    0.647,
    56.8
  ],
  "series[1].data[8].name": "DeepSeek Harness: Minimal",
  "series[1].data[8].value": [
    0.661,
    57.4
  ],
  "series[1].data[9].name": "Hermes Agent",
  "series[1].data[9].value": [
    0.692,
    59.9
  ],
  "series[1].data[10].name": "Cline CLI",
  "series[1].data[10].value": [
    0.689,
    57.7
  ],
  "series[1].data[11].name": "Grok Build",
  "series[1].data[11].value": [
    0.723,
    60
  ],
  "series[1].data[12].name": "Alma",
  "series[1].data[12].value": [
    0.731,
    59.7
  ],
  "series[1].data[13].name": "DeepSeek Harness: Standard",
  "series[1].data[13].value": [
    0.697,
    55
  ],
  "series[1].data[14].name": "DeepSeek Harness: Creator",
  "series[1].data[14].value": [
    0.713,
    56.1
  ],
  "series[1].data[15].name": "mini-SWE-agent",
  "series[1].data[15].value": [
    0.757,
    58.6
  ],
  "series[1].data[16].name": "DeepSeek Harness: Code",
  "series[1].data[16].value": [
    0.732,
    55.2
  ],
  "series[1].data[17].name": "Exo",
  "series[1].data[17].value": [
    0.691,
    50.6
  ],
  "series[1].data[18].name": "GitHub Copilot CLI",
  "series[1].data[18].value": [
    0.787,
    56.9
  ],
  "series[1].data[19].name": "Claude Code",
  "series[1].data[19].value": [
    0.915,
    58.9
  ],
  "series[1].data[20].name": "Antigravity CLI",
  "series[1].data[20].value": [
    0.897,
    55
  ]
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-agent-models&d=<把上面那份 JSON 百分号编码>
```
