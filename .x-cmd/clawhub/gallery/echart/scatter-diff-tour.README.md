---
name: scatter-diff-tour
title: diff-tour 工作原理
cat: relation
keywords: diff, tour, 走查, diff
styles: 
---
# diff-tour 工作原理(scatter-diff-tour)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(17,607 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-diff-tour&d=<参数> ≈ 8500 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `series[0].type`
- `series[0].data[0].value`
- `series[0].data[0].name`
- `series[0].data[1].value`
- `series[0].data[1].name`
- `series[0].data[2].value`
- `series[0].data[2].name`
- `series[1].type`
- `series[1].data`
- `series[2].type`
- `series[2].data`
- `series[3].type`
- `series[3].data`
- `series[4].type`
- `series[4].data`
- `series[5].type`
- `series[6].type`
- `series[7].type`
- `series[8].type`
- `series[8].data`
- `series[9].type`
- `series[9].data`
- `series[10].type`
- `series[10].data`
- `series[11].type`
- `series[11].data`
- `series[12].type`
- `series[12].data`
- `series[13].type`
- `series[13].data`
- `series[14].type`
- `series[14].data`
- `series[15].type`
- `series[15].data`
- `series[16].type`
- `series[16].data`
- `series[17].type`
- `series[17].data[0].value`
- `series[17].data[0].name`
- `series[17].data[1].value`
- `series[17].data[1].name`
- `series[17].data[2].value`
- `series[17].data[2].name`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "diff-tour 工作原理",
  "title.subtext": "把一次 git 变更,变成一场资深工程师式的只读导览\n导出 → 撰写 → 校验 → 展示,全程不改你的任何文件",
  "series[0].type": "scatter",
  "series[0].data[0].value": [
    144,
    358
  ],
  "series[0].data[0].name": "你的仓库 · 只读",
  "series[0].data[1].value": [
    605,
    419
  ],
  "series[0].data[1].name": "只读沙箱 · 写完即删",
  "series[0].data[2].value": [
    1244,
    390
  ],
  "series[0].data[2].name": "tour 本体 · 无网络请求 · 无遥测",
  "series[1].type": "scatter",
  "series[1].data": [
    {
      "value": [
        119,
        135
      ],
      "symbolSize": [
        150,
        34
      ],
      "name": "{o|01}  {z|导出}  {o|EXPORT}"
    },
    {
      "value": [
        689,
        135
      ],
      "symbolSize": [
        150,
        34
      ],
      "name": "{t|02}  {z|撰写}  {t|WRITE}"
    },
    {
      "value": [
        1049,
        135
      ],
      "symbolSize": [
        150,
        34
      ],
      "name": "{r|03}  {z|校验}  {r|CHECK}"
    },
    {
      "value": [
        1349,
        135
      ],
      "symbolSize": [
        150,
        34
      ],
      "name": "{t|04}  {z|展示}  {t|SHOW}"
    }
  ],
  "series[2].type": "scatter",
  "series[2].data": [
    {
      "value": [
        144,
        255
      ],
      "symbolSize": [
        200,
        80
      ],
      "name": "{t|git archive <base>}\n{s|变更前的文件}"
    },
    {
      "value": [
        144,
        365
      ],
      "symbolSize": [
        200,
        80
      ],
      "name": "{t|git archive <head>}\n{s|变更后的文件}"
    },
    {
      "value": [
        144,
        475
      ],
      "symbolSize": [
        200,
        80
      ],
      "name": "{t|git diff · git log}\n{s|change.diff · commits.txt}"
    },
    {
      "value": [
        144,
        660
      ],
      "symbolSize": [
        200,
        80
      ],
      "name": "{t|内置 lessons}\n{s|资深工程师的审查经验}"
    }
  ],
  "series[3].type": "scatter",
  "series[3].data": [
    {
      "value": [
        424,
        450
      ],
      "symbolSize": [
        200,
        370
      ],
      "name": "{t|缓存导出目录}\n{s|base · head · diff\nlog · lessons}"
    },
    {
      "value": [
        749,
        275
      ],
      "symbolSize": [
        270,
        150
      ],
      "name": "{t|LLM CLI 撰写导览}\n{s|Claude · Codex · Gemini\nOpenCode · Copilot}"
    },
    {
      "value": [
        1079,
        255
      ],
      "symbolSize": [
        210,
        80
      ],
      "name": "{t|Tour JSON}\n{s|指向文件与行号}"
    },
    {
      "value": [
        1079,
        515
      ],
      "symbolSize": [
        210,
        80
      ],
      "name": "{t|保存导览}\n{s|~/.cache/tour/tours/}"
    },
    {
      "value": [
        1394,
        275
      ],
      "symbolSize": [
        240,
        150
      ],
      "name": "{t|TUI 逐步展示}\n{s|→ ← 翻页 · %3F 追问\no 开编辑器}"
    },
    {
      "value": [
        1394,
        525
      ],
      "symbolSize": [
        240,
        110
      ],
      "name": "{t|从 git 读取真实代码}\n{s|绝不照抄 LLM 的回复}"
    }
  ],
  "series[4].type": "scatter",
  "series[4].data": [
    {
      "value": [
        749,
        530
      ],
      "symbolSize": [
        270,
        120
      ],
      "name": "{t|只读权限 · 启动参数强制}\n{s|仅 Read / Grep / Glob\n无网络 · 无 MCP}"
    },
    {
      "value": [
        1079,
        385
      ],
      "symbolSize": [
        210,
        80
      ],
      "name": "{t|校验}\n{s|文件与行号是否真实存在}"
    }
  ],
  "series[5].type": "lines",
  "series[6].type": "lines",
  "series[7].type": "lines",
  "series[8].type": "scatter",
  "series[8].data": [
    {
      "value": [
        319,
        300
      ],
      "symbolRotate": -90
    },
    {
      "value": [
        319,
        365
      ],
      "symbolRotate": -90
    },
    {
      "value": [
        319,
        430
      ],
      "symbolRotate": -90
    },
    {
      "value": [
        319,
        600
      ],
      "symbolRotate": -90
    },
    {
      "value": [
        1079,
        340
      ],
      "symbolRotate": 180
    },
    {
      "value": [
        1394,
        355
      ],
      "symbolRotate": 0
    }
  ],
  "series[9].type": "scatter",
  "series[9].data": [
    {
      "value": [
        609,
        275
      ],
      "symbolRotate": -90
    },
    {
      "value": [
        969,
        255
      ],
      "symbolRotate": -90
    },
    {
      "value": [
        1079,
        470
      ],
      "symbolRotate": 180
    },
    {
      "value": [
        1269,
        275
      ],
      "symbolRotate": -90
    }
  ],
  "series[10].type": "scatter",
  "series[10].data": [
    {
      "value": [
        749,
        355
      ],
      "symbolRotate": 0
    },
    {
      "value": [
        889,
        325
      ],
      "symbolRotate": 90
    }
  ],
  "series[11].type": "scatter",
  "series[11].data": [
    {
      "value": [
        264,
        246
      ],
      "name": "导出"
    },
    {
      "value": [
        264,
        356
      ],
      "name": "导出"
    },
    {
      "value": [
        264,
        489
      ],
      "name": "导出"
    },
    {
      "value": [
        264,
        651
      ],
      "name": "内置"
    },
    {
      "value": [
        569,
        350
      ],
      "name": "在此目录启动"
    },
    {
      "value": [
        929,
        243
      ],
      "name": "写出"
    }
  ],
  "series[12].type": "scatter",
  "series[12].data": [
    {
      "value": [
        1090,
        452
      ],
      "name": "通过"
    },
    {
      "value": [
        1404,
        412
      ],
      "name": "代码 / diff"
    }
  ],
  "series[13].type": "scatter",
  "series[13].data": [
    {
      "value": [
        929,
        413
      ],
      "name": "出错回传"
    },
    {
      "value": [
        929,
        429
      ],
      "name": "最多 2 次"
    }
  ],
  "series[14].type": "scatter",
  "series[14].data": [
    {
      "value": [
        780,
        412
      ],
      "name": "约束"
    }
  ],
  "series[15].type": "scatter",
  "series[15].data": [
    {
      "value": [
        40,
        775
      ],
      "name": "实线 = 数据流  ·  虚线 = 约束 / 出错回传"
    }
  ],
  "series[16].type": "scatter",
  "series[16].data": [
    {
      "value": [
        40,
        803
      ],
      "name": "Source: github.com/init-co-jp/diff-tour  (README · How it works)"
    }
  ],
  "series[17].type": "scatter",
  "series[17].data[0].value": [
    500,
    735
  ],
  "series[17].data[0].name": "数据来源(git / 内置)",
  "series[17].data[1].value": [
    730,
    735
  ],
  "series[17].data[1].name": "处理与产出",
  "series[17].data[2].value": [
    890,
    735
  ],
  "series[17].data[2].name": "安全把关(权限 / 校验)"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-diff-tour&d=<把上面那份 JSON 百分号编码>
```
