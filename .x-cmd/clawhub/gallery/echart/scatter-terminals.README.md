---
name: scatter-terminals
title: 哪款终端模拟器最适合 AI Builder？
cat: relation
keywords: 终端, 评分, terminal, scatter
styles: 
---
# 哪款终端模拟器最适合 AI Builder？(scatter-terminals)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(11,661 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-terminals&d=<参数> ≈ 3800 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `series[0].type`
- `series[0].data[0].name`
- `series[0].data[0].value`
- `series[0].data[1].name`
- `series[0].data[1].value`
- `series[0].data[2].name`
- `series[0].data[2].value`
- `series[0].data[3].name`
- `series[0].data[3].value`
- `series[0].data[4].name`
- `series[0].data[4].value`
- `series[0].data[5].name`
- `series[0].data[5].value`
- `series[0].data[6].name`
- `series[0].data[6].value`
- `series[0].data[7].name`
- `series[0].data[7].value`
- `series[0].data[8].name`
- `series[0].data[8].value`
- `series[0].data[9].name`
- `series[0].data[9].value`
- `series[0].data[10].name`
- `series[0].data[10].value`
- `series[0].data[11].name`
- `series[0].data[11].value`
- `series[0].data[12].name`
- `series[0].data[12].value`
- `series[0].data[13].name`
- `series[0].data[13].value`
- `series[0].data[14].name`
- `series[0].data[14].value`
- `series[0].data[15].name`
- `series[0].data[15].value`
- `series[0].data[16].name`
- `series[0].data[16].value`
- `series[0].data[17].name`
- `series[0].data[17].value`
- `series[0].data[18].name`
- `series[0].data[18].value`
- `series[0].data[19].name`
- `series[0].data[19].value`
- `series[0].data[20].name`
- `series[0].data[20].value`
- `series[0].data[21].name`
- `series[0].data[21].value`
- `series[0].data[22].name`
- `series[0].data[22].value`
- `graphic[12].style.text`
- `graphic[13].style.text`
- `graphic[14].style.text`
- `graphic[15].style.text`
- `graphic[16].style.text`
- `graphic[17].style.text`
- `graphic[19].style.text`
- `graphic[21].style.text`
- `graphic[23].style.text`
- `graphic[25].style.text`
- `graphic[26].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "哪款终端模拟器最适合 AI Builder？",
  "series[0].type": "scatter",
  "series[0].data[0].name": "Ghostty",
  "series[0].data[0].value": [
    65,
    88
  ],
  "series[0].data[1].name": "cmux",
  "series[0].data[1].value": [
    78,
    80
  ],
  "series[0].data[2].name": "Rex",
  "series[0].data[2].value": [
    58,
    80
  ],
  "series[0].data[3].name": "iTerm2",
  "series[0].data[3].value": [
    60,
    74
  ],
  "series[0].data[4].name": "WezTerm",
  "series[0].data[4].value": [
    20,
    72
  ],
  "series[0].data[5].name": "Kitty",
  "series[0].data[5].value": [
    35,
    70
  ],
  "series[0].data[6].name": "Windows Terminal",
  "series[0].data[6].value": [
    82,
    68
  ],
  "series[0].data[7].name": "Warp",
  "series[0].data[7].value": [
    88,
    66
  ],
  "series[0].data[8].name": "Wave Terminal",
  "series[0].data[8].value": [
    75,
    62
  ],
  "series[0].data[9].name": "Rio",
  "series[0].data[9].value": [
    54.6,
    58
  ],
  "series[0].data[10].name": "Alacritty",
  "series[0].data[10].value": [
    24.599999999999994,
    55
  ],
  "series[0].data[11].name": "Tabby",
  "series[0].data[11].value": [
    70,
    52
  ],
  "series[0].data[12].name": "Ptyxis",
  "series[0].data[12].value": [
    92,
    50
  ],
  "series[0].data[13].name": "Contour",
  "series[0].data[13].value": [
    40,
    49
  ],
  "series[0].data[14].name": "Ratty",
  "series[0].data[14].value": [
    38,
    40
  ],
  "series[0].data[15].name": "zt",
  "series[0].data[15].value": [
    42,
    41
  ],
  "series[0].data[16].name": "Terminal.app",
  "series[0].data[16].value": [
    95.7,
    38
  ],
  "series[0].data[17].name": "st",
  "series[0].data[17].value": [
    2,
    36
  ],
  "series[0].data[18].name": "xfce4-terminal",
  "series[0].data[18].value": [
    88.2,
    34
  ],
  "series[0].data[19].name": "Bobcat",
  "series[0].data[19].value": [
    50,
    31.5
  ],
  "series[0].data[20].name": "xterm",
  "series[0].data[20].value": [
    15,
    30
  ],
  "series[0].data[21].name": "Hyper",
  "series[0].data[21].value": [
    64.6,
    30
  ],
  "series[0].data[22].name": "PuTTY",
  "series[0].data[22].value": [
    70,
    23
  ],
  "graphic[12].style.text": "使用体验",
  "graphic[13].style.text": "开箱即用",
  "graphic[14].style.text": "折腾但值得",
  "graphic[15].style.text": "省心好用",
  "graphic[16].style.text": "折腾还不好用",
  "graphic[17].style.text": "省心但平庸",
  "graphic[19].style.text": "集成AI",
  "graphic[21].style.text": "现代 GPU 派",
  "graphic[23].style.text": "桌面系统自带",
  "graphic[25].style.text": "经典终端",
  "graphic[26].style.text": "作者主观评分，仅供参考"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-terminals&d=<把上面那份 JSON 百分号编码>
```
