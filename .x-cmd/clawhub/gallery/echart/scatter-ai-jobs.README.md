---
name: scatter-ai-jobs
title: 你的工作会被 AI 抢走吗？
cat: relation
keywords: AI, 职业, 冲击, 薪资, jobs, career
styles: 
---
# 你的工作会被 AI 抢走吗？(scatter-ai-jobs)

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(17,651 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 https://www.x-cmd.com/draw/echarts?tpl=scatter-ai-jobs&d=<参数> ≈ 7900 字符量级 ✓)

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
- `series[1].data[21].name`
- `series[1].data[21].value`
- `series[2].name`
- `series[2].type`
- `series[2].data[0].name`
- `series[2].data[0].value`
- `series[2].data[1].name`
- `series[2].data[1].value`
- `series[2].data[2].name`
- `series[2].data[2].value`
- `series[2].data[3].name`
- `series[2].data[3].value`
- `series[2].data[4].name`
- `series[2].data[4].value`
- `series[2].data[5].name`
- `series[2].data[5].value`
- `series[2].data[6].name`
- `series[2].data[6].value`
- `series[2].data[7].name`
- `series[2].data[7].value`
- `series[2].data[8].name`
- `series[2].data[8].value`
- `series[2].data[9].name`
- `series[2].data[9].value`
- `series[2].data[10].name`
- `series[2].data[10].value`
- `series[2].data[11].name`
- `series[2].data[11].value`
- `series[2].data[12].name`
- `series[2].data[12].value`
- `series[2].data[13].name`
- `series[2].data[13].value`
- `series[2].data[14].name`
- `series[2].data[14].value`
- `series[2].data[15].name`
- `series[2].data[15].value`
- `series[2].data[16].name`
- `series[2].data[16].value`
- `series[2].data[17].name`
- `series[2].data[17].value`
- `series[2].data[18].name`
- `series[2].data[18].value`
- `series[2].data[19].name`
- `series[2].data[19].value`
- `series[2].data[20].name`
- `series[2].data[20].value`

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
```json
{
  "title.text": "你的工作会被 AI 抢走吗？",
  "title.subtext": "43个中国常见职业：纵轴=薪资，横轴=AI对职业的适用性",
  "xAxis.name": "AI 适用性评分 →",
  "yAxis.name": "年薪 (万元)",
  "series[0].name": "y轴刻度",
  "series[0].type": "scatter",
  "series[0].data": [
    {
      "value": [
        0,
        40
      ],
      "name": "40"
    },
    {
      "value": [
        0,
        35
      ],
      "name": "35"
    },
    {
      "value": [
        0,
        30
      ],
      "name": "30"
    },
    {
      "value": [
        0,
        25
      ],
      "name": "25"
    },
    {
      "value": [
        0,
        20
      ],
      "name": "20"
    },
    {
      "value": [
        0,
        15
      ],
      "name": "15"
    },
    {
      "value": [
        0,
        13
      ],
      "name": "13"
    },
    {
      "value": [
        0,
        11
      ],
      "name": "11"
    },
    {
      "value": [
        0,
        10
      ],
      "name": "10"
    },
    {
      "value": [
        0,
        9
      ],
      "name": "9"
    },
    {
      "value": [
        0,
        8
      ],
      "name": "8"
    },
    {
      "value": [
        0,
        7
      ],
      "name": "7"
    },
    {
      "value": [
        0,
        6
      ],
      "name": "6"
    },
    {
      "value": [
        0,
        5
      ],
      "name": "5"
    },
    {
      "value": [
        0,
        4
      ],
      "name": "4"
    }
  ],
  "series[1].name": "AI 冲击高",
  "series[1].type": "scatter",
  "series[1].data[0].name": "券商投资",
  "series[1].data[0].value": [
    0.278,
    25
  ],
  "series[1].data[1].name": "程序员",
  "series[1].data[1].value": [
    0.31,
    17.1
  ],
  "series[1].data[2].name": "公务员",
  "series[1].data[2].value": [
    0.242,
    16.3
  ],
  "series[1].data[3].name": "空乘",
  "series[1].data[3].value": [
    0.238,
    14.1
  ],
  "series[1].data[4].name": "数据分析师",
  "series[1].data[4].value": [
    0.357,
    13.9
  ],
  "series[1].data[5].name": "记者",
  "series[1].data[5].value": [
    0.382,
    13.8
  ],
  "series[1].data[6].name": "银行柜员",
  "series[1].data[6].value": [
    0.249,
    12.7
  ],
  "series[1].data[7].name": "平面设计",
  "series[1].data[7].value": [
    0.228,
    12.7
  ],
  "series[1].data[8].name": "保险代理人",
  "series[1].data[8].value": [
    0.228,
    11.5
  ],
  "series[1].data[9].name": "带货主播",
  "series[1].data[9].value": [
    0.309,
    11.5
  ],
  "series[1].data[10].name": "市场营销",
  "series[1].data[10].value": [
    0.349,
    10.9
  ],
  "series[1].data[11].name": "摄影师",
  "series[1].data[11].value": [
    0.246,
    10.1
  ],
  "series[1].data[12].name": "外贸业务员",
  "series[1].data[12].value": [
    0.304,
    9.1
  ],
  "series[1].data[13].name": "新媒体小编",
  "series[1].data[13].value": [
    0.368,
    9.6
  ],
  "series[1].data[14].name": "HR",
  "series[1].data[14].value": [
    0.201,
    9.6
  ],
  "series[1].data[15].name": "房产中介",
  "series[1].data[15].value": [
    0.264,
    8.5
  ],
  "series[1].data[16].name": "医药代表",
  "series[1].data[16].value": [
    0.313,
    8.7
  ],
  "series[1].data[17].name": "翻译",
  "series[1].data[17].value": [
    0.492,
    8.7
  ],
  "series[1].data[18].name": "客服/电销",
  "series[1].data[18].value": [
    0.408,
    7.5
  ],
  "series[1].data[19].name": "门店导购",
  "series[1].data[19].value": [
    0.299,
    5.4
  ],
  "series[1].data[20].name": "餐厅服务员",
  "series[1].data[20].value": [
    0.261,
    5
  ],
  "series[1].data[21].name": "收银员",
  "series[1].data[21].value": [
    0.298,
    4.8
  ],
  "series[2].name": "AI 冲击低",
  "series[2].type": "scatter",
  "series[2].data[0].name": "飞行员",
  "series[2].data[0].value": [
    0.099,
    40
  ],
  "series[2].data[1].name": "企业总经理",
  "series[2].data[1].value": [
    0.155,
    21.7
  ],
  "series[2].data[2].name": "医生护士",
  "series[2].data[2].value": [
    0.144,
    19.4
  ],
  "series[2].data[3].name": "中小学老师",
  "series[2].data[3].value": [
    0.181,
    16.5
  ],
  "series[2].data[4].name": "律师",
  "series[2].data[4].value": [
    0.18,
    15.6
  ],
  "series[2].data[5].name": "建筑设计",
  "series[2].data[5].value": [
    0.175,
    11.3
  ],
  "series[2].data[6].name": "会计",
  "series[2].data[6].value": [
    0.194,
    8.8
  ],
  "series[2].data[7].name": "短视频剪辑",
  "series[2].data[7].value": [
    0.115,
    8.4
  ],
  "series[2].data[8].name": "焊工",
  "series[2].data[8].value": [
    0.075,
    8.6
  ],
  "series[2].data[9].name": "快递员",
  "series[2].data[9].value": [
    0.125,
    7.8
  ],
  "series[2].data[10].name": "电工",
  "series[2].data[10].value": [
    0.151,
    7.5
  ],
  "series[2].data[11].name": "网约车司机",
  "series[2].data[11].value": [
    0.16,
    7.1
  ],
  "series[2].data[12].name": "养老护理员",
  "series[2].data[12].value": [
    0.051,
    6.7
  ],
  "series[2].data[13].name": "工厂普工",
  "series[2].data[13].value": [
    0.115,
    6.6
  ],
  "series[2].data[14].name": "厨师",
  "series[2].data[14].value": [
    0.173,
    6.2
  ],
  "series[2].data[15].name": "家政",
  "series[2].data[15].value": [
    0.008,
    6.1
  ],
  "series[2].data[16].name": "建筑工人",
  "series[2].data[16].value": [
    0.03,
    6.1
  ],
  "series[2].data[17].name": "理发师",
  "series[2].data[17].value": [
    0.069,
    5.9
  ],
  "series[2].data[18].name": "保安",
  "series[2].data[18].value": [
    0.139,
    5.4
  ],
  "series[2].data[19].name": "外卖骑手",
  "series[2].data[19].value": [
    0.07,
    4.2
  ],
  "series[2].data[20].name": "保洁",
  "series[2].data[20].value": [
    0.108,
    4.3
  ]
}
```
<!-- example:end -->

## 用法

```
https://www.x-cmd.com/draw/echarts?tpl=scatter-ai-jobs&d=<把上面那份 JSON 百分号编码>
```
