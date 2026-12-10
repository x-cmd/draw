---
name: map-latency-cn
title: 一台香港 VPS，ping 全国要多久
cat: relation
keywords: map-latency-cn
styles: 
---
# 一台香港 VPS，ping 全国要多久(map-latency-cn)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(25,121 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=map-latency-cn&d=<参数> ≈ 4500 字符量级 ✓)

## 参数:内容都在这几条路径上

- `title.text`
- `title.subtext`
- `series[0].type`
- `series[1].name`
- `series[1].type`
- `series[1].data[0].value`
- `series[1].data[0].name`
- `series[1].data[1].value`
- `series[1].data[1].name`
- `series[1].data[2].value`
- `series[1].data[2].name`
- `series[2].name`
- `series[2].type`
- `series[2].data[0].value`
- `series[2].data[0].name`
- `series[2].data[1].value`
- `series[2].data[1].name`
- `series[2].data[2].value`
- `series[2].data[2].name`
- `series[2].data[3].value`
- `series[2].data[3].name`
- `series[2].data[4].value`
- `series[2].data[4].name`
- `series[2].data[5].value`
- `series[2].data[5].name`
- `series[2].data[6].value`
- `series[2].data[6].name`
- `series[2].data[7].value`
- `series[2].data[7].name`
- `series[2].data[8].value`
- `series[2].data[8].name`
- `series[2].data[9].value`
- `series[2].data[9].name`
- `series[3].name`
- `series[3].type`
- `series[3].data[0].value`
- `series[3].data[0].name`
- `series[3].data[1].value`
- `series[3].data[1].name`
- `series[3].data[2].value`
- `series[3].data[2].name`
- `series[3].data[3].value`
- `series[3].data[3].name`
- `series[3].data[4].value`
- `series[3].data[4].name`
- `series[3].data[5].value`
- `series[3].data[5].name`
- `series[3].data[6].value`
- `series[3].data[6].name`
- `series[4].name`
- `series[4].type`
- `series[4].data`
- `legend.data`
- `graphic[22].style.text`
- `graphic[23].style.text`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "一台香港 VPS，ping 全国要多久",
  "title.subtext": "从香港出发的演示延迟 · 脱敏示例数据，点开可换成实测值",
  "series[0].type": "lines",
  "series[1].name": "< 20 ms",
  "series[1].type": "scatter",
  "series[1].data[0].value": [
    113.26,
    23.13
  ],
  "series[1].data[0].name": "广州 9ms",
  "series[1].data[1].value": [
    118.09,
    24.48
  ],
  "series[1].data[1].name": "厦门 18ms",
  "series[1].data[2].value": [
    108.37,
    22.82
  ],
  "series[1].data[2].name": "南宁 19ms",
  "series[2].name": "20–45 ms",
  "series[2].type": "scatter",
  "series[2].data[0].value": [
    102.83,
    24.88
  ],
  "series[2].data[0].name": "昆明 41ms",
  "series[2].data[1].value": [
    106.55,
    29.56
  ],
  "series[2].data[1].name": "重庆 43ms",
  "series[2].data[2].value": [
    104.07,
    30.66
  ],
  "series[2].data[2].name": "成都 44ms",
  "series[2].data[3].value": [
    114.31,
    30.59
  ],
  "series[2].data[3].name": "武汉 30ms",
  "series[2].data[4].value": [
    112.94,
    28.23
  ],
  "series[2].data[4].name": "长沙 28ms",
  "series[2].data[5].value": [
    113.63,
    34.75
  ],
  "series[2].data[5].name": "郑州 36ms",
  "series[2].data[6].value": [
    108.94,
    34.34
  ],
  "series[2].data[6].name": "西安 42ms",
  "series[2].data[7].value": [
    116.4,
    39.9
  ],
  "series[2].data[7].name": "北京 40ms",
  "series[2].data[8].value": [
    120.15,
    30.27
  ],
  "series[2].data[8].name": "杭州 31ms",
  "series[2].data[9].value": [
    121.47,
    31.23
  ],
  "series[2].data[9].name": "上海 32ms",
  "series[3].name": "> 45 ms",
  "series[3].type": "scatter",
  "series[3].data[0].value": [
    112.55,
    37.87
  ],
  "series[3].data[0].name": "太原 46ms",
  "series[3].data[1].value": [
    123.43,
    41.8
  ],
  "series[3].data[1].name": "沈阳 47ms",
  "series[3].data[2].value": [
    126.53,
    45.8
  ],
  "series[3].data[2].name": "哈尔滨 53ms",
  "series[3].data[3].value": [
    103.82,
    36.06
  ],
  "series[3].data[3].name": "兰州 52ms",
  "series[3].data[4].value": [
    106.27,
    38.47
  ],
  "series[3].data[4].name": "银川 54ms",
  "series[3].data[5].value": [
    87.62,
    43.83
  ],
  "series[3].data[5].name": "乌鲁木齐 63ms",
  "series[3].data[6].value": [
    91.14,
    29.65
  ],
  "series[3].data[6].name": "拉萨 71ms",
  "series[4].name": "香港（源点）",
  "series[4].type": "scatter",
  "series[4].data": [
    {
      "value": [
        114.2,
        22.3
      ]
    }
  ],
  "legend.data": [
    "< 20 ms",
    "20–45 ms",
    "> 45 ms",
    "香港（源点）"
  ],
  "graphic[22].style.text": "同一台机器，延迟差出一个数量级",
  "graphic[23].style.text": "脱敏演示数据 · 颜色与弧线仅表示空间节点与延迟量级，不代表实际骨干路由走向 · 地图为低精度示意"
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=map-latency-cn&d=<把上面那份 JSON 百分号编码>
```
