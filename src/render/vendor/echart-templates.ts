/* eslint-disable */
/**
 * ECharts 模板 —— 源在 .x-cmd/clawhub/gallery/echart/ ✓
 * 生成: scripts/gallery-templates.mjs ✓(别手改 ✓)
 *
 * 模板 = option 的骨架(配色/网格/轴/系列结构);
 * 参数(URL 里的 d=)只放内容 ⇒ URL 短,且光读 URL 就知道图画的是什么 ✓
 */
export const ECHART_TEMPLATES = {
 "bar-calorie-range": {
  "option": {
   "backgroundColor": "#111615",
   "textStyle": {
    "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif",
    "color": "#F0F5F3"
   },
   "title": {
    "text": "8 项运动在低强度与高强度模式下的每小时热量消耗区间",
    "left": "center",
    "top": 16,
    "textStyle": {
     "color": "#F0F5F3",
     "fontSize": 19,
     "fontWeight": 600,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    }
   },
   "graphic": [
    {
     "type": "text",
     "left": 111,
     "top": 116,
     "style": {
      "text": "游泳",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 111,
     "top": 168.5,
     "style": {
      "text": "跳绳",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 98.5,
     "top": 221,
     "style": {
      "text": "划船机",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 98.5,
     "top": 273.5,
     "style": {
      "text": "爬楼梯",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 111,
     "top": 326,
     "style": {
      "text": "骑行",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 98.5,
     "top": 378.5,
     "style": {
      "text": "羽毛球",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 98.5,
     "top": 431,
     "style": {
      "text": "椭圆机",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 111,
     "top": 483.5,
     "style": {
      "text": "瑜伽",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 20,
     "bottom": 12,
     "style": {
      "text": "来源：2024 Adult Compendium of Physical Activities 标准 METs，按 70kg 体重换算",
      "fill": "#8A9E99",
      "fontSize": 10.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "circle",
     "shape": {
      "cx": 330,
      "cy": 560,
      "r": 5
     },
     "style": {
      "fill": "#10B981"
     }
    },
    {
     "type": "text",
     "left": 340,
     "top": 552,
     "style": {
      "text": "低强度模式",
      "fill": "#8A9E99",
      "fontSize": 11,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "circle",
     "shape": {
      "cx": 510,
      "cy": 560,
      "r": 5
     },
     "style": {
      "fill": "#38BDF8"
     }
    },
    {
     "type": "text",
     "left": 520,
     "top": 552,
     "style": {
      "text": "高强度模式",
      "fill": "#8A9E99",
      "fontSize": 11,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    }
   ],
   "grid": {
    "left": 196,
    "right": 96,
    "top": 96,
    "bottom": 104
   },
   "xAxis": {
    "type": "value",
    "min": 0,
    "max": 1000,
    "name": "千卡/小时",
    "nameTextStyle": {
     "color": "#8A9E99",
     "fontSize": 11,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "axisLine": {
     "lineStyle": {
      "color": "#25322F"
     }
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "color": "#8A9E99",
     "fontSize": 11,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#25322F",
      "type": "dashed"
     }
    }
   },
   "yAxis": {
    "type": "category",
    "inverse": true,
    "data": [
     "游泳",
     "跳绳",
     "划船机",
     "爬楼梯",
     "骑行",
     "羽毛球",
     "椭圆机",
     "瑜伽"
    ],
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "show": false
    }
   },
   "series": [
    {
     "name": "base",
     "type": "bar",
     "stack": "r",
     "data": [
      371,
      581,
      350,
      476,
      280,
      385,
      350,
      161
     ],
     "barWidth": 10,
     "silent": true,
     "itemStyle": {
      "color": "transparent"
     },
     "emphasis": {
      "disabled": true
     },
     "tooltip": {
      "show": false
     }
    },
    {
     "name": "range",
     "type": "bar",
     "stack": "r",
     "data": [
      595,
      280,
      420,
      175,
      350,
      245,
      280,
      119
     ],
     "barWidth": 10,
     "silent": true,
     "emphasis": {
      "disabled": true
     },
     "itemStyle": {
      "borderRadius": 5,
      "color": {
       "type": "linear",
       "x": 0,
       "y": 0,
       "x2": 1,
       "y2": 0,
       "colorStops": [
        {
         "offset": 0,
         "color": "rgba(16,185,129,0.55)"
        },
        {
         "offset": 1,
         "color": "rgba(56,189,248,0.55)"
        }
       ]
      }
     }
    },
    {
     "name": "icons",
     "type": "scatter",
     "z": 4,
     "silent": true,
     "clip": false,
     "data": [
      {
       "value": [
        -52,
        0
       ],
       "symbol": "path://M4 34L6.5 35.3514C8.1 36.2162 9.9 36.2162 11.5 35.3514C13.1 34.4865 14.9 34.4865 16.5 35.3514C18.1 36.2162 19.9 36.2162 21.5 35.3514C23.1 34.4865 24.9 34.4865 26.5 35.3514C28.1 36.2162 29.9 36.2162 31.5 35.3514C33.1 34.4865 34.9 34.4865 36.5 35.3514C38.1 36.2162 39.9 36.2162 41.5 35.3514L44 34M4 40L6.5 41.3514C8.1 42.2162 9.9 42.2162 11.5 41.3514C13.1 40.4865 14.9 40.4865 16.5 41.3514C18.1 42.2162 19.9 42.2162 21.5 41.3514C23.1 40.4865 24.9 40.4865 26.5 41.3514C28.1 42.2162 29.9 42.2162 31.5 41.3514C33.1 40.4865 34.9 40.4865 36.5 41.3514C38.1 42.2162 39.9 42.2162 41.5 41.3514L44 40M43.5877 28C44.3774 24.171 44.0475 20.0621 42.398 16.1932C38.0894 6.02588 26.343 1.27715 16.1861 5.596C7.28884 9.37498 2.5503 18.8325 4.38973 27.94M16 6C14.47 13.17 17.7899 20.11 23.9999 24M23.3896 28C23.7396 26.71 23.9496 25.37 23.9996 24M44 26.0002C38.55 21.0902 30.47 20.5602 24 24.0002M18 16C18 16 28.56 7.50998 41 14M13 28C10.01 24.73 7.26 20.29 7 14M34.3097 22.0898C34.3097 22.0898 34.5297 24.5898 33.9297 28.0398",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#DCE7E2",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -52,
        1
       ],
       "symbol": "path://M10 32C10 32 10 14.866 10 11C10 7.13401 13.134 4 17 4C20.866 4 24 7.13401 24 11C24 11 24 33.134 24 37C24 40.866 27.134 44 31 44C34.866 44 38 40.866 38 37V16M41 4V16H35V4H41ZM32 16H35M44 16H41M41 16V4H35V16M41 16H35M7 44V32H13V44H7ZM16 32H13M4 32H7M7 32V44H13V32M7 32H13",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#DCE7E2",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -52,
        2
       ],
       "symbol": "path://M30.0195 16C32.781 16 35.0195 13.7614 35.0195 11C35.0195 8.23858 32.781 6 30.0195 6C27.2581 6 25.0195 8.23858 25.0195 11C25.0195 13.7614 27.2581 16 30.0195 16ZM42 31L35 44M32.01 40L26 29L9 40L21 20L44 25M4 40H44",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#DCE7E2",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -52,
        3
       ],
       "symbol": "path://M35 13L13 35H4V44H13L35 22H44V13H35ZM19 13L28 4M22 4H28V10M14 18L5 27M11 27H5V21",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#DCE7E2",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -52,
        4
       ],
       "symbol": "path://M33 14C35.7614 14 38 11.7614 38 9C38 6.23858 35.7614 4 33 4C30.2386 4 28 6.23858 28 9C28 11.7614 30.2386 14 33 14ZM40.0002 22.9998H32.3702C31.8102 22.9998 31.2702 22.7598 30.8902 22.3498L25.5502 16.5698C24.9002 15.8598 23.8402 15.7098 23.0202 16.2098L15.5702 20.7898C14.9402 21.1798 14.9402 22.0998 15.5702 22.4898L23.0302 27.0598C23.6202 27.4198 23.9902 28.0698 23.9902 28.7698L24.0002 37.9998",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#DCE7E2",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -52,
        5
       ],
       "symbol": "path://M19.5 44C21.99 44 24 41.99 24 39.5V19H20L15 39.5C15 41.99 17.01 44 19.5 44ZM20.0004 19H16.0004L6.68045 37.9C5.57045 40.51 7.16045 43.64 9.98045 43.97C10.1504 43.99 10.3204 44 10.5004 44C12.9904 44 15.0004 41.99 15.0004 39.5M28.5 44C26.01 44 24 41.99 24 39.5V19H28L33 39.5C33 41.99 30.99 44 28.5 44ZM28 19H32L41.32 37.9C42.43 40.51 40.84 43.64 38.02 43.97C37.85 43.99 37.68 44 37.5 44C35.01 44 33 41.99 33 39.5M16.06 13C16.02 12.67 16 12.34 16 12C16 7.58 19.58 4 24 4C28.42 4 32 7.58 32 12C32 12.34 31.98 12.67 31.94 13H16.06Z",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#DCE7E2",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -52,
        6
       ],
       "symbol": "path://M39.75 44.0001H9.31C6.38 44.0001 4 41.6201 4 38.6901V33.2701C4 32.0601 5.06 31.1301 6.25 31.2801L40.27 35.5301C42.4 35.8001 44 37.6101 44 39.7501C44 42.1001 42.1 44.0001 39.75 44.0001ZM16 32L4 4H10.43M6 31L12 23M25 15H9",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#DCE7E2",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -52,
        7
       ],
       "symbol": "path://M41 8L29 17.5909V44M10.1111 23.25L19 18V28.9167L7 41",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#DCE7E2",
        "borderWidth": 2
       }
      }
     ]
    },
    {
     "name": "低强度",
     "type": "scatter",
     "symbolSize": 11,
     "z": 3,
     "itemStyle": {
      "color": "#10B981"
     },
     "silent": true,
     "label": {
      "show": true,
      "position": "left",
      "distance": 8,
      "rich": {
       "a": {
        "fontSize": 11.5,
        "color": "#F0F5F3",
        "fontWeight": 600,
        "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
       },
       "b": {
        "fontSize": 9.5,
        "color": "#8A9E99",
        "lineHeight": 13,
        "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
       }
      },
      "backgroundColor": "#111615",
      "padding": [
       2,
       3
      ]
     },
     "data": [
      {
       "value": [
        371,
        0
       ],
       "label": {
        "formatter": "{a|371}\n{b|休闲蛙泳}"
       }
      },
      {
       "value": [
        581,
        1
       ],
       "label": {
        "formatter": "{a|581}\n{b|慢速 <100 次/分}"
       }
      },
      {
       "value": [
        350,
        2
       ],
       "label": {
        "formatter": "{a|350}\n{b|<100W}"
       }
      },
      {
       "value": [
        476,
        3
       ],
       "label": {
        "formatter": "{a|476}\n{b|一般速度}"
       }
      },
      {
       "value": [
        280,
        4
       ],
       "label": {
        "formatter": "{a|280}\n{b|休闲骑 <10 mph}"
       }
      },
      {
       "value": [
        385,
        5
       ],
       "label": {
        "formatter": "{a|385}\n{b|社交局}"
       }
      },
      {
       "value": [
        350,
        6
       ],
       "label": {
        "formatter": "{a|350}\n{b|中等强度}"
       }
      },
      {
       "value": [
        161,
        7
       ],
       "label": {
        "formatter": "{a|161}\n{b|哈他瑜伽}"
       }
      }
     ]
    },
    {
     "name": "高强度",
     "type": "scatter",
     "symbolSize": 11,
     "z": 3,
     "itemStyle": {
      "color": "#38BDF8"
     },
     "silent": true,
     "label": {
      "show": true,
      "position": "right",
      "distance": 8,
      "rich": {
       "a": {
        "fontSize": 11.5,
        "color": "#F0F5F3",
        "fontWeight": 600,
        "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
       },
       "b": {
        "fontSize": 9.5,
        "color": "#8A9E99",
        "lineHeight": 13,
        "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
       }
      },
      "backgroundColor": "#111615",
      "padding": [
       2,
       3
      ]
     },
     "data": [
      {
       "value": [
        966,
        0
       ],
       "label": {
        "formatter": "{a|966}\n{b|蝶泳}"
       }
      },
      {
       "value": [
        861,
        1
       ],
       "label": {
        "formatter": "{a|861}\n{b|快速 120–160 次/分}"
       }
      },
      {
       "value": [
        770,
        2
       ],
       "label": {
        "formatter": "{a|770}\n{b|150–199W}"
       }
      },
      {
       "value": [
        651,
        3
       ],
       "label": {
        "formatter": "{a|651}\n{b|快速}"
       }
      },
      {
       "value": [
        630,
        4
       ],
       "label": {
        "formatter": "{a|630}\n{b|动感单车课}"
       }
      },
      {
       "value": [
        630,
        5
       ],
       "label": {
        "formatter": "{a|630}\n{b|竞技比赛}"
       }
      },
      {
       "value": [
        630,
        6
       ],
       "label": {
        "formatter": "{a|630}\n{b|高强度}"
       }
      },
      {
       "value": [
        280,
        7
       ],
       "label": {
        "formatter": "{a|280}\n{b|力量瑜伽}"
       }
      }
     ]
    }
   ]
  },
  "meta": {
   "title": "8 项运动在低强度与高强度模式下的每小时热量消耗区间",
   "cat": "compare",
   "keywords": [
    "热量",
    "区间",
    "运动",
    "calorie",
    "range"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:8 项运动在低强度与高强度模式下的每小时热量消耗区间。",
   "content": [
    "title.text",
    "xAxis.name",
    "yAxis.data",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data[0].value",
    "series[2].data[1].value",
    "series[2].data[2].value",
    "series[2].data[3].value",
    "series[2].data[4].value",
    "series[2].data[5].value",
    "series[2].data[6].value",
    "series[2].data[7].value",
    "series[3].name",
    "series[3].type",
    "series[3].data[0].value",
    "series[3].data[1].value",
    "series[3].data[2].value",
    "series[3].data[3].value",
    "series[3].data[4].value",
    "series[3].data[5].value",
    "series[3].data[6].value",
    "series[3].data[7].value",
    "series[4].name",
    "series[4].type",
    "series[4].data[0].value",
    "series[4].data[1].value",
    "series[4].data[2].value",
    "series[4].data[3].value",
    "series[4].data[4].value",
    "series[4].data[5].value",
    "series[4].data[6].value",
    "series[4].data[7].value",
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[2].style.text",
    "graphic[3].style.text",
    "graphic[4].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[7].style.text",
    "graphic[8].style.text",
    "graphic[10].style.text",
    "graphic[12].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552207347)"
  }
 },
 "bar-compare": {
  "option": {
   "animation": false,
   "title": {
    "text": "各季度营收",
    "subtext": "单位:万元",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": 62,
    "right": 28,
    "top": 76,
    "bottom": 68
   },
   "legend": {
    "bottom": 26,
    "left": "center",
    "itemWidth": 14,
    "itemHeight": 9,
    "itemGap": 18
   },
   "tooltip": {
    "trigger": "axis"
   },
   "xAxis": {
    "type": "category",
    "data": [
     "Q1",
     "Q2",
     "Q3",
     "Q4"
    ]
   },
   "yAxis": {
    "type": "value",
    "name": "万元"
   },
   "series": [
    {
     "name": "2024",
     "type": "bar",
     "barMaxWidth": 34,
     "data": [
      120,
      168,
      145,
      210
     ]
    },
    {
     "name": "2025",
     "type": "bar",
     "barMaxWidth": 34,
     "data": [
      132,
      150,
      171,
      196
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "分组对比柱",
   "cat": "compare",
   "keywords": [
    "柱状图",
    "对比",
    "比较",
    "分组",
    "bar",
    "compare",
    "grouped"
   ],
   "desc": "分组柱状图:每个类目两串并排的柱子 + 顶部数值 + 图例。适合逐年/逐项对比。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "graphic[0].style.text"
   ],
   "styles": [
    "labels"
   ]
  }
 },
 "bar-language-popularity": {
  "option": {
   "backgroundColor": "#FAF8F5",
   "textStyle": {
    "color": "#1F2421"
   },
   "title": {
    "text": "同样爆红之后，编程语言掉得最狠，开发工具最经得起",
    "subtext": "各领域项目在热度峰值后 52 周剩余热度的分布 · 每领域 n=25 · 纵轴为相对自身峰值的百分比",
    "left": "center",
    "top": 6,
    "textStyle": {
     "color": "#1F2421",
     "fontSize": 18,
     "fontWeight": 600
    },
    "subtextStyle": {
     "color": "#646D68",
     "fontSize": 11.5
    }
   },
   "grid": {
    "left": 130,
    "right": 60,
    "top": 96,
    "bottom": 100
   },
   "tooltip": {
    "trigger": "axis"
   },
   "yAxis": {
    "type": "category",
    "data": [
     "编程语言",
     "云与基础设施",
     "数据库/存储",
     "前端/Web",
     "AI/ML",
     "开发工具"
    ],
    "inverse": true,
    "axisLabel": {
     "color": "#1F2421",
     "fontSize": 11.5
    },
    "axisLine": {
     "lineStyle": {
      "color": "#E6E2DC"
     }
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "show": false
    }
   },
   "xAxis": {
    "type": "value",
    "name": "峰值后 52 周剩余热度 %",
    "nameTextStyle": {
     "color": "#646D68",
     "fontSize": 11,
     "align": "left"
    },
    "axisLabel": {
     "color": "#646D68",
     "fontSize": 10.5
    },
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "lineStyle": {
      "color": "#E6E2DC",
      "type": "dashed"
     }
    },
    "max": 95,
    "nameGap": 8
   },
   "series": [
    {
     "name": "起点",
     "type": "bar",
     "stack": "r",
     "data": [
      0,
      0,
      4.312630844382415,
      4.257216092722612,
      1.9138755980861244,
      3.449519230769231
     ],
     "itemStyle": {
      "color": "transparent"
     },
     "barWidth": 13,
     "silent": true,
     "emphasis": {
      "disabled": true
     },
     "z": 1
    },
    {
     "name": "下段",
     "type": "bar",
     "stack": "r",
     "data": [
      3.4487920710303532,
      2.8159340659340657,
      7.555410613262335,
      8.201747240148336,
      4.063563639034471,
      12.252960108073744
     ],
     "itemStyle": {
      "color": "#EFE3D2"
     },
     "barWidth": 13,
     "silent": true,
     "emphasis": {
      "disabled": true
     },
     "z": 1
    },
    {
     "name": "中间一半",
     "type": "bar",
     "stack": "r",
     "data": [
      17.318291458441376,
      32.63944074454058,
      15.113644669683577,
      25.646776375803487,
      31.200474873308853,
      34.29752066115702
     ],
     "itemStyle": {
      "color": "#E3A96A"
     },
     "barWidth": 13,
     "silent": true,
     "emphasis": {
      "disabled": true
     },
     "z": 1
    },
    {
     "name": "上段",
     "type": "bar",
     "stack": "r",
     "data": [
      56.37577361338542,
      17.87795852285869,
      50.98441556758692,
      49.793803670321,
      45.528852806863775,
      30
     ],
     "itemStyle": {
      "color": "#EFE3D2"
     },
     "barWidth": 13,
     "silent": true,
     "emphasis": {
      "disabled": true
     },
     "z": 1
    },
    {
     "type": "scatter",
     "symbolSize": 5,
     "itemStyle": {
      "color": "rgba(31,36,33,0.30)"
     },
     "data": [
      [
       0,
       "编程语言"
      ],
      [
       0.406152207204208,
       "编程语言"
      ],
      [
       0.6578947368421052,
       "编程语言"
      ],
      [
       0.8528957842579806,
       "编程语言"
      ],
      [
       1.9607843137254901,
       "编程语言"
      ],
      [
       2.874251497005988,
       "编程语言"
      ],
      [
       5.172413793103448,
       "编程语言"
      ],
      [
       5.319148936170213,
       "编程语言"
      ],
      [
       5.527045769764216,
       "编程语言"
      ],
      [
       5.650857719475278,
       "编程语言"
      ],
      [
       5.782221021345582,
       "编程语言"
      ],
      [
       7.920792079207921,
       "编程语言"
      ],
      [
       8.333333333333332,
       "编程语言"
      ],
      [
       9.090909090909092,
       "编程语言"
      ],
      [
       10.416666666666668,
       "编程语言"
      ],
      [
       11.11111111111111,
       "编程语言"
      ],
      [
       11.138014527845035,
       "编程语言"
      ],
      [
       13.247362250879249,
       "编程语言"
      ],
      [
       23.273657289002557,
       "编程语言"
      ],
      [
       25,
       "编程语言"
      ],
      [
       27.917121046892042,
       "编程语言"
      ],
      [
       34.0625,
       "编程语言"
      ],
      [
       38.21138211382114,
       "编程语言"
      ],
      [
       77.14285714285715,
       "编程语言"
      ]
     ],
     "z": 2,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbolSize": 5,
     "itemStyle": {
      "color": "rgba(31,36,33,0.30)"
     },
     "data": [
      [
       0,
       "云与基础设施"
      ],
      [
       0,
       "云与基础设施"
      ],
      [
       0.684931506849315,
       "云与基础设施"
      ],
      [
       0.9900990099009901,
       "云与基础设施"
      ],
      [
       2.127659574468085,
       "云与基础设施"
      ],
      [
       2.564102564102564,
       "云与基础设施"
      ],
      [
       3.571428571428571,
       "云与基础设施"
      ],
      [
       4.772756045068996,
       "云与基础设施"
      ],
      [
       6.00904014889657,
       "云与基础设施"
      ],
      [
       9.95059985885674,
       "云与基础设施"
      ],
      [
       15.217391304347828,
       "云与基础设施"
      ],
      [
       15.946348733233979,
       "云与基础设施"
      ],
      [
       20.710059171597635,
       "云与基础设施"
      ],
      [
       27.27272727272727,
       "云与基础设施"
      ],
      [
       29.03225806451613,
       "云与基础设施"
      ],
      [
       30.346820809248555,
       "云与基础设施"
      ],
      [
       30.76923076923077,
       "云与基础设施"
      ],
      [
       30.81232492997199,
       "云与基础设施"
      ],
      [
       37.00305810397553,
       "云与基础设施"
      ],
      [
       43.22916666666667,
       "云与基础设施"
      ],
      [
       43.75,
       "云与基础设施"
      ],
      [
       45.48192771084337,
       "云与基础设施"
      ],
      [
       52.38095238095239,
       "云与基础设施"
      ],
      [
       53.333333333333336,
       "云与基础设施"
      ]
     ],
     "z": 2,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbolSize": 5,
     "itemStyle": {
      "color": "rgba(31,36,33,0.30)"
     },
     "data": [
      [
       4.312630844382415,
       "数据库/存储"
      ],
      [
       6.244503078276165,
       "数据库/存储"
      ],
      [
       6.896551724137931,
       "数据库/存储"
      ],
      [
       8.571428571428571,
       "数据库/存储"
      ],
      [
       8.579465541490858,
       "数据库/存储"
      ],
      [
       10.447368421052632,
       "数据库/存储"
      ],
      [
       16.130060567421104,
       "数据库/存储"
      ],
      [
       16.666666666666664,
       "数据库/存储"
      ],
      [
       17.5,
       "数据库/存储"
      ],
      [
       18.181818181818183,
       "数据库/存储"
      ],
      [
       18.75,
       "数据库/存储"
      ],
      [
       18.91891891891892,
       "数据库/存储"
      ],
      [
       20,
       "数据库/存储"
      ],
      [
       20.389461626575027,
       "数据库/存储"
      ],
      [
       21.189591078066915,
       "数据库/存储"
      ],
      [
       25,
       "数据库/存储"
      ],
      [
       25,
       "数据库/存储"
      ],
      [
       26.1085626911315,
       "数据库/存储"
      ],
      [
       27.27272727272727,
       "数据库/存储"
      ],
      [
       30.63583815028902,
       "数据库/存储"
      ],
      [
       38.684953610326744,
       "数据库/存储"
      ],
      [
       67.32919254658385,
       "数据库/存储"
      ],
      [
       70,
       "数据库/存储"
      ],
      [
       77.96610169491525,
       "数据库/存储"
      ]
     ],
     "z": 2,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbolSize": 5,
     "itemStyle": {
      "color": "rgba(31,36,33,0.30)"
     },
     "data": [
      [
       4.257216092722612,
       "前端/Web"
      ],
      [
       4.409814323607427,
       "前端/Web"
      ],
      [
       4.692034827475008,
       "前端/Web"
      ],
      [
       5.263157894736842,
       "前端/Web"
      ],
      [
       11.864406779661017,
       "前端/Web"
      ],
      [
       12.359550561797752,
       "前端/Web"
      ],
      [
       12.757201646090536,
       "前端/Web"
      ],
      [
       13.185931950968039,
       "前端/Web"
      ],
      [
       16,
       "前端/Web"
      ],
      [
       16.666666666666664,
       "前端/Web"
      ],
      [
       16.666666666666664,
       "前端/Web"
      ],
      [
       20.253164556962027,
       "前端/Web"
      ],
      [
       24.72914409534128,
       "前端/Web"
      ],
      [
       26.31578947368421,
       "前端/Web"
      ],
      [
       27.00729927007299,
       "前端/Web"
      ],
      [
       35.33123028391167,
       "前端/Web"
      ],
      [
       36.02870813397129,
       "前端/Web"
      ],
      [
       36.72456575682382,
       "前端/Web"
      ],
      [
       38.56613102595797,
       "前端/Web"
      ],
      [
       42.857142857142854,
       "前端/Web"
      ],
      [
       49.152542372881356,
       "前端/Web"
      ],
      [
       56.54952076677316,
       "前端/Web"
      ],
      [
       69.36039831482191,
       "前端/Web"
      ],
      [
       87.89954337899543,
       "前端/Web"
      ]
     ],
     "z": 2,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbolSize": 5,
     "itemStyle": {
      "color": "rgba(31,36,33,0.30)"
     },
     "data": [
      [
       1.9138755980861244,
       "AI/ML"
      ],
      [
       2.135231316725979,
       "AI/ML"
      ],
      [
       4.831877151178183,
       "AI/ML"
      ],
      [
       5.719557195571956,
       "AI/ML"
      ],
      [
       5.8495821727019495,
       "AI/ML"
      ],
      [
       5.9774392371205955,
       "AI/ML"
      ],
      [
       7.728494623655914,
       "AI/ML"
      ],
      [
       12.895927601809957,
       "AI/ML"
      ],
      [
       15.419373058458063,
       "AI/ML"
      ],
      [
       19.491964748574393,
       "AI/ML"
      ],
      [
       20,
       "AI/ML"
      ],
      [
       23.214285714285715,
       "AI/ML"
      ],
      [
       27.083333333333332,
       "AI/ML"
      ],
      [
       27.083614750776714,
       "AI/ML"
      ],
      [
       33.33333333333333,
       "AI/ML"
      ],
      [
       33.98230088495575,
       "AI/ML"
      ],
      [
       35.44303797468354,
       "AI/ML"
      ],
      [
       37.17791411042945,
       "AI/ML"
      ],
      [
       45.914844649021866,
       "AI/ML"
      ],
      [
       48.05013927576602,
       "AI/ML"
      ],
      [
       48.41549295774648,
       "AI/ML"
      ],
      [
       53.09892729439809,
       "AI/ML"
      ],
      [
       82.70676691729322,
       "AI/ML"
      ]
     ],
     "z": 2,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbolSize": 5,
     "itemStyle": {
      "color": "rgba(31,36,33,0.30)"
     },
     "data": [
      [
       3.449519230769231,
       "开发工具"
      ],
      [
       6.540196338551339,
       "开发工具"
      ],
      [
       7.6923076923076925,
       "开发工具"
      ],
      [
       7.6923076923076925,
       "开发工具"
      ],
      [
       13.304721030042918,
       "开发工具"
      ],
      [
       15.702479338842975,
       "开发工具"
      ],
      [
       20,
       "开发工具"
      ],
      [
       21.534936998854526,
       "开发工具"
      ],
      [
       25,
       "开发工具"
      ],
      [
       25.296108291032148,
       "开发工具"
      ],
      [
       33.33333333333333,
       "开发工具"
      ],
      [
       33.33333333333333,
       "开发工具"
      ],
      [
       37.5,
       "开发工具"
      ],
      [
       37.5,
       "开发工具"
      ],
      [
       46.15803814713896,
       "开发工具"
      ],
      [
       47.26904067925485,
       "开发工具"
      ],
      [
       47.61904761904761,
       "开发工具"
      ],
      [
       50,
       "开发工具"
      ],
      [
       50.15527950310559,
       "开发工具"
      ],
      [
       51.02040816326531,
       "开发工具"
      ],
      [
       58.61723446893787,
       "开发工具"
      ],
      [
       59.61538461538461,
       "开发工具"
      ],
      [
       80,
       "开发工具"
      ]
     ],
     "z": 2,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 13,
     "itemStyle": {
      "color": "#8C5A2B",
      "borderColor": "#FAF8F5",
      "borderWidth": 1.5
     },
     "data": [
      [
       8.127062706270626,
       "编程语言"
      ]
     ],
     "z": 5,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 13,
     "itemStyle": {
      "color": "#8C5A2B",
      "borderColor": "#FAF8F5",
      "borderWidth": 1.5
     },
     "data": [
      [
       18.328203952415805,
       "云与基础设施"
      ]
     ],
     "z": 5,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 13,
     "itemStyle": {
      "color": "#8C5A2B",
      "borderColor": "#FAF8F5",
      "borderWidth": 1.5
     },
     "data": [
      [
       19.45945945945946,
       "数据库/存储"
      ]
     ],
     "z": 5,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 13,
     "itemStyle": {
      "color": "#8C5A2B",
      "borderColor": "#FAF8F5",
      "borderWidth": 1.5
     },
     "data": [
      [
       22.49115432615165,
       "前端/Web"
      ]
     ],
     "z": 5,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 13,
     "itemStyle": {
      "color": "#8C5A2B",
      "borderColor": "#FAF8F5",
      "borderWidth": 1.5
     },
     "data": [
      [
       23.214285714285715,
       "AI/ML"
      ]
     ],
     "z": 5,
     "silent": true,
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 13,
     "itemStyle": {
      "color": "#8C5A2B",
      "borderColor": "#FAF8F5",
      "borderWidth": 1.5
     },
     "data": [
      [
       33.33333333333333,
       "开发工具"
      ]
     ],
     "z": 5,
     "silent": true,
     "tooltip": {
      "show": false
     }
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 18,
     "bottom": 26,
     "style": {
      "text": "编程语言中位 8.1%、46% 的项目落在全体下四分位；开发工具中位 33.3%，只有 9% 落在下四分位",
      "fill": "#8C5A2B",
      "fontSize": 11.5
     }
    },
    {
     "type": "text",
     "left": 18,
     "bottom": 6,
     "style": {
      "text": "浅色条＝最快到最慢的项目，深色段＝中间一半的项目，大圆点＝中位数",
      "fill": "#8C857B",
      "fontSize": 10.5
     }
    }
   ]
  },
  "meta": {
   "title": "同样爆红之后，编程语言掉得最狠，开发工具最经得起",
   "cat": "compare",
   "keywords": [
    "语言",
    "热度",
    "热度变化",
    "language",
    "popularity"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:同样爆红之后，编程语言掉得最狠，开发工具最经得起。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.name",
    "yAxis.data",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "series[3].name",
    "series[3].type",
    "series[3].data",
    "series[4].type",
    "series[4].data",
    "series[5].type",
    "series[5].data",
    "series[6].type",
    "series[6].data",
    "series[7].type",
    "series[7].data",
    "series[8].type",
    "series[8].data",
    "series[9].type",
    "series[9].data",
    "series[10].type",
    "series[10].data",
    "series[11].type",
    "series[11].data",
    "series[12].type",
    "series[12].data",
    "series[13].type",
    "series[13].data",
    "series[14].type",
    "series[14].data",
    "series[15].type",
    "series[15].data",
    "graphic[0].style.text",
    "graphic[1].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552301714)"
  }
 },
 "bar-rank": {
  "option": {
   "animation": false,
   "title": {
    "text": "下载量排行",
    "subtext": "前 8 名",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": 108,
    "right": 64,
    "top": 72,
    "bottom": 44
   },
   "tooltip": {
    "trigger": "axis",
    "axisPointer": {
     "type": "shadow"
    }
   },
   "xAxis": {
    "type": "value",
    "name": "次"
   },
   "yAxis": {
    "type": "category",
    "inverse": true,
    "data": [
     "TypeScript",
     "Python",
     "Go",
     "Rust",
     "Java",
     "C++",
     "Ruby",
     "Elixir"
    ]
   },
   "series": [
    {
     "name": "下载量",
     "type": "bar",
     "barMaxWidth": 18,
     "label": {
      "show": true,
      "position": "right"
     },
     "data": [
      4821,
      2312,
      980,
      760,
      640,
      520,
      410,
      300
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 4,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "横向排行柱",
   "cat": "compare",
   "keywords": [
    "排行",
    "排名",
    "top",
    "横向",
    "条形图",
    "rank",
    "hbar",
    "leaderboard"
   ],
   "desc": "横向排行条形图:类目在纵轴、数值在横轴、条尾直接标数值。适合 Top-N 与长名字的类目。",
   "content": [
    "title.text",
    "title.subtext",
    "yAxis.data",
    "xAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ]
  }
 },
 "boxplot-inference": {
  "option": {
   "backgroundColor": "#11161D",
   "textStyle": {
    "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif",
    "color": "#F0F4F8"
   },
   "title": {
    "text": "不同推理模式下模型首答案等待时间分布（2026-12 实测，秒）",
    "left": "center",
    "top": 16,
    "textStyle": {
     "color": "#F0F4F8",
     "fontSize": 20,
     "fontWeight": 600,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    }
   },
   "graphic": [
    {
     "type": "text",
     "left": "center",
     "bottom": 10,
     "style": {
      "text": "数据来源：Artificial Analysis 基准实测（2026-12-01），n=各组模型配置数；纵轴对数刻度；箱体为中位数与四分位区间",
      "fill": "#8B9BB0",
      "fontSize": 12,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 700,
     "top": 130,
     "style": {
      "text": "最大 368s = Claude Opus 5.5 Max 档",
      "fill": "#FB7185",
      "fontSize": 12,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    }
   ],
   "legend": {
    "top": 52,
    "left": "center",
    "icon": "roundRect",
    "itemWidth": 16,
    "itemHeight": 9,
    "itemGap": 22,
    "textStyle": {
     "color": "#8B9BB0",
     "fontSize": 13,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "data": [
     "首答案等待时间（箱体=四分位，须线=极值）"
    ]
   },
   "grid": {
    "left": 70,
    "right": 60,
    "top": 105,
    "bottom": 60
   },
   "xAxis": {
    "type": "category",
    "data": [
     "非推理模型\n(n=34)",
     "推理模型 Low/Medium 档\n(n=34)",
     "推理模型 High/Max 档\n(n=55)"
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#25303F"
     }
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "color": "#F0F4F8",
     "fontSize": 12.5,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif",
     "interval": 0
    },
    "splitLine": {
     "show": false
    }
   },
   "yAxis": {
    "axisLine": {
     "lineStyle": {
      "color": "#25303F"
     }
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "color": "#8B9BB0",
     "fontSize": 12,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#25303F",
      "type": "dashed"
     }
    },
    "type": "log",
    "name": "首答案等待时间（秒，对数）",
    "nameTextStyle": {
     "color": "#8B9BB0",
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "max": 500,
    "min": 0.4
   },
   "series": [
    {
     "name": "首答案等待时间（箱体=四分位，须线=极值）",
     "type": "boxplot",
     "color": "#64748B",
     "data": [
      {
       "value": [
        0.52,
        1.3,
        1.71,
        2.87,
        5
       ],
       "itemStyle": {
        "color": "rgba(45,212,191,0.25)",
        "borderColor": "#2DD4BF"
       }
      },
      {
       "value": [
        1.27,
        4.65,
        8.11,
        12.48,
        30.6
       ],
       "itemStyle": {
        "color": "rgba(56,189,248,0.25)",
        "borderColor": "#38BDF8"
       }
      },
      {
       "value": [
        4.55,
        16.95,
        36.92,
        68.03,
        368.4
       ],
       "itemStyle": {
        "color": "rgba(251,113,133,0.25)",
        "borderColor": "#FB7185"
       }
      }
     ],
     "boxWidth": [
      46,
      46
     ]
    }
   ]
  },
  "meta": {
   "title": "不同推理模式下模型首答案等待时间分布（2026-12 实测，秒）",
   "cat": "relation",
   "keywords": [
    "推理模式",
    "分布",
    "boxplot",
    "inference"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:不同推理模式下模型首答案等待时间分布（2026-12 实测，秒）。",
   "content": [
    "title.text",
    "xAxis.data",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data[0].value",
    "series[0].data[1].value",
    "series[0].data[2].value",
    "legend.data",
    "graphic[0].style.text",
    "graphic[1].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552245661)"
  }
 },
 "boxplot-ozone": {
  "option": {
   "backgroundColor": "#F2EDE3",
   "title": {
    "text": "阳光有多毒，臭氧就有多狂",
    "subtext": "四城全年 6—19 时逐小时 · 按紫外线指数分档的臭氧分布",
    "left": "center",
    "top": 10,
    "textStyle": {
     "color": "#1F2421",
     "fontSize": 18,
     "fontWeight": 600
    },
    "subtextStyle": {
     "color": "#646D68",
     "fontSize": 12
    }
   },
   "textStyle": {
    "color": "#1F2421",
    "fontFamily": "ui-sans-serif,-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei','Hiragino Sans','Yu Gothic','Meiryo','Noto Sans JP','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif"
   },
   "graphic": [
    {
     "type": "text",
     "left": 24,
     "top": 534,
     "style": {
      "text": "数据源：Open-Meteo Air Quality (CAMS) · 本地时间",
      "fill": "#8C857B",
      "fontSize": 11
     }
    }
   ],
   "legend": {
    "bottom": 56,
    "textStyle": {
     "color": "#646D68"
    }
   },
   "grid": {
    "left": 64,
    "right": 64,
    "top": 92,
    "bottom": 112
   },
   "xAxis": {
    "type": "category",
    "data": [
     "UV 0—2",
     "UV 2—4",
     "UV 4—6",
     "UV 6—8",
     "UV 8 "
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#8C857B"
     }
    },
    "axisTick": {
     "show": false,
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "axisLabel": {
     "color": "#646D68",
     "interval": 0
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "yAxis": {
    "type": "value",
    "axisLine": {
     "show": false,
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "axisLabel": {
     "color": "#646D68"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#E0DACB",
      "type": "dashed"
     }
    },
    "name": "O₃ µg/m³",
    "nameTextStyle": {
     "color": "#646D68"
    },
    "max": 240,
    "axisTick": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    }
   },
   "series": [
    {
     "name": "箱体：Q25—Q75 · 上须：P90 高值",
     "type": "boxplot",
     "data": [
      [
       14,
       14,
       38,
       72,
       113
      ],
      [
       51,
       51,
       75,
       110,
       155
      ],
      [
       76,
       76,
       100,
       132,
       177
      ],
      [
       98,
       98,
       124,
       170,
       215
      ],
      [
       110,
       110,
       148,
       183,
       223.5
      ]
     ],
     "boxWidth": "36%",
     "itemStyle": {
      "color": "rgba(59,110,156,0.72)",
      "borderColor": "#3B6E9C"
     },
     "markLine": {
      "silent": true,
      "symbol": "none",
      "lineStyle": {
       "color": "#B83A2D",
       "type": "dashed",
       "width": 1.5
      },
      "label": {
       "color": "#B83A2D",
       "fontSize": 11,
       "formatter": "国标 8 小时限值 160",
       "position": "insideStartTop"
      },
      "data": [
       {
        "yAxis": 160
       }
      ]
     },
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "name": "中位数",
     "type": "scatter",
     "data": [
      38,
      75,
      100,
      124,
      148
     ],
     "symbol": "circle",
     "symbolSize": 8,
     "itemStyle": {
      "color": "#1F2421"
     },
     "z": 3,
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "name": "P90 高值",
     "type": "scatter",
     "data": [
      113,
      155,
      177,
      215,
      223.5
     ],
     "symbol": "circle",
     "symbolSize": 10,
     "itemStyle": {
      "color": "#F2EDE3",
      "borderColor": "#3B6E9C",
      "borderWidth": 2
     },
     "label": {
      "show": true,
      "position": "top",
      "color": "#3B6E9C",
      "fontSize": 11,
      "textBorderWidth": 0
     },
     "z": 3
    }
   ]
  },
  "meta": {
   "title": "阳光有多毒，臭氧就有多狂",
   "cat": "relation",
   "keywords": [
    "臭氧",
    "紫外线",
    "ozone",
    "boxplot"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:阳光有多毒，臭氧就有多狂。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "graphic[0].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552462963)"
  }
 },
 "candlestick-price": {
  "option": {
   "animation": false,
   "title": {
    "text": "标的价格",
    "subtext": "日 K",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": 58,
    "right": 24,
    "top": 72,
    "bottom": 76
   },
   "tooltip": {
    "trigger": "axis",
    "axisPointer": {
     "type": "cross"
    }
   },
   "xAxis": {
    "type": "category",
    "data": [
     "09-10",
     "09-11",
     "09-14",
     "09-15",
     "09-16",
     "09-17"
    ]
   },
   "yAxis": {
    "type": "value",
    "scale": true
   },
   "dataZoom": [
    {
     "type": "inside"
    },
    {
     "type": "slider",
     "height": 16,
     "bottom": 26
    }
   ],
   "series": [
    {
     "name": "价格",
     "type": "candlestick",
     "data": [
      [
       116,
       119,
       113,
       116
      ],
      [
       120,
       124,
       117,
       121
      ],
      [
       101,
       105,
       99,
       102
      ],
      [
       104,
       105,
       100,
       102
      ],
      [
       107,
       109,
       100,
       103
      ],
      [
       113,
       115,
       111,
       114
      ]
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 4,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "价格 K 线",
   "cat": "finance",
   "keywords": [
    "k线",
    "蜡烛图",
    "股价",
    "行情",
    "candlestick",
    "ohlc",
    "stock",
    "price"
   ],
   "desc": "日 K 线:开高低收四价 + 缩放条。适合行情、标的走势。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ]
  }
 },
 "candlestick-stock": {
  "option": {
   "backgroundColor": "#16191d",
   "animation": false,
   "grid": {
    "left": "3%",
    "right": "6%",
    "top": "17%",
    "bottom": "9%"
   },
   "xAxis": {
    "type": "category",
    "data": [
     "09-10",
     "09-11",
     "09-14",
     "09-15",
     "09-16",
     "09-17",
     "09-18",
     "09-21",
     "09-22",
     "09-23",
     "09-24",
     "09-25",
     "09-28",
     "09-29",
     "09-30",
     "10-01",
     "10-02",
     "10-05",
     "10-06",
     "10-07",
     "10-08",
     "10-09",
     "10-12",
     "10-13"
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#3a3f45"
     }
    },
    "axisLabel": {
     "color": "#9aa0a6",
     "fontSize": 11
    }
   },
   "yAxis": {
    "type": "value",
    "position": "right",
    "min": 88,
    "max": 176,
    "interval": 4,
    "scale": true,
    "axisLabel": {
     "color": "#9aa0a6",
     "fontSize": 11
    },
    "splitLine": {
     "lineStyle": {
      "color": "#242a30"
     }
    }
   },
   "graphic": [
    {
     "type": "text",
     "left": "2%",
     "top": "2.5%",
     "style": {
      "text": "10月8日警报条件出现，J Law开始减仓，第二天SOXL减得最多",
      "fill": "#e8eaed",
      "fontSize": 26,
      "fontWeight": "bold",
      "lineHeight": 33
     }
    },
    {
     "type": "text",
     "left": "2%",
     "top": "9%",
     "style": {
      "text": "SOXL 三倍做多芯片股 · 日线 · 2026年9月10日至10月13日",
      "fill": "#9aa0a6",
      "fontSize": 14,
      "fontWeight": "normal",
      "lineHeight": 21
     }
    },
    {
     "type": "rect",
     "left": "2%",
     "top": 112,
     "shape": {
      "width": 360,
      "height": 150,
      "r": 6
     },
     "style": {
      "fill": "#1c2127"
     }
    },
    {
     "type": "rect",
     "left": "2%",
     "top": 122,
     "shape": {
      "width": 3,
      "height": 130
     },
     "style": {
      "fill": "#ffd54a"
     }
    },
    {
     "type": "text",
     "left": "3.3%",
     "top": "15%",
     "style": {
      "text": "OpenAI annualised revenues $20bn less\nthan previously signalled",
      "fill": "#6ea8fe",
      "fontSize": 12,
      "fontWeight": "bold",
      "lineHeight": 19
     }
    },
    {
     "type": "text",
     "left": "3.3%",
     "top": "22%",
     "style": {
      "text": "10月8日《金融时报》",
      "fill": "#9aa0a6",
      "fontSize": 13,
      "fontWeight": "normal",
      "lineHeight": 20
     }
    },
    {
     "type": "text",
     "left": "3.3%",
     "top": "26%",
     "style": {
      "text": "OpenAI的年化收入\n比之前透露的少200亿美元",
      "fill": "#ffd54a",
      "fontSize": 16,
      "fontWeight": "normal",
      "lineHeight": 23
     }
    },
    {
     "type": "text",
     "left": "52%",
     "top": "12%",
     "style": {
      "text": "10月5日收盘164.27\n这一段的最高收盘",
      "fill": "#e8eaed",
      "fontSize": 15,
      "fontWeight": "normal",
      "lineHeight": 22
     }
    },
    {
     "type": "text",
     "left": "76%",
     "top": "12%",
     "style": {
      "text": "10月9日 SOXL减得最多",
      "fill": "#e8eaed",
      "fontSize": 17,
      "fontWeight": "bold",
      "lineHeight": 24
     }
    },
    {
     "type": "text",
     "left": "76%",
     "top": "17%",
     "style": {
      "text": "前一天台积电，三星都出了好消息\nSOXX的30只芯片股全部收跌",
      "fill": "#e8eaed",
      "fontSize": 13,
      "fontWeight": "normal",
      "lineHeight": 20
     }
    },
    {
     "type": "text",
     "left": "76%",
     "top": "24%",
     "style": {
      "text": "整体仓位降到40%左右",
      "fill": "#ff9a3c",
      "fontSize": 17,
      "fontWeight": "bold",
      "lineHeight": 24
     }
    },
    {
     "type": "text",
     "left": "58%",
     "top": "58%",
     "style": {
      "text": "10月8日 条件出现，先减仓",
      "fill": "#ffd54a",
      "fontSize": 19,
      "fontWeight": "normal",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": "58%",
     "top": "64%",
     "style": {
      "text": "利率降了，大盘却不反弹",
      "fill": "#ffd54a",
      "fontSize": 14,
      "fontWeight": "normal",
      "lineHeight": 21
     }
    },
    {
     "type": "rect",
     "left": "22%",
     "top": 626,
     "shape": {
      "width": 340,
      "height": 108,
      "r": 6
     },
     "style": {
      "fill": "#1c2127"
     }
    },
    {
     "type": "rect",
     "left": "22%",
     "top": 636,
     "shape": {
      "width": 3,
      "height": 88
     },
     "style": {
      "fill": "#ffd54a"
     }
    },
    {
     "type": "text",
     "left": "23.3%",
     "top": "79.5%",
     "style": {
      "text": "10月8日上午，他先写下的警报条件",
      "fill": "#9aa0a6",
      "fontSize": 13,
      "fontWeight": "normal",
      "lineHeight": 20
     }
    },
    {
     "type": "text",
     "left": "23.3%",
     "top": "84%",
     "style": {
      "text": "利率降下来以后\n股票要是还涨不动，就要警惕",
      "fill": "#ffd54a",
      "fontSize": 17,
      "fontWeight": "normal",
      "lineHeight": 24
     }
    },
    {
     "type": "rect",
     "left": "48%",
     "top": 626,
     "shape": {
      "width": 360,
      "height": 108,
      "r": 6
     },
     "style": {
      "fill": "#1c2127"
     }
    },
    {
     "type": "rect",
     "left": "48%",
     "top": 636,
     "shape": {
      "width": 3,
      "height": 88
     },
     "style": {
      "fill": "#ffd54a"
     }
    },
    {
     "type": "text",
     "left": "49.3%",
     "top": "79.5%",
     "style": {
      "text": "10月9日他在会员群贴的SOXL小时图",
      "fill": "#9aa0a6",
      "fontSize": 13,
      "fontWeight": "normal",
      "lineHeight": 20
     }
    },
    {
     "type": "text",
     "left": "49.3%",
     "top": "85%",
     "style": {
      "text": "夜盘反弹了一段，开盘后又跌回低点",
      "fill": "#ffd54a",
      "fontSize": 15,
      "fontWeight": "normal",
      "lineHeight": 22
     }
    }
   ],
   "series": [
    {
     "type": "candlestick",
     "data": [
      [
       116,
       116,
       113.5,
       119.1
      ],
      [
       120.6,
       121.6,
       117.6,
       124.3
      ],
      [
       101.2,
       101.2,
       99.8,
       105.2
      ],
      [
       104.3,
       102.1,
       100.9,
       105.7
      ],
      [
       107.1,
       103.7,
       100.9,
       109
      ],
      [
       113.1,
       114.5,
       111.9,
       115.2
      ],
      [
       116.8,
       123.5,
       116.5,
       123.7
      ],
      [
       131.9,
       141.7,
       129.5,
       143.6
      ],
      [
       137.5,
       151.7,
       137.3,
       152.4
      ],
      [
       149.7,
       146.1,
       139.5,
       150.8
      ],
      [
       138.2,
       146.1,
       136.8,
       146.9
      ],
      [
       149,
       151.2,
       147.2,
       153.8
      ],
      [
       148,
       142.1,
       135,
       149.7
      ],
      [
       148.8,
       146.8,
       145.4,
       149.4
      ],
      [
       147.7,
       147.7,
       144.4,
       150.6
      ],
      [
       148.3,
       153.5,
       144.1,
       156.4
      ],
      [
       165.2,
       163.6,
       162.3,
       169.5
      ],
      [
       161.4,
       164.27,
       157.9,
       164.3
      ],
      [
       167,
       164.1,
       163.4,
       169.7
      ],
      [
       153.4,
       158.7,
       151.4,
       159.2
      ],
      [
       150.3,
       142.4,
       136.2,
       155.2
      ],
      [
       148,
       139.6,
       137.6,
       150.9
      ],
      [
       134.3,
       128.3,
       127.1,
       134.4
      ],
      [
       118.2,
       127.4,
       115.7,
       127.7
      ]
     ],
     "itemStyle": {
      "color": "#26a69a",
      "color0": "#ef5350",
      "borderColor": "#26a69a",
      "borderColor0": "#ef5350"
     },
     "markPoint": {
      "data": [
       {
        "coord": [
         "10-08",
         160.5
        ],
        "symbol": "triangle",
        "symbolRotate": 180,
        "symbolSize": 16,
        "itemStyle": {
         "color": "#ef5350"
        }
       },
       {
        "coord": [
         "10-09",
         153.5
        ],
        "symbol": "triangle",
        "symbolRotate": 180,
        "symbolSize": 16,
        "itemStyle": {
         "color": "#ef5350"
        }
       }
      ],
      "label": {
       "show": false
      }
     },
     "markLine": {
      "symbol": "none",
      "silent": true,
      "label": {
       "show": false
      },
      "lineStyle": {
       "type": "dashed",
       "color": "#5f6670"
      },
      "data": [
       [
        {
         "coord": [
          "10-02",
          164.27
         ]
        },
        {
         "coord": [
          "10-06",
          164.27
         ]
        }
       ]
      ]
     }
    }
   ]
  },
  "meta": {
   "title": "",
   "cat": "finance",
   "keywords": [
    "K线",
    "蜡烛图",
    "股价",
    "行情",
    "candlestick",
    "ohlc"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:。",
   "content": [
    "xAxis.data",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[4].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[7].style.text",
    "graphic[8].style.text",
    "graphic[9].style.text",
    "graphic[10].style.text",
    "graphic[11].style.text",
    "graphic[12].style.text",
    "graphic[15].style.text",
    "graphic[16].style.text",
    "graphic[19].style.text",
    "graphic[20].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552167887)",
   "size": [
    1400,
    800
   ]
  }
 },
 "climate-risk-zones": {
  "option": {
   "title": {
    "text": "2026/27 今冬明春中国气候风险分区（国家气候中心研判）",
    "textStyle": {
     "color": "#F1F5F9"
    }
   },
   "tooltip": {
    "trigger": "item"
   },
   "visualMap": {
    "type": "piecewise",
    "orient": "horizontal",
    "left": "center",
    "bottom": 12,
    "itemGap": 14,
    "textStyle": {
     "fontSize": 11,
     "color": "#CBD5E1"
    },
    "pieces": [
     {
      "value": 4,
      "label": "南方冻雨冰冻重点区",
      "color": "#2563EB"
     },
     {
      "value": 3,
      "label": "偏冷与强降雪区",
      "color": "#7C3AED"
     },
     {
      "value": 2,
      "label": "暴雪/静稳/凌汛区",
      "color": "#D97706"
     },
     {
      "value": 1,
      "label": "总体偏暖为主",
      "color": "#334155"
     }
    ]
   },
   "series": [
    {
     "type": "map",
     "map": "CN",
     "name": "今冬明春气候风险",
     "roam": false,
     "top": 56,
     "bottom": 52,
     "label": {
      "show": true,
      "fontSize": 10
     },
     "labelLayout": {
      "hideOverlap": true
     },
     "itemStyle": {
      "areaColor": "#334155",
      "borderColor": "#161E2B",
      "borderWidth": 0.7
     },
     "data": [
      {
       "name": "湖南",
       "value": 4,
       "label": {
        "formatter": "湖南",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "湖北",
       "value": 4,
       "label": {
        "formatter": "湖北",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "江西",
       "value": 4,
       "label": {
        "formatter": "江西",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "贵州",
       "value": 4,
       "label": {
        "formatter": "贵州",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "重庆",
       "value": 4,
       "label": {
        "formatter": "重庆",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "重庆市",
       "value": 4,
       "label": {
        "formatter": "重庆",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "安徽",
       "value": 4,
       "label": {
        "formatter": "安徽",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "浙江",
       "value": 4,
       "label": {
        "formatter": "浙江",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "广西",
       "value": 4,
       "label": {
        "formatter": "广西",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "广东",
       "value": 4,
       "label": {
        "formatter": "广东",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "福建",
       "value": 4,
       "label": {
        "formatter": "福建",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "江苏",
       "value": 4,
       "label": {
        "formatter": "江苏",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "上海",
       "value": 4,
       "label": {
        "formatter": "上海",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "黑龙江",
       "value": 3,
       "label": {
        "formatter": "黑龙江",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "内蒙古",
       "value": 3,
       "label": {
        "formatter": "内蒙古",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "吉林",
       "value": 3,
       "label": {
        "formatter": "吉林",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "北京",
       "value": 2,
       "label": {
        "formatter": "北京",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "天津",
       "value": 2,
       "label": {
        "formatter": "天津",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "河北",
       "value": 2,
       "label": {
        "formatter": "河北",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "山西",
       "value": 2,
       "label": {
        "formatter": "山西",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "山东",
       "value": 2,
       "label": {
        "formatter": "山东",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "河南",
       "value": 2,
       "label": {
        "formatter": "河南",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "陕西",
       "value": 2,
       "label": {
        "formatter": "陕西",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "辽宁",
       "value": 2,
       "label": {
        "formatter": "辽宁",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "宁夏",
       "value": 2,
       "label": {
        "formatter": "宁夏",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "甘肃",
       "value": 2,
       "label": {
        "formatter": "甘肃",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "四川",
       "value": 1,
       "label": {
        "formatter": "四川",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "云南",
       "value": 1,
       "label": {
        "formatter": "云南",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "海南",
       "value": 1,
       "label": {
        "formatter": "海南",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "新疆",
       "value": 1,
       "label": {
        "formatter": "新疆",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "青海",
       "value": 1,
       "label": {
        "formatter": "青海",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "西藏",
       "value": 1,
       "label": {
        "formatter": "西藏",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "香港",
       "value": 1,
       "label": {
        "formatter": "香港",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "澳门",
       "value": 1,
       "label": {
        "formatter": "澳门",
        "color": "#F8FAFC"
       }
      },
      {
       "name": "台湾",
       "value": 1,
       "label": {
        "formatter": "台湾",
        "color": "#F8FAFC"
       }
      }
     ]
    }
   ],
   "backgroundColor": "#161E2B"
  },
  "meta": {
   "title": "2026/27 今冬明春中国气候风险分区（国家气候中心研判）",
   "cat": "other",
   "keywords": [
    "climate-risk-zones"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:2026/27 今冬明春中国气候风险分区（国家气候中心研判）。",
   "content": [
    "title.text",
    "series[0].name",
    "series[0].type",
    "series[0].data[0].name",
    "series[0].data[0].value",
    "series[0].data[1].name",
    "series[0].data[1].value",
    "series[0].data[2].name",
    "series[0].data[2].value",
    "series[0].data[3].name",
    "series[0].data[3].value",
    "series[0].data[4].name",
    "series[0].data[4].value",
    "series[0].data[5].name",
    "series[0].data[5].value",
    "series[0].data[6].name",
    "series[0].data[6].value",
    "series[0].data[7].name",
    "series[0].data[7].value",
    "series[0].data[8].name",
    "series[0].data[8].value",
    "series[0].data[9].name",
    "series[0].data[9].value",
    "series[0].data[10].name",
    "series[0].data[10].value",
    "series[0].data[11].name",
    "series[0].data[11].value",
    "series[0].data[12].name",
    "series[0].data[12].value",
    "series[0].data[13].name",
    "series[0].data[13].value",
    "series[0].data[14].name",
    "series[0].data[14].value",
    "series[0].data[15].name",
    "series[0].data[15].value",
    "series[0].data[16].name",
    "series[0].data[16].value",
    "series[0].data[17].name",
    "series[0].data[17].value",
    "series[0].data[18].name",
    "series[0].data[18].value",
    "series[0].data[19].name",
    "series[0].data[19].value",
    "series[0].data[20].name",
    "series[0].data[20].value",
    "series[0].data[21].name",
    "series[0].data[21].value",
    "series[0].data[22].name",
    "series[0].data[22].value",
    "series[0].data[23].name",
    "series[0].data[23].value",
    "series[0].data[24].name",
    "series[0].data[24].value",
    "series[0].data[25].name",
    "series[0].data[25].value",
    "series[0].data[26].name",
    "series[0].data[26].value",
    "series[0].data[27].name",
    "series[0].data[27].value",
    "series[0].data[28].name",
    "series[0].data[28].value",
    "series[0].data[29].name",
    "series[0].data[29].value",
    "series[0].data[30].name",
    "series[0].data[30].value",
    "series[0].data[31].name",
    "series[0].data[31].value",
    "series[0].data[32].name",
    "series[0].data[32].value",
    "series[0].data[33].name",
    "series[0].data[33].value",
    "series[0].data[34].name",
    "series[0].data[34].value"
   ],
   "source": "x-cmd/gallery#19 (comment 7552094669)",
   "size": [
    720,
    520
   ]
  }
 },
 "combo-bar-line": {
  "option": {
   "animation": false,
   "title": {
    "text": "营收与利润率",
    "subtext": "柱:营收 · 线:利润率",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": 62,
    "right": 64,
    "top": 76,
    "bottom": 66
   },
   "legend": {
    "bottom": 26,
    "left": "center",
    "itemWidth": 14,
    "itemHeight": 9,
    "itemGap": 18
   },
   "tooltip": {
    "trigger": "axis"
   },
   "xAxis": {
    "type": "category",
    "data": [
     "Q1",
     "Q2",
     "Q3",
     "Q4"
    ]
   },
   "yAxis": [
    {
     "type": "value",
     "name": "万元"
    },
    {
     "type": "value",
     "name": "%",
     "position": "right",
     "splitLine": {
      "show": false
     }
    }
   ],
   "series": [
    {
     "name": "营收",
     "type": "bar",
     "barMaxWidth": 38,
     "data": [
      120,
      168,
      145,
      210
     ]
    },
    {
     "name": "利润率",
     "type": "line",
     "yAxisIndex": 1,
     "smooth": true,
     "symbol": "circle",
     "symbolSize": 6,
     "data": [
      12.5,
      14.2,
      13.1,
      16.8
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "柱线双轴",
   "cat": "compare",
   "keywords": [
    "组合图",
    "双轴",
    "柱线",
    "比率",
    "combo",
    "dual axis",
    "bar line"
   ],
   "desc": "柱+线双轴组合图:左轴柱子(绝对量)、右轴折线(比率/增速)。适合量与率一起看。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis[0].name",
    "yAxis[1].name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "graphic[0].style.text"
   ]
  }
 },
 "diagram-price-attribution": {
  "option": {
   "backgroundColor": "#0C0F14",
   "animation": false,
   "graphic": [
    {
     "type": "rect",
     "shape": {
      "x": 0,
      "y": 0,
      "width": 750,
      "height": 560
     },
     "style": {
      "fill": {
       "type": "linear",
       "x": 0,
       "y": 0,
       "x2": 0,
       "y2": 1,
       "colorStops": [
        {
         "offset": 0,
         "color": "#151A23"
        },
        {
         "offset": 1,
         "color": "#0C0F14"
        }
       ]
      }
     },
     "z": 0
    },
    {
     "type": "text",
     "style": {
      "text": "每百万付费 Token 综合均价的下降归因",
      "fill": "#E9EDF4",
      "fontSize": 30,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 40,
      "y": 48,
      "align": "left",
      "verticalAlign": "middle",
      "fontWeight": 600
     },
     "z": 60
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        40,
        78
       ],
       [
        710,
        78
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1
     },
     "z": 2
    },
    {
     "type": "rect",
     "shape": {
      "x": 28,
      "y": 100,
      "width": 694,
      "height": 376,
      "r": 12
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1,
      "stroke": "#262E3A",
      "lineWidth": 1
     },
     "z": 1
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        40,
        140
       ],
       [
        710,
        140
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 1
    },
    {
     "type": "rect",
     "shape": {
      "x": 56.85714285714286,
      "y": 140,
      "width": 62,
      "height": 290,
      "r": 3
     },
     "style": {
      "fill": "#C9804F",
      "opacity": 1
     },
     "z": 5
    },
    {
     "type": "text",
     "style": {
      "text": "$0.88",
      "fill": "#C9804F",
      "fontSize": 24,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 87.85714285714286,
      "y": 126,
      "align": "center",
      "verticalAlign": "middle",
      "fontWeight": 600
     },
     "z": 8
    },
    {
     "type": "rect",
     "shape": {
      "x": 152.57142857142856,
      "y": 140,
      "width": 62,
      "height": 80.47499999999997,
      "r": 3
     },
     "style": {
      "fill": "#9FCDC1",
      "opacity": 1
     },
     "z": 5
    },
    {
     "type": "text",
     "style": {
      "text": "−33%",
      "fill": "#9FCDC1",
      "fontSize": 32,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 183.57142857142856,
      "y": 120,
      "align": "center",
      "verticalAlign": "middle",
      "fontWeight": 700
     },
     "z": 8
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        118.85714285714286,
        140
       ],
       [
        152.57142857142856,
        140
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        214.57142857142856,
        220.47499999999997
       ],
       [
        248.28571428571428,
        220.47499999999997
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "rect",
     "shape": {
      "x": 248.28571428571428,
      "y": 220.47499999999997,
      "width": 62,
      "height": 68.28181818181821,
      "r": 3
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "z": 5
    },
    {
     "type": "text",
     "style": {
      "text": "−28%",
      "fill": "#E9EDF4",
      "fontSize": 22,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 279.2857142857143,
      "y": 206.47499999999997,
      "align": "center",
      "verticalAlign": "middle",
      "fontWeight": 600
     },
     "z": 8
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        214.57142857142856,
        220.47499999999997
       ],
       [
        248.28571428571428,
        220.47499999999997
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        310.2857142857143,
        288.7568181818182
       ],
       [
        344,
        288.7568181818182
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "rect",
     "shape": {
      "x": 344,
      "y": 288.7568181818182,
      "width": 62,
      "height": 39.0181818181818,
      "r": 3
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "z": 5
    },
    {
     "type": "text",
     "style": {
      "text": "−16%",
      "fill": "#E9EDF4",
      "fontSize": 22,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 375,
      "y": 274.7568181818182,
      "align": "center",
      "verticalAlign": "middle",
      "fontWeight": 600
     },
     "z": 8
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        310.2857142857143,
        288.7568181818182
       ],
       [
        344,
        288.7568181818182
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        406,
        327.775
       ],
       [
        439.71428571428567,
        327.775
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "rect",
     "shape": {
      "x": 439.71428571428567,
      "y": 327.775,
      "width": 62,
      "height": 7.315909090909145,
      "r": 3
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "z": 5
    },
    {
     "type": "text",
     "style": {
      "text": "−3%",
      "fill": "#E9EDF4",
      "fontSize": 22,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 470.71428571428567,
      "y": 313.775,
      "align": "center",
      "verticalAlign": "middle",
      "fontWeight": 600
     },
     "z": 8
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        406,
        327.775
       ],
       [
        439.71428571428567,
        327.775
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        501.71428571428567,
        335.0909090909091
       ],
       [
        535.4285714285714,
        335.0909090909091
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "rect",
     "shape": {
      "x": 535.4285714285714,
      "y": 335.0909090909091,
      "width": 62,
      "height": 48.77272727272725,
      "r": 3
     },
     "style": {
      "fill": "#59636F",
      "opacity": 1
     },
     "z": 5
    },
    {
     "type": "text",
     "style": {
      "text": "−20%",
      "fill": "#E9EDF4",
      "fontSize": 22,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 566.4285714285714,
      "y": 321.0909090909091,
      "align": "center",
      "verticalAlign": "middle",
      "fontWeight": 600
     },
     "z": 8
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        501.71428571428567,
        335.0909090909091
       ],
       [
        535.4285714285714,
        335.0909090909091
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        597.4285714285714,
        383.8636363636364
       ],
       [
        631.1428571428571,
        383.8636363636364
       ]
      ]
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1,
      "lineDash": [
       4,
       4
      ]
     },
     "z": 3
    },
    {
     "type": "rect",
     "shape": {
      "x": 631.1428571428571,
      "y": 383.8636363636364,
      "width": 62,
      "height": 46.136363636363626,
      "r": 3
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "z": 5
    },
    {
     "type": "text",
     "style": {
      "text": "$0.14",
      "fill": "#7CB5A8",
      "fontSize": 24,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 662.1428571428571,
      "y": 369.8636363636364,
      "align": "center",
      "verticalAlign": "middle",
      "fontWeight": 600
     },
     "z": 8
    },
    {
     "type": "text",
     "style": {
      "text": "1 月均价",
      "fill": "#8E99A8",
      "fontSize": 18,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 87.85714285714286,
      "y": 456,
      "align": "center",
      "verticalAlign": "middle"
     },
     "z": 6
    },
    {
     "type": "text",
     "style": {
      "text": "缓存命中",
      "fill": "#8E99A8",
      "fontSize": 18,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 183.57142857142856,
      "y": 456,
      "align": "center",
      "verticalAlign": "middle"
     },
     "z": 6
    },
    {
     "type": "text",
     "style": {
      "text": "开放权重",
      "fill": "#8E99A8",
      "fontSize": 18,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 279.2857142857143,
      "y": 456,
      "align": "center",
      "verticalAlign": "middle"
     },
     "z": 6
    },
    {
     "type": "text",
     "style": {
      "text": "输入密集",
      "fill": "#8E99A8",
      "fontSize": 18,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 375,
      "y": 456,
      "align": "center",
      "verticalAlign": "middle"
     },
     "z": 6
    },
    {
     "type": "text",
     "style": {
      "text": "新模型降价",
      "fill": "#8E99A8",
      "fontSize": 18,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 470.71428571428567,
      "y": 456,
      "align": "center",
      "verticalAlign": "middle"
     },
     "z": 6
    },
    {
     "type": "text",
     "style": {
      "text": "其他结构项",
      "fill": "#8E99A8",
      "fontSize": 18,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 566.4285714285714,
      "y": 456,
      "align": "center",
      "verticalAlign": "middle"
     },
     "z": 6
    },
    {
     "type": "text",
     "style": {
      "text": "11 月均价",
      "fill": "#8E99A8",
      "fontSize": 18,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 662.1428571428571,
      "y": 456,
      "align": "center",
      "verticalAlign": "middle"
     },
     "z": 6
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        614,
        142
       ],
       [
        614,
        381.8636363636364
       ]
      ]
     },
     "style": {
      "stroke": "#59636F",
      "lineWidth": 1.2,
      "lineDash": [
       5,
       4
      ]
     },
     "z": 4
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        608,
        142
       ],
       [
        620,
        142
       ]
      ]
     },
     "style": {
      "stroke": "#59636F",
      "lineWidth": 1.2
     },
     "z": 4
    },
    {
     "type": "polyline",
     "shape": {
      "points": [
       [
        608,
        381.8636363636364
       ],
       [
        620,
        381.8636363636364
       ]
      ]
     },
     "style": {
      "stroke": "#59636F",
      "lineWidth": 1.2
     },
     "z": 4
    },
    {
     "type": "text",
     "style": {
      "text": "−84%",
      "fill": "#9FCDC1",
      "fontSize": 34,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 628,
      "y": 261.9318181818182,
      "align": "left",
      "verticalAlign": "middle",
      "fontWeight": 600
     },
     "z": 8
    },
    {
     "type": "text",
     "style": {
      "text": "每百万付费 Token 综合均价，2026 年 1 月初至 11 月下旬",
      "fill": "#8E99A8",
      "fontSize": 15,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "x": 40,
      "y": 516,
      "align": "left",
      "verticalAlign": "middle"
     },
     "z": 8
    }
   ]
  },
  "meta": {
   "title": "",
   "cat": "other",
   "keywords": [
    "diagram-price-attribution"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:。",
   "content": [
    "graphic[1].style.text",
    "graphic[6].style.text",
    "graphic[8].style.text",
    "graphic[12].style.text",
    "graphic[16].style.text",
    "graphic[20].style.text",
    "graphic[24].style.text",
    "graphic[28].style.text",
    "graphic[29].style.text",
    "graphic[30].style.text",
    "graphic[31].style.text",
    "graphic[32].style.text",
    "graphic[33].style.text",
    "graphic[34].style.text",
    "graphic[35].style.text",
    "graphic[39].style.text",
    "graphic[40].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552010585)",
   "portraitNote": "竖版另画一稿(另画一稿 ⇒ 排版整个换掉 ✓):diagram-price-attribution.portrait.echart.json ✓"
  }
 },
 "funnel-convert": {
  "option": {
   "animation": false,
   "title": {
    "text": "转化漏斗",
    "subtext": "从访问到付费",
    "left": 16,
    "top": 12
   },
   "tooltip": {
    "trigger": "item"
   },
   "series": [
    {
     "name": "人数",
     "type": "funnel",
     "left": "8%",
     "top": 20,
     "bottom": 20,
     "width": "84%",
     "minSize": "16%",
     "gap": 3,
     "sort": "descending",
     "label": {
      "show": true,
      "position": "inside"
     },
     "data": [
      {
       "name": "访问",
       "value": 5200
      },
      {
       "name": "注册",
       "value": 1800
      },
      {
       "name": "激活",
       "value": 760
      },
      {
       "name": "付费",
       "value": 240
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "转化漏斗",
   "cat": "flow",
   "keywords": [
    "漏斗",
    "转化",
    "转化率",
    "funnel",
    "conversion",
    "funnel chart"
   ],
   "desc": "漏斗图:逐级收窄的转化。适合注册/激活/付费这类流程的流失。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ]
  }
 },
 "gauge-kpi": {
  "option": {
   "animation": false,
   "title": {
    "text": "通过率",
    "subtext": "最近一次评测",
    "left": 16,
    "top": 12
   },
   "tooltip": {
    "show": false
   },
   "series": [
    {
     "name": "通过率",
     "type": "gauge",
     "radius": "62%",
     "center": [
      "50%",
      "56%"
     ],
     "startAngle": 210,
     "endAngle": -30,
     "min": 0,
     "max": 100,
     "progress": {
      "show": true,
      "width": 16
     },
     "axisLine": {
      "lineStyle": {
       "width": 16
      }
     },
     "axisTick": {
      "show": false
     },
     "splitLine": {
      "length": 12,
      "lineStyle": {
       "width": 1
      }
     },
     "axisLabel": {
      "distance": 20,
      "fontSize": 11
     },
     "pointer": {
      "show": false
     },
     "detail": {
      "valueAnimation": false,
      "formatter": "{value}%",
      "fontSize": 28
     },
     "data": [
      {
       "value": 87,
       "name": "通过率"
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "单值仪表",
   "cat": "kpi",
   "keywords": [
    "仪表盘",
    "仪表",
    "进度",
    "达成率",
    "kpi",
    "gauge",
    "progress"
   ],
   "desc": "单值仪表盘:一个百分比(达成率、覆盖率)。一个数占满一张图的时候用它。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ]
  }
 },
 "heatmap-agent-rank": {
  "option": {
   "backgroundColor": "#0b0d12",
   "textStyle": {
    "color": "#e6edf3"
   },
   "title": {
    "text": "没有全能选手：22 个 Agent 在 5 个模型上的通过率排名（1 = 最佳）",
    "subtext": "FrontierHarness v1.1 · 越绿排名越高，越红越靠后 · Codex CLI 稳定在 3–4 名，Claude Code 从第 2 名漂到第 17 名",
    "left": 16,
    "top": 10,
    "textStyle": {
     "color": "#e6edf3",
     "fontSize": 18
    },
    "subtextStyle": {
     "color": "#8b949e",
     "fontSize": 12
    }
   },
   "grid": {
    "left": 150,
    "right": 20,
    "top": 90,
    "bottom": 80
   },
   "tooltip": {
    "show": false
   },
   "visualMap": {
    "min": 1,
    "max": 22,
    "calculable": false,
    "orient": "horizontal",
    "right": 16,
    "top": 14,
    "itemWidth": 14,
    "itemHeight": 120,
    "textStyle": {
     "color": "#8b949e"
    },
    "inRange": {
     "color": [
      "#3fb950",
      "#d29922",
      "#f85149"
     ]
    }
   },
   "xAxis": {
    "type": "category",
    "data": [
     "GLM-5.3",
     "GLM-5.3-Flash",
     "DeepSeek-V4.1-Flash",
     "Muse Spark Open",
     "Kimi-K3"
    ],
    "position": "top",
    "axisLabel": {
     "color": "#e6edf3",
     "interval": 0,
     "fontSize": 12
    },
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "splitArea": {
     "show": false
    }
   },
   "yAxis": {
    "type": "category",
    "inverse": true,
    "data": [
     "ZCode",
     "Codex CLI",
     "KimiCode",
     "Grok Build",
     "Hermes Agent",
     "Alma",
     "Claude Code",
     "mini-SWE-agent",
     "Cline CLI",
     "Pi",
     "Maka",
     "OpenCode 1.19.4",
     "DeepSeek Harness: Minimal",
     "OpenCode 2.2.7",
     "Oh My Pi",
     "GitHub Copilot CLI",
     "MiniMax Code",
     "DeepSeek Harness: Creator",
     "DeepSeek Harness: Code",
     "Antigravity CLI",
     "DeepSeek Harness: Standard",
     "Exo"
    ],
    "axisLabel": {
     "color": "#e6edf3",
     "fontSize": 12
    },
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "splitArea": {
     "show": false
    }
   },
   "series": [
    {
     "type": "heatmap",
     "data": [
      [
       0,
       0,
       1
      ],
      [
       1,
       0,
       2
      ],
      [
       2,
       0,
       1
      ],
      [
       3,
       0,
       3
      ],
      [
       4,
       0,
       2
      ],
      [
       0,
       1,
       3
      ],
      [
       1,
       1,
       4
      ],
      [
       2,
       1,
       3
      ],
      [
       3,
       1,
       3
      ],
      [
       4,
       1,
       4
      ],
      [
       0,
       2,
       2
      ],
      [
       1,
       2,
       3
      ],
      [
       2,
       2,
       4
      ],
      [
       3,
       2,
       6
      ],
      [
       4,
       2,
       14
      ],
      [
       0,
       3,
       5
      ],
      [
       1,
       3,
       14
      ],
      [
       2,
       3,
       5
      ],
      [
       3,
       3,
       1
      ],
      [
       4,
       3,
       6
      ],
      [
       0,
       4,
       3
      ],
      [
       1,
       4,
       1
      ],
      [
       2,
       4,
       12
      ],
      [
       3,
       4,
       3
      ],
      [
       4,
       4,
       10
      ],
      [
       0,
       5,
       5
      ],
      [
       1,
       5,
       5
      ],
      [
       2,
       5,
       12
      ],
      [
       3,
       5,
       6
      ],
      [
       4,
       5,
       2
      ],
      [
       0,
       6,
       11
      ],
      [
       1,
       6,
       9
      ],
      [
       2,
       6,
       2
      ],
      [
       3,
       6,
       17
      ],
      [
       4,
       6,
       6
      ],
      [
       0,
       7,
       13
      ],
      [
       1,
       7,
       12
      ],
      [
       2,
       7,
       6
      ],
      [
       3,
       7,
       16
      ],
      [
       4,
       7,
       1
      ],
      [
       0,
       8,
       17
      ],
      [
       1,
       8,
       10
      ],
      [
       2,
       8,
       11
      ],
      [
       3,
       8,
       11
      ],
      [
       4,
       8,
       10
      ],
      [
       0,
       9,
       5
      ],
      [
       1,
       9,
       7
      ],
      [
       2,
       9,
       15
      ],
      [
       3,
       9,
       20
      ],
      [
       4,
       9,
       10
      ],
      [
       0,
       10,
       5
      ],
      [
       1,
       10,
       12
      ],
      [
       2,
       10,
       17
      ],
      [
       3,
       10,
       13
      ],
      [
       4,
       10,
       8
      ],
      [
       0,
       11,
       13
      ],
      [
       1,
       11,
       10
      ],
      [
       2,
       11,
       15
      ],
      [
       3,
       11,
       13
      ],
      [
       4,
       11,
       9
      ],
      [
       0,
       12,
       9
      ],
      [
       1,
       12,
       15
      ],
      [
       2,
       12,
       10
      ],
      [
       3,
       12,
       15
      ],
      [
       4,
       12,
       15
      ],
      [
       0,
       13,
       19
      ],
      [
       1,
       13,
       20
      ],
      [
       2,
       13,
       8
      ],
      [
       3,
       13,
       6
      ],
      [
       4,
       13,
       10
      ],
      [
       0,
       14,
       11
      ],
      [
       1,
       14,
       7
      ],
      [
       2,
       14,
       21
      ],
      [
       3,
       14,
       2
      ],
      [
       4,
       14,
       17
      ],
      [
       0,
       15,
       10
      ],
      [
       1,
       15,
       5
      ],
      [
       2,
       15,
       20
      ],
      [
       3,
       15,
       12
      ],
      [
       4,
       15,
       16
      ],
      [
       0,
       16,
       20
      ],
      [
       1,
       16,
       15
      ],
      [
       2,
       16,
       18
      ],
      [
       3,
       16,
       9
      ],
      [
       4,
       16,
       5
      ],
      [
       0,
       17,
       18
      ],
      [
       1,
       17,
       20
      ],
      [
       2,
       17,
       6
      ],
      [
       3,
       17,
       19
      ],
      [
       4,
       17,
       17
      ],
      [
       0,
       18,
       22
      ],
      [
       1,
       18,
       18
      ],
      [
       2,
       18,
       8
      ],
      [
       3,
       18,
       17
      ],
      [
       4,
       18,
       20
      ],
      [
       0,
       19,
       16
      ],
      [
       1,
       19,
       15
      ],
      [
       2,
       19,
       19
      ],
      [
       3,
       19,
       21
      ],
      [
       4,
       19,
       19
      ],
      [
       0,
       20,
       13
      ],
      [
       1,
       20,
       18
      ],
      [
       2,
       20,
       14
      ],
      [
       3,
       20,
       22
      ],
      [
       4,
       20,
       21
      ],
      [
       0,
       21,
       21
      ],
      [
       1,
       21,
       22
      ],
      [
       2,
       21,
       22
      ],
      [
       3,
       21,
       10
      ],
      [
       4,
       21,
       22
      ]
     ],
     "itemStyle": {
      "borderColor": "#0b0d12",
      "borderWidth": 2,
      "borderRadius": 3
     },
     "emphasis": {
      "disabled": true
     },
     "label": {
      "show": true,
      "color": "#0b0d12",
      "fontSize": 11,
      "fontWeight": "bold"
     }
    }
   ]
  },
  "meta": {
   "title": "没有全能选手：22 个 Agent 在 5 个模型上的通过率排名（1 = 最佳）",
   "cat": "relation",
   "keywords": [
    "agent",
    "排名",
    "通过率",
    "rank",
    "heatmap"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:没有全能选手：22 个 Agent 在 5 个模型上的通过率排名（1 = 最佳）。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.data",
    "series[0].type",
    "series[0].data"
   ],
   "source": "x-cmd/gallery#19 (comment 7552391381)",
   "size": [
    960,
    720
   ]
  }
 },
 "heatmap-chess-endgame": {
  "option": {
   "backgroundColor": "#f6efe2",
   "title": {
    "text": "国际象棋残局 · 白先",
    "subtext": "示意局面（卢塞纳类型）",
    "left": "center",
    "top": 10,
    "textStyle": {
     "color": "#3a2a18",
     "fontSize": 22,
     "fontWeight": 700
    },
    "subtextStyle": {
     "color": "#8a6a45",
     "fontSize": 13
    }
   },
   "grid": {
    "left": 50,
    "right": 20,
    "top": 80,
    "bottom": 40
   },
   "xAxis": {
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "show": false
    },
    "axisLabel": {
     "color": "#8a6a45",
     "fontSize": 15,
     "fontWeight": 600
    },
    "type": "category",
    "data": [
     "a",
     "b",
     "c",
     "d",
     "e",
     "f",
     "g",
     "h"
    ],
    "position": "bottom"
   },
   "yAxis": {
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "show": false
    },
    "axisLabel": {
     "color": "#8a6a45",
     "fontSize": 15,
     "fontWeight": 600
    },
    "type": "category",
    "data": [
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8"
    ]
   },
   "visualMap": {
    "type": "piecewise",
    "show": false,
    "dimension": 2,
    "pieces": [
     {
      "value": 1,
      "color": "#7b5a3a"
     },
     {
      "value": 0,
      "color": "#ecd9b0"
     }
    ],
    "seriesIndex": 0
   },
   "series": [
    {
     "type": "heatmap",
     "silent": true,
     "data": [
      [
       0,
       0,
       1
      ],
      [
       1,
       0,
       0
      ],
      [
       2,
       0,
       1
      ],
      [
       3,
       0,
       0
      ],
      [
       4,
       0,
       1
      ],
      [
       5,
       0,
       0
      ],
      [
       6,
       0,
       1
      ],
      [
       7,
       0,
       0
      ],
      [
       0,
       1,
       0
      ],
      [
       1,
       1,
       1
      ],
      [
       2,
       1,
       0
      ],
      [
       3,
       1,
       1
      ],
      [
       4,
       1,
       0
      ],
      [
       5,
       1,
       1
      ],
      [
       6,
       1,
       0
      ],
      [
       7,
       1,
       1
      ],
      [
       0,
       2,
       1
      ],
      [
       1,
       2,
       0
      ],
      [
       2,
       2,
       1
      ],
      [
       3,
       2,
       0
      ],
      [
       4,
       2,
       1
      ],
      [
       5,
       2,
       0
      ],
      [
       6,
       2,
       1
      ],
      [
       7,
       2,
       0
      ],
      [
       0,
       3,
       0
      ],
      [
       1,
       3,
       1
      ],
      [
       2,
       3,
       0
      ],
      [
       3,
       3,
       1
      ],
      [
       4,
       3,
       0
      ],
      [
       5,
       3,
       1
      ],
      [
       6,
       3,
       0
      ],
      [
       7,
       3,
       1
      ],
      [
       0,
       4,
       1
      ],
      [
       1,
       4,
       0
      ],
      [
       2,
       4,
       1
      ],
      [
       3,
       4,
       0
      ],
      [
       4,
       4,
       1
      ],
      [
       5,
       4,
       0
      ],
      [
       6,
       4,
       1
      ],
      [
       7,
       4,
       0
      ],
      [
       0,
       5,
       0
      ],
      [
       1,
       5,
       1
      ],
      [
       2,
       5,
       0
      ],
      [
       3,
       5,
       1
      ],
      [
       4,
       5,
       0
      ],
      [
       5,
       5,
       1
      ],
      [
       6,
       5,
       0
      ],
      [
       7,
       5,
       1
      ],
      [
       0,
       6,
       1
      ],
      [
       1,
       6,
       0
      ],
      [
       2,
       6,
       1
      ],
      [
       3,
       6,
       0
      ],
      [
       4,
       6,
       1
      ],
      [
       5,
       6,
       0
      ],
      [
       6,
       6,
       1
      ],
      [
       7,
       6,
       0
      ],
      [
       0,
       7,
       0
      ],
      [
       1,
       7,
       1
      ],
      [
       2,
       7,
       0
      ],
      [
       3,
       7,
       1
      ],
      [
       4,
       7,
       0
      ],
      [
       5,
       7,
       1
      ],
      [
       6,
       7,
       0
      ],
      [
       7,
       7,
       1
      ]
     ],
     "itemStyle": {
      "borderWidth": 0
     },
     "z": 1
    },
    {
     "type": "scatter",
     "silent": true,
     "symbolSize": 1,
     "data": [],
     "z": 2
    },
    {
     "type": "scatter",
     "silent": true,
     "symbolSize": 1,
     "z": 3,
     "data": [
      [
       3,
       7,
       "♚︎"
      ],
      [
       3,
       6,
       "♟︎"
      ],
      [
       4,
       0,
       "♜︎"
      ]
     ],
     "label": {
      "show": true,
      "position": "inside",
      "formatter": "{@[2]}",
      "fontSize": 54,
      "fontFamily": "Noto Sans Symbols 2,DejaVu Sans,Segoe UI Symbol,Apple Symbols,serif",
      "color": "#ffffff",
      "textBorderColor": "#1b1b1b",
      "textBorderWidth": 3,
      "textShadowColor": "rgba(0,0,0,0.35)",
      "textShadowBlur": 4,
      "textShadowOffsetY": 2
     }
    },
    {
     "type": "scatter",
     "silent": true,
     "symbolSize": 1,
     "z": 3,
     "data": [
      [
       5,
       6,
       "♚︎"
      ],
      [
       2,
       1,
       "♜︎"
      ]
     ],
     "label": {
      "show": true,
      "position": "inside",
      "formatter": "{@[2]}",
      "fontSize": 54,
      "fontFamily": "Noto Sans Symbols 2,DejaVu Sans,Segoe UI Symbol,Apple Symbols,serif",
      "color": "#1b1b1b",
      "textBorderColor": "#f1e8d6",
      "textBorderWidth": 2,
      "textShadowColor": "rgba(0,0,0,0.35)",
      "textShadowBlur": 4,
      "textShadowOffsetY": 2
     }
    }
   ]
  },
  "meta": {
   "title": "国际象棋残局 · 白先",
   "cat": "relation",
   "keywords": [
    "残局",
    "棋盘",
    "chess",
    "heatmap"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:国际象棋残局 · 白先。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.data",
    "series[0].type",
    "series[0].data",
    "series[1].type",
    "series[1].data",
    "series[2].type",
    "series[2].data",
    "series[3].type",
    "series[3].data"
   ],
   "source": "x-cmd/gallery#19 (comment 7552189065)"
  }
 },
 "heatmap-city-breath": {
  "option": {
   "backgroundColor": "#FAF8F5",
   "title": {
    "text": "上海 24×7 呼吸热力图",
    "subtext": "2026.10.19–11.15 · 逐小时 NO₂ 周均值（μg/m³）",
    "left": "center",
    "top": 10,
    "textStyle": {
     "color": "#1F2421",
     "fontSize": 18,
     "fontWeight": 600
    },
    "subtextStyle": {
     "color": "#646D68",
     "fontSize": 12
    }
   },
   "grid": {
    "left": 70,
    "right": 120,
    "top": 92,
    "bottom": 64
   },
   "textStyle": {
    "color": "#1F2421",
    "fontFamily": "ui-sans-serif,-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei','Hiragino Sans','Yu Gothic','Meiryo','Noto Sans JP','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif"
   },
   "graphic": [
    {
     "type": "text",
     "left": 24,
     "top": 514,
     "style": {
      "text": "数据源：Open-Meteo Air Quality (CAMS) · 本地时间",
      "fill": "#8C857B",
      "fontSize": 11
     }
    }
   ],
   "xAxis": {
    "type": "category",
    "data": [
     "0时",
     "1时",
     "2时",
     "3时",
     "4时",
     "5时",
     "6时",
     "7时",
     "8时",
     "9时",
     "10时",
     "11时",
     "12时",
     "13时",
     "14时",
     "15时",
     "16时",
     "17时",
     "18时",
     "19时",
     "20时",
     "21时",
     "22时",
     "23时"
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#8C857B"
     }
    },
    "axisTick": {
     "show": false,
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "axisLabel": {
     "color": "#646D68",
     "interval": 1
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "yAxis": {
    "type": "category",
    "data": [
     "周一",
     "周二",
     "周三",
     "周四",
     "周五",
     "周六",
     "周日"
    ],
    "inverse": true,
    "axisLine": {
     "lineStyle": {
      "color": "#8C857B"
     }
    },
    "axisTick": {
     "show": false,
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "axisLabel": {
     "color": "#646D68"
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "visualMap": {
    "min": 15,
    "max": 90,
    "orient": "vertical",
    "right": 16,
    "top": "center",
    "text": [
     "高峰 86.0",
     "低谷 23.9"
    ],
    "textStyle": {
     "color": "#646D68",
     "fontSize": 11
    },
    "inRange": {
     "color": [
      "#F3EFEA",
      "#8FC1B5",
      "#E8A86B",
      "#C85228"
     ]
    },
    "itemHeight": 220
   },
   "series": [
    {
     "type": "heatmap",
     "data": [
      [
       0,
       0,
       53
      ],
      [
       1,
       0,
       51.4
      ],
      [
       2,
       0,
       50
      ],
      [
       3,
       0,
       49.2
      ],
      [
       4,
       0,
       48.6
      ],
      [
       5,
       0,
       47.9
      ],
      [
       6,
       0,
       47.1
      ],
      [
       7,
       0,
       46.3
      ],
      [
       8,
       0,
       38.4
      ],
      [
       9,
       0,
       36.2
      ],
      [
       10,
       0,
       33.3
      ],
      [
       11,
       0,
       31.5
      ],
      [
       12,
       0,
       30.9
      ],
      [
       13,
       0,
       31.4
      ],
      [
       14,
       0,
       35
      ],
      [
       15,
       0,
       44.1
      ],
      [
       16,
       0,
       56.3
      ],
      [
       17,
       0,
       66
      ],
      [
       18,
       0,
       70.9
      ],
      [
       19,
       0,
       73.4
      ],
      [
       20,
       0,
       68.2
      ],
      [
       21,
       0,
       67.6
      ],
      [
       22,
       0,
       66.7
      ],
      [
       23,
       0,
       65.5
      ],
      [
       0,
       1,
       63.6
      ],
      [
       1,
       1,
       61.5
      ],
      [
       2,
       1,
       60
      ],
      [
       3,
       1,
       59.8
      ],
      [
       4,
       1,
       60.2
      ],
      [
       5,
       1,
       60.3
      ],
      [
       6,
       1,
       59.9
      ],
      [
       7,
       1,
       59.2
      ],
      [
       8,
       1,
       49.1
      ],
      [
       9,
       1,
       45.6
      ],
      [
       10,
       1,
       40.7
      ],
      [
       11,
       1,
       37.4
      ],
      [
       12,
       1,
       35.3
      ],
      [
       13,
       1,
       34.8
      ],
      [
       14,
       1,
       38.9
      ],
      [
       15,
       1,
       51.7
      ],
      [
       16,
       1,
       69.2
      ],
      [
       17,
       1,
       81.9
      ],
      [
       18,
       1,
       86
      ],
      [
       19,
       1,
       85.3
      ],
      [
       20,
       1,
       72.5
      ],
      [
       21,
       1,
       68.6
      ],
      [
       22,
       1,
       63.2
      ],
      [
       23,
       1,
       58.5
      ],
      [
       0,
       2,
       55
      ],
      [
       1,
       2,
       52.2
      ],
      [
       2,
       2,
       50.1
      ],
      [
       3,
       2,
       48.7
      ],
      [
       4,
       2,
       48.1
      ],
      [
       5,
       2,
       48.4
      ],
      [
       6,
       2,
       51.1
      ],
      [
       7,
       2,
       54.8
      ],
      [
       8,
       2,
       52.1
      ],
      [
       9,
       2,
       46.9
      ],
      [
       10,
       2,
       39.8
      ],
      [
       11,
       2,
       35
      ],
      [
       12,
       2,
       33.3
      ],
      [
       13,
       2,
       33.9
      ],
      [
       14,
       2,
       38.1
      ],
      [
       15,
       2,
       48.6
      ],
      [
       16,
       2,
       62.8
      ],
      [
       17,
       2,
       73.5
      ],
      [
       18,
       2,
       77.8
      ],
      [
       19,
       2,
       78.8
      ],
      [
       20,
       2,
       75.2
      ],
      [
       21,
       2,
       75.9
      ],
      [
       22,
       2,
       76.5
      ],
      [
       23,
       2,
       75.5
      ],
      [
       0,
       3,
       71.2
      ],
      [
       1,
       3,
       65.2
      ],
      [
       2,
       3,
       60.1
      ],
      [
       3,
       3,
       57
      ],
      [
       4,
       3,
       54.8
      ],
      [
       5,
       3,
       53.2
      ],
      [
       6,
       3,
       52.9
      ],
      [
       7,
       3,
       53.2
      ],
      [
       8,
       3,
       49.1
      ],
      [
       9,
       3,
       46.9
      ],
      [
       10,
       3,
       44
      ],
      [
       11,
       3,
       42.3
      ],
      [
       12,
       3,
       42.2
      ],
      [
       13,
       3,
       43.4
      ],
      [
       14,
       3,
       47.2
      ],
      [
       15,
       3,
       55.7
      ],
      [
       16,
       3,
       66.7
      ],
      [
       17,
       3,
       74.6
      ],
      [
       18,
       3,
       76.9
      ],
      [
       19,
       3,
       76.1
      ],
      [
       20,
       3,
       69.6
      ],
      [
       21,
       3,
       68.2
      ],
      [
       22,
       3,
       66.1
      ],
      [
       23,
       3,
       64.2
      ],
      [
       0,
       4,
       62.4
      ],
      [
       1,
       4,
       60.6
      ],
      [
       2,
       4,
       59.4
      ],
      [
       3,
       4,
       58.9
      ],
      [
       4,
       4,
       58.9
      ],
      [
       5,
       4,
       59.2
      ],
      [
       6,
       4,
       60.3
      ],
      [
       7,
       4,
       61.6
      ],
      [
       8,
       4,
       58.2
      ],
      [
       9,
       4,
       53.8
      ],
      [
       10,
       4,
       48
      ],
      [
       11,
       4,
       44.7
      ],
      [
       12,
       4,
       45.9
      ],
      [
       13,
       4,
       49.8
      ],
      [
       14,
       4,
       55.3
      ],
      [
       15,
       4,
       63.7
      ],
      [
       16,
       4,
       73.6
      ],
      [
       17,
       4,
       79.3
      ],
      [
       18,
       4,
       77.5
      ],
      [
       19,
       4,
       71.6
      ],
      [
       20,
       4,
       64.8
      ],
      [
       21,
       4,
       62.4
      ],
      [
       22,
       4,
       59.1
      ],
      [
       23,
       4,
       55.9
      ],
      [
       0,
       5,
       53
      ],
      [
       1,
       5,
       50.1
      ],
      [
       2,
       5,
       48.2
      ],
      [
       3,
       5,
       47.5
      ],
      [
       4,
       5,
       47.6
      ],
      [
       5,
       5,
       48.7
      ],
      [
       6,
       5,
       51.8
      ],
      [
       7,
       5,
       55.9
      ],
      [
       8,
       5,
       58.8
      ],
      [
       9,
       5,
       54
      ],
      [
       10,
       5,
       47.5
      ],
      [
       11,
       5,
       42.4
      ],
      [
       12,
       5,
       39.1
      ],
      [
       13,
       5,
       37.2
      ],
      [
       14,
       5,
       38.5
      ],
      [
       15,
       5,
       45.8
      ],
      [
       16,
       5,
       56.2
      ],
      [
       17,
       5,
       63.1
      ],
      [
       18,
       5,
       63.5
      ],
      [
       19,
       5,
       60.2
      ],
      [
       20,
       5,
       47.3
      ],
      [
       21,
       5,
       43.2
      ],
      [
       22,
       5,
       37.4
      ],
      [
       23,
       5,
       32.4
      ],
      [
       0,
       6,
       28.9
      ],
      [
       1,
       6,
       26.1
      ],
      [
       2,
       6,
       24.4
      ],
      [
       3,
       6,
       23.9
      ],
      [
       4,
       6,
       24.6
      ],
      [
       5,
       6,
       27.2
      ],
      [
       6,
       6,
       34
      ],
      [
       7,
       6,
       42.8
      ],
      [
       8,
       6,
       42
      ],
      [
       9,
       6,
       37
      ],
      [
       10,
       6,
       30.1
      ],
      [
       11,
       6,
       25.7
      ],
      [
       12,
       6,
       25.3
      ],
      [
       13,
       6,
       27.4
      ],
      [
       14,
       6,
       31.8
      ],
      [
       15,
       6,
       40.5
      ],
      [
       16,
       6,
       51.6
      ],
      [
       17,
       6,
       59.9
      ],
      [
       18,
       6,
       63.1
      ],
      [
       19,
       6,
       63.5
      ],
      [
       20,
       6,
       58.5
      ],
      [
       21,
       6,
       59.7
      ],
      [
       22,
       6,
       61.3
      ],
      [
       23,
       6,
       61.9
      ]
     ],
     "itemStyle": {
      "borderColor": "#FAF8F5",
      "borderWidth": 2,
      "borderRadius": 3
     },
     "label": {
      "show": false,
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     },
     "emphasis": {
      "itemStyle": {
       "shadowBlur": 6,
       "shadowColor": "rgba(0,0,0,0.25)"
      }
     }
    }
   ]
  },
  "meta": {
   "title": "上海 24×7 呼吸热力图",
   "cat": "relation",
   "keywords": [
    "城市",
    "呼吸",
    "热力图",
    "breath",
    "heatmap"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:上海 24×7 呼吸热力图。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.data",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text",
    "visualMap.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552480508)"
  }
 },
 "heatmap-cost-city": {
  "option": {
   "backgroundColor": "#F6F0E2",
   "textStyle": {
    "color": "#1F2421",
    "fontFamily": "ui-sans-serif,-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei','Hiragino Sans','Yu Gothic','Meiryo','Noto Sans JP','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif"
   },
   "title": {
    "text": "旅居 vs 一线的账单冷热图：8 城 × 12 个月",
    "subtext": "横轴 2025-11 至 2026-10 · 每格当月累计支数 · 北京 12 月 183.5 支为全场最高",
    "left": "center",
    "top": 10,
    "textStyle": {
     "color": "#1F2421",
     "fontSize": 19,
     "fontWeight": 500
    },
    "subtextStyle": {
     "color": "#646D68",
     "fontSize": 12
    }
   },
   "tooltip": {
    "position": "top"
   },
   "grid": {
    "left": 80,
    "right": 110,
    "top": 70,
    "bottom": 60
   },
   "xAxis": {
    "type": "category",
    "data": [
     "25/11",
     "25/12",
     "26/01",
     "26/02",
     "26/03",
     "26/04",
     "26/05",
     "26/06",
     "26/07",
     "26/08",
     "26/09",
     "26/10"
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#646D68"
     }
    },
    "axisLabel": {
     "color": "#646D68",
     "fontSize": 10
    },
    "axisTick": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "yAxis": {
    "type": "category",
    "data": [
     "北京",
     "成都",
     "广州",
     "威海",
     "昆明",
     "西双版纳",
     "大理",
     "三亚"
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#646D68"
     }
    },
    "axisLabel": {
     "color": "#1F2421",
     "fontSize": 13
    },
    "axisTick": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "visualMap": {
    "type": "piecewise",
    "min": 0,
    "max": 185,
    "pieces": [
     {
      "max": 15
     },
     {
      "min": 15,
      "max": 30
     },
     {
      "min": 30,
      "max": 60
     },
     {
      "min": 60,
      "max": 100
     },
     {
      "min": 100,
      "max": 150
     },
     {
      "min": 150
     }
    ],
    "orient": "vertical",
    "right": 4,
    "top": "center",
    "itemWidth": 12,
    "itemHeight": 12,
    "itemGap": 4,
    "textStyle": {
     "color": "#646D68",
     "fontSize": 10
    },
    "inRange": {
     "color": [
      "#F1EFE9",
      "#CBE2D8",
      "#8FC1B5",
      "#E9C793",
      "#E19A5B",
      "#C85228"
     ]
    }
   },
   "series": [
    {
     "type": "heatmap",
     "data": [
      [
       0,
       0,
       148.1
      ],
      [
       1,
       0,
       183.5
      ],
      [
       2,
       0,
       162.6
      ],
      [
       3,
       0,
       128.8
      ],
      [
       4,
       0,
       132.5
      ],
      [
       5,
       0,
       78.9
      ],
      [
       6,
       0,
       67.1
      ],
      [
       7,
       0,
       66.1
      ],
      [
       8,
       0,
       88.8
      ],
      [
       9,
       0,
       92.6
      ],
      [
       10,
       0,
       98.2
      ],
      [
       11,
       0,
       124.3
      ],
      [
       0,
       1,
       135.9
      ],
      [
       1,
       1,
       174.5
      ],
      [
       2,
       1,
       163.6
      ],
      [
       3,
       1,
       119.5
      ],
      [
       4,
       1,
       90.6
      ],
      [
       5,
       1,
       77.7
      ],
      [
       6,
       1,
       64.7
      ],
      [
       7,
       1,
       60.4
      ],
      [
       8,
       1,
       60.7
      ],
      [
       9,
       1,
       75
      ],
      [
       10,
       1,
       71.2
      ],
      [
       11,
       1,
       75.3
      ],
      [
       0,
       2,
       53.4
      ],
      [
       1,
       2,
       114.3
      ],
      [
       2,
       2,
       110.4
      ],
      [
       3,
       2,
       70.6
      ],
      [
       4,
       2,
       65.8
      ],
      [
       5,
       2,
       55.3
      ],
      [
       6,
       2,
       52.3
      ],
      [
       7,
       2,
       45.8
      ],
      [
       8,
       2,
       48.2
      ],
      [
       9,
       2,
       65.8
      ],
      [
       10,
       2,
       82.8
      ],
      [
       11,
       2,
       75.4
      ],
      [
       0,
       3,
       43.5
      ],
      [
       1,
       3,
       33.4
      ],
      [
       2,
       3,
       34.4
      ],
      [
       3,
       3,
       46.6
      ],
      [
       4,
       3,
       64.6
      ],
      [
       5,
       3,
       38.9
      ],
      [
       6,
       3,
       27.1
      ],
      [
       7,
       3,
       29.2
      ],
      [
       8,
       3,
       25
      ],
      [
       9,
       3,
       21.1
      ],
      [
       10,
       3,
       19.8
      ],
      [
       11,
       3,
       26.2
      ],
      [
       0,
       4,
       33.1
      ],
      [
       1,
       4,
       48.8
      ],
      [
       2,
       4,
       32.7
      ],
      [
       3,
       4,
       23.2
      ],
      [
       4,
       4,
       36.4
      ],
      [
       5,
       4,
       27.5
      ],
      [
       6,
       4,
       19.7
      ],
      [
       7,
       4,
       14.7
      ],
      [
       8,
       4,
       23.3
      ],
      [
       9,
       4,
       26.6
      ],
      [
       10,
       4,
       19.1
      ],
      [
       11,
       4,
       20.7
      ],
      [
       0,
       5,
       19
      ],
      [
       1,
       5,
       22.3
      ],
      [
       2,
       5,
       24.2
      ],
      [
       3,
       5,
       27.1
      ],
      [
       4,
       5,
       56.1
      ],
      [
       5,
       5,
       57.3
      ],
      [
       6,
       5,
       23.2
      ],
      [
       7,
       5,
       13.4
      ],
      [
       8,
       5,
       11
      ],
      [
       9,
       5,
       13.7
      ],
      [
       10,
       5,
       16.3
      ],
      [
       11,
       5,
       19.2
      ],
      [
       0,
       6,
       20.1
      ],
      [
       1,
       6,
       25.7
      ],
      [
       2,
       6,
       22.6
      ],
      [
       3,
       6,
       17.2
      ],
      [
       4,
       6,
       32.5
      ],
      [
       5,
       6,
       26.1
      ],
      [
       6,
       6,
       14.6
      ],
      [
       7,
       6,
       7.6
      ],
      [
       8,
       6,
       11
      ],
      [
       9,
       6,
       15.9
      ],
      [
       10,
       6,
       15.4
      ],
      [
       11,
       6,
       13
      ],
      [
       0,
       7,
       21.9
      ],
      [
       1,
       7,
       20.6
      ],
      [
       2,
       7,
       26.7
      ],
      [
       3,
       7,
       19.1
      ],
      [
       4,
       7,
       22
      ],
      [
       5,
       7,
       22.3
      ],
      [
       6,
       7,
       16.3
      ],
      [
       7,
       7,
       17
      ],
      [
       8,
       7,
       14.9
      ],
      [
       9,
       7,
       11.7
      ],
      [
       10,
       7,
       13.5
      ],
      [
       11,
       7,
       14.3
      ]
     ],
     "label": {
      "show": true,
      "fontSize": 9,
      "color": "#1F2421",
      "formatter": "{@[2]}",
      "textBorderWidth": 0
     },
     "emphasis": {
      "itemStyle": {
       "shadowBlur": 6
      }
     }
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": "center",
     "bottom": 4,
     "style": {
      "text": "数据源：Open-Meteo (CAMS) · 22 μg/m³·24h ≈ 1 支（统计风险类比）",
      "fontSize": 10,
      "fill": "#8C857B"
     }
    }
   ]
  },
  "meta": {
   "title": "旅居 vs 一线的账单冷热图：8 城 × 12 个月",
   "cat": "relation",
   "keywords": [
    "账单",
    "城市",
    "冷热图",
    "cost",
    "city",
    "heatmap"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:旅居 vs 一线的账单冷热图：8 城 × 12 个月。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.data",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552426342)"
  }
 },
 "heatmap-matrix": {
  "option": {
   "animation": false,
   "title": {
    "text": "发版时段分布",
    "subtext": "星期 × 小时",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": 62,
    "right": 108,
    "top": 76,
    "bottom": 56
   },
   "tooltip": {
    "position": "top"
   },
   "xAxis": {
    "type": "category",
    "data": [
     "一",
     "二",
     "三",
     "四",
     "五"
    ]
   },
   "yAxis": {
    "type": "category",
    "data": [
     "00",
     "04",
     "08",
     "12",
     "16"
    ]
   },
   "visualMap": {
    "type": "piecewise",
    "min": 0,
    "max": 30,
    "orient": "vertical",
    "right": 8,
    "top": "center",
    "itemWidth": 12,
    "itemHeight": 140,
    "textStyle": {
     "fontSize": 11
    },
    "pieces": [
     {
      "max": 5,
      "color": "var(--d-ramp-b)"
     },
     {
      "min": 5,
      "max": 15,
      "color": "var(--d-ramp-a)"
     },
     {
      "min": 15,
      "color": "var(--d-mark)"
     }
    ]
   },
   "series": [
    {
     "name": "发布数",
     "type": "heatmap",
     "data": [
      [
       0,
       0,
       2
      ],
      [
       0,
       1,
       4
      ],
      [
       0,
       2,
       1
      ],
      [
       0,
       3,
       3
      ],
      [
       0,
       4,
       6
      ],
      [
       1,
       0,
       1
      ],
      [
       1,
       1,
       5
      ],
      [
       1,
       2,
       2
      ],
      [
       1,
       3,
       4
      ],
      [
       1,
       4,
       8
      ],
      [
       2,
       0,
       3
      ],
      [
       2,
       1,
       6
      ],
      [
       2,
       2,
       4
      ],
      [
       2,
       3,
       7
      ],
      [
       2,
       4,
       12
      ],
      [
       3,
       0,
       2
      ],
      [
       3,
       1,
       7
      ],
      [
       3,
       2,
       5
      ],
      [
       3,
       3,
       9
      ],
      [
       3,
       4,
       16
      ],
      [
       4,
       0,
       1
      ],
      [
       4,
       1,
       2
      ],
      [
       4,
       2,
       3
      ],
      [
       4,
       3,
       5
      ],
      [
       4,
       4,
       7
      ]
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "矩阵热力",
   "cat": "relation",
   "keywords": [
    "热力图",
    "矩阵",
    "色块",
    "分布",
    "heatmap",
    "matrix",
    "density"
   ],
   "desc": "热力矩阵:行×列的色块深浅表强度,右侧色标。适合时段分布、交叉统计、活跃度矩阵。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.data",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ]
  }
 },
 "heatmap-release-hours": {
  "option": {
   "backgroundColor": "#F6F0E2",
   "textStyle": {
    "color": "#1F2421"
   },
   "title": {
    "text": "研发团队的发版钟表：星期几 × 几点（UTC）",
    "subtext": "5 个开源项目合计 1274 个 Release 的发布时间分布 · 周四独占 26%，峰值落在 16–17 时",
    "left": "center",
    "top": 10,
    "textStyle": {
     "color": "#1F2421",
     "fontSize": 19,
     "fontWeight": 600
    },
    "subtextStyle": {
     "color": "#646D68",
     "fontSize": 12
    }
   },
   "grid": {
    "left": 70,
    "right": 120,
    "top": 74,
    "bottom": 62
   },
   "xAxis": {
    "type": "category",
    "data": [
     "0",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9",
     "10",
     "11",
     "12",
     "13",
     "14",
     "15",
     "16",
     "17",
     "18",
     "19",
     "20",
     "21",
     "22",
     "23"
    ],
    "name": "小时（UTC）",
    "nameTextStyle": {
     "color": "#646D68",
     "fontSize": 12
    },
    "axisLine": {
     "lineStyle": {
      "color": "#646D68"
     }
    },
    "axisLabel": {
     "color": "#646D68"
    },
    "splitArea": {
     "show": true
    }
   },
   "yAxis": {
    "type": "category",
    "data": [
     "周一",
     "周二",
     "周三",
     "周四",
     "周五",
     "周六",
     "周日"
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#646D68"
     }
    },
    "axisLabel": {
     "color": "#1F2421",
     "fontSize": 13
    }
   },
   "visualMap": {
    "type": "piecewise",
    "min": 0,
    "max": 29,
    "calculable": true,
    "orient": "vertical",
    "right": 8,
    "top": "center",
    "textStyle": {
     "color": "#646D68"
    },
    "itemWidth": 12,
    "itemHeight": 12,
    "itemGap": 4,
    "pieces": [
     {
      "max": 2,
      "color": "#F4EFE6"
     },
     {
      "min": 2,
      "max": 5,
      "color": "#CFE2DA"
     },
     {
      "min": 5,
      "max": 10,
      "color": "#93C4B6"
     },
     {
      "min": 10,
      "max": 16,
      "color": "#E9C68F"
     },
     {
      "min": 16,
      "max": 22,
      "color": "#DFA05E"
     },
     {
      "min": 22,
      "color": "#C4562A"
     }
    ]
   },
   "series": [
    {
     "type": "heatmap",
     "data": [
      [
       0,
       0,
       2
      ],
      [
       1,
       0,
       6
      ],
      [
       2,
       0,
       4
      ],
      [
       3,
       0,
       2
      ],
      [
       4,
       0,
       1
      ],
      [
       5,
       0,
       3
      ],
      [
       6,
       0,
       2
      ],
      [
       7,
       0,
       0
      ],
      [
       8,
       0,
       3
      ],
      [
       9,
       0,
       1
      ],
      [
       10,
       0,
       3
      ],
      [
       11,
       0,
       4
      ],
      [
       12,
       0,
       2
      ],
      [
       13,
       0,
       3
      ],
      [
       14,
       0,
       3
      ],
      [
       15,
       0,
       3
      ],
      [
       16,
       0,
       9
      ],
      [
       17,
       0,
       13
      ],
      [
       18,
       0,
       13
      ],
      [
       19,
       0,
       7
      ],
      [
       20,
       0,
       12
      ],
      [
       21,
       0,
       10
      ],
      [
       22,
       0,
       10
      ],
      [
       23,
       0,
       12
      ],
      [
       0,
       1,
       4
      ],
      [
       1,
       1,
       12
      ],
      [
       2,
       1,
       8
      ],
      [
       3,
       1,
       7
      ],
      [
       4,
       1,
       11
      ],
      [
       5,
       1,
       5
      ],
      [
       6,
       1,
       1
      ],
      [
       7,
       1,
       5
      ],
      [
       8,
       1,
       6
      ],
      [
       9,
       1,
       3
      ],
      [
       10,
       1,
       3
      ],
      [
       11,
       1,
       3
      ],
      [
       12,
       1,
       4
      ],
      [
       13,
       1,
       6
      ],
      [
       14,
       1,
       7
      ],
      [
       15,
       1,
       10
      ],
      [
       16,
       1,
       10
      ],
      [
       17,
       1,
       10
      ],
      [
       18,
       1,
       15
      ],
      [
       19,
       1,
       12
      ],
      [
       20,
       1,
       12
      ],
      [
       21,
       1,
       5
      ],
      [
       22,
       1,
       12
      ],
      [
       23,
       1,
       12
      ],
      [
       0,
       2,
       12
      ],
      [
       1,
       2,
       13
      ],
      [
       2,
       2,
       6
      ],
      [
       3,
       2,
       8
      ],
      [
       4,
       2,
       3
      ],
      [
       5,
       2,
       4
      ],
      [
       6,
       2,
       6
      ],
      [
       7,
       2,
       6
      ],
      [
       8,
       2,
       3
      ],
      [
       9,
       2,
       2
      ],
      [
       10,
       2,
       7
      ],
      [
       11,
       2,
       3
      ],
      [
       12,
       2,
       7
      ],
      [
       13,
       2,
       7
      ],
      [
       14,
       2,
       3
      ],
      [
       15,
       2,
       12
      ],
      [
       16,
       2,
       17
      ],
      [
       17,
       2,
       13
      ],
      [
       18,
       2,
       9
      ],
      [
       19,
       2,
       9
      ],
      [
       20,
       2,
       8
      ],
      [
       21,
       2,
       9
      ],
      [
       22,
       2,
       14
      ],
      [
       23,
       2,
       17
      ],
      [
       0,
       3,
       12
      ],
      [
       1,
       3,
       14
      ],
      [
       2,
       3,
       21
      ],
      [
       3,
       3,
       8
      ],
      [
       4,
       3,
       7
      ],
      [
       5,
       3,
       3
      ],
      [
       6,
       3,
       3
      ],
      [
       7,
       3,
       5
      ],
      [
       8,
       3,
       9
      ],
      [
       9,
       3,
       3
      ],
      [
       10,
       3,
       7
      ],
      [
       11,
       3,
       0
      ],
      [
       12,
       3,
       13
      ],
      [
       13,
       3,
       16
      ],
      [
       14,
       3,
       20
      ],
      [
       15,
       3,
       27
      ],
      [
       16,
       3,
       19
      ],
      [
       17,
       3,
       29
      ],
      [
       18,
       3,
       25
      ],
      [
       19,
       3,
       24
      ],
      [
       20,
       3,
       21
      ],
      [
       21,
       3,
       19
      ],
      [
       22,
       3,
       18
      ],
      [
       23,
       3,
       13
      ],
      [
       0,
       4,
       8
      ],
      [
       1,
       4,
       15
      ],
      [
       2,
       4,
       8
      ],
      [
       3,
       4,
       6
      ],
      [
       4,
       4,
       12
      ],
      [
       5,
       4,
       5
      ],
      [
       6,
       4,
       2
      ],
      [
       7,
       4,
       9
      ],
      [
       8,
       4,
       7
      ],
      [
       9,
       4,
       2
      ],
      [
       10,
       4,
       6
      ],
      [
       11,
       4,
       7
      ],
      [
       12,
       4,
       10
      ],
      [
       13,
       4,
       16
      ],
      [
       14,
       4,
       7
      ],
      [
       15,
       4,
       17
      ],
      [
       16,
       4,
       16
      ],
      [
       17,
       4,
       14
      ],
      [
       18,
       4,
       18
      ],
      [
       19,
       4,
       10
      ],
      [
       20,
       4,
       14
      ],
      [
       21,
       4,
       12
      ],
      [
       22,
       4,
       12
      ],
      [
       23,
       4,
       13
      ],
      [
       0,
       5,
       6
      ],
      [
       1,
       5,
       5
      ],
      [
       2,
       5,
       5
      ],
      [
       3,
       5,
       5
      ],
      [
       4,
       5,
       9
      ],
      [
       5,
       5,
       8
      ],
      [
       6,
       5,
       1
      ],
      [
       7,
       5,
       5
      ],
      [
       8,
       5,
       7
      ],
      [
       9,
       5,
       2
      ],
      [
       10,
       5,
       1
      ],
      [
       11,
       5,
       2
      ],
      [
       12,
       5,
       2
      ],
      [
       13,
       5,
       6
      ],
      [
       14,
       5,
       5
      ],
      [
       15,
       5,
       4
      ],
      [
       16,
       5,
       4
      ],
      [
       17,
       5,
       9
      ],
      [
       18,
       5,
       5
      ],
      [
       19,
       5,
       4
      ],
      [
       20,
       5,
       2
      ],
      [
       21,
       5,
       7
      ],
      [
       22,
       5,
       6
      ],
      [
       23,
       5,
       3
      ],
      [
       0,
       6,
       4
      ],
      [
       1,
       6,
       3
      ],
      [
       2,
       6,
       3
      ],
      [
       3,
       6,
       1
      ],
      [
       4,
       6,
       2
      ],
      [
       5,
       6,
       2
      ],
      [
       6,
       6,
       2
      ],
      [
       7,
       6,
       1
      ],
      [
       8,
       6,
       1
      ],
      [
       9,
       6,
       2
      ],
      [
       10,
       6,
       1
      ],
      [
       11,
       6,
       2
      ],
      [
       12,
       6,
       4
      ],
      [
       13,
       6,
       2
      ],
      [
       14,
       6,
       6
      ],
      [
       15,
       6,
       6
      ],
      [
       16,
       6,
       3
      ],
      [
       17,
       6,
       5
      ],
      [
       18,
       6,
       3
      ],
      [
       19,
       6,
       4
      ],
      [
       20,
       6,
       2
      ],
      [
       21,
       6,
       4
      ],
      [
       22,
       6,
       3
      ],
      [
       23,
       6,
       4
      ]
     ],
     "label": {
      "show": false
     },
     "emphasis": {
      "itemStyle": {
       "shadowBlur": 6
      }
     }
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 24,
     "style": {
      "text": "数据源：GitHub Releases API",
      "fill": "#8C857B",
      "fontSize": 11
     },
     "top": 534
    },
    {
     "type": "rect",
     "z": 5,
     "position": [
      543.3,
      255.7
     ],
     "shape": {
      "x": 0,
      "y": 0,
      "width": 59.2,
      "height": 60.6
     },
     "style": {
      "fill": "transparent",
      "stroke": "#8C2F16",
      "lineWidth": 2
     }
    }
   ]
  },
  "meta": {
   "title": "研发团队的发版钟表：星期几 × 几点（UTC）",
   "cat": "relation",
   "keywords": [
    "发版",
    "时段",
    "星期",
    "release",
    "heatmap"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:研发团队的发版钟表：星期几 × 几点（UTC）。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "xAxis.name",
    "yAxis.data",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552381795)",
   "size": [
    900,
    560
   ]
  }
 },
 "line-activity-risk": {
  "option": {
   "backgroundColor": "#FAF8F5",
   "textStyle": {
    "color": "#1F2421",
    "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
   },
   "title": {
    "text": "每日累计剧烈活动时长四档对应的全因死亡风险降低幅度（%）",
    "left": "center",
    "top": 6,
    "textStyle": {
     "color": "#1F2421",
     "fontSize": 18.5,
     "fontWeight": 600,
     "lineHeight": 26
    }
   },
   "grid": {
    "left": 92,
    "right": 62,
    "top": 100,
    "bottom": 112
   },
   "animation": false,
   "tooltip": {
    "trigger": "axis"
   },
   "xAxis": {
    "type": "category",
    "data": [
     "几乎不动",
     "1–<3 分/天",
     "3–<5 分/天",
     "5–<10 分/天"
    ],
    "axisLabel": {
     "color": "#1F2421",
     "fontSize": 12,
     "interval": 0
    },
    "axisLine": {
     "lineStyle": {
      "color": "#E6E2DC"
     }
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "show": false
    }
   },
   "yAxis": {
    "type": "value",
    "axisLabel": {
     "color": "#646D68",
     "fontSize": 10.5
    },
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "lineStyle": {
      "color": "#E6E2DC",
      "type": "dashed"
     }
    },
    "max": 70,
    "min": 0,
    "interval": 10
   },
   "series": [
    {
     "name": "置信下界",
     "type": "line",
     "stack": "band",
     "data": [
      0,
      19,
      31,
      41
     ],
     "symbol": "none",
     "smooth": 0.3,
     "silent": true,
     "z": 1,
     "lineStyle": {
      "opacity": 0
     },
     "areaStyle": {
      "color": "transparent"
     }
    },
    {
     "name": "95% 置信区间",
     "type": "line",
     "stack": "band",
     "data": [
      0,
      28,
      23,
      20
     ],
     "symbol": "none",
     "smooth": 0.3,
     "silent": true,
     "z": 2,
     "lineStyle": {
      "opacity": 0
     },
     "areaStyle": {
      "color": "#E3DDD3"
     }
    },
    {
     "name": "全因死亡风险降幅",
     "type": "line",
     "data": [
      {
       "value": 0,
       "symbolSize": 12,
       "itemStyle": {
        "color": "#FAF8F5",
        "borderColor": "#2A7B76",
        "borderWidth": 2
       },
       "label": {
        "show": false
       }
      },
      {
       "value": 34,
       "symbolSize": 17,
       "label": {
        "show": true,
        "position": "top",
        "distance": 14,
        "fontSize": 16,
        "fontWeight": "bold",
        "color": "#1F2421",
        "formatter": "34%"
       }
      },
      {
       "value": 44,
       "symbolSize": 13,
       "label": {
        "show": true,
        "position": "top",
        "distance": 14,
        "fontSize": 14,
        "fontWeight": "bold",
        "color": "#1F2421",
        "formatter": "44%"
       }
      },
      {
       "value": 52,
       "symbolSize": 13,
       "label": {
        "show": true,
        "position": "top",
        "distance": 14,
        "fontSize": 14,
        "fontWeight": "bold",
        "color": "#1F2421",
        "formatter": "52%"
       }
      }
     ],
     "smooth": 0.3,
     "clip": false,
     "z": 5,
     "lineStyle": {
      "width": 3.4,
      "color": "#2A7B76"
     },
     "itemStyle": {
      "color": "#2A7B76",
      "borderColor": "#FAF8F5",
      "borderWidth": 2.5
     }
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 18,
     "bottom": 26,
     "style": {
      "text": "参照组为每天不到 1 分钟；曲线按原文点估计连线，原文未发布连续曲线",
      "fill": "#8C5A2B",
      "fontSize": 11.5
     }
    },
    {
     "type": "text",
     "left": 18,
     "bottom": 6,
     "style": {
      "text": "数据源：Ahmadi MN 等，The Lancet Public Health 2023",
      "fill": "#8C857B",
      "fontSize": 10.5
     }
    }
   ]
  },
  "meta": {
   "title": "每日累计剧烈活动时长四档对应的全因死亡风险降低幅度（%）",
   "cat": "trend",
   "keywords": [
    "剧烈活动",
    "死亡风险",
    "activity",
    "risk"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:每日累计剧烈活动时长四档对应的全因死亡风险降低幅度（%）。",
   "content": [
    "title.text",
    "xAxis.data",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data[0].value",
    "series[2].data[1].value",
    "series[2].data[2].value",
    "series[2].data[3].value",
    "graphic[0].style.text",
    "graphic[1].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552286198)",
   "size": [
    940,
    560
   ]
  }
 },
 "line-grid-power": {
  "option": {
   "backgroundColor": "#14171A",
   "textStyle": {
    "color": "#F3F4F6",
    "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
   },
   "animation": false,
   "title": {
    "text": "2025 年 4 月 17 日山东电网逐时出力与实时电价",
    "left": 26,
    "top": 6,
    "textStyle": {
     "color": "#F3F4F6",
     "fontSize": 18,
     "fontWeight": "bold",
     "lineHeight": 26
    }
   },
   "grid": [
    {
     "left": 82,
     "right": 88,
     "top": 70,
     "height": 250
    },
    {
     "left": 82,
     "right": 88,
     "top": 368,
     "height": 100
    }
   ],
   "xAxis": [
    {
     "type": "category",
     "data": [
      "00:00",
      "01:00",
      "02:00",
      "03:00",
      "04:00",
      "05:00",
      "06:00",
      "07:00",
      "08:00",
      "09:00",
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
      "22:00",
      "23:00"
     ],
     "axisLabel": {
      "show": false
     },
     "axisLine": {
      "lineStyle": {
       "color": "#2A3038"
      }
     },
     "axisTick": {
      "show": false
     },
     "splitLine": {
      "show": false
     },
     "boundaryGap": false,
     "gridIndex": 0
    },
    {
     "type": "category",
     "data": [
      "00:00",
      "01:00",
      "02:00",
      "03:00",
      "04:00",
      "05:00",
      "06:00",
      "07:00",
      "08:00",
      "09:00",
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
      "22:00",
      "23:00"
     ],
     "axisLabel": {
      "color": "#9CA3AF",
      "fontSize": 10.5,
      "interval": 1
     },
     "axisLine": {
      "lineStyle": {
       "color": "#2A3038"
      }
     },
     "axisTick": {
      "show": false
     },
     "splitLine": {
      "show": false
     },
     "boundaryGap": false,
     "gridIndex": 1
    }
   ],
   "yAxis": [
    {
     "type": "value",
     "axisLabel": {
      "color": "#9CA3AF",
      "fontSize": 10.5
     },
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#2A3038",
       "type": "dashed"
      }
     },
     "name": "出力（万千瓦）",
     "nameTextStyle": {
      "color": "#9CA3AF",
      "fontSize": 11
     },
     "min": 0,
     "max": 10000,
     "interval": 2000,
     "gridIndex": 0
    },
    {
     "type": "value",
     "axisLabel": {
      "color": "#9CA3AF",
      "fontSize": 10.5
     },
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#2A3038",
       "type": "dashed"
      }
     },
     "name": "实时电价（元/MWh）",
     "nameTextStyle": {
      "color": "#9CA3AF",
      "fontSize": 11
     },
     "min": -150,
     "max": 700,
     "interval": 150,
     "gridIndex": 1
    }
   ],
   "series": [
    {
     "name": "净负荷",
     "type": "line",
     "stack": "s",
     "data": [
      6044,
      5966,
      5927,
      5949,
      6015,
      6386,
      6858,
      6865,
      7124,
      6726,
      6016,
      5388,
      4922,
      5190,
      5502,
      5955,
      7059,
      7754,
      8251,
      8347,
      8140,
      7802,
      7398,
      6693
     ],
     "symbol": "none",
     "silent": true,
     "z": 1,
     "lineStyle": {
      "opacity": 0
     },
     "areaStyle": {
      "color": "#3B82F6",
      "opacity": 0.3
     },
     "itemStyle": {
      "color": "#3B82F6"
     },
     "xAxisIndex": 0,
     "yAxisIndex": 0
    },
    {
     "name": "风电",
     "type": "line",
     "stack": "s",
     "data": [
      1089,
      1033,
      986,
      901,
      879,
      799,
      807,
      745,
      595,
      460,
      433,
      342,
      338,
      348,
      360,
      394,
      428,
      437,
      501,
      521,
      573,
      632,
      723,
      780
     ],
     "symbol": "none",
     "silent": true,
     "z": 2,
     "lineStyle": {
      "opacity": 0
     },
     "areaStyle": {
      "color": "#2DD4BF",
      "opacity": 0.3
     },
     "itemStyle": {
      "color": "#2DD4BF"
     },
     "xAxisIndex": 0,
     "yAxisIndex": 0
    },
    {
     "name": "光伏",
     "type": "line",
     "stack": "s",
     "data": [
      0,
      0,
      0,
      0,
      0,
      1,
      97,
      300,
      570,
      959,
      1378,
      1627,
      1395,
      1257,
      1264,
      1144,
      669,
      260,
      42,
      0,
      0,
      0,
      0,
      0
     ],
     "symbol": "none",
     "silent": true,
     "z": 2,
     "lineStyle": {
      "opacity": 0
     },
     "areaStyle": {
      "color": "#F59E0B",
      "opacity": 0.3
     },
     "itemStyle": {
      "color": "#F59E0B"
     },
     "xAxisIndex": 0,
     "yAxisIndex": 0
    },
    {
     "name": "扣除风光后的净负荷",
     "type": "line",
     "data": [
      6044,
      5966,
      5927,
      5949,
      6015,
      6386,
      6858,
      6865,
      7124,
      6726,
      6016,
      5388,
      4922,
      5190,
      5502,
      5955,
      7059,
      7754,
      8251,
      8347,
      8140,
      7802,
      7398,
      6693
     ],
     "symbol": "none",
     "smooth": 0.25,
     "z": 5,
     "xAxisIndex": 0,
     "yAxisIndex": 0,
     "lineStyle": {
      "width": 3.2,
      "color": "#3B82F6"
     },
     "itemStyle": {
      "color": "#3B82F6"
     }
    },
    {
     "name": "用电负荷",
     "type": "line",
     "data": [
      7132,
      6997,
      6912,
      6849,
      6893,
      7187,
      7762,
      7911,
      8288,
      8145,
      7828,
      7357,
      6655,
      6795,
      7126,
      7493,
      8156,
      8452,
      8794,
      8868,
      8712,
      8433,
      8120,
      7472
     ],
     "symbol": "none",
     "smooth": 0.25,
     "z": 4,
     "xAxisIndex": 0,
     "yAxisIndex": 0,
     "lineStyle": {
      "width": 2.4,
      "color": "#C7CDD4"
     },
     "itemStyle": {
      "color": "#C7CDD4"
     }
    },
    {
     "name": "实时电价",
     "type": "line",
     "xAxisIndex": 1,
     "yAxisIndex": 1,
     "data": [
      433.8,
      441.5,
      452.6,
      445.4,
      462.8,
      501.9,
      554.6,
      513.1,
      512.8,
      444.8,
      331.4,
      -80,
      -80,
      -80,
      -87,
      222.1,
      404.9,
      526.5,
      581.4,
      545.7,
      555,
      555.7,
      557.8,
      533.4
     ],
     "symbol": "none",
     "smooth": 0.25,
     "z": 6,
     "lineStyle": {
      "width": 2.4,
      "color": "#F3F4F6"
     },
     "itemStyle": {
      "color": "#F3F4F6"
     },
     "areaStyle": {
      "color": "#F3F4F6",
      "opacity": 0.1
     },
     "markArea": {
      "silent": true,
      "itemStyle": {
       "color": "#EF5B5B",
       "opacity": 0.16
      },
      "label": {
       "show": false
      },
      "data": [
       [
        {
         "yAxis": -150,
         "itemStyle": {
          "color": "#EF5B5B",
          "opacity": 0.16
         }
        },
        {
         "yAxis": 0
        }
       ]
      ]
     },
     "markPoint": {
      "symbol": "circle",
      "symbolSize": 11,
      "silent": true,
      "z": 9,
      "itemStyle": {
       "color": "#EF5B5B",
       "borderColor": "#F3F4F6",
       "borderWidth": 2
      },
      "label": {
       "show": true,
       "position": "bottom",
       "distance": 12,
       "fontSize": 12,
       "fontWeight": "bold",
       "color": "#F3F4F6",
       "backgroundColor": "#14171A",
       "padding": [
        3,
        6
       ],
       "borderRadius": 3,
       "formatter": "{b}"
      },
      "data": [
       {
        "name": "-80",
        "coord": [
         12,
         -80
        ],
        "label": {
         "show": true,
         "position": "top",
         "distance": 6,
         "fontSize": 12,
         "fontWeight": "bold",
         "color": "#F3F4F6",
         "backgroundColor": "#14171A",
         "padding": [
          3,
          6
         ],
         "borderRadius": 3,
         "formatter": "{b}"
        }
       },
       {
        "name": "+632",
        "coord": [
         18,
         632.5
        ],
        "label": {
         "show": true,
         "position": "bottom",
         "distance": 12,
         "fontSize": 12,
         "fontWeight": "bold",
         "color": "#F3F4F6",
         "backgroundColor": "#14171A",
         "padding": [
          3,
          6
         ],
         "borderRadius": 3,
         "formatter": "{b}"
        }
       }
      ]
     }
    }
   ],
   "graphic": [
    {
     "type": "rect",
     "shape": {
      "x": 26,
      "y": 566,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#3B82F6"
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "text",
     "left": 46,
     "top": 563,
     "style": {
      "text": "扣除风光后的净负荷",
      "fill": "#F3F4F6",
      "fontSize": 11.5
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "rect",
     "shape": {
      "x": 173.5,
      "y": 566,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#C7CDD4"
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "text",
     "left": 193.5,
     "top": 563,
     "style": {
      "text": "用电负荷",
      "fill": "#F3F4F6",
      "fontSize": 11.5
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "rect",
     "shape": {
      "x": 263.5,
      "y": 566,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#2DD4BF"
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "text",
     "left": 283.5,
     "top": 563,
     "style": {
      "text": "风电",
      "fill": "#F3F4F6",
      "fontSize": 11.5
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "rect",
     "shape": {
      "x": 330.5,
      "y": 566,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#F59E0B"
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "text",
     "left": 350.5,
     "top": 563,
     "style": {
      "text": "光伏",
      "fill": "#F3F4F6",
      "fontSize": 11.5
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "rect",
     "shape": {
      "x": 397.5,
      "y": 566,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#F3F4F6"
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "text",
     "left": 417.5,
     "top": 563,
     "style": {
      "text": "实时电价",
      "fill": "#F3F4F6",
      "fontSize": 11.5
     },
     "silent": true,
     "z": 30
    },
    {
     "type": "text",
     "left": 26,
     "bottom": 8,
     "style": {
      "text": "数据来源：山东电力交易中心现货市场运行数据（15 分钟粒度，2024-01-01 ~ 2026-01-14）",
      "fill": "#525B66",
      "fontSize": 10.5
     },
     "silent": true,
     "z": 30
    }
   ]
  },
  "meta": {
   "title": "2025 年 4 月 17 日山东电网逐时出力与实时电价",
   "cat": "trend",
   "keywords": [
    "电网",
    "出力",
    "电价",
    "power",
    "grid"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:2025 年 4 月 17 日山东电网逐时出力与实时电价。",
   "content": [
    "title.text",
    "xAxis[0].data",
    "xAxis[1].data",
    "yAxis[0].name",
    "yAxis[1].name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "series[3].name",
    "series[3].type",
    "series[3].data",
    "series[4].name",
    "series[4].type",
    "series[4].data",
    "series[5].name",
    "series[5].type",
    "series[5].data",
    "graphic[1].style.text",
    "graphic[3].style.text",
    "graphic[5].style.text",
    "graphic[7].style.text",
    "graphic[9].style.text",
    "graphic[10].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552269082)",
   "size": [
    940,
    600
   ]
  }
 },
 "line-hdi-china": {
  "option": {
   "backgroundColor": "#0E141B",
   "textStyle": {
    "color": "#F1F5F9",
    "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
   },
   "animation": false,
   "title": {
    "text": "中国人类发展指数 35 年轨迹：从 0.492 走到 0.813",
    "left": 26,
    "top": 8,
    "textStyle": {
     "color": "#F1F5F9",
     "fontSize": 19,
     "fontWeight": 600,
     "lineHeight": 27
    }
   },
   "grid": {
    "left": 118,
    "right": 104,
    "top": 86,
    "height": 300
   },
   "xAxis": {
    "type": "category",
    "data": [
     "1990",
     "1991",
     "1992",
     "1993",
     "1994",
     "1995",
     "1996",
     "1997",
     "1998",
     "1999",
     "2000",
     "2001",
     "2002",
     "2003",
     "2004",
     "2005",
     "2006",
     "2007",
     "2008",
     "2009",
     "2010",
     "2011",
     "2012",
     "2013",
     "2014",
     "2015",
     "2016",
     "2017",
     "2018",
     "2019",
     "2020",
     "2021",
     "2022",
     "2023",
     "2024",
     "2025"
    ],
    "boundaryGap": false,
    "axisLabel": {
     "color": "#8FA1B3",
     "fontSize": 11.5,
     "interval": 4
    },
    "axisLine": {
     "lineStyle": {
      "color": "#243242"
     }
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "show": false
    }
   },
   "yAxis": {
    "type": "value",
    "min": 0.45,
    "max": 0.86,
    "interval": 0.05,
    "axisLabel": {
     "color": "#8FA1B3",
     "fontSize": 11.5,
     "formatter": "{value}"
    },
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "show": true,
     "lineStyle": {
      "color": "#243242",
      "type": "dashed",
      "width": 1
     }
    }
   },
   "series": [
    {
     "name": "人类发展指数 HDI",
     "type": "line",
     "data": [
      [
       0,
       0.492
      ],
      [
       1,
       0.501
      ],
      [
       2,
       0.512
      ],
      [
       3,
       0.523
      ],
      [
       4,
       0.533
      ],
      [
       5,
       0.544
      ],
      [
       6,
       0.556
      ],
      [
       7,
       0.567
      ],
      [
       8,
       0.578
      ],
      [
       9,
       0.588
      ],
      [
       10,
       0.599
      ],
      [
       11,
       0.609
      ],
      [
       12,
       0.62
      ],
      [
       13,
       0.631
      ],
      [
       14,
       0.643
      ],
      [
       15,
       0.654
      ],
      [
       16,
       0.666
      ],
      [
       17,
       0.679
      ],
      [
       18,
       0.689
      ],
      [
       19,
       0.7
      ],
      [
       20,
       0.709
      ],
      [
       21,
       0.717
      ],
      [
       22,
       0.724
      ],
      [
       23,
       0.732
      ],
      [
       24,
       0.741
      ],
      [
       25,
       0.749
      ],
      [
       26,
       0.757
      ],
      [
       27,
       0.764
      ],
      [
       28,
       0.773
      ],
      [
       29,
       0.781
      ],
      [
       30,
       0.786
      ],
      [
       31,
       0.794
      ],
      [
       32,
       0.8
      ],
      [
       33,
       0.806
      ],
      [
       34,
       0.809
      ],
      [
       35,
       0.813
      ]
     ],
     "symbol": "none",
     "smooth": 0.2,
     "z": 4,
     "lineStyle": {
      "width": 3,
      "color": "#10B981"
     },
     "areaStyle": {
      "color": "#10B981",
      "opacity": 0.06
     },
     "markArea": {
      "silent": true,
      "data": [
       [
        {
         "yAxis": 0.8,
         "itemStyle": {
          "color": "#17313B"
         }
        },
        {
         "yAxis": 0.86
        }
       ],
       [
        {
         "yAxis": 0.7,
         "itemStyle": {
          "color": "#15202B"
         }
        },
        {
         "yAxis": 0.8
        }
       ],
       [
        {
         "yAxis": 0.55,
         "itemStyle": {
          "color": "#131C26"
         }
        },
        {
         "yAxis": 0.7
        }
       ],
       [
        {
         "yAxis": 0.45,
         "itemStyle": {
          "color": "#111A23"
         }
        },
        {
         "yAxis": 0.55
        }
       ],
       [
        {
         "xAxis": "2022",
         "itemStyle": {
          "color": "#10B981",
          "opacity": 0.09
         }
        },
        {
         "xAxis": "2025",
         "yAxis": 0.86
        }
       ]
      ]
     },
     "markLine": {
      "symbol": "none",
      "silent": true,
      "lineStyle": {
       "color": "#F59E0B",
       "width": 1.5,
       "type": "dashed"
      },
      "label": {
       "show": false
      },
      "data": [
       {
        "yAxis": 0.8
       }
      ]
     }
    },
    {
     "name": "最近三年",
     "type": "line",
     "data": [
      [
       32,
       0.8
      ],
      [
       33,
       0.806
      ],
      [
       34,
       0.809
      ],
      [
       35,
       0.813
      ]
     ],
     "symbol": "none",
     "smooth": 0.15,
     "z": 5,
     "lineStyle": {
      "width": 5,
      "color": "#10B981"
     }
    },
    {
     "name": "关键节点",
     "type": "scatter",
     "data": [
      {
       "value": [
        0,
        0.492
       ],
       "symbol": "circle",
       "symbolSize": 11,
       "itemStyle": {
        "color": "#38BDF8",
        "borderColor": "#F1F5F9",
        "borderWidth": 2.2
       },
       "label": {
        "show": true,
        "position": "right",
        "distance": 12,
        "color": "#F1F5F9",
        "fontSize": 13,
        "fontWeight": 700,
        "lineHeight": 20,
        "backgroundColor": "#0E141B",
        "padding": [
         4,
         8
        ],
        "borderRadius": 4,
        "formatter": "0.492",
        "rich": {
         "a": {
          "color": "#10B981",
          "fontSize": 17,
          "fontWeight": 700,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         },
         "b": {
          "color": "#8FA1B3",
          "fontSize": 11.5,
          "fontWeight": 400,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         }
        }
       }
      },
      {
       "value": [
        10,
        0.599
       ],
       "symbol": "circle",
       "symbolSize": 11,
       "itemStyle": {
        "color": "#38BDF8",
        "borderColor": "#F1F5F9",
        "borderWidth": 2.2
       },
       "label": {
        "show": true,
        "position": "top",
        "distance": 12,
        "color": "#F1F5F9",
        "fontSize": 13,
        "fontWeight": 700,
        "lineHeight": 20,
        "backgroundColor": "#0E141B",
        "padding": [
         4,
         8
        ],
        "borderRadius": 4,
        "formatter": "0.599",
        "rich": {
         "a": {
          "color": "#10B981",
          "fontSize": 17,
          "fontWeight": 700,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         },
         "b": {
          "color": "#8FA1B3",
          "fontSize": 11.5,
          "fontWeight": 400,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         }
        }
       }
      },
      {
       "value": [
        20,
        0.709
       ],
       "symbol": "circle",
       "symbolSize": 11,
       "itemStyle": {
        "color": "#38BDF8",
        "borderColor": "#F1F5F9",
        "borderWidth": 2.2
       },
       "label": {
        "show": true,
        "position": "bottom",
        "distance": 12,
        "color": "#F1F5F9",
        "fontSize": 13,
        "fontWeight": 700,
        "lineHeight": 20,
        "backgroundColor": "#0E141B",
        "padding": [
         4,
         8
        ],
        "borderRadius": 4,
        "formatter": "0.709",
        "rich": {
         "a": {
          "color": "#10B981",
          "fontSize": 17,
          "fontWeight": 700,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         },
         "b": {
          "color": "#8FA1B3",
          "fontSize": 11.5,
          "fontWeight": 400,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         }
        }
       }
      },
      {
       "value": [
        32,
        0.8
       ],
       "symbol": "circle",
       "symbolSize": 11,
       "itemStyle": {
        "color": "#38BDF8",
        "borderColor": "#F1F5F9",
        "borderWidth": 2.2
       },
       "label": {
        "show": true,
        "position": "bottom",
        "distance": 12,
        "color": "#F1F5F9",
        "fontSize": 13,
        "fontWeight": 700,
        "lineHeight": 20,
        "backgroundColor": "#0E141B",
        "padding": [
         4,
         8
        ],
        "borderRadius": 4,
        "formatter": "0.800",
        "rich": {
         "a": {
          "color": "#10B981",
          "fontSize": 17,
          "fontWeight": 700,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         },
         "b": {
          "color": "#8FA1B3",
          "fontSize": 11.5,
          "fontWeight": 400,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         }
        }
       }
      },
      {
       "value": [
        35,
        0.813
       ],
       "symbol": "circle",
       "symbolSize": 12,
       "itemStyle": {
        "color": "#10B981",
        "borderColor": "#F1F5F9",
        "borderWidth": 2.2
       },
       "label": {
        "show": true,
        "position": "top",
        "distance": 12,
        "color": "#10B981",
        "fontSize": 17,
        "fontWeight": 700,
        "lineHeight": 20,
        "backgroundColor": "#0E141B",
        "padding": [
         4,
         8
        ],
        "borderRadius": 4,
        "formatter": "0.813",
        "rich": {
         "a": {
          "color": "#10B981",
          "fontSize": 17,
          "fontWeight": 700,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         },
         "b": {
          "color": "#8FA1B3",
          "fontSize": 11.5,
          "fontWeight": 400,
          "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
         }
        }
       }
      }
     ],
     "z": 8
    }
   ],
   "graphic": [
    {
     "type": "rect",
     "shape": {
      "x": 548,
      "y": 296,
      "width": 184,
      "height": 74
     },
     "style": {
      "fill": "#101820",
      "opacity": 0.72,
      "rx": 6
     },
     "silent": true,
     "z": 39
    },
    {
     "type": "text",
     "left": 566,
     "top": 306,
     "style": {
      "text": "1990–2025 累计增长",
      "fill": "#8FA1B3",
      "fontSize": 12.5
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 566,
     "top": 324,
     "style": {
      "text": " 65.2%",
      "fill": "#10B981",
      "fontSize": 30,
      "fontWeight": 700
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 128,
     "top": 92.00002749999999,
     "style": {
      "text": "极高人类发展水平 ≥0.800",
      "fill": "#F1F5F9",
      "fontSize": 12.5,
      "fontWeight": 700
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 128,
     "top": 137.90246249999996,
     "style": {
      "text": "高人类发展水平",
      "fill": "#8FA1B3",
      "fontSize": 11,
      "fontWeight": 400
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 128,
     "top": 211.07318750000002,
     "style": {
      "text": "中等人类发展水平",
      "fill": "#8FA1B3",
      "fontSize": 11,
      "fontWeight": 400
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 128,
     "top": 318.82927499999994,
     "style": {
      "text": "低人类发展水平",
      "fill": "#8FA1B3",
      "fontSize": 11,
      "fontWeight": 400
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "rect",
     "shape": {
      "x": 118,
      "y": 432,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#10B981"
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 139,
     "top": 429,
     "style": {
      "text": "人类发展指数 HDI",
      "fill": "#F1F5F9",
      "fontSize": 12
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "rect",
     "shape": {
      "x": 263.88,
      "y": 432,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#38BDF8"
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 284.88,
     "top": 429,
     "style": {
      "text": "关键节点",
      "fill": "#F1F5F9",
      "fontSize": 12
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 26,
     "bottom": 10,
     "style": {
      "text": "数据来源：UNDP《2026 年人类发展报告》统计附表（2025 年数据）；历史序列为报告修订后口径",
      "fill": "#8FA1B3",
      "fontSize": 10.5
     },
     "silent": true,
     "z": 40
    }
   ]
  },
  "meta": {
   "title": "中国人类发展指数 35 年轨迹：从 0.492 走到 0.813",
   "cat": "trend",
   "keywords": [
    "人类发展指数",
    "HDI",
    "中国",
    "趋势",
    "trend"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:中国人类发展指数 35 年轨迹：从 0.492 走到 0.813。",
   "content": [
    "title.text",
    "xAxis.data",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data[0].value",
    "series[2].data[1].value",
    "series[2].data[2].value",
    "series[2].data[3].value",
    "series[2].data[4].value",
    "graphic[1].style.text",
    "graphic[2].style.text",
    "graphic[3].style.text",
    "graphic[4].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[8].style.text",
    "graphic[10].style.text",
    "graphic[11].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552153567)",
   "size": [
    940,
    500
   ]
  }
 },
 "line-hdi-global": {
  "option": {
   "backgroundColor": "#0E141B",
   "textStyle": {
    "color": "#F1F5F9",
    "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
   },
   "animation": false,
   "title": {
    "text": "全球人类发展指数：2020 年后的分岔，与极高门槛被推迟的 30 年",
    "left": 26,
    "top": 8,
    "textStyle": {
     "color": "#F1F5F9",
     "fontSize": 19,
     "fontWeight": 600,
     "lineHeight": 27
    }
   },
   "grid": {
    "left": 118,
    "right": 104,
    "top": 88,
    "height": 306
   },
   "xAxis": {
    "type": "category",
    "data": [
     "1990",
     "1991",
     "1992",
     "1993",
     "1994",
     "1995",
     "1996",
     "1997",
     "1998",
     "1999",
     "2000",
     "2001",
     "2002",
     "2003",
     "2004",
     "2005",
     "2006",
     "2007",
     "2008",
     "2009",
     "2010",
     "2011",
     "2012",
     "2013",
     "2014",
     "2015",
     "2016",
     "2017",
     "2018",
     "2019",
     "2020",
     "2021",
     "2022",
     "2023",
     "2024",
     "2025",
     "2026",
     "2027",
     "2028",
     "2029",
     "2030",
     "2031",
     "2032",
     "2033",
     "2034",
     "2035",
     "2036",
     "2037",
     "2038",
     "2039",
     "2040",
     "2041",
     "2042",
     "2043",
     "2044",
     "2045",
     "2046",
     "2047",
     "2048",
     "2049",
     "2050",
     "2051",
     "2052",
     "2053",
     "2054",
     "2055",
     "2056",
     "2057",
     "2058",
     "2059",
     "2060",
     "2061",
     "2062",
     "2063",
     "2064",
     "2065"
    ],
    "boundaryGap": false,
    "axisLabel": {
     "color": "#8FA1B3",
     "fontSize": 11.5,
     "interval": 9
    },
    "axisLine": {
     "lineStyle": {
      "color": "#243242"
     }
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "show": false
    }
   },
   "yAxis": {
    "type": "value",
    "min": 0.58,
    "max": 0.82,
    "interval": 0.04,
    "axisLabel": {
     "color": "#8FA1B3",
     "fontSize": 11.5,
     "formatter": "{value}"
    },
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "splitLine": {
     "show": true,
     "lineStyle": {
      "color": "#243242",
      "type": "dashed",
      "width": 1
     }
    }
   },
   "series": [
    {
     "name": "已观测",
     "type": "line",
     "data": [
      [
       0,
       0.607
      ],
      [
       1,
       0.609
      ],
      [
       2,
       0.613
      ],
      [
       3,
       0.616
      ],
      [
       4,
       0.619
      ],
      [
       5,
       0.624
      ],
      [
       6,
       0.63
      ],
      [
       7,
       0.635
      ],
      [
       8,
       0.64
      ],
      [
       9,
       0.645
      ],
      [
       10,
       0.651
      ],
      [
       11,
       0.656
      ],
      [
       12,
       0.661
      ],
      [
       13,
       0.668
      ],
      [
       14,
       0.673
      ],
      [
       15,
       0.68
      ],
      [
       16,
       0.686
      ],
      [
       17,
       0.692
      ],
      [
       18,
       0.696
      ],
      [
       19,
       0.699
      ],
      [
       20,
       0.705
      ],
      [
       21,
       0.711
      ],
      [
       22,
       0.716
      ],
      [
       23,
       0.72
      ],
      [
       24,
       0.725
      ],
      [
       25,
       0.729
      ],
      [
       26,
       0.733
      ],
      [
       27,
       0.737
      ],
      [
       28,
       0.74
      ],
      [
       29,
       0.744
      ],
      [
       30,
       0.741
      ],
      [
       31,
       0.742
      ],
      [
       32,
       0.754
      ],
      [
       33,
       0.76
      ],
      [
       34,
       0.763
      ],
      [
       35,
       0.764
      ]
     ],
     "symbol": "none",
     "smooth": 0.15,
     "z": 5,
     "lineStyle": {
      "width": 3.2,
      "color": "#10B981"
     },
     "areaStyle": {
      "color": "#10B981",
      "opacity": 0.06
     },
     "markArea": {
      "silent": true,
      "itemStyle": {
       "color": "#F59E0B",
       "opacity": 0.1
      },
      "label": {
       "show": false
      },
      "data": [
       [
        {
         "xAxis": "2030",
         "yAxis": 0.752
        },
        {
         "xAxis": "2061",
         "yAxis": 0.815
        }
       ]
      ]
     },
     "markLine": {
      "symbol": "none",
      "silent": true,
      "lineStyle": {
       "color": "#F59E0B",
       "width": 1.4,
       "type": "dashed"
      },
      "label": {
       "show": true,
       "position": "insideStartBottom",
       "color": "#F59E0B",
       "fontSize": 11.5,
       "formatter": "0.800 极高人类发展水平门槛"
      },
      "data": [
       {
        "xAxis": "1990",
        "yAxis": 0.8
       },
       {
        "xAxis": "2061",
        "yAxis": 0.8
       }
      ]
     }
    },
    {
     "name": "按 1999–2019 年趋势外推",
     "type": "line",
     "data": [
      [
       29,
       0.744
      ],
      [
       30,
       0.749
      ],
      [
       31,
       0.7539
      ],
      [
       32,
       0.7589
      ],
      [
       33,
       0.7638
      ],
      [
       34,
       0.7688
      ],
      [
       35,
       0.7737
      ],
      [
       36,
       0.7786
      ],
      [
       37,
       0.7836
      ],
      [
       38,
       0.7885
      ],
      [
       39,
       0.7935
      ],
      [
       40,
       0.7984
      ]
     ],
     "symbol": "none",
     "z": 6,
     "lineStyle": {
      "width": 2.2,
      "color": "#64748B",
      "type": "dashed"
     },
     "markPoint": {
      "symbol": "circle",
      "symbolSize": 10,
      "silent": true,
      "z": 8,
      "itemStyle": {
       "color": "#0E141B",
       "stroke": "#64748B",
       "lineWidth": 2.5
      },
      "label": {
       "show": true,
       "position": "top",
       "distance": 12,
       "color": "#F1F5F9",
       "fontSize": 12.5,
       "fontWeight": 600,
       "backgroundColor": "#0E141B",
       "padding": [
        3,
        7
       ],
       "borderRadius": 4,
       "formatter": "原预测 约 2030 年"
      },
      "data": [
       {
        "name": "x",
        "coord": [
         40,
         0.7984
        ]
       }
      ]
     }
    },
    {
     "name": "按当前速度推算",
     "type": "line",
     "data": [
      [
       30,
       0.741
      ],
      [
       31,
       0.742
      ],
      [
       32,
       0.754
      ],
      [
       33,
       0.76
      ],
      [
       34,
       0.763
      ],
      [
       35,
       0.764
      ],
      [
       36,
       0.765
      ],
      [
       37,
       0.766
      ],
      [
       38,
       0.767
      ],
      [
       39,
       0.768
      ],
      [
       40,
       0.769
      ],
      [
       41,
       0.77
      ],
      [
       42,
       0.771
      ],
      [
       43,
       0.772
      ],
      [
       44,
       0.773
      ],
      [
       45,
       0.774
      ],
      [
       46,
       0.775
      ],
      [
       47,
       0.776
      ],
      [
       48,
       0.777
      ],
      [
       49,
       0.778
      ],
      [
       50,
       0.779
      ],
      [
       51,
       0.78
      ],
      [
       52,
       0.781
      ],
      [
       53,
       0.782
      ],
      [
       54,
       0.783
      ],
      [
       55,
       0.784
      ],
      [
       56,
       0.785
      ],
      [
       57,
       0.786
      ],
      [
       58,
       0.787
      ],
      [
       59,
       0.788
      ],
      [
       60,
       0.789
      ],
      [
       61,
       0.79
      ],
      [
       62,
       0.791
      ],
      [
       63,
       0.792
      ],
      [
       64,
       0.793
      ],
      [
       65,
       0.794
      ],
      [
       66,
       0.795
      ],
      [
       67,
       0.796
      ],
      [
       68,
       0.797
      ],
      [
       69,
       0.798
      ],
      [
       70,
       0.799
      ],
      [
       71,
       0.8
      ]
     ],
     "symbol": "none",
     "z": 6,
     "lineStyle": {
      "width": 2.2,
      "color": "#F59E0B",
      "type": "dashed"
     },
     "markPoint": {
      "symbol": "circle",
      "symbolSize": 10,
      "silent": true,
      "z": 8,
      "itemStyle": {
       "color": "#F59E0B"
      },
      "label": {
       "show": true,
       "position": "bottom",
       "distance": 12,
       "color": "#F59E0B",
       "fontSize": 12.5,
       "fontWeight": 700,
       "backgroundColor": "#0E141B",
       "padding": [
        3,
        7
       ],
       "borderRadius": 4,
       "formatter": "当前速度 约 2060 年"
      },
      "data": [
       {
        "name": "x",
        "coord": [
         71,
         0.8
        ]
       }
      ]
     }
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 590,
     "top": 92,
     "style": {
      "text": "推迟约 30 年",
      "fill": "#F59E0B",
      "fontSize": 14,
      "fontWeight": 700,
      "align": "center"
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "rect",
     "shape": {
      "x": 118,
      "y": 440,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#10B981"
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 139,
     "top": 437,
     "style": {
      "text": "已观测全球 HDI",
      "fill": "#F1F5F9",
      "fontSize": 12
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "rect",
     "shape": {
      "x": 251.88,
      "y": 440,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#64748B"
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 272.88,
     "top": 437,
     "style": {
      "text": "按 1999–2019 年趋势外推",
      "fill": "#F1F5F9",
      "fontSize": 12
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "rect",
     "shape": {
      "x": 444.79999999999995,
      "y": 440,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#F59E0B"
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 465.79999999999995,
     "top": 437,
     "style": {
      "text": "按当前速度推算",
      "fill": "#F1F5F9",
      "fontSize": 12
     },
     "silent": true,
     "z": 40
    },
    {
     "type": "text",
     "left": 26,
     "bottom": 10,
     "style": {
      "text": "数据来源：UNDP《2026 年人类发展报告》统计附表与完整时间序列；全球 HDI 为世界口径",
      "fill": "#8FA1B3",
      "fontSize": 10.5
     },
     "silent": true,
     "z": 40
    }
   ]
  },
  "meta": {
   "title": "全球人类发展指数：2020 年后的分岔，与极高门槛被推迟的 30 年",
   "cat": "trend",
   "keywords": [
    "人类发展指数",
    "HDI",
    "全球",
    "外推",
    "trend"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:全球人类发展指数：2020 年后的分岔，与极高门槛被推迟的 30 年。",
   "content": [
    "title.text",
    "xAxis.data",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "graphic[0].style.text",
    "graphic[2].style.text",
    "graphic[4].style.text",
    "graphic[6].style.text",
    "graphic[7].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552156368)",
   "size": [
    940,
    520
   ]
  }
 },
 "line-map-wilderness": {
  "option": {
   "backgroundColor": {
    "type": "linear",
    "x": 0,
    "y": 0,
    "x2": 0,
    "y2": 1,
    "colorStops": [
     {
      "offset": 0,
      "color": "#161030"
     },
     {
      "offset": 0.6,
      "color": "#0d0919"
     },
     {
      "offset": 1,
      "color": "#090710"
     }
    ]
   },
   "title": {
    "text": "GTA VI 的地图，七成是荒野",
    "left": "center",
    "top": 25,
    "textStyle": {
     "color": "#ffffff",
     "fontSize": 18,
     "fontWeight": "bold"
    }
   },
   "tooltip": {
    "trigger": "axis"
   },
   "legend": {
    "top": 58,
    "textStyle": {
     "color": "#e6edf3"
    }
   },
   "grid": {
    "left": "8%",
    "right": "8%",
    "top": 95,
    "bottom": 45,
    "containLabel": true
   },
   "xAxis": {
    "type": "category",
    "boundaryGap": false,
    "data": [
     "GTA III\n(自由城)",
     "Vice City\n(罪恶城)",
     "GTA IV\n(自由城)",
     "San Andreas\n(三城荒野)",
     "GTA V\n(洛圣都)",
     "GTA VI\n(Leonida州)"
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#2a2342"
     }
    },
    "axisLabel": {
     "color": "#e6edf3",
     "fontWeight": "bold",
     "interval": 0,
     "rotate": 18
    },
    "axisTick": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "yAxis": {
    "type": "value",
    "max": 100,
    "name": "占比 (%)",
    "nameTextStyle": {
     "color": "#94a3b8"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#161224",
      "type": "dashed"
     }
    },
    "axisLabel": {
     "color": "#94a3b8",
     "formatter": "{value}%"
    },
    "axisLine": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "axisTick": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    }
   },
   "series": [
    {
     "name": "城市建成区 (%)",
     "type": "line",
     "stack": "t",
     "smooth": false,
     "symbol": "circle",
     "symbolSize": 7,
     "itemStyle": {
      "color": "#ff2a85"
     },
     "lineStyle": {
      "width": 2.5,
      "color": "#ff2a85"
     },
     "areaStyle": {
      "color": {
       "type": "linear",
       "x": 0,
       "y": 0,
       "x2": 0,
       "y2": 1,
       "colorStops": [
        {
         "offset": 0,
         "color": "rgba(255, 106, 169, 0.75)"
        },
        {
         "offset": 1,
         "color": "rgba(255, 42, 133, 0.25)"
        }
       ]
      }
     },
     "label": {
      "show": true,
      "position": "insideTop",
      "distance": 6,
      "color": "#ffffff",
      "fontWeight": "bold",
      "formatter": "{c}%",
      "textBorderWidth": 0
     },
     "data": [
      85,
      72,
      88,
      45,
      32,
      28
     ]
    },
    {
     "name": "自然荒野 / 湿地 / 水域 (%)",
     "type": "line",
     "stack": "t",
     "smooth": false,
     "symbol": "circle",
     "symbolSize": 7,
     "itemStyle": {
      "color": "#00f0ff"
     },
     "lineStyle": {
      "width": 2.5,
      "color": "#00f0ff"
     },
     "areaStyle": {
      "color": {
       "type": "linear",
       "x": 0,
       "y": 0,
       "x2": 0,
       "y2": 1,
       "colorStops": [
        {
         "offset": 0,
         "color": "rgba(139, 247, 255, 0.8)"
        },
        {
         "offset": 1,
         "color": "rgba(0, 194, 216, 0.35)"
        }
       ]
      }
     },
     "label": {
      "show": false,
      "position": "insideTop",
      "distance": 6,
      "color": "#062a30",
      "fontWeight": "bold",
      "formatter": "{c}%",
      "textBorderWidth": 0
     },
     "data": [
      15,
      28,
      12,
      55,
      68,
      72
     ]
    }
   ]
  },
  "meta": {
   "title": "GTA VI 的地图，七成是荒野",
   "cat": "trend",
   "keywords": [
    "地图",
    "荒野",
    "GTA",
    "map",
    "wild"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:GTA VI 的地图，七成是荒野。",
   "content": [
    "title.text",
    "xAxis.data",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data"
   ],
   "source": "x-cmd/gallery#19 (comment 7552496821)"
  }
 },
 "line-photochemistry": {
  "option": {
   "backgroundColor": "#F2EDE3",
   "title": {
    "text": "盛夏晴天的“光化学接力赛”",
    "subtext": "上海 2026.7.13—7.19 晴热 7 天 · 逐小时均值",
    "left": "center",
    "top": 10,
    "textStyle": {
     "color": "#1F2421",
     "fontSize": 18,
     "fontWeight": 600
    },
    "subtextStyle": {
     "color": "#646D68",
     "fontSize": 12
    }
   },
   "textStyle": {
    "color": "#1F2421",
    "fontFamily": "ui-sans-serif,-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei','Hiragino Sans','Yu Gothic','Meiryo','Noto Sans JP','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif"
   },
   "graphic": [
    {
     "type": "text",
     "left": 24,
     "top": 534,
     "style": {
      "text": "数据源：Open-Meteo Air Quality (CAMS) · 本地时间",
      "fill": "#8C857B",
      "fontSize": 11
     }
    }
   ],
   "legend": {
    "bottom": 56,
    "textStyle": {
     "color": "#646D68"
    }
   },
   "grid": {
    "left": 64,
    "right": 64,
    "top": 92,
    "bottom": 112
   },
   "xAxis": {
    "type": "category",
    "data": [
     "0时",
     "1时",
     "2时",
     "3时",
     "4时",
     "5时",
     "6时",
     "7时",
     "8时",
     "9时",
     "10时",
     "11时",
     "12时",
     "13时",
     "14时",
     "15时",
     "16时",
     "17时",
     "18时",
     "19时",
     "20时",
     "21时",
     "22时",
     "23时"
    ],
    "axisLine": {
     "lineStyle": {
      "color": "#8C857B"
     }
    },
    "axisTick": {
     "show": false,
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "axisLabel": {
     "color": "#646D68",
     "interval": 3
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "yAxis": [
    {
     "type": "value",
     "axisLine": {
      "show": false,
      "lineStyle": {
       "color": "var(--d-baseline)"
      }
     },
     "axisLabel": {
      "color": "#646D68"
     },
     "splitLine": {
      "lineStyle": {
       "color": "#E0DACB",
       "type": "dashed"
      }
     },
     "name": "µg/m³",
     "nameTextStyle": {
      "color": "#646D68"
     },
     "axisTick": {
      "lineStyle": {
       "color": "var(--d-baseline)"
      }
     }
    },
    {
     "type": "value",
     "axisLine": {
      "show": false,
      "lineStyle": {
       "color": "var(--d-baseline)"
      }
     },
     "axisLabel": {
      "color": "#646D68"
     },
     "splitLine": {
      "show": false,
      "lineStyle": {
       "color": "var(--d-grid)"
      }
     },
     "name": "UV 指数",
     "nameTextStyle": {
      "color": "#646D68"
     },
     "axisTick": {
      "lineStyle": {
       "color": "var(--d-baseline)"
      }
     }
    }
   ],
   "series": [
    {
     "name": "NO₂ 前体物（左轴）",
     "type": "line",
     "data": [
      68.2,
      62.5,
      58.6,
      58.4,
      60.1,
      61.6,
      63,
      64.1,
      52.7,
      46.2,
      37.1,
      29.7,
      24.5,
      20.9,
      20.6,
      24.5,
      31.6,
      41.1,
      55.5,
      72.3,
      90.2,
      89,
      87,
      84.2
     ],
     "smooth": true,
     "symbol": "none",
     "lineStyle": {
      "color": "#D96B27",
      "width": 2.5
     },
     "itemStyle": {
      "color": "#D96B27"
     },
     "markPoint": {
      "data": [
       {
        "coord": [
         20,
         90.2
        ],
        "value": "晚高峰 NO₂ 峰值 90.2",
        "itemStyle": {
         "color": "#D96B27"
        }
       }
      ],
      "label": {
       "color": "#fff",
       "fontSize": 11,
       "backgroundColor": "#D96B27",
       "padding": [
        3,
        7
       ],
       "borderRadius": 3,
       "offset": [
        0,
        -18
       ]
      },
      "symbolSize": 1
     },
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "name": "紫外线指数（右轴）",
     "type": "line",
     "data": [
      0,
      0,
      0,
      0,
      0,
      0,
      0.3,
      1.1,
      3,
      5.2,
      7.3,
      8.4,
      8.5,
      7.5,
      5.8,
      3.8,
      2,
      0.7,
      0.1,
      0,
      0,
      0,
      0,
      0
     ],
     "yAxisIndex": 1,
     "smooth": true,
     "symbol": "none",
     "lineStyle": {
      "color": "#D49A2A",
      "width": 2,
      "type": "dashed"
     },
     "itemStyle": {
      "color": "#D49A2A"
     },
     "areaStyle": {
      "color": "rgba(212,154,42,0.08)"
     },
     "markPoint": {
      "data": [
       {
        "coord": [
         12,
         8.5
        ],
        "value": "UV 顶峰 8.5",
        "itemStyle": {
         "color": "#D49A2A"
        }
       }
      ],
      "label": {
       "color": "#fff",
       "fontSize": 11,
       "backgroundColor": "#D49A2A",
       "padding": [
        3,
        7
       ],
       "borderRadius": 3,
       "offset": [
        0,
        -18
       ]
      },
      "symbolSize": 1
     },
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "name": "地面臭氧（左轴）",
     "type": "line",
     "data": [
      60.6,
      59,
      56.3,
      50.4,
      43.7,
      39.7,
      38.4,
      39.7,
      63.6,
      84.7,
      114.4,
      143,
      170.3,
      196.1,
      210,
      205.4,
      188.6,
      167.9,
      142.3,
      113,
      80,
      74,
      65.1,
      58
     ],
     "smooth": true,
     "symbol": "circle",
     "symbolSize": 5,
     "lineStyle": {
      "color": "#3B6E9C",
      "width": 3.5
     },
     "itemStyle": {
      "color": "#3B6E9C"
     },
     "markArea": {
      "silent": true,
      "itemStyle": {
       "color": "rgba(59,110,156,0.08)"
      },
      "label": {
       "color": "#3B6E9C",
       "fontSize": 11,
       "position": "insideTop"
      },
      "data": [
       [
        {
         "name": "午后高臭氧时段",
         "xAxis": "13时"
        },
        {
         "xAxis": "17时"
        }
       ]
      ]
     },
     "markPoint": {
      "data": [
       {
        "coord": [
         14,
         210
        ],
        "value": "臭氧峰值 14时 210.0",
        "itemStyle": {
         "color": "#3B6E9C"
        }
       }
      ],
      "label": {
       "color": "#fff",
       "fontSize": 11,
       "backgroundColor": "#3B6E9C",
       "padding": [
        3,
        7
       ],
       "borderRadius": 3,
       "offset": [
        0,
        26
       ]
      },
      "symbolSize": 1
     },
     "markLine": {
      "silent": true,
      "symbol": "none",
      "lineStyle": {
       "color": "#2A7B76",
       "type": "dashed",
       "width": 1.5
      },
      "label": {
       "color": "#2A7B76",
       "fontSize": 11,
       "formatter": "国标 8 小时限值 160",
       "position": "insideStartTop"
      },
      "data": [
       {
        "yAxis": 160
       }
      ]
     },
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    }
   ]
  },
  "meta": {
   "title": "盛夏晴天的“光化学接力赛”",
   "cat": "trend",
   "keywords": [
    "光化学",
    "接力",
    "photochemistry"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:盛夏晴天的“光化学接力赛”。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis[0].name",
    "yAxis[1].name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "graphic[0].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552473511)"
  }
 },
 "line-stack-lifecycle": {
  "option": {
   "backgroundColor": "#121619",
   "textStyle": {
    "color": "#ECEFF1",
    "fontFamily": "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
   },
   "animation": false,
   "title": {
    "text": "2019–2035 年七个生态的版本功能维护期与仅打补丁期占比",
    "left": 26,
    "top": 6,
    "textStyle": {
     "color": "#ECEFF1",
     "fontSize": 18,
     "fontWeight": "bold",
     "lineHeight": 26
    }
   },
   "tooltip": {
    "trigger": "axis"
   },
   "grid": [
    {
     "left": 104,
     "top": 46,
     "width": 802,
     "height": 66,
     "show": false,
     "borderColor": "#242C33"
    },
    {
     "left": 104,
     "top": 116,
     "width": 802,
     "height": 66,
     "show": false,
     "borderColor": "#242C33"
    },
    {
     "left": 104,
     "top": 186,
     "width": 802,
     "height": 66,
     "show": false,
     "borderColor": "#242C33"
    },
    {
     "left": 104,
     "top": 256,
     "width": 802,
     "height": 66,
     "show": false,
     "borderColor": "#242C33"
    },
    {
     "left": 104,
     "top": 326,
     "width": 802,
     "height": 66,
     "show": false,
     "borderColor": "#242C33"
    },
    {
     "left": 104,
     "top": 396,
     "width": 802,
     "height": 66,
     "show": false,
     "borderColor": "#242C33"
    },
    {
     "left": 104,
     "top": 466,
     "width": 802,
     "height": 66,
     "show": false,
     "borderColor": "#242C33"
    }
   ],
   "xAxis": [
    {
     "gridIndex": 0,
     "type": "category",
     "data": [
      "2019 上半年",
      "2019 下半年",
      "2020 上半年",
      "2020 下半年",
      "2021 上半年",
      "2021 下半年",
      "2022 上半年",
      "2022 下半年",
      "2023 上半年",
      "2023 下半年",
      "2024 上半年",
      "2024 下半年",
      "2025 上半年",
      "2025 下半年",
      "2026 上半年",
      "2026 下半年",
      "2027 上半年",
      "2027 下半年",
      "2028 上半年",
      "2028 下半年",
      "2029 上半年",
      "2029 下半年",
      "2030 上半年",
      "2030 下半年",
      "2031 上半年",
      "2031 下半年",
      "2032 上半年",
      "2032 下半年",
      "2033 上半年",
      "2033 下半年",
      "2034 上半年",
      "2034 下半年",
      "2035 上半年",
      "2035 下半年"
     ],
     "boundaryGap": false,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 10,
      "interval": 5,
      "hideOverlap": true
     },
     "splitLine": {
      "show": false
     }
    },
    {
     "gridIndex": 1,
     "type": "category",
     "data": [
      "2019 上半年",
      "2019 下半年",
      "2020 上半年",
      "2020 下半年",
      "2021 上半年",
      "2021 下半年",
      "2022 上半年",
      "2022 下半年",
      "2023 上半年",
      "2023 下半年",
      "2024 上半年",
      "2024 下半年",
      "2025 上半年",
      "2025 下半年",
      "2026 上半年",
      "2026 下半年",
      "2027 上半年",
      "2027 下半年",
      "2028 上半年",
      "2028 下半年",
      "2029 上半年",
      "2029 下半年",
      "2030 上半年",
      "2030 下半年",
      "2031 上半年",
      "2031 下半年",
      "2032 上半年",
      "2032 下半年",
      "2033 上半年",
      "2033 下半年",
      "2034 上半年",
      "2034 下半年",
      "2035 上半年",
      "2035 下半年"
     ],
     "boundaryGap": false,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 10,
      "interval": 5,
      "hideOverlap": true
     },
     "splitLine": {
      "show": false
     }
    },
    {
     "gridIndex": 2,
     "type": "category",
     "data": [
      "2019 上半年",
      "2019 下半年",
      "2020 上半年",
      "2020 下半年",
      "2021 上半年",
      "2021 下半年",
      "2022 上半年",
      "2022 下半年",
      "2023 上半年",
      "2023 下半年",
      "2024 上半年",
      "2024 下半年",
      "2025 上半年",
      "2025 下半年",
      "2026 上半年",
      "2026 下半年",
      "2027 上半年",
      "2027 下半年",
      "2028 上半年",
      "2028 下半年",
      "2029 上半年",
      "2029 下半年",
      "2030 上半年",
      "2030 下半年",
      "2031 上半年",
      "2031 下半年",
      "2032 上半年",
      "2032 下半年",
      "2033 上半年",
      "2033 下半年",
      "2034 上半年",
      "2034 下半年",
      "2035 上半年",
      "2035 下半年"
     ],
     "boundaryGap": false,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 10,
      "interval": 5,
      "hideOverlap": true
     },
     "splitLine": {
      "show": false
     }
    },
    {
     "gridIndex": 3,
     "type": "category",
     "data": [
      "2019 上半年",
      "2019 下半年",
      "2020 上半年",
      "2020 下半年",
      "2021 上半年",
      "2021 下半年",
      "2022 上半年",
      "2022 下半年",
      "2023 上半年",
      "2023 下半年",
      "2024 上半年",
      "2024 下半年",
      "2025 上半年",
      "2025 下半年",
      "2026 上半年",
      "2026 下半年",
      "2027 上半年",
      "2027 下半年",
      "2028 上半年",
      "2028 下半年",
      "2029 上半年",
      "2029 下半年",
      "2030 上半年",
      "2030 下半年",
      "2031 上半年",
      "2031 下半年",
      "2032 上半年",
      "2032 下半年",
      "2033 上半年",
      "2033 下半年",
      "2034 上半年",
      "2034 下半年",
      "2035 上半年",
      "2035 下半年"
     ],
     "boundaryGap": false,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 10,
      "interval": 5,
      "hideOverlap": true
     },
     "splitLine": {
      "show": false
     }
    },
    {
     "gridIndex": 4,
     "type": "category",
     "data": [
      "2019 上半年",
      "2019 下半年",
      "2020 上半年",
      "2020 下半年",
      "2021 上半年",
      "2021 下半年",
      "2022 上半年",
      "2022 下半年",
      "2023 上半年",
      "2023 下半年",
      "2024 上半年",
      "2024 下半年",
      "2025 上半年",
      "2025 下半年",
      "2026 上半年",
      "2026 下半年",
      "2027 上半年",
      "2027 下半年",
      "2028 上半年",
      "2028 下半年",
      "2029 上半年",
      "2029 下半年",
      "2030 上半年",
      "2030 下半年",
      "2031 上半年",
      "2031 下半年",
      "2032 上半年",
      "2032 下半年",
      "2033 上半年",
      "2033 下半年",
      "2034 上半年",
      "2034 下半年",
      "2035 上半年",
      "2035 下半年"
     ],
     "boundaryGap": false,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 10,
      "interval": 5,
      "hideOverlap": true
     },
     "splitLine": {
      "show": false
     }
    },
    {
     "gridIndex": 5,
     "type": "category",
     "data": [
      "2019 上半年",
      "2019 下半年",
      "2020 上半年",
      "2020 下半年",
      "2021 上半年",
      "2021 下半年",
      "2022 上半年",
      "2022 下半年",
      "2023 上半年",
      "2023 下半年",
      "2024 上半年",
      "2024 下半年",
      "2025 上半年",
      "2025 下半年",
      "2026 上半年",
      "2026 下半年",
      "2027 上半年",
      "2027 下半年",
      "2028 上半年",
      "2028 下半年",
      "2029 上半年",
      "2029 下半年",
      "2030 上半年",
      "2030 下半年",
      "2031 上半年",
      "2031 下半年",
      "2032 上半年",
      "2032 下半年",
      "2033 上半年",
      "2033 下半年",
      "2034 上半年",
      "2034 下半年",
      "2035 上半年",
      "2035 下半年"
     ],
     "boundaryGap": false,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 10,
      "interval": 5,
      "hideOverlap": true
     },
     "splitLine": {
      "show": false
     }
    },
    {
     "gridIndex": 6,
     "type": "category",
     "data": [
      "2019 上半年",
      "2019 下半年",
      "2020 上半年",
      "2020 下半年",
      "2021 上半年",
      "2021 下半年",
      "2022 上半年",
      "2022 下半年",
      "2023 上半年",
      "2023 下半年",
      "2024 上半年",
      "2024 下半年",
      "2025 上半年",
      "2025 下半年",
      "2026 上半年",
      "2026 下半年",
      "2027 上半年",
      "2027 下半年",
      "2028 上半年",
      "2028 下半年",
      "2029 上半年",
      "2029 下半年",
      "2030 上半年",
      "2030 下半年",
      "2031 上半年",
      "2031 下半年",
      "2032 上半年",
      "2032 下半年",
      "2033 上半年",
      "2033 下半年",
      "2034 上半年",
      "2034 下半年",
      "2035 上半年",
      "2035 下半年"
     ],
     "boundaryGap": false,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": true,
      "color": "#90A4AE",
      "fontSize": 10,
      "interval": 5,
      "hideOverlap": true
     },
     "splitLine": {
      "show": false
     }
    }
   ],
   "yAxis": [
    {
     "gridIndex": 0,
     "type": "value",
     "min": 0,
     "max": 100,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": true,
      "color": "#90A4AE",
      "fontSize": 9.5,
      "formatter": "{value}%"
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#242C33"
      }
     }
    },
    {
     "gridIndex": 1,
     "type": "value",
     "min": 0,
     "max": 100,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 9.5,
      "formatter": "{value}%"
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#242C33"
      }
     }
    },
    {
     "gridIndex": 2,
     "type": "value",
     "min": 0,
     "max": 100,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 9.5,
      "formatter": "{value}%"
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#242C33"
      }
     }
    },
    {
     "gridIndex": 3,
     "type": "value",
     "min": 0,
     "max": 100,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 9.5,
      "formatter": "{value}%"
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#242C33"
      }
     }
    },
    {
     "gridIndex": 4,
     "type": "value",
     "min": 0,
     "max": 100,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 9.5,
      "formatter": "{value}%"
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#242C33"
      }
     }
    },
    {
     "gridIndex": 5,
     "type": "value",
     "min": 0,
     "max": 100,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 9.5,
      "formatter": "{value}%"
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#242C33"
      }
     }
    },
    {
     "gridIndex": 6,
     "type": "value",
     "min": 0,
     "max": 100,
     "axisLine": {
      "show": false
     },
     "axisTick": {
      "show": false
     },
     "axisLabel": {
      "show": false,
      "color": "#90A4AE",
      "fontSize": 9.5,
      "formatter": "{value}%"
     },
     "splitLine": {
      "show": true,
      "lineStyle": {
       "color": "#242C33"
      }
     }
    }
   ],
   "series": [
    {
     "name": "PHP 功能维护期",
     "type": "line",
     "xAxisIndex": 0,
     "yAxisIndex": 0,
     "stack": "s0",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      50,
      66.7,
      66.7,
      66.7,
      66.7,
      66.7,
      66.7,
      66.7,
      66.7,
      66.7,
      66.7,
      66.7,
      50,
      50,
      50,
      50,
      50,
      50,
      33.3,
      33.3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#38B2AC"
     },
     "areaStyle": {
      "color": "#38B2AC"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "PHP 仅打补丁期",
     "type": "line",
     "xAxisIndex": 0,
     "yAxisIndex": 0,
     "stack": "s0",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      50,
      33.3,
      33.3,
      33.3,
      33.3,
      33.3,
      33.3,
      33.3,
      33.3,
      33.3,
      33.3,
      33.3,
      50,
      50,
      50,
      50,
      50,
      50,
      66.7,
      66.7,
      100,
      100,
      100,
      100,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#E09F3E"
     },
     "areaStyle": {
      "color": "#E09F3E"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Python 功能维护期",
     "type": "line",
     "xAxisIndex": 1,
     "yAxisIndex": 1,
     "stack": "s1",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      80,
      75,
      80,
      50,
      50,
      25,
      50,
      25,
      40,
      25,
      40,
      20,
      40,
      20,
      40,
      40,
      40,
      40,
      25,
      25,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#38B2AC"
     },
     "areaStyle": {
      "color": "#38B2AC"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Python 仅打补丁期",
     "type": "line",
     "xAxisIndex": 1,
     "yAxisIndex": 1,
     "stack": "s1",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      20,
      25,
      20,
      50,
      50,
      75,
      50,
      75,
      60,
      75,
      60,
      80,
      60,
      80,
      60,
      60,
      60,
      60,
      75,
      75,
      100,
      100,
      100,
      100,
      100,
      100,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#E09F3E"
     },
     "areaStyle": {
      "color": "#E09F3E"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Node.js 功能维护期",
     "type": "line",
     "xAxisIndex": 2,
     "yAxisIndex": 2,
     "stack": "s2",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      75,
      66.7,
      100,
      66.7,
      50,
      66.7,
      50,
      66.7,
      50,
      66.7,
      66.7,
      66.7,
      50,
      66.7,
      50,
      66.7,
      33.3,
      50,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#38B2AC"
     },
     "areaStyle": {
      "color": "#38B2AC"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Node.js 仅打补丁期",
     "type": "line",
     "xAxisIndex": 2,
     "yAxisIndex": 2,
     "stack": "s2",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      25,
      33.3,
      0,
      33.3,
      50,
      33.3,
      50,
      33.3,
      50,
      33.3,
      33.3,
      33.3,
      50,
      33.3,
      50,
      33.3,
      66.7,
      50,
      100,
      100,
      100,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#E09F3E"
     },
     "areaStyle": {
      "color": "#E09F3E"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Debian 功能维护期",
     "type": "line",
     "xAxisIndex": 3,
     "yAxisIndex": 3,
     "stack": "s3",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      50,
      50,
      66.7,
      100,
      50,
      50,
      66.7,
      66.7,
      50,
      66.7,
      66.7,
      100,
      50,
      50,
      66.7,
      66.7,
      50,
      50,
      50,
      100,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#38B2AC"
     },
     "areaStyle": {
      "color": "#38B2AC"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Debian 仅打补丁期",
     "type": "line",
     "xAxisIndex": 3,
     "yAxisIndex": 3,
     "stack": "s3",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      50,
      50,
      33.3,
      0,
      50,
      50,
      33.3,
      33.3,
      50,
      33.3,
      33.3,
      0,
      50,
      50,
      33.3,
      33.3,
      50,
      50,
      50,
      0,
      100,
      100,
      100,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#E09F3E"
     },
     "areaStyle": {
      "color": "#E09F3E"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "MySQL 功能维护期",
     "type": "line",
     "xAxisIndex": 4,
     "yAxisIndex": 4,
     "stack": "s4",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      66.7,
      66.7,
      66.7,
      66.7,
      33.3,
      50,
      50,
      50,
      50,
      50,
      100,
      100,
      100,
      66.7,
      66.7,
      100,
      100,
      100,
      100,
      100,
      100,
      50,
      50,
      50,
      50,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#38B2AC"
     },
     "areaStyle": {
      "color": "#38B2AC"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "MySQL 仅打补丁期",
     "type": "line",
     "xAxisIndex": 4,
     "yAxisIndex": 4,
     "stack": "s4",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      33.3,
      33.3,
      33.3,
      33.3,
      66.7,
      50,
      50,
      50,
      50,
      50,
      0,
      0,
      0,
      33.3,
      33.3,
      0,
      0,
      0,
      0,
      0,
      0,
      50,
      50,
      50,
      50,
      100,
      100,
      100,
      100,
      100,
      100,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#E09F3E"
     },
     "areaStyle": {
      "color": "#E09F3E"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Redis 功能维护期",
     "type": "line",
     "xAxisIndex": 5,
     "yAxisIndex": 5,
     "stack": "s5",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      100,
      100,
      100,
      50,
      50,
      33.3,
      33.3,
      50,
      50,
      50,
      33.3,
      33.3,
      33.3,
      25,
      16.7,
      12.5,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#38B2AC"
     },
     "areaStyle": {
      "color": "#38B2AC"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Redis 仅打补丁期",
     "type": "line",
     "xAxisIndex": 5,
     "yAxisIndex": 5,
     "stack": "s5",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      0,
      0,
      0,
      50,
      50,
      66.7,
      66.7,
      50,
      50,
      50,
      66.7,
      66.7,
      66.7,
      75,
      83.3,
      87.5,
      100,
      100,
      100,
      100,
      100,
      100,
      100,
      100,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#E09F3E"
     },
     "areaStyle": {
      "color": "#E09F3E"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Kubernetes 功能维护期",
     "type": "line",
     "xAxisIndex": 6,
     "yAxisIndex": 6,
     "stack": "s6",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      0,
      0,
      100,
      100,
      100,
      100,
      75,
      100,
      75,
      75,
      75,
      100,
      75,
      75,
      75,
      100,
      66.7,
      100,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#38B2AC"
     },
     "areaStyle": {
      "color": "#38B2AC"
     },
     "emphasis": {
      "focus": "none"
     }
    },
    {
     "name": "Kubernetes 仅打补丁期",
     "type": "line",
     "xAxisIndex": 6,
     "yAxisIndex": 6,
     "stack": "s6",
     "smooth": 0.3,
     "symbol": "none",
     "data": [
      0,
      0,
      0,
      0,
      0,
      0,
      25,
      0,
      25,
      25,
      25,
      0,
      25,
      25,
      25,
      0,
      33.3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
     ],
     "lineStyle": {
      "width": 0,
      "color": "#E09F3E"
     },
     "areaStyle": {
      "color": "#E09F3E"
     },
     "emphasis": {
      "focus": "none"
     }
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 26,
     "top": 71,
     "style": {
      "text": "PHP",
      "fill": "#ECEFF1",
      "fontSize": 12,
      "fontWeight": "bold"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 26,
     "top": 141,
     "style": {
      "text": "Python",
      "fill": "#ECEFF1",
      "fontSize": 12,
      "fontWeight": "bold"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 26,
     "top": 211,
     "style": {
      "text": "Node.js",
      "fill": "#ECEFF1",
      "fontSize": 12,
      "fontWeight": "bold"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 26,
     "top": 281,
     "style": {
      "text": "Debian",
      "fill": "#ECEFF1",
      "fontSize": 12,
      "fontWeight": "bold"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 26,
     "top": 351,
     "style": {
      "text": "MySQL",
      "fill": "#ECEFF1",
      "fontSize": 12,
      "fontWeight": "bold"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 26,
     "top": 421,
     "style": {
      "text": "Redis",
      "fill": "#ECEFF1",
      "fontSize": 12,
      "fontWeight": "bold"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 26,
     "top": 491,
     "style": {
      "text": "Kubernetes",
      "fill": "#ECEFF1",
      "fontSize": 12,
      "fontWeight": "bold"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "rect",
     "shape": {
      "x": 26,
      "y": 624,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#38B2AC"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 46,
     "top": 621,
     "style": {
      "text": "功能维护期：还能加特性、修 bug",
      "fill": "#ECEFF1",
      "fontSize": 11.5
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "rect",
     "shape": {
      "x": 245.26,
      "y": 624,
      "width": 14,
      "height": 9
     },
     "style": {
      "fill": "#E09F3E"
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 265.26,
     "top": 621,
     "style": {
      "text": "仅打补丁期：功能冻结，只发安全补丁",
      "fill": "#ECEFF1",
      "fontSize": 11.5
     },
     "silent": true,
     "z": 20
    },
    {
     "type": "text",
     "left": 26,
     "bottom": 8,
     "style": {
      "text": "数据源：endoflife.date 官方生命周期 API（统计基准日：2026-11-30）",
      "fill": "#64748B",
      "fontSize": 10.5
     },
     "silent": true,
     "z": 20
    }
   ]
  },
  "meta": {
   "title": "2019–2035 年七个生态的版本功能维护期与仅打补丁期占比",
   "cat": "trend",
   "keywords": [
    "生命周期",
    "维护期",
    "生态",
    "lifecycle",
    "stack"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:2019–2035 年七个生态的版本功能维护期与仅打补丁期占比。",
   "content": [
    "title.text",
    "xAxis[0].data",
    "xAxis[1].data",
    "xAxis[2].data",
    "xAxis[3].data",
    "xAxis[4].data",
    "xAxis[5].data",
    "xAxis[6].data",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "series[3].name",
    "series[3].type",
    "series[3].data",
    "series[4].name",
    "series[4].type",
    "series[4].data",
    "series[5].name",
    "series[5].type",
    "series[5].data",
    "series[6].name",
    "series[6].type",
    "series[6].data",
    "series[7].name",
    "series[7].type",
    "series[7].data",
    "series[8].name",
    "series[8].type",
    "series[8].data",
    "series[9].name",
    "series[9].type",
    "series[9].data",
    "series[10].name",
    "series[10].type",
    "series[10].data",
    "series[11].name",
    "series[11].type",
    "series[11].data",
    "series[12].name",
    "series[12].type",
    "series[12].data",
    "series[13].name",
    "series[13].type",
    "series[13].data",
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[2].style.text",
    "graphic[3].style.text",
    "graphic[4].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[8].style.text",
    "graphic[10].style.text",
    "graphic[11].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552278535)",
   "size": [
    940,
    660
   ]
  }
 },
 "map-cables": {
  "option": {
   "backgroundColor": "#FAF8F5",
   "textStyle": {
    "color": "#1F2421"
   },
   "title": {
    "text": "洲际流量高度挤在少数海峡与枢纽",
    "left": "center",
    "top": 10,
    "textStyle": {
     "fontSize": 19,
     "color": "#1F2421"
    },
    "subtext": "516 套海缆 · 1405 个登陆点 · 气泡越大接入越多",
    "subtextStyle": {
     "fontSize": 12,
     "color": "#646D68"
    }
   },
   "grid": {
    "left": 46,
    "right": 24,
    "top": 88,
    "bottom": 58
   },
   "xAxis": {
    "type": "value",
    "min": -180,
    "max": 180,
    "interval": 60,
    "axisLabel": {
     "color": "#9A948A",
     "fontSize": 10,
     "formatter": "{value}°"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#E6E2DC",
      "type": "dashed"
     }
    },
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    }
   },
   "yAxis": {
    "type": "value",
    "min": -58,
    "max": 76,
    "interval": 22.5,
    "axisLabel": {
     "color": "#9A948A",
     "fontSize": 10,
     "formatter": "{value}°"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#E6E2DC",
      "type": "dashed"
     }
    },
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    }
   },
   "tooltip": {
    "formatter": "{b} 条接入"
   },
   "series": [
    {
     "type": "line",
     "data": [
      [
       -68,
       -54
      ],
      [
       -65,
       -55
      ],
      [
       -69,
       -55
      ],
      [
       -75,
       -53
      ],
      [
       -68,
       -53
      ],
      [
       -68,
       -54
      ],
      null,
      [
       145,
       -41
      ],
      [
       148,
       -41
      ],
      [
       146,
       -44
      ],
      [
       145,
       -41
      ],
      [
       145,
       -41
      ],
      null,
      [
       173,
       -41
      ],
      [
       173,
       -44
      ],
      [
       167,
       -46
      ],
      [
       173,
       -40
      ],
      [
       173,
       -41
      ],
      null,
      [
       175,
       -36
      ],
      [
       179,
       -38
      ],
      [
       175,
       -42
      ],
      [
       173,
       -35
      ],
      [
       174,
       -35
      ],
      [
       175,
       -36
      ],
      null,
      [
       50,
       -14
      ],
      [
       47,
       -25
      ],
      [
       44,
       -24
      ],
      [
       44,
       -16
      ],
      [
       50,
       -13
      ],
      [
       50,
       -14
      ],
      null,
      [
       144,
       -14
      ],
      [
       154,
       -28
      ],
      [
       150,
       -37
      ],
      [
       146,
       -39
      ],
      [
       141,
       -38
      ],
      [
       138,
       -34
      ],
      [
       137,
       -35
      ],
      [
       138,
       -33
      ],
      [
       136,
       -35
      ],
      [
       131,
       -31
      ],
      [
       117,
       -35
      ],
      [
       113,
       -24
      ],
      [
       114,
       -22
      ],
      [
       121,
       -20
      ],
      [
       126,
       -14
      ],
      [
       130,
       -15
      ],
      [
       132,
       -11
      ],
      [
       136,
       -12
      ],
      [
       136,
       -15
      ],
      [
       140,
       -18
      ],
      [
       142,
       -11
      ],
      [
       144,
       -13
      ],
      [
       144,
       -14
      ],
      null,
      [
       109,
       -7
      ],
      [
       116,
       -8
      ],
      [
       106,
       -7
      ],
      [
       106,
       -6
      ],
      [
       108,
       -6
      ],
      [
       109,
       -7
      ],
      null,
      [
       152,
       -5
      ],
      [
       148,
       -5
      ],
      [
       152,
       -5
      ],
      [
       152,
       -5
      ],
      null,
      [
       134,
       -1
      ],
      [
       135,
       -3
      ],
      [
       138,
       -2
      ],
      [
       145,
       -4
      ],
      [
       151,
       -10
      ],
      [
       145,
       -8
      ],
      [
       143,
       -9
      ],
      [
       138,
       -8
      ],
      [
       138,
       -5
      ],
      [
       133,
       -4
      ],
      [
       134,
       -2
      ],
      [
       131,
       -1
      ],
      [
       134,
       -1
      ],
      [
       134,
       -1
      ],
      null,
      [
       125,
       1
      ],
      [
       120,
       0
      ],
      [
       123,
       -1
      ],
      [
       122,
       -2
      ],
      [
       123,
       -5
      ],
      [
       121,
       -3
      ],
      [
       119,
       -5
      ],
      [
       120,
       1
      ],
      [
       125,
       2
      ],
      [
       125,
       1
      ],
      null,
      [
       106,
       -6
      ],
      [
       95,
       5
      ],
      [
       102,
       1
      ],
      [
       106,
       -4
      ],
      [
       106,
       -6
      ],
      null,
      [
       118,
       2
      ],
      [
       119,
       1
      ],
      [
       115,
       -4
      ],
      [
       110,
       -3
      ],
      [
       109,
       1
      ],
      [
       117,
       7
      ],
      [
       119,
       5
      ],
      [
       118,
       2
      ],
      [
       118,
       2
      ],
      null,
      [
       126,
       8
      ],
      [
       125,
       6
      ],
      [
       122,
       7
      ],
      [
       126,
       9
      ],
      [
       126,
       8
      ],
      null,
      [
       81,
       6
      ],
      [
       80,
       10
      ],
      [
       82,
       6
      ],
      [
       81,
       6
      ],
      null,
      [
       121,
       19
      ],
      [
       124,
       13
      ],
      [
       121,
       14
      ],
      [
       121,
       19
      ],
      [
       121,
       19
      ],
      null,
      [
       -73,
       20
      ],
      [
       -68,
       19
      ],
      [
       -71,
       18
      ],
      [
       -74,
       18
      ],
      [
       -72,
       19
      ],
      [
       -73,
       20
      ],
      [
       -73,
       20
      ],
      null,
      [
       -80,
       23
      ],
      [
       -75,
       20
      ],
      [
       -85,
       22
      ],
      [
       -81,
       23
      ],
      [
       -80,
       23
      ],
      null,
      [
       135,
       34
      ],
      [
       133,
       33
      ],
      [
       134,
       34
      ],
      [
       135,
       34
      ],
      null,
      [
       141,
       37
      ],
      [
       136,
       33
      ],
      [
       131,
       34
      ],
      [
       131,
       31
      ],
      [
       129,
       33
      ],
      [
       139,
       38
      ],
      [
       140,
       41
      ],
      [
       141,
       38
      ],
      [
       141,
       37
      ],
      null,
      [
       144,
       44
      ],
      [
       146,
       43
      ],
      [
       140,
       42
      ],
      [
       142,
       46
      ],
      [
       143,
       45
      ],
      [
       144,
       44
      ],
      null,
      [
       -124,
       49
      ],
      [
       -128,
       50
      ],
      [
       -124,
       49
      ],
      [
       -124,
       49
      ],
      null,
      [
       -56,
       51
      ],
      [
       -53,
       47
      ],
      [
       -59,
       48
      ],
      [
       -56,
       51
      ],
      [
       -56,
       51
      ],
      null,
      [
       144,
       51
      ],
      [
       145,
       49
      ],
      [
       142,
       46
      ],
      [
       142,
       53
      ],
      [
       143,
       54
      ],
      [
       143,
       52
      ],
      [
       144,
       51
      ],
      null,
      [
       -7,
       52
      ],
      [
       -10,
       52
      ],
      [
       -10,
       54
      ],
      [
       -7,
       55
      ],
      [
       -6,
       53
      ],
      [
       -7,
       52
      ],
      null,
      [
       -3,
       59
      ],
      [
       -3,
       56
      ],
      [
       1,
       51
      ],
      [
       -5,
       50
      ],
      [
       -3,
       54
      ],
      [
       -6,
       57
      ],
      [
       -4,
       59
      ],
      [
       -3,
       59
      ],
      null,
      [
       -85,
       66
      ],
      [
       -80,
       64
      ],
      [
       -86,
       63
      ],
      [
       -87,
       64
      ],
      [
       -86,
       66
      ],
      [
       -85,
       66
      ],
      null,
      [
       -15,
       66
      ],
      [
       -14,
       65
      ],
      [
       -19,
       63
      ],
      [
       -24,
       66
      ],
      [
       -16,
       67
      ],
      [
       -15,
       66
      ],
      null,
      [
       -175,
       67
      ],
      [
       -170,
       66
      ],
      [
       -173,
       64
      ],
      [
       -180,
       65
      ],
      [
       -180,
       69
      ],
      [
       -175,
       67
      ],
      [
       -175,
       67
      ],
      null,
      [
       -91,
       69
      ],
      [
       -87,
       67
      ],
      [
       -86,
       70
      ],
      [
       -83,
       70
      ],
      [
       -81,
       68
      ],
      [
       -93,
       62
      ],
      [
       -95,
       59
      ],
      [
       -92,
       57
      ],
      [
       -82,
       55
      ],
      [
       -80,
       51
      ],
      [
       -80,
       55
      ],
      [
       -77,
       57
      ],
      [
       -78,
       62
      ],
      [
       -74,
       62
      ],
      [
       -68,
       58
      ],
      [
       -65,
       60
      ],
      [
       -56,
       52
      ],
      [
       -66,
       50
      ],
      [
       -71,
       47
      ],
      [
       -65,
       49
      ],
      [
       -64,
       46
      ],
      [
       -60,
       46
      ],
      [
       -65,
       44
      ],
      [
       -64,
       45
      ],
      [
       -67,
       45
      ],
      [
       -76,
       39
      ],
      [
       -76,
       37
      ],
      [
       -76,
       39
      ],
      [
       -76,
       36
      ],
      [
       -81,
       31
      ],
      [
       -80,
       25
      ],
      [
       -84,
       30
      ],
      [
       -97,
       28
      ],
      [
       -98,
       22
      ],
      [
       -96,
       19
      ],
      [
       -92,
       19
      ],
      [
       -87,
       22
      ],
      [
       -89,
       16
      ],
      [
       -83,
       15
      ],
      [
       -84,
       11
      ],
      [
       -81,
       9
      ],
      [
       -77,
       9
      ],
      [
       -72,
       12
      ],
      [
       -72,
       9
      ],
      [
       -70,
       12
      ],
      [
       -62,
       11
      ],
      [
       -57,
       6
      ],
      [
       -51,
       4
      ],
      [
       -50,
       0
      ],
      [
       -40,
       -3
      ],
      [
       -35,
       -7
      ],
      [
       -41,
       -22
      ],
      [
       -48,
       -25
      ],
      [
       -54,
       -34
      ],
      [
       -58,
       -34
      ],
      [
       -57,
       -37
      ],
      [
       -65,
       -41
      ],
      [
       -63,
       -43
      ],
      [
       -67,
       -46
      ],
      [
       -66,
       -48
      ],
      [
       -71,
       -54
      ],
      [
       -75,
       -52
      ],
      [
       -74,
       -47
      ],
      [
       -76,
       -47
      ],
      [
       -73,
       -42
      ],
      [
       -74,
       -43
      ],
      [
       -70,
       -20
      ],
      [
       -81,
       -6
      ],
      [
       -81,
       -1
      ],
      [
       -77,
       4
      ],
      [
       -78,
       8
      ],
      [
       -81,
       7
      ],
      [
       -87,
       13
      ],
      [
       -104,
       18
      ],
      [
       -114,
       32
      ],
      [
       -109,
       23
      ],
      [
       -112,
       25
      ],
      [
       -124,
       40
      ],
      [
       -125,
       48
      ],
      [
       -123,
       47
      ],
      [
       -123,
       49
      ],
      [
       -127,
       51
      ],
      [
       -134,
       58
      ],
      [
       -147,
       61
      ],
      [
       -152,
       59
      ],
      [
       -151,
       61
      ],
      [
       -165,
       54
      ],
      [
       -157,
       59
      ],
      [
       -162,
       59
      ],
      [
       -166,
       62
      ],
      [
       -161,
       65
      ],
      [
       -168,
       66
      ],
      [
       -162,
       66
      ],
      [
       -167,
       68
      ],
      [
       -157,
       71
      ],
      [
       -137,
       69
      ],
      [
       -128,
       70
      ],
      [
       -109,
       67
      ],
      [
       -106,
       69
      ],
      [
       -96,
       67
      ],
      [
       -94,
       69
      ],
      [
       -96,
       70
      ],
      [
       -95,
       72
      ],
      [
       -92,
       70
      ],
      [
       -91,
       69
      ],
      null,
      [
       -114,
       73
      ],
      [
       -108,
       72
      ],
      [
       -107,
       73
      ],
      [
       -101,
       70
      ],
      [
       -113,
       69
      ],
      [
       -117,
       70
      ],
      [
       -112,
       70
      ],
      [
       -119,
       72
      ],
      [
       -115,
       73
      ],
      [
       -114,
       73
      ],
      null,
      [
       -87,
       73
      ],
      [
       -68,
       70
      ],
      [
       -69,
       69
      ],
      [
       -62,
       67
      ],
      [
       -64,
       65
      ],
      [
       -68,
       66
      ],
      [
       -65,
       63
      ],
      [
       -79,
       65
      ],
      [
       -74,
       65
      ],
      [
       -73,
       68
      ],
      [
       -90,
       71
      ],
      [
       -89,
       73
      ],
      [
       -86,
       74
      ],
      [
       -87,
       73
      ],
      null,
      [
       -100,
       74
      ],
      [
       -97,
       74
      ],
      [
       -97,
       72
      ],
      [
       -102,
       73
      ],
      [
       -100,
       74
      ],
      null,
      [
       -93,
       73
      ],
      [
       -95,
       72
      ],
      [
       -95,
       74
      ],
      [
       -91,
       74
      ],
      [
       -92,
       73
      ],
      [
       -93,
       73
      ],
      null,
      [
       -120,
       71
      ],
      [
       -126,
       72
      ],
      [
       -125,
       74
      ],
      [
       -122,
       74
      ],
      [
       -116,
       73
      ],
      [
       -120,
       72
      ],
      [
       -120,
       71
      ],
      null,
      [
       145,
       76
      ],
      [
       139,
       75
      ],
      [
       138,
       76
      ],
      [
       141,
       76
      ],
      [
       145,
       76
      ],
      null,
      [
       -98,
       77
      ],
      [
       -98,
       75
      ],
      [
       -103,
       76
      ],
      [
       -99,
       77
      ],
      [
       -98,
       77
      ],
      null,
      [
       -108,
       76
      ],
      [
       -118,
       75
      ],
      [
       -109,
       77
      ],
      [
       -108,
       76
      ],
      null,
      [
       58,
       71
      ],
      [
       52,
       71
      ],
      [
       56,
       75
      ],
      [
       68,
       77
      ],
      [
       58,
       74
      ],
      [
       56,
       72
      ],
      [
       58,
       71
      ],
      null,
      [
       -95,
       77
      ],
      [
       -80,
       75
      ],
      [
       -88,
       74
      ],
      [
       -97,
       77
      ],
      [
       -95,
       77
      ],
      null,
      [
       107,
       77
      ],
      [
       114,
       76
      ],
      [
       109,
       74
      ],
      [
       127,
       74
      ],
      [
       131,
       71
      ],
      [
       140,
       73
      ],
      [
       161,
       69
      ],
      [
       179,
       69
      ],
      [
       180,
       65
      ],
      [
       177,
       65
      ],
      [
       179,
       63
      ],
      [
       164,
       60
      ],
      [
       162,
       55
      ],
      [
       157,
       51
      ],
      [
       156,
       57
      ],
      [
       164,
       63
      ],
      [
       157,
       61
      ],
      [
       155,
       59
      ],
      [
       142,
       59
      ],
      [
       135,
       55
      ],
      [
       141,
       52
      ],
      [
       138,
       46
      ],
      [
       128,
       40
      ],
      [
       129,
       35
      ],
      [
       126,
       34
      ],
      [
       125,
       40
      ],
      [
       121,
       39
      ],
      [
       122,
       41
      ],
      [
       118,
       39
      ],
      [
       122,
       37
      ],
      [
       119,
       35
      ],
      [
       122,
       32
      ],
      [
       122,
       28
      ],
      [
       116,
       23
      ],
      [
       106,
       20
      ],
      [
       109,
       13
      ],
      [
       105,
       9
      ],
      [
       100,
       13
      ],
      [
       99,
       9
      ],
      [
       104,
       1
      ],
      [
       98,
       8
      ],
      [
       97,
       17
      ],
      [
       94,
       16
      ],
      [
       91,
       23
      ],
      [
       80,
       16
      ],
      [
       78,
       8
      ],
      [
       73,
       21
      ],
      [
       70,
       21
      ],
      [
       66,
       25
      ],
      [
       57,
       26
      ],
      [
       48,
       30
      ],
      [
       52,
       24
      ],
      [
       56,
       26
      ],
      [
       60,
       22
      ],
      [
       55,
       17
      ],
      [
       43,
       13
      ],
      [
       35,
       30
      ],
      [
       34,
       28
      ],
      [
       32,
       30
      ],
      [
       43,
       12
      ],
      [
       51,
       11
      ],
      [
       39,
       -5
      ],
      [
       41,
       -15
      ],
      [
       35,
       -20
      ],
      [
       35,
       -24
      ],
      [
       28,
       -33
      ],
      [
       20,
       -35
      ],
      [
       12,
       -18
      ],
      [
       14,
       -11
      ],
      [
       9,
       -1
      ],
      [
       9,
       4
      ],
      [
       4,
       6
      ],
      [
       -9,
       5
      ],
      [
       -17,
       12
      ],
      [
       -17,
       22
      ],
      [
       -6,
       36
      ],
      [
       10,
       37
      ],
      [
       11,
       37
      ],
      [
       10,
       34
      ],
      [
       19,
       30
      ],
      [
       22,
       33
      ],
      [
       34,
       31
      ],
      [
       36,
       37
      ],
      [
       28,
       37
      ],
      [
       26,
       39
      ],
      [
       42,
       42
      ],
      [
       37,
       45
      ],
      [
       39,
       47
      ],
      [
       34,
       44
      ],
      [
       31,
       47
      ],
      [
       28,
       43
      ],
      [
       29,
       41
      ],
      [
       23,
       40
      ],
      [
       24,
       38
      ],
      [
       22,
       36
      ],
      [
       20,
       42
      ],
      [
       13,
       46
      ],
      [
       13,
       44
      ],
      [
       18,
       40
      ],
      [
       16,
       38
      ],
      [
       9,
       44
      ],
      [
       3,
       43
      ],
      [
       -2,
       37
      ],
      [
       -9,
       37
      ],
      [
       -9,
       43
      ],
      [
       -1,
       44
      ],
      [
       -5,
       49
      ],
      [
       8,
       54
      ],
      [
       9,
       57
      ],
      [
       11,
       58
      ],
      [
       11,
       54
      ],
      [
       20,
       54
      ],
      [
       22,
       57
      ],
      [
       24,
       57
      ],
      [
       23,
       59
      ],
      [
       29,
       60
      ],
      [
       21,
       61
      ],
      [
       22,
       63
      ],
      [
       25,
       65
      ],
      [
       22,
       66
      ],
      [
       18,
       63
      ],
      [
       19,
       60
      ],
      [
       16,
       56
      ],
      [
       13,
       55
      ],
      [
       10,
       59
      ],
      [
       6,
       59
      ],
      [
       5,
       62
      ],
      [
       25,
       71
      ],
      [
       40,
       68
      ],
      [
       40,
       66
      ],
      [
       33,
       67
      ],
      [
       37,
       64
      ],
      [
       44,
       66
      ],
      [
       43,
       69
      ],
      [
       46,
       67
      ],
      [
       60,
       68
      ],
      [
       61,
       70
      ],
      [
       69,
       68
      ],
      [
       67,
       71
      ],
      [
       73,
       73
      ],
      [
       72,
       66
      ],
      [
       75,
       68
      ],
      [
       73,
       71
      ],
      [
       75,
       73
      ],
      [
       82,
       72
      ],
      [
       81,
       74
      ],
      [
       105,
       77
      ],
      [
       107,
       77
      ],
      null,
      [
       -100,
       78
      ],
      [
       -105,
       78
      ],
      [
       -101,
       79
      ],
      [
       -100,
       78
      ],
      null,
      [
       105,
       78
      ],
      [
       99,
       78
      ],
      [
       105,
       79
      ],
      [
       105,
       78
      ],
      null,
      [
       18,
       80
      ],
      [
       22,
       79
      ],
      [
       16,
       77
      ],
      [
       10,
       80
      ],
      [
       17,
       80
      ],
      [
       18,
       80
      ],
      null,
      [
       51,
       81
      ],
      [
       45,
       81
      ],
      [
       52,
       81
      ],
      [
       51,
       81
      ],
      null,
      [
       100,
       79
      ],
      [
       91,
       80
      ],
      [
       100,
       80
      ],
      [
       100,
       79
      ],
      null,
      [
       -87,
       80
      ],
      [
       -91,
       78
      ],
      [
       -97,
       80
      ],
      [
       -88,
       80
      ],
      [
       -87,
       80
      ],
      null,
      [
       -68,
       83
      ],
      [
       -62,
       82
      ],
      [
       -77,
       79
      ],
      [
       -75,
       79
      ],
      [
       -80,
       77
      ],
      [
       -78,
       77
      ],
      [
       -86,
       76
      ],
      [
       -90,
       77
      ],
      [
       -85,
       78
      ],
      [
       -88,
       78
      ],
      [
       -85,
       79
      ],
      [
       -87,
       80
      ],
      [
       -82,
       80
      ],
      [
       -92,
       82
      ],
      [
       -71,
       83
      ],
      [
       -68,
       83
      ],
      null,
      [
       -27,
       84
      ],
      [
       -21,
       83
      ],
      [
       -31,
       82
      ],
      [
       -12,
       81
      ],
      [
       -20,
       80
      ],
      [
       -18,
       80
      ],
      [
       -20,
       79
      ],
      [
       -18,
       77
      ],
      [
       -22,
       77
      ],
      [
       -19,
       74
      ],
      [
       -25,
       72
      ],
      [
       -22,
       71
      ],
      [
       -26,
       70
      ],
      [
       -22,
       70
      ],
      [
       -40,
       65
      ],
      [
       -45,
       60
      ],
      [
       -52,
       64
      ],
      [
       -54,
       67
      ],
      [
       -51,
       70
      ],
      [
       -55,
       70
      ],
      [
       -51,
       71
      ],
      [
       -56,
       72
      ],
      [
       -55,
       73
      ],
      [
       -57,
       75
      ],
      [
       -73,
       78
      ],
      [
       -63,
       82
      ],
      [
       -35,
       84
      ],
      [
       -27,
       84
      ]
     ],
     "silent": true,
     "showSymbol": false,
     "z": 1,
     "lineStyle": {
      "color": "#CFC8BB",
      "width": 1
     },
     "tooltip": {
      "show": false
     }
    },
    {
     "name": "≥10 条",
     "type": "scatter",
     "data": [
      {
       "value": [
        104.02,
        1.07
       ],
       "name": "巴淡 15",
       "symbolSize": 15.6,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "left",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        72.88,
        19.08
       ],
       "name": "孟买 16",
       "symbolSize": 16,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "right",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        56.33,
        25.12
       ],
       "name": "富查伊拉 13",
       "symbolSize": 14.8,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "bottom",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        144.69,
        13.46
       ],
       "name": "关岛 10",
       "symbolSize": 13.5,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "right",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        39.18,
        21.48
       ],
       "name": "吉达 14",
       "symbolSize": 15.2,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "left",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        43.15,
        11.59
       ],
       "name": "吉布提 11",
       "symbolSize": 13.9,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "left",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        -38.54,
        -3.72
       ],
       "name": "福塔雷萨 10",
       "symbolSize": 13.5,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "right",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        136.87,
        34.34
       ],
       "name": "志摩 11",
       "symbolSize": 13.9,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "left",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        103.65,
        1.34
       ],
       "name": "Tuas 15",
       "symbolSize": 15.6
      },
      {
       "value": [
        67.03,
        24.89
       ],
       "name": "卡拉奇 10",
       "symbolSize": 13.5,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "left",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      },
      {
       "value": [
        5.37,
        43.29
       ],
       "name": "马赛 13",
       "symbolSize": 14.8,
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "right",
        "color": "#33403A",
        "fontSize": 11,
        "fontWeight": "bold",
        "distance": 5
       }
      }
     ],
     "z": 3,
     "itemStyle": {
      "color": "#B83A2D",
      "opacity": 0.92
     }
    },
    {
     "name": "5–9 条",
     "type": "scatter",
     "data": [
      {
       "value": [
        129,
        35.17
       ],
       "symbolSize": 11.9
      },
      {
       "value": [
        139.95,
        34.98
       ],
       "symbolSize": 11.9
      },
      {
       "value": [
        103.99,
        1.39
       ],
       "symbolSize": 13
      },
      {
       "value": [
        100.6,
        7.2
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        139.98,
        35.01
       ],
       "symbolSize": 12.5
      },
      {
       "value": [
        121.46,
        25.18
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        -43.21,
        -22.9
       ],
       "symbolSize": 12.5
      },
      {
       "value": [
        -46.33,
        -23.96
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        80.24,
        13.06
       ],
       "symbolSize": 11.9
      },
      {
       "value": [
        57.89,
        23.68
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        -86.77,
        21.1
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -80.09,
        26.35
       ],
       "symbolSize": 11.9
      },
      {
       "value": [
        51.52,
        25.29
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        121.8,
        24.86
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        -68.9,
        12.1
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        107.12,
        -5.98
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        32.53,
        29.97
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        37.22,
        19.62
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        178.44,
        -18.12
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        -75.51,
        10.39
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        106.83,
        -6.17
       ],
       "symbolSize": 13,
       "name": "雅加达 9",
       "label": {
        "show": true,
        "formatter": "{b}",
        "position": "left",
        "color": "#6E675C",
        "fontSize": 10,
        "distance": 4
       }
      },
      {
       "value": [
        33.6,
        34.83
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        73.54,
        4.21
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        103.85,
        2.3
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        -56.7,
        -36.47
       ],
       "symbolSize": 11.9
      },
      {
       "value": [
        32.65,
        29.12
       ],
       "symbolSize": 12.5
      },
      {
       "value": [
        39.67,
        -4.05
       ],
       "symbolSize": 11.9
      },
      {
       "value": [
        114.2,
        22.22
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        103.99,
        1.39
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -155.83,
        20.04
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -4.54,
        50.83
       ],
       "symbolSize": 12.5
      },
      {
       "value": [
        24.93,
        60.17
       ],
       "symbolSize": 12.5
      },
      {
       "value": [
        151.21,
        -33.87
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        1.73,
        52.47
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -74.06,
        40.15
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        124.84,
        1.49
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        12.59,
        37.65
       ],
       "symbolSize": 12.5
      },
      {
       "value": [
        115.86,
        -31.95
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        32.47,
        34.77
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        29.89,
        31.19
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        24.01,
        35.51
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        98.68,
        3.75
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -9.1,
        38.44
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        100.07,
        6.61
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        29.7,
        31.07
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        35.7,
        27.35
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        38.11,
        24.07
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -71.62,
        -33.05
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -61.65,
        10.69
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -23.52,
        14.92
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -118.25,
        34.05
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        3.42,
        6.44
       ],
       "symbolSize": 12.5
      },
      {
       "value": [
        101.45,
        1.67
       ],
       "symbolSize": 11.9
      },
      {
       "value": [
        -66.11,
        18.47
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        -9.33,
        38.69
       ],
       "symbolSize": 11.9
      },
      {
       "value": [
        15.07,
        37.51
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -17.45,
        14.69
       ],
       "symbolSize": 10.7
      },
      {
       "value": [
        -4.03,
        5.32
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        -0.2,
        5.56
       ],
       "symbolSize": 11.3
      },
      {
       "value": [
        9.45,
        0.39
       ],
       "symbolSize": 10.7
      }
     ],
     "z": 3,
     "itemStyle": {
      "color": "#2A7B76",
      "opacity": 0.88
     }
    },
    {
     "name": "3–4 条",
     "type": "scatter",
     "data": [
      [
       103,
       -1
      ],
      [
       -3,
       54
      ],
      [
       121,
       32
      ],
      [
       129,
       35
      ],
      [
       100,
       5
      ],
      [
       51,
       26
      ],
      [
       48,
       29
      ],
      [
       55,
       25
      ],
      [
       -65,
       32
      ],
      [
       61,
       25
      ],
      [
       49,
       30
      ],
      [
       58,
       24
      ],
      [
       50,
       26
      ],
      [
       80,
       7
      ],
      [
       13,
       56
      ],
      [
       13,
       56
      ],
      [
       -152,
       60
      ],
      [
       116,
       -8
      ],
      [
       131,
       -12
      ],
      [
       -88,
       16
      ],
      [
       -80,
       9
      ],
      [
       104,
       1
      ],
      [
       10,
       3
      ],
      [
       10,
       2
      ],
      [
       107,
       10
      ],
      [
       73,
       7
      ],
      [
       -17,
       33
      ],
      [
       -26,
       38
      ],
      [
       -76,
       37
      ],
      [
       -66,
       18
      ],
      [
       17,
       41
      ],
      [
       -55,
       -35
      ],
      [
       33,
       -26
      ],
      [
       32,
       -29
      ],
      [
       39,
       -7
      ],
      [
       58,
       26
      ],
      [
       -121,
       35
      ],
      [
       3,
       37
      ],
      [
       0,
       39
      ],
      [
       124,
       -10
      ],
      [
       120,
       -10
      ],
      [
       -135,
       59
      ],
      [
       5,
       60
      ],
      [
       121,
       22
      ],
      [
       -158,
       21
      ],
      [
       147,
       -9
      ],
      [
       -123,
       46
      ],
      [
       -3,
       43
      ],
      [
       25,
       59
      ],
      [
       18,
       59
      ],
      [
       -9,
       39
      ],
      [
       117,
       23
      ],
      [
       121,
       14
      ],
      [
       -82,
       30
      ],
      [
       13,
       33
      ],
      [
       110,
       2
      ],
      [
       -76,
       9
      ],
      [
       3,
       51
      ],
      [
       115,
       5
      ],
      [
       -5,
       36
      ],
      [
       80,
       7
      ],
      [
       8,
       37
      ],
      [
       114,
       22
      ],
      [
       145,
       14
      ],
      [
       54,
       17
      ],
      [
       5,
       52
      ],
      [
       -77,
       25
      ],
      [
       -71,
       20
      ],
      [
       -68,
       19
      ],
      [
       -89,
       16
      ],
      [
       -61,
       15
      ],
      [
       -63,
       17
      ],
      [
       -61,
       13
      ],
      [
       -65,
       18
      ],
      [
       114,
       22
      ],
      [
       36,
       35
      ],
      [
       -132,
       55
      ],
      [
       11,
       37
      ],
      [
       12,
       55
      ],
      [
       12,
       54
      ],
      [
       13,
       38
      ],
      [
       102,
       2
      ],
      [
       -25,
       17
      ],
      [
       122,
       31
      ],
      [
       35,
       30
      ],
      [
       -6,
       50
      ],
      [
       122,
       12
      ],
      [
       120,
       11
      ],
      [
       151,
       -34
      ],
      [
       106,
       -6
      ],
      [
       126,
       7
      ],
      [
       104,
       1
      ],
      [
       8,
       56
      ],
      [
       -77,
       18
      ],
      [
       -78,
       18
      ],
      [
       -77,
       18
      ],
      [
       -3,
       54
      ],
      [
       105,
       -2
      ],
      [
       23,
       60
      ],
      [
       -6,
       53
      ],
      [
       43,
       -12
      ],
      [
       -39,
       -13
      ],
      [
       -70,
       -18
      ],
      [
       -75,
       11
      ],
      [
       -77,
       -12
      ],
      [
       8,
       58
      ],
      [
       35,
       32
      ],
      [
       -16,
       28
      ],
      [
       32,
       31
      ],
      [
       33,
       28
      ],
      [
       45,
       10
      ],
      [
       6,
       59
      ],
      [
       -80,
       26
      ],
      [
       18,
       -34
      ],
      [
       1,
       6
      ],
      [
       -172,
       -14
      ],
      [
       119,
       -5
      ],
      [
       43,
       12
      ],
      [
       -58,
       7
      ],
      [
       49,
       11
      ],
      [
       45,
       2
      ],
      [
       -9,
       38
      ],
      [
       141,
       36
      ],
      [
       101,
       3
      ],
      [
       -46,
       -24
      ],
      [
       125,
       8
      ],
      [
       123,
       12
      ],
      [
       2,
       6
      ],
      [
       81,
       6
      ]
     ],
     "z": 2,
     "symbolSize": 5.5,
     "itemStyle": {
      "color": "#B5AEA4",
      "opacity": 0.78
     }
    },
    {
     "name": "straits",
     "type": "scatter",
     "data": [],
     "z": 4,
     "silent": true,
     "markLine": {
      "symbol": [
       "circle",
       "none"
      ],
      "symbolSize": 6,
      "lineStyle": {
       "color": "#B83A2D",
       "type": "dashed",
       "width": 1.5
      },
      "label": {
       "position": "end",
       "color": "#B83A2D",
       "fontSize": 12,
       "fontWeight": "bold",
       "distance": 4
      },
      "data": [
       [
        {
         "coord": [
          104.5,
          0.8
         ]
        },
        {
         "coord": [
          118.5,
          -8.2
         ],
         "label": {
          "formatter": "新加坡海峡 35 套系统"
         }
        }
       ],
       [
        {
         "coord": [
          43.4,
          12.5
         ]
        },
        {
         "coord": [
          52.5,
          9.5
         ],
         "label": {
          "formatter": "曼德海峡 16 条"
         }
        }
       ],
       [
        {
         "coord": [
          120.7,
          21.3
         ]
        },
        {
         "coord": [
          129.5,
          26.5
         ],
         "label": {
          "formatter": "吕宋海峡 18 条"
         }
        }
       ]
      ]
     }
    }
   ],
   "legend": {
    "bottom": 8,
    "left": "center",
    "itemWidth": 11,
    "itemHeight": 11,
    "textStyle": {
     "color": "#646D68",
     "fontSize": 11
    },
    "data": [
     "≥10 条",
     "5–9 条",
     "3–4 条"
    ]
   },
   "graphic": [
    {
     "type": "text",
     "right": 26,
     "top": 102,
     "style": {
      "text": "咽喉高度集中：\n新加坡两岸 29 套 · 红海走廊 33 条",
      "fontSize": 12,
      "fill": "#B83A2D",
      "fontWeight": "bold",
      "lineHeight": 19,
      "textAlign": "right"
     }
    },
    {
     "type": "text",
     "left": "center",
     "bottom": 2,
     "style": {
      "text": "数据源：TeleGeography 公开数据镜像（快照 2023-10）· 海岸线为低精度示意 · 仅绘制接入 ≥3 条海缆的登陆点",
      "fontSize": 11,
      "fill": "#8C857B"
     }
    }
   ]
  },
  "meta": {
   "title": "洲际流量高度挤在少数海峡与枢纽",
   "cat": "relation",
   "keywords": [
    "海缆",
    "登陆点",
    "cable",
    "map"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:洲际流量高度挤在少数海峡与枢纽。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].type",
    "series[1].name",
    "series[1].type",
    "series[1].data[0].value",
    "series[1].data[0].name",
    "series[1].data[1].value",
    "series[1].data[1].name",
    "series[1].data[2].value",
    "series[1].data[2].name",
    "series[1].data[3].value",
    "series[1].data[3].name",
    "series[1].data[4].value",
    "series[1].data[4].name",
    "series[1].data[5].value",
    "series[1].data[5].name",
    "series[1].data[6].value",
    "series[1].data[6].name",
    "series[1].data[7].value",
    "series[1].data[7].name",
    "series[1].data[8].value",
    "series[1].data[8].name",
    "series[1].data[9].value",
    "series[1].data[9].name",
    "series[1].data[10].value",
    "series[1].data[10].name",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "series[3].name",
    "series[3].type",
    "series[4].name",
    "series[4].type",
    "series[4].data",
    "legend.data",
    "graphic[0].style.text",
    "graphic[1].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552367587)",
   "size": [
    900,
    560
   ]
  }
 },
 "map-latency-cn": {
  "option": {
   "backgroundColor": "#12161B",
   "textStyle": {
    "color": "#F1F5F9"
   },
   "title": {
    "text": "一台香港 VPS，ping 全国要多久",
    "subtext": "从香港出发的演示延迟 · 脱敏示例数据，点开可换成实测值",
    "left": "center",
    "top": 10,
    "textStyle": {
     "fontSize": 16.5,
     "color": "#F1F5F9",
     "fontWeight": "bold"
    },
    "subtextStyle": {
     "fontSize": 11,
     "color": "#94A3B8"
    }
   },
   "grid": {
    "left": 18,
    "right": 18,
    "top": 64,
    "bottom": 78
   },
   "xAxis": {
    "type": "value",
    "min": 72,
    "max": 136,
    "axisLabel": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "axisLine": {
     "show": false
    },
    "splitLine": {
     "lineStyle": {
      "color": "#28313D",
      "type": "dashed"
     }
    }
   },
   "yAxis": {
    "type": "value",
    "min": 15.5,
    "max": 55,
    "axisLabel": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "axisLine": {
     "show": false
    },
    "splitLine": {
     "lineStyle": {
      "color": "#28313D",
      "type": "dashed"
     }
    }
   },
   "series": [
    {
     "type": "lines",
     "data": [
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         113.26,
         23.13
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         118.09,
         24.48
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         108.37,
         22.82
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         102.83,
         24.88
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         106.55,
         29.56
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         104.07,
         30.66
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         114.31,
         30.59
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         112.94,
         28.23
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         113.63,
         34.75
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         108.94,
         34.34
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         116.4,
         39.9
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         120.15,
         30.27
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         121.47,
         31.23
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         112.55,
         37.87
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         123.43,
         41.8
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         126.53,
         45.8
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         103.82,
         36.06
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         106.27,
         38.47
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         87.62,
         43.83
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         91.14,
         29.65
        ]
       ]
      }
     ],
     "z": 2,
     "silent": true,
     "lineStyle": {
      "color": "#5C7A8A",
      "width": 1.1,
      "opacity": 0.55,
      "curveness": 0.2
     },
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "name": "< 20 ms",
     "data": [
      {
       "value": [
        113.26,
        23.13
       ],
       "name": "广州 9ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        118.09,
        24.48
       ],
       "name": "厦门 18ms",
       "label": {
        "position": "right",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        108.37,
        22.82
       ],
       "name": "南宁 19ms",
       "label": {
        "position": "left",
        "show": true,
        "distance": 8
       }
      }
     ],
     "z": 3,
     "symbolSize": 9,
     "itemStyle": {
      "color": "#2DD4BF",
      "opacity": 0.95,
      "borderColor": "#12161B",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "formatter": "{b}",
      "fontSize": 10,
      "color": "#F1F5F9",
      "textBorderColor": "#12161B",
      "textBorderWidth": 2
     },
     "emphasis": {
      "disabled": true
     }
    },
    {
     "type": "scatter",
     "name": "20–45 ms",
     "data": [
      {
       "value": [
        102.83,
        24.88
       ],
       "name": "昆明 41ms",
       "label": {
        "position": "left",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        106.55,
        29.56
       ],
       "name": "重庆 43ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        104.07,
        30.66
       ],
       "name": "成都 44ms",
       "label": {
        "position": "left",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        114.31,
        30.59
       ],
       "name": "武汉 30ms",
       "label": {
        "position": "right",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        112.94,
        28.23
       ],
       "name": "长沙 28ms",
       "label": {
        "position": "left",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        113.63,
        34.75
       ],
       "name": "郑州 36ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        108.94,
        34.34
       ],
       "name": "西安 42ms",
       "label": {
        "position": "left",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        116.4,
        39.9
       ],
       "name": "北京 40ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        120.15,
        30.27
       ],
       "name": "杭州 31ms",
       "label": {
        "position": "bottom",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        121.47,
        31.23
       ],
       "name": "上海 32ms",
       "label": {
        "position": "right",
        "show": true,
        "distance": 8
       }
      }
     ],
     "z": 3,
     "symbolSize": 9,
     "itemStyle": {
      "color": "#F59E0B",
      "opacity": 0.95,
      "borderColor": "#12161B",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "formatter": "{b}",
      "fontSize": 10,
      "color": "#F1F5F9",
      "textBorderColor": "#12161B",
      "textBorderWidth": 2
     },
     "emphasis": {
      "disabled": true
     }
    },
    {
     "type": "scatter",
     "name": "> 45 ms",
     "data": [
      {
       "value": [
        112.55,
        37.87
       ],
       "name": "太原 46ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        123.43,
        41.8
       ],
       "name": "沈阳 47ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        126.53,
        45.8
       ],
       "name": "哈尔滨 53ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        103.82,
        36.06
       ],
       "name": "兰州 52ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        106.27,
        38.47
       ],
       "name": "银川 54ms",
       "label": {
        "position": "right",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        87.62,
        43.83
       ],
       "name": "乌鲁木齐 63ms",
       "label": {
        "position": "top",
        "show": true,
        "distance": 8
       }
      },
      {
       "value": [
        91.14,
        29.65
       ],
       "name": "拉萨 71ms",
       "label": {
        "position": "bottom",
        "show": true,
        "distance": 8
       }
      }
     ],
     "z": 3,
     "symbolSize": 9,
     "itemStyle": {
      "color": "#F87171",
      "opacity": 0.95,
      "borderColor": "#12161B",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "formatter": "{b}",
      "fontSize": 10,
      "color": "#F1F5F9",
      "textBorderColor": "#12161B",
      "textBorderWidth": 2
     },
     "emphasis": {
      "disabled": true
     }
    },
    {
     "type": "scatter",
     "name": "香港（源点）",
     "data": [
      {
       "value": [
        114.2,
        22.3
       ]
      }
     ],
     "z": 4,
     "symbol": "diamond",
     "symbolSize": 12,
     "itemStyle": {
      "color": "#F1F5F9",
      "borderColor": "#12161B",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "formatter": "香港（源点）",
      "position": "right",
      "fontSize": 11,
      "fontWeight": "bold",
      "color": "#F1F5F9",
      "textBorderColor": "#12161B",
      "textBorderWidth": 2
     },
     "emphasis": {
      "disabled": true
     }
    }
   ],
   "legend": {
    "bottom": 46,
    "left": "center",
    "itemWidth": 11,
    "itemHeight": 11,
    "itemGap": 20,
    "textStyle": {
     "color": "#94A3B8",
     "fontSize": 11
    },
    "data": [
     "< 20 ms",
     "20–45 ms",
     "> 45 ms",
     "香港（源点）"
    ]
   },
   "graphic": [
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        579,
        254
       ],
       [
        596,
        245
       ],
       [
        601,
        239
       ],
       [
        603,
        234
       ],
       [
        605,
        234
       ],
       [
        609,
        238
       ],
       [
        618,
        239
       ],
       [
        620,
        237
       ],
       [
        617,
        231
       ],
       [
        627,
        231
       ],
       [
        631,
        225
       ],
       [
        635,
        226
       ],
       [
        637,
        218
       ],
       [
        641,
        220
       ],
       [
        641,
        222
       ],
       [
        645,
        226
       ],
       [
        644,
        223
       ],
       [
        642,
        222
       ],
       [
        650,
        219
       ],
       [
        652,
        213
       ],
       [
        651,
        211
       ],
       [
        652,
        205
       ],
       [
        648,
        195
       ],
       [
        654,
        193
       ],
       [
        658,
        188
       ],
       [
        669,
        192
       ],
       [
        671,
        191
       ],
       [
        671,
        187
       ],
       [
        675,
        184
       ],
       [
        675,
        182
       ],
       [
        680,
        176
       ],
       [
        679,
        174
       ],
       [
        683,
        166
       ],
       [
        683,
        163
       ],
       [
        689,
        158
       ],
       [
        687,
        154
       ],
       [
        688,
        151
       ],
       [
        692,
        148
       ],
       [
        671,
        152
       ],
       [
        666,
        155
       ],
       [
        665,
        158
       ],
       [
        648,
        158
       ],
       [
        645,
        153
       ],
       [
        647,
        150
       ],
       [
        644,
        146
       ],
       [
        645,
        143
       ],
       [
        640,
        143
       ],
       [
        633,
        136
       ],
       [
        628,
        137
       ],
       [
        624,
        134
       ],
       [
        615,
        134
       ],
       [
        611,
        131
       ],
       [
        612,
        125
       ],
       [
        609,
        124
       ],
       [
        609,
        119
       ],
       [
        605,
        115
       ],
       [
        606,
        111
       ],
       [
        604,
        112
       ],
       [
        605,
        110
       ],
       [
        600,
        103
       ],
       [
        601,
        101
       ],
       [
        598,
        100
       ],
       [
        600,
        99
       ],
       [
        595,
        94
       ],
       [
        596,
        93
       ],
       [
        592,
        92
       ],
       [
        591,
        89
       ],
       [
        586,
        87
       ],
       [
        583,
        88
       ],
       [
        566,
        82
       ],
       [
        540,
        86
       ],
       [
        531,
        93
       ],
       [
        532,
        95
       ],
       [
        539,
        96
       ],
       [
        538,
        98
       ],
       [
        539,
        101
       ],
       [
        538,
        104
       ],
       [
        532,
        107
       ],
       [
        522,
        123
       ],
       [
        524,
        124
       ],
       [
        524,
        126
       ],
       [
        508,
        134
       ],
       [
        496,
        130
       ],
       [
        486,
        147
       ],
       [
        486,
        151
       ],
       [
        483,
        152
       ],
       [
        484,
        155
       ],
       [
        488,
        158
       ],
       [
        491,
        156
       ],
       [
        497,
        155
       ],
       [
        503,
        159
       ],
       [
        508,
        154
       ],
       [
        516,
        154
       ],
       [
        528,
        164
       ],
       [
        530,
        171
       ],
       [
        524,
        172
       ],
       [
        519,
        170
       ],
       [
        507,
        173
       ],
       [
        503,
        172
       ],
       [
        503,
        175
       ],
       [
        495,
        176
       ],
       [
        490,
        184
       ],
       [
        481,
        188
       ],
       [
        473,
        188
       ],
       [
        468,
        193
       ],
       [
        463,
        196
       ],
       [
        455,
        195
       ],
       [
        450,
        192
       ],
       [
        444,
        192
       ],
       [
        439,
        201
       ],
       [
        445,
        209
       ],
       [
        435,
        214
       ],
       [
        429,
        221
       ],
       [
        419,
        225
       ],
       [
        397,
        225
       ],
       [
        371,
        237
       ],
       [
        366,
        236
       ],
       [
        366,
        233
       ],
       [
        354,
        233
       ],
       [
        339,
        228
       ],
       [
        337,
        225
       ],
       [
        326,
        223
       ],
       [
        312,
        224
       ],
       [
        287,
        221
       ],
       [
        279,
        222
       ],
       [
        278,
        220
       ],
       [
        273,
        215
       ],
       [
        269,
        205
       ],
       [
        267,
        205
       ],
       [
        268,
        202
       ],
       [
        261,
        201
       ],
       [
        248,
        193
       ],
       [
        220,
        190
       ],
       [
        218,
        185
       ],
       [
        221,
        179
       ],
       [
        220,
        176
       ],
       [
        222,
        171
       ],
       [
        216,
        164
       ],
       [
        214,
        159
       ],
       [
        206,
        154
       ],
       [
        201,
        154
       ],
       [
        196,
        152
       ],
       [
        195,
        149
       ],
       [
        189,
        147
       ],
       [
        190,
        145
       ],
       [
        186,
        143
       ],
       [
        188,
        141
       ],
       [
        187,
        139
       ],
       [
        180,
        139
       ],
       [
        175,
        141
       ],
       [
        176,
        143
       ],
       [
        174,
        147
       ],
       [
        165,
        149
       ],
       [
        163,
        152
       ],
       [
        164,
        163
       ],
       [
        163,
        166
       ],
       [
        156,
        169
       ],
       [
        154,
        167
       ],
       [
        146,
        167
       ],
       [
        136,
        164
       ],
       [
        128,
        185
       ],
       [
        131,
        187
       ],
       [
        131,
        190
       ],
       [
        124,
        190
       ],
       [
        123,
        188
       ],
       [
        102,
        194
       ],
       [
        108,
        197
       ],
       [
        108,
        204
       ],
       [
        112,
        216
       ],
       [
        108,
        218
       ],
       [
        110,
        220
       ],
       [
        106,
        221
       ],
       [
        105,
        223
       ],
       [
        107,
        228
       ],
       [
        105,
        231
       ],
       [
        84,
        239
       ],
       [
        80,
        244
       ],
       [
        70,
        244
       ],
       [
        64,
        252
       ],
       [
        64,
        251
       ],
       [
        58,
        253
       ],
       [
        56,
        248
       ],
       [
        53,
        251
       ],
       [
        48,
        250
       ],
       [
        49,
        253
       ],
       [
        40,
        256
       ],
       [
        38,
        259
       ],
       [
        38,
        264
       ],
       [
        34,
        265
       ],
       [
        38,
        270
       ],
       [
        36,
        272
       ],
       [
        37,
        275
       ],
       [
        44,
        274
       ],
       [
        49,
        276
       ],
       [
        48,
        280
       ],
       [
        50,
        286
       ],
       [
        49,
        287
       ],
       [
        52,
        291
       ],
       [
        45,
        292
       ],
       [
        45,
        295
       ],
       [
        54,
        296
       ],
       [
        55,
        299
       ],
       [
        59,
        300
       ],
       [
        61,
        305
       ],
       [
        60,
        307
       ],
       [
        62,
        311
       ],
       [
        67,
        309
       ],
       [
        69,
        313
       ],
       [
        74,
        315
       ],
       [
        84,
        315
       ],
       [
        82,
        318
       ],
       [
        85,
        326
       ],
       [
        93,
        330
       ],
       [
        89,
        333
       ],
       [
        89,
        339
       ],
       [
        94,
        345
       ],
       [
        96,
        352
       ],
       [
        92,
        356
       ],
       [
        90,
        351
       ],
       [
        86,
        353
       ],
       [
        87,
        358
       ],
       [
        90,
        360
       ],
       [
        89,
        362
       ],
       [
        91,
        365
       ],
       [
        90,
        368
       ],
       [
        94,
        373
       ],
       [
        100,
        373
       ],
       [
        104,
        378
       ],
       [
        115,
        382
       ],
       [
        116,
        385
       ],
       [
        118,
        383
       ],
       [
        119,
        380
       ],
       [
        126,
        381
       ],
       [
        127,
        385
       ],
       [
        138,
        391
       ],
       [
        142,
        396
       ],
       [
        147,
        395
       ],
       [
        149,
        400
       ],
       [
        151,
        402
       ],
       [
        155,
        404
       ],
       [
        158,
        403
       ],
       [
        158,
        407
       ],
       [
        163,
        408
       ],
       [
        165,
        406
       ],
       [
        168,
        412
       ],
       [
        170,
        409
       ],
       [
        172,
        412
       ],
       [
        175,
        410
       ],
       [
        181,
        414
       ],
       [
        197,
        410
       ],
       [
        198,
        413
       ],
       [
        197,
        418
       ],
       [
        200,
        421
       ],
       [
        202,
        419
       ],
       [
        202,
        414
       ],
       [
        208,
        408
       ],
       [
        218,
        410
       ],
       [
        221,
        413
       ],
       [
        224,
        410
       ],
       [
        226,
        411
       ],
       [
        228,
        413
       ],
       [
        227,
        417
       ],
       [
        232,
        419
       ],
       [
        233,
        426
       ],
       [
        249,
        425
       ],
       [
        251,
        424
       ],
       [
        256,
        417
       ],
       [
        263,
        415
       ],
       [
        272,
        408
       ],
       [
        277,
        408
       ],
       [
        286,
        415
       ],
       [
        289,
        413
       ],
       [
        289,
        408
       ],
       [
        293,
        405
       ],
       [
        297,
        409
       ],
       [
        299,
        417
       ],
       [
        301,
        416
       ],
       [
        303,
        417
       ],
       [
        304,
        429
       ],
       [
        304,
        435
       ],
       [
        302,
        435
       ],
       [
        303,
        439
       ],
       [
        299,
        443
       ],
       [
        298,
        442
       ],
       [
        297,
        445
       ],
       [
        293,
        449
       ],
       [
        294,
        452
       ],
       [
        291,
        453
       ],
       [
        291,
        457
       ],
       [
        293,
        459
       ],
       [
        291,
        464
       ],
       [
        292,
        465
       ],
       [
        297,
        462
       ],
       [
        305,
        461
       ],
       [
        303,
        465
       ],
       [
        305,
        468
       ],
       [
        305,
        473
       ],
       [
        312,
        475
       ],
       [
        313,
        477
       ],
       [
        310,
        479
       ],
       [
        311,
        482
       ],
       [
        309,
        487
       ],
       [
        317,
        488
       ],
       [
        317,
        492
       ],
       [
        320,
        495
       ],
       [
        323,
        495
       ],
       [
        329,
        491
       ],
       [
        330,
        498
       ],
       [
        336,
        499
       ],
       [
        337,
        493
       ],
       [
        334,
        485
       ],
       [
        335,
        482
       ],
       [
        342,
        483
       ],
       [
        344,
        478
       ],
       [
        350,
        483
       ],
       [
        353,
        478
       ],
       [
        355,
        481
       ],
       [
        356,
        478
       ],
       [
        360,
        482
       ],
       [
        361,
        478
       ],
       [
        364,
        480
       ],
       [
        368,
        478
       ],
       [
        369,
        474
       ],
       [
        374,
        471
       ],
       [
        380,
        477
       ],
       [
        387,
        476
       ],
       [
        390,
        478
       ],
       [
        387,
        483
       ],
       [
        389,
        489
       ],
       [
        392,
        489
       ],
       [
        396,
        494
       ],
       [
        401,
        493
       ],
       [
        404,
        495
       ],
       [
        405,
        494
       ],
       [
        405,
        495
       ],
       [
        409,
        493
       ],
       [
        415,
        494
       ],
       [
        415,
        496
       ],
       [
        420,
        494
       ],
       [
        423,
        496
       ],
       [
        420,
        502
       ],
       [
        423,
        511
       ],
       [
        430,
        509
       ],
       [
        426,
        501
       ],
       [
        433,
        496
       ],
       [
        445,
        494
       ],
       [
        447,
        491
       ],
       [
        455,
        490
       ],
       [
        457,
        487
       ],
       [
        459,
        490
       ],
       [
        462,
        487
       ],
       [
        463,
        479
       ],
       [
        466,
        483
       ],
       [
        471,
        481
       ],
       [
        472,
        483
       ],
       [
        474,
        482
       ],
       [
        472,
        480
       ],
       [
        474,
        478
       ],
       [
        476,
        481
       ],
       [
        480,
        478
       ],
       [
        484,
        480
       ],
       [
        485,
        477
       ],
       [
        486,
        479
       ],
       [
        494,
        476
       ],
       [
        498,
        469
       ],
       [
        504,
        468
       ],
       [
        509,
        463
       ],
       [
        511,
        459
       ],
       [
        511,
        455
       ],
       [
        516,
        456
       ],
       [
        518,
        453
       ],
       [
        517,
        452
       ],
       [
        520,
        451
       ],
       [
        519,
        447
       ],
       [
        522,
        450
       ],
       [
        522,
        447
       ],
       [
        524,
        447
       ],
       [
        522,
        445
       ],
       [
        523,
        444
       ],
       [
        525,
        443
       ],
       [
        527,
        446
       ],
       [
        530,
        444
       ],
       [
        529,
        441
       ],
       [
        528,
        444
       ],
       [
        525,
        442
       ],
       [
        528,
        437
       ],
       [
        527,
        435
       ],
       [
        531,
        432
       ],
       [
        526,
        429
       ],
       [
        530,
        429
       ],
       [
        530,
        427
       ],
       [
        532,
        427
       ],
       [
        529,
        430
       ],
       [
        532,
        429
       ],
       [
        532,
        426
       ],
       [
        537,
        422
       ],
       [
        539,
        415
       ],
       [
        541,
        413
       ],
       [
        544,
        414
       ],
       [
        542,
        412
       ],
       [
        542,
        410
       ],
       [
        544,
        411
       ],
       [
        547,
        407
       ],
       [
        548,
        408
       ],
       [
        547,
        403
       ],
       [
        550,
        400
       ],
       [
        548,
        396
       ],
       [
        552,
        397
       ],
       [
        552,
        391
       ],
       [
        551,
        390
       ],
       [
        554,
        387
       ],
       [
        549,
        386
       ],
       [
        542,
        378
       ],
       [
        549,
        375
       ],
       [
        554,
        378
       ],
       [
        552,
        372
       ],
       [
        545,
        366
       ],
       [
        552,
        367
       ],
       [
        551,
        360
       ],
       [
        547,
        358
       ],
       [
        546,
        354
       ],
       [
        541,
        352
       ],
       [
        540,
        343
       ],
       [
        534,
        330
       ],
       [
        523,
        324
       ],
       [
        523,
        321
       ],
       [
        527,
        314
       ],
       [
        534,
        309
       ],
       [
        532,
        307
       ],
       [
        533,
        306
       ],
       [
        535,
        306
       ],
       [
        534,
        308
       ],
       [
        539,
        307
       ],
       [
        538,
        303
       ],
       [
        541,
        302
       ],
       [
        540,
        300
       ],
       [
        548,
        298
       ],
       [
        549,
        299
       ],
       [
        552,
        296
       ],
       [
        558,
        297
       ],
       [
        558,
        294
       ],
       [
        560,
        290
       ],
       [
        554,
        290
       ],
       [
        554,
        288
       ],
       [
        548,
        290
       ],
       [
        539,
        285
       ],
       [
        533,
        287
       ],
       [
        534,
        288
       ],
       [
        529,
        291
       ],
       [
        528,
        294
       ],
       [
        524,
        294
       ],
       [
        520,
        291
       ],
       [
        520,
        288
       ],
       [
        523,
        286
       ],
       [
        520,
        281
       ],
       [
        510,
        280
       ],
       [
        506,
        276
       ],
       [
        506,
        272
       ],
       [
        508,
        272
       ],
       [
        508,
        269
       ],
       [
        510,
        267
       ],
       [
        515,
        271
       ],
       [
        516,
        268
       ],
       [
        520,
        268
       ],
       [
        524,
        264
       ],
       [
        526,
        258
       ],
       [
        536,
        254
       ],
       [
        543,
        246
       ],
       [
        550,
        245
       ],
       [
        555,
        251
       ],
       [
        544,
        263
       ],
       [
        545,
        265
       ],
       [
        549,
        265
       ],
       [
        548,
        269
       ],
       [
        543,
        271
       ],
       [
        543,
        273
       ],
       [
        549,
        271
       ],
       [
        549,
        270
       ],
       [
        552,
        270
       ],
       [
        556,
        265
       ],
       [
        566,
        260
       ],
       [
        575,
        260
       ],
       [
        579,
        254
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        467,
        482
       ],
       [
        465,
        486
       ],
       [
        468,
        484
       ],
       [
        470,
        486
       ],
       [
        471,
        483
       ],
       [
        468,
        482
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        425,
        514
       ],
       [
        417,
        515
       ],
       [
        410,
        522
       ],
       [
        410,
        534
       ],
       [
        420,
        538
       ],
       [
        429,
        531
       ],
       [
        431,
        523
       ],
       [
        435,
        519
       ],
       [
        435,
        517
       ],
       [
        434,
        514
       ],
       [
        431,
        512
       ],
       [
        426,
        513
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        536,
        483
       ],
       [
        539,
        489
       ],
       [
        540,
        490
       ],
       [
        541,
        482
       ],
       [
        546,
        474
       ],
       [
        551,
        456
       ],
       [
        551,
        452
       ],
       [
        553,
        450
       ],
       [
        551,
        448
       ],
       [
        547,
        446
       ],
       [
        542,
        449
       ],
       [
        532,
        467
       ],
       [
        531,
        475
       ],
       [
        534,
        482
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        554,
        386
       ],
       [
        556,
        386
       ],
       [
        556,
        384
       ],
       [
        552,
        383
       ],
       [
        554,
        386
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        466,
        674
       ],
       [
        471,
        673
       ],
       [
        472,
        669
       ],
       [
        466,
        673
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        558,
        470
       ],
       [
        561,
        455
       ],
       [
        558,
        470
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        544,
        504
       ],
       [
        551,
        492
       ],
       [
        544,
        504
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        525,
        540
       ],
       [
        531,
        527
       ],
       [
        525,
        540
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        521,
        578
       ],
       [
        521,
        578
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        517,
        627
       ],
       [
        519,
        622
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        483,
        679
       ],
       [
        491,
        669
       ],
       [
        483,
        679
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        449,
        726
       ],
       [
        451,
        725
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        406,
        693
       ],
       [
        405,
        680
       ],
       [
        406,
        693
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        425,
        625
       ],
       [
        427,
        614
       ],
       [
        426,
        624
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        422,
        575
       ],
       [
        417,
        563
       ],
       [
        422,
        573
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "rect",
     "silent": true,
     "z": -10,
     "shape": {
      "x": 426.5,
      "y": 499.5,
      "width": 3,
      "height": 3
     },
     "style": {
      "fill": "#2E3A4B"
     }
    },
    {
     "type": "rect",
     "silent": true,
     "z": -10,
     "shape": {
      "x": 452.5,
      "y": 490.5,
      "width": 3,
      "height": 3
     },
     "style": {
      "fill": "#2E3A4B"
     }
    },
    {
     "type": "rect",
     "silent": true,
     "z": -10,
     "shape": {
      "x": 498.5,
      "y": 468.5,
      "width": 3,
      "height": 3
     },
     "style": {
      "fill": "#2E3A4B"
     }
    },
    {
     "type": "rect",
     "silent": true,
     "z": -10,
     "shape": {
      "x": 555.5,
      "y": 384.5,
      "width": 3,
      "height": 3
     },
     "style": {
      "fill": "#2E3A4B"
     }
    },
    {
     "type": "rect",
     "silent": true,
     "z": -10,
     "shape": {
      "x": 554.5,
      "y": 385.5,
      "width": 3,
      "height": 3
     },
     "style": {
      "fill": "#2E3A4B"
     }
    },
    {
     "type": "rect",
     "silent": true,
     "z": -10,
     "shape": {
      "x": 495.5,
      "y": 503.5,
      "width": 3,
      "height": 3
     },
     "style": {
      "fill": "#2E3A4B"
     }
    },
    {
     "type": "text",
     "right": 20,
     "top": 66,
     "style": {
      "text": "同一台机器，延迟差出一个数量级",
      "fontSize": 12,
      "fill": "#F1F5F9",
      "fontWeight": "bold",
      "textAlign": "right"
     }
    },
    {
     "type": "text",
     "left": "center",
     "bottom": 4,
     "style": {
      "text": "脱敏演示数据 · 颜色与弧线仅表示空间节点与延迟量级，不代表实际骨干路由走向 · 地图为低精度示意",
      "fontSize": 9.5,
      "fill": "#94A3B8"
     }
    }
   ]
  },
  "meta": {
   "title": "一台香港 VPS，ping 全国要多久",
   "cat": "relation",
   "keywords": [
    "map-latency-cn"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:一台香港 VPS，ping 全国要多久。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].type",
    "series[1].name",
    "series[1].type",
    "series[1].data[0].value",
    "series[1].data[0].name",
    "series[1].data[1].value",
    "series[1].data[1].name",
    "series[1].data[2].value",
    "series[1].data[2].name",
    "series[2].name",
    "series[2].type",
    "series[2].data[0].value",
    "series[2].data[0].name",
    "series[2].data[1].value",
    "series[2].data[1].name",
    "series[2].data[2].value",
    "series[2].data[2].name",
    "series[2].data[3].value",
    "series[2].data[3].name",
    "series[2].data[4].value",
    "series[2].data[4].name",
    "series[2].data[5].value",
    "series[2].data[5].name",
    "series[2].data[6].value",
    "series[2].data[6].name",
    "series[2].data[7].value",
    "series[2].data[7].name",
    "series[2].data[8].value",
    "series[2].data[8].name",
    "series[2].data[9].value",
    "series[2].data[9].name",
    "series[3].name",
    "series[3].type",
    "series[3].data[0].value",
    "series[3].data[0].name",
    "series[3].data[1].value",
    "series[3].data[1].name",
    "series[3].data[2].value",
    "series[3].data[2].name",
    "series[3].data[3].value",
    "series[3].data[3].name",
    "series[3].data[4].value",
    "series[3].data[4].name",
    "series[3].data[5].value",
    "series[3].data[5].name",
    "series[3].data[6].value",
    "series[3].data[6].name",
    "series[4].name",
    "series[4].type",
    "series[4].data",
    "legend.data",
    "graphic[22].style.text",
    "graphic[23].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552356971)"
  }
 },
 "map-latency": {
  "option": {
   "backgroundColor": "#12161B",
   "textStyle": {
    "color": "#F1F5F9"
   },
   "title": {
    "text": "一台香港 VPS，ping 全球要多久",
    "subtext": "从香港出发的演示延迟 · 脱敏示例数据，点开可换成实测值",
    "left": "center",
    "top": 10,
    "textStyle": {
     "fontSize": 16.5,
     "color": "#F1F5F9",
     "fontWeight": "bold"
    },
    "subtextStyle": {
     "fontSize": 11,
     "color": "#94A3B8"
    }
   },
   "grid": {
    "left": 18,
    "right": 18,
    "top": 64,
    "bottom": 46
   },
   "xAxis": {
    "type": "value",
    "min": -180,
    "max": 180,
    "axisLabel": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "axisLine": {
     "show": false
    },
    "splitLine": {
     "lineStyle": {
      "color": "#28313D",
      "type": "dashed"
     }
    }
   },
   "yAxis": {
    "type": "value",
    "min": -58,
    "max": 78,
    "axisLabel": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "axisLine": {
     "show": false
    },
    "splitLine": {
     "lineStyle": {
      "color": "#28313D",
      "type": "dashed"
     }
    }
   },
   "series": [
    {
     "type": "lines",
     "data": [
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         139.7,
         35.7
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         127,
         37.5
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         103.8,
         1.4
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         100.5,
         13.8
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         72.9,
         19.1
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         55.3,
         25.2
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         151.2,
         -33.9
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         -118.2,
         34.1
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         8.7,
         50.1
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         -0.1,
         51.5
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         28.1,
         -26.2
        ]
       ]
      },
      {
       "coords": [
        [
         114.2,
         22.3
        ],
        [
         -46.6,
         -23.6
        ]
       ]
      }
     ],
     "z": 2,
     "silent": true,
     "lineStyle": {
      "color": "#5C7A8A",
      "width": 1.1,
      "opacity": 0.55,
      "curveness": 0.2
     },
     "tooltip": {
      "show": false
     }
    },
    {
     "type": "scatter",
     "name": "< 60 ms",
     "data": [
      {
       "value": [
        139.7,
        35.7
       ],
       "name": "东京 46ms",
       "label": {
        "position": "top",
        "show": true
       }
      },
      {
       "value": [
        127,
        37.5
       ],
       "name": "首尔 53ms",
       "label": {
        "position": "left",
        "show": true
       }
      },
      {
       "value": [
        103.8,
        1.4
       ],
       "name": "新加坡 39ms",
       "label": {
        "position": "bottom",
        "show": true
       }
      },
      {
       "value": [
        100.5,
        13.8
       ],
       "name": "曼谷 44ms",
       "label": {
        "position": "left",
        "show": true,
        "distance": 12
       }
      }
     ],
     "z": 3,
     "symbolSize": 9,
     "itemStyle": {
      "color": "#2DD4BF",
      "opacity": 0.95,
      "borderColor": "#12161B",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "fontSize": 10.5,
      "color": "#F1F5F9",
      "textBorderColor": "#12161B",
      "textBorderWidth": 2,
      "formatter": "{b}"
     },
     "emphasis": {
      "disabled": true
     }
    },
    {
     "type": "scatter",
     "name": "60–150 ms",
     "data": [
      {
       "value": [
        72.9,
        19.1
       ],
       "name": "孟买 78ms",
       "label": {
        "position": "left",
        "show": true
       }
      },
      {
       "value": [
        55.3,
        25.2
       ],
       "name": "迪拜 91ms",
       "label": {
        "position": "top",
        "show": true
       }
      },
      {
       "value": [
        151.2,
        -33.9
       ],
       "name": "悉尼 129ms",
       "label": {
        "position": "bottom",
        "show": true
       }
      },
      {
       "value": [
        -118.2,
        34.1
       ],
       "name": "洛杉矶 138ms",
       "label": {
        "position": "right",
        "show": true
       }
      }
     ],
     "z": 3,
     "symbolSize": 9,
     "itemStyle": {
      "color": "#F59E0B",
      "opacity": 0.95,
      "borderColor": "#12161B",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "fontSize": 10.5,
      "color": "#F1F5F9",
      "textBorderColor": "#12161B",
      "textBorderWidth": 2,
      "formatter": "{b}"
     },
     "emphasis": {
      "disabled": true
     }
    },
    {
     "type": "scatter",
     "name": "> 150 ms",
     "data": [
      {
       "value": [
        8.7,
        50.1
       ],
       "name": "法兰克福 171ms",
       "label": {
        "position": "right",
        "show": true
       }
      },
      {
       "value": [
        -0.1,
        51.5
       ],
       "name": "伦敦 189ms",
       "label": {
        "position": "left",
        "show": true
       }
      },
      {
       "value": [
        28.1,
        -26.2
       ],
       "name": "约翰内斯堡 188ms",
       "label": {
        "position": "right",
        "show": true
       }
      },
      {
       "value": [
        -46.6,
        -23.6
       ],
       "name": "圣保罗 226ms",
       "label": {
        "position": "right",
        "show": true
       }
      }
     ],
     "z": 3,
     "symbolSize": 9,
     "itemStyle": {
      "color": "#F87171",
      "opacity": 0.95,
      "borderColor": "#12161B",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "fontSize": 10.5,
      "color": "#F1F5F9",
      "textBorderColor": "#12161B",
      "textBorderWidth": 2,
      "formatter": "{b}"
     },
     "emphasis": {
      "disabled": true
     }
    },
    {
     "type": "scatter",
     "name": "香港（源点）",
     "data": [
      {
       "value": [
        114.2,
        22.3
       ]
      }
     ],
     "z": 4,
     "symbol": "diamond",
     "symbolSize": 12,
     "itemStyle": {
      "color": "#F1F5F9",
      "borderColor": "#12161B",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "formatter": "香港（源点）",
      "position": "right",
      "fontSize": 11,
      "fontWeight": "bold",
      "color": "#F1F5F9",
      "textBorderColor": "#12161B",
      "textBorderWidth": 2
     },
     "emphasis": {
      "disabled": true
     }
    }
   ],
   "legend": {
    "bottom": 24,
    "left": "center",
    "itemWidth": 11,
    "itemHeight": 11,
    "itemGap": 20,
    "textStyle": {
     "color": "#94A3B8",
     "fontSize": 11
    },
    "data": [
     "< 60 ms",
     "60–150 ms",
     "> 150 ms",
     "香港（源点）"
    ]
   },
   "graphic": [
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        231,
        375
       ],
       [
        236,
        377
       ],
       [
        229,
        377
       ],
       [
        218,
        372
       ],
       [
        231,
        372
       ],
       [
        231,
        375
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        636,
        344
       ],
       [
        641,
        344
       ],
       [
        637,
        351
       ],
       [
        636,
        344
       ],
       [
        636,
        344
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        689,
        344
       ],
       [
        689,
        351
       ],
       [
        677,
        356
       ],
       [
        689,
        342
       ],
       [
        689,
        344
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        692,
        332
       ],
       [
        700,
        337
       ],
       [
        692,
        346
       ],
       [
        689,
        330
       ],
       [
        691,
        330
       ],
       [
        692,
        332
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        455,
        280
       ],
       [
        449,
        306
       ],
       [
        444,
        304
       ],
       [
        444,
        285
       ],
       [
        455,
        278
       ],
       [
        455,
        280
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        634,
        280
       ],
       [
        653,
        313
       ],
       [
        645,
        335
       ],
       [
        637,
        339
       ],
       [
        628,
        337
       ],
       [
        622,
        328
       ],
       [
        620,
        330
       ],
       [
        622,
        325
       ],
       [
        618,
        330
       ],
       [
        609,
        320
       ],
       [
        582,
        330
       ],
       [
        575,
        304
       ],
       [
        577,
        299
       ],
       [
        590,
        295
       ],
       [
        599,
        280
       ],
       [
        607,
        283
       ],
       [
        611,
        273
       ],
       [
        618,
        276
       ],
       [
        618,
        283
       ],
       [
        626,
        290
       ],
       [
        630,
        273
       ],
       [
        634,
        278
       ],
       [
        634,
        280
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        567,
        264
       ],
       [
        580,
        266
       ],
       [
        561,
        264
       ],
       [
        561,
        262
       ],
       [
        565,
        262
       ],
       [
        567,
        264
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        649,
        259
       ],
       [
        641,
        259
       ],
       [
        649,
        259
       ],
       [
        649,
        259
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        615,
        250
       ],
       [
        616,
        255
       ],
       [
        622,
        252
       ],
       [
        636,
        257
       ],
       [
        647,
        271
       ],
       [
        636,
        266
       ],
       [
        632,
        269
       ],
       [
        622,
        266
       ],
       [
        622,
        259
       ],
       [
        613,
        257
       ],
       [
        615,
        252
       ],
       [
        609,
        250
       ],
       [
        615,
        250
       ],
       [
        615,
        250
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        598,
        245
       ],
       [
        588,
        248
       ],
       [
        594,
        250
       ],
       [
        592,
        252
       ],
       [
        594,
        259
       ],
       [
        590,
        255
       ],
       [
        586,
        259
       ],
       [
        588,
        245
       ],
       [
        598,
        243
       ],
       [
        598,
        245
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        561,
        262
       ],
       [
        540,
        236
       ],
       [
        554,
        245
       ],
       [
        561,
        257
       ],
       [
        561,
        262
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        584,
        243
       ],
       [
        586,
        245
       ],
       [
        578,
        257
       ],
       [
        569,
        255
       ],
       [
        567,
        245
       ],
       [
        582,
        231
       ],
       [
        586,
        236
       ],
       [
        584,
        243
       ],
       [
        584,
        243
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        599,
        229
       ],
       [
        598,
        233
       ],
       [
        592,
        231
       ],
       [
        599,
        226
       ],
       [
        599,
        229
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        514,
        233
       ],
       [
        512,
        224
       ],
       [
        516,
        233
       ],
       [
        514,
        233
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        590,
        203
       ],
       [
        596,
        217
       ],
       [
        590,
        215
       ],
       [
        590,
        203
       ],
       [
        590,
        203
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        221,
        200
       ],
       [
        231,
        203
       ],
       [
        225,
        205
       ],
       [
        219,
        205
       ],
       [
        223,
        203
       ],
       [
        221,
        200
       ],
       [
        221,
        200
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        208,
        193
       ],
       [
        218,
        200
       ],
       [
        198,
        196
       ],
       [
        206,
        193
       ],
       [
        208,
        193
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        616,
        168
       ],
       [
        613,
        170
       ],
       [
        615,
        168
       ],
       [
        616,
        168
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        628,
        160
       ],
       [
        618,
        170
       ],
       [
        609,
        168
       ],
       [
        609,
        175
       ],
       [
        605,
        170
       ],
       [
        624,
        158
       ],
       [
        626,
        151
       ],
       [
        628,
        158
       ],
       [
        628,
        160
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        634,
        144
       ],
       [
        637,
        146
       ],
       [
        626,
        149
       ],
       [
        630,
        139
       ],
       [
        632,
        142
       ],
       [
        634,
        144
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        124,
        132
       ],
       [
        117,
        130
       ],
       [
        124,
        132
       ],
       [
        124,
        132
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        254,
        128
       ],
       [
        259,
        137
       ],
       [
        248,
        135
       ],
       [
        254,
        128
       ],
       [
        254,
        128
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        634,
        128
       ],
       [
        636,
        132
       ],
       [
        630,
        139
       ],
       [
        630,
        123
       ],
       [
        632,
        120
       ],
       [
        632,
        125
       ],
       [
        634,
        128
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        347,
        125
       ],
       [
        341,
        125
       ],
       [
        341,
        120
       ],
       [
        347,
        118
       ],
       [
        349,
        123
       ],
       [
        347,
        125
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        354,
        109
       ],
       [
        354,
        116
       ],
       [
        362,
        128
       ],
       [
        350,
        130
       ],
       [
        354,
        120
       ],
       [
        349,
        113
       ],
       [
        352,
        109
       ],
       [
        354,
        109
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        198,
        92
       ],
       [
        208,
        97
       ],
       [
        197,
        99
       ],
       [
        195,
        97
       ],
       [
        197,
        92
       ],
       [
        198,
        92
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        332,
        92
       ],
       [
        333,
        95
       ],
       [
        324,
        99
       ],
       [
        314,
        92
       ],
       [
        330,
        90
       ],
       [
        332,
        92
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        28,
        90
       ],
       [
        37,
        92
       ],
       [
        31,
        97
       ],
       [
        18,
        95
       ],
       [
        18,
        85
       ],
       [
        28,
        90
       ],
       [
        28,
        90
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        187,
        85
       ],
       [
        195,
        90
       ],
       [
        197,
        83
       ],
       [
        202,
        83
       ],
       [
        206,
        88
       ],
       [
        183,
        102
       ],
       [
        180,
        109
       ],
       [
        185,
        113
       ],
       [
        204,
        118
       ],
       [
        208,
        128
       ],
       [
        208,
        118
       ],
       [
        214,
        113
       ],
       [
        212,
        102
       ],
       [
        219,
        102
       ],
       [
        231,
        111
       ],
       [
        236,
        106
       ],
       [
        254,
        125
       ],
       [
        235,
        130
       ],
       [
        225,
        137
       ],
       [
        236,
        132
       ],
       [
        238,
        139
       ],
       [
        246,
        139
       ],
       [
        236,
        144
       ],
       [
        238,
        142
       ],
       [
        233,
        142
       ],
       [
        216,
        156
       ],
       [
        216,
        160
       ],
       [
        216,
        156
       ],
       [
        216,
        163
       ],
       [
        206,
        175
       ],
       [
        208,
        189
       ],
       [
        200,
        177
       ],
       [
        176,
        182
       ],
       [
        174,
        196
       ],
       [
        178,
        203
       ],
       [
        185,
        203
       ],
       [
        195,
        196
       ],
       [
        191,
        210
       ],
       [
        202,
        212
       ],
       [
        200,
        222
       ],
       [
        206,
        226
       ],
       [
        214,
        226
       ],
       [
        223,
        219
       ],
       [
        223,
        226
       ],
       [
        227,
        219
       ],
       [
        242,
        222
       ],
       [
        252,
        233
       ],
       [
        263,
        238
       ],
       [
        265,
        248
       ],
       [
        284,
        255
       ],
       [
        294,
        264
       ],
       [
        282,
        299
       ],
       [
        269,
        306
       ],
       [
        257,
        328
       ],
       [
        250,
        328
       ],
       [
        252,
        335
       ],
       [
        236,
        344
       ],
       [
        240,
        349
       ],
       [
        233,
        356
       ],
       [
        235,
        360
       ],
       [
        225,
        375
       ],
       [
        218,
        370
       ],
       [
        219,
        358
       ],
       [
        216,
        358
       ],
       [
        221,
        346
       ],
       [
        219,
        349
       ],
       [
        227,
        295
       ],
       [
        206,
        262
       ],
       [
        206,
        250
       ],
       [
        214,
        238
       ],
       [
        212,
        229
       ],
       [
        206,
        231
       ],
       [
        195,
        217
       ],
       [
        162,
        205
       ],
       [
        143,
        172
       ],
       [
        153,
        193
       ],
       [
        147,
        189
       ],
       [
        124,
        153
       ],
       [
        123,
        135
       ],
       [
        126,
        137
       ],
       [
        126,
        132
       ],
       [
        119,
        128
       ],
       [
        105,
        111
       ],
       [
        81,
        104
       ],
       [
        71,
        109
       ],
       [
        73,
        104
       ],
       [
        46,
        120
       ],
       [
        62,
        109
       ],
       [
        52,
        109
       ],
       [
        45,
        102
       ],
       [
        54,
        95
       ],
       [
        41,
        92
       ],
       [
        52,
        92
       ],
       [
        43,
        88
       ],
       [
        62,
        80
       ],
       [
        100,
        85
       ],
       [
        117,
        83
       ],
       [
        153,
        90
       ],
       [
        159,
        85
       ],
       [
        178,
        90
       ],
       [
        181,
        85
       ],
       [
        178,
        83
       ],
       [
        180,
        78
       ],
       [
        185,
        83
       ],
       [
        187,
        85
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        143,
        76
       ],
       [
        155,
        78
       ],
       [
        157,
        76
       ],
       [
        168,
        83
       ],
       [
        145,
        85
       ],
       [
        138,
        83
       ],
       [
        147,
        83
       ],
       [
        134,
        78
       ],
       [
        142,
        76
       ],
       [
        143,
        76
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        195,
        76
       ],
       [
        231,
        83
       ],
       [
        229,
        85
       ],
       [
        242,
        90
       ],
       [
        238,
        95
       ],
       [
        231,
        92
       ],
       [
        236,
        99
       ],
       [
        210,
        95
       ],
       [
        219,
        95
       ],
       [
        221,
        88
       ],
       [
        189,
        80
       ],
       [
        191,
        76
       ],
       [
        197,
        73
       ],
       [
        195,
        76
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        170,
        73
       ],
       [
        176,
        73
       ],
       [
        176,
        78
       ],
       [
        166,
        76
       ],
       [
        170,
        73
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        183,
        76
       ],
       [
        180,
        78
       ],
       [
        180,
        73
       ],
       [
        187,
        73
       ],
       [
        185,
        76
       ],
       [
        183,
        76
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        132,
        80
       ],
       [
        121,
        78
       ],
       [
        123,
        73
       ],
       [
        128,
        73
       ],
       [
        140,
        76
       ],
       [
        132,
        78
       ],
       [
        132,
        80
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        636,
        69
       ],
       [
        624,
        71
       ],
       [
        622,
        69
       ],
       [
        628,
        69
       ],
       [
        636,
        69
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        174,
        66
       ],
       [
        174,
        71
       ],
       [
        164,
        69
       ],
       [
        172,
        66
       ],
       [
        174,
        66
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        155,
        69
       ],
       [
        136,
        71
       ],
       [
        153,
        66
       ],
       [
        155,
        69
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        470,
        80
       ],
       [
        459,
        80
       ],
       [
        466,
        71
       ],
       [
        489,
        66
       ],
       [
        470,
        73
       ],
       [
        466,
        78
       ],
       [
        470,
        80
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        180,
        66
       ],
       [
        208,
        71
       ],
       [
        193,
        73
       ],
       [
        176,
        66
       ],
       [
        180,
        66
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        563,
        66
       ],
       [
        577,
        69
       ],
       [
        567,
        73
       ],
       [
        601,
        73
       ],
       [
        609,
        80
       ],
       [
        626,
        76
       ],
       [
        666,
        85
       ],
       [
        700,
        85
       ],
       [
        702,
        95
       ],
       [
        696,
        95
       ],
       [
        700,
        99
       ],
       [
        672,
        106
       ],
       [
        668,
        118
       ],
       [
        658,
        128
       ],
       [
        656,
        113
       ],
       [
        672,
        99
       ],
       [
        658,
        104
       ],
       [
        654,
        109
       ],
       [
        630,
        109
       ],
       [
        616,
        118
       ],
       [
        628,
        125
       ],
       [
        622,
        139
       ],
       [
        603,
        153
       ],
       [
        605,
        165
       ],
       [
        599,
        168
       ],
       [
        598,
        153
       ],
       [
        590,
        156
       ],
       [
        592,
        151
       ],
       [
        584,
        156
       ],
       [
        592,
        160
       ],
       [
        586,
        165
       ],
       [
        592,
        172
       ],
       [
        592,
        182
       ],
       [
        580,
        193
       ],
       [
        561,
        200
       ],
       [
        567,
        217
       ],
       [
        560,
        226
       ],
       [
        550,
        217
       ],
       [
        548,
        226
       ],
       [
        558,
        245
       ],
       [
        546,
        229
       ],
       [
        544,
        208
       ],
       [
        539,
        210
       ],
       [
        533,
        193
       ],
       [
        512,
        210
       ],
       [
        508,
        229
       ],
       [
        499,
        198
       ],
       [
        493,
        198
       ],
       [
        485,
        189
       ],
       [
        468,
        186
       ],
       [
        451,
        177
       ],
       [
        459,
        191
       ],
       [
        466,
        186
       ],
       [
        474,
        196
       ],
       [
        464,
        208
       ],
       [
        442,
        217
       ],
       [
        426,
        177
       ],
       [
        425,
        182
       ],
       [
        421,
        177
       ],
       [
        442,
        219
       ],
       [
        457,
        222
       ],
       [
        434,
        259
       ],
       [
        438,
        283
       ],
       [
        426,
        295
       ],
       [
        426,
        304
       ],
       [
        413,
        325
       ],
       [
        398,
        330
       ],
       [
        383,
        290
       ],
       [
        387,
        273
       ],
       [
        377,
        250
       ],
       [
        377,
        238
       ],
       [
        368,
        233
       ],
       [
        343,
        236
       ],
       [
        328,
        219
       ],
       [
        328,
        196
       ],
       [
        349,
        163
       ],
       [
        379,
        160
       ],
       [
        381,
        160
       ],
       [
        379,
        168
       ],
       [
        396,
        177
       ],
       [
        402,
        170
       ],
       [
        425,
        175
       ],
       [
        428,
        160
       ],
       [
        413,
        160
       ],
       [
        409,
        156
       ],
       [
        440,
        149
       ],
       [
        430,
        142
       ],
       [
        434,
        137
       ],
       [
        425,
        144
       ],
       [
        419,
        137
       ],
       [
        413,
        146
       ],
       [
        415,
        151
       ],
       [
        404,
        153
       ],
       [
        406,
        158
       ],
       [
        402,
        163
       ],
       [
        398,
        149
       ],
       [
        385,
        139
       ],
       [
        385,
        144
       ],
       [
        394,
        153
       ],
       [
        390,
        158
       ],
       [
        377,
        144
       ],
       [
        366,
        146
       ],
       [
        356,
        160
       ],
       [
        343,
        160
       ],
       [
        343,
        146
       ],
       [
        358,
        144
       ],
       [
        350,
        132
       ],
       [
        375,
        120
       ],
       [
        377,
        113
       ],
       [
        381,
        111
       ],
       [
        381,
        120
       ],
       [
        398,
        120
       ],
       [
        402,
        113
       ],
       [
        406,
        113
       ],
       [
        404,
        109
       ],
       [
        415,
        106
       ],
       [
        400,
        104
       ],
       [
        402,
        99
       ],
       [
        408,
        95
       ],
       [
        402,
        92
       ],
       [
        394,
        99
       ],
       [
        396,
        106
       ],
       [
        390,
        116
       ],
       [
        385,
        118
       ],
       [
        379,
        109
       ],
       [
        371,
        109
       ],
       [
        369,
        102
       ],
       [
        408,
        80
       ],
       [
        436,
        88
       ],
       [
        436,
        92
       ],
       [
        423,
        90
       ],
       [
        430,
        97
       ],
       [
        444,
        92
       ],
       [
        442,
        85
       ],
       [
        447,
        90
       ],
       [
        474,
        88
       ],
       [
        476,
        83
       ],
       [
        491,
        88
       ],
       [
        487,
        80
       ],
       [
        499,
        76
       ],
       [
        497,
        92
       ],
       [
        502,
        88
       ],
       [
        499,
        80
       ],
       [
        502,
        76
       ],
       [
        516,
        78
       ],
       [
        514,
        73
       ],
       [
        560,
        66
       ],
       [
        563,
        66
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        170,
        64
       ],
       [
        160,
        64
       ],
       [
        168,
        62
       ],
       [
        170,
        64
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        560,
        64
       ],
       [
        548,
        64
       ],
       [
        560,
        62
       ],
       [
        560,
        64
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        394,
        59
       ],
       [
        402,
        62
       ],
       [
        390,
        66
       ],
       [
        379,
        59
       ],
       [
        392,
        59
       ],
       [
        394,
        59
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        457,
        57
       ],
       [
        446,
        57
       ],
       [
        459,
        57
       ],
       [
        457,
        57
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        550,
        62
       ],
       [
        533,
        59
       ],
       [
        550,
        59
       ],
       [
        550,
        62
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        195,
        59
       ],
       [
        187,
        64
       ],
       [
        176,
        59
       ],
       [
        193,
        59
       ],
       [
        195,
        59
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        231,
        52
       ],
       [
        242,
        55
       ],
       [
        214,
        62
       ],
       [
        218,
        62
       ],
       [
        208,
        66
       ],
       [
        212,
        66
       ],
       [
        197,
        69
       ],
       [
        189,
        66
       ],
       [
        198,
        64
       ],
       [
        193,
        64
       ],
       [
        198,
        62
       ],
       [
        195,
        59
       ],
       [
        204,
        59
       ],
       [
        185,
        55
       ],
       [
        225,
        52
       ],
       [
        231,
        52
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "polygon",
     "silent": true,
     "z": -10,
     "shape": {
      "points": [
       [
        309,
        50
       ],
       [
        320,
        52
       ],
       [
        301,
        55
       ],
       [
        337,
        57
       ],
       [
        322,
        59
       ],
       [
        326,
        59
       ],
       [
        322,
        62
       ],
       [
        326,
        66
       ],
       [
        318,
        66
       ],
       [
        324,
        73
       ],
       [
        312,
        78
       ],
       [
        318,
        80
       ],
       [
        311,
        83
       ],
       [
        318,
        83
       ],
       [
        284,
        95
       ],
       [
        274,
        106
       ],
       [
        261,
        97
       ],
       [
        257,
        90
       ],
       [
        263,
        83
       ],
       [
        256,
        83
       ],
       [
        263,
        80
       ],
       [
        254,
        78
       ],
       [
        256,
        76
       ],
       [
        252,
        71
       ],
       [
        221,
        64
       ],
       [
        240,
        55
       ],
       [
        294,
        50
       ],
       [
        309,
        50
       ]
      ]
     },
     "style": {
      "fill": "#1A2027",
      "stroke": "#2E3A4B",
      "lineWidth": 1
     }
    },
    {
     "type": "text",
     "left": "center",
     "bottom": 4,
     "style": {
      "text": "脱敏演示数据 · 颜色与弧线仅表示空间节点与延迟量级，不代表实际海缆与骨干路由走向",
      "fontSize": 9.5,
      "fill": "#94A3B8"
     }
    }
   ]
  },
  "meta": {
   "title": "一台香港 VPS，ping 全球要多久",
   "cat": "relation",
   "keywords": [
    "延迟",
    "全球",
    "ping",
    "map",
    "latency"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:一台香港 VPS，ping 全球要多久。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].type",
    "series[1].name",
    "series[1].type",
    "series[1].data[0].value",
    "series[1].data[0].name",
    "series[1].data[1].value",
    "series[1].data[1].name",
    "series[1].data[2].value",
    "series[1].data[2].name",
    "series[1].data[3].value",
    "series[1].data[3].name",
    "series[2].name",
    "series[2].type",
    "series[2].data[0].value",
    "series[2].data[0].name",
    "series[2].data[1].value",
    "series[2].data[1].name",
    "series[2].data[2].value",
    "series[2].data[2].name",
    "series[2].data[3].value",
    "series[2].data[3].name",
    "series[3].name",
    "series[3].type",
    "series[3].data[0].value",
    "series[3].data[0].name",
    "series[3].data[1].value",
    "series[3].data[1].name",
    "series[3].data[2].value",
    "series[3].data[2].name",
    "series[3].data[3].value",
    "series[3].data[3].name",
    "series[4].name",
    "series[4].type",
    "series[4].data",
    "legend.data",
    "graphic[48].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552323999)",
   "size": [
    720,
    430
   ]
  }
 },
 "pie-share": {
  "option": {
   "animation": false,
   "title": {
    "text": "市场份额",
    "subtext": "按语言",
    "left": 16,
    "top": 12
   },
   "legend": {
    "orient": "vertical",
    "right": 20,
    "top": "middle",
    "itemWidth": 12,
    "itemHeight": 9,
    "itemGap": 14
   },
   "tooltip": {
    "trigger": "item",
    "formatter": "{b}: {c} ({d}%)"
   },
   "series": [
    {
     "name": "占比",
     "type": "pie",
     "radius": [
      "38%",
      "66%"
     ],
     "center": [
      "38%",
      "54%"
     ],
     "label": {
      "show": true,
      "formatter": "{b}\n{d}%"
     },
     "data": [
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
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "占比环图",
   "cat": "part",
   "keywords": [
    "饼图",
    "环图",
    "占比",
    "份额",
    "比例",
    "pie",
    "donut",
    "share",
    "percent"
   ],
   "desc": "环形占比图:每块标名字与百分比,右侧图例。适合构成占比(不超过 5~6 块)。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ]
  }
 },
 "radar-compare": {
  "option": {
   "animation": false,
   "title": {
    "text": "能力雷达",
    "subtext": "五个维度",
    "left": 16,
    "top": 12
   },
   "legend": {
    "bottom": 26,
    "left": "center",
    "itemWidth": 14,
    "itemHeight": 9,
    "itemGap": 18
   },
   "tooltip": {},
   "radar": {
    "radius": "62%",
    "center": [
     "50%",
     "52%"
    ],
    "axisName": {
     "fontSize": 12
    },
    "indicator": [
     {
      "name": "速度",
      "max": 100
     },
     {
      "name": "生态",
      "max": 100
     },
     {
      "name": "稳定",
      "max": 100
     },
     {
      "name": "易用",
      "max": 100
     },
     {
      "name": "成本",
      "max": 100
     }
    ]
   },
   "series": [
    {
     "name": "产品 A",
     "type": "radar",
     "data": [
      {
       "name": "产品 A",
       "value": [
        82,
        74,
        90,
        68,
        55
       ]
      }
     ]
    },
    {
     "name": "产品 B",
     "type": "radar",
     "data": [
      {
       "name": "产品 B",
       "value": [
        70,
        88,
        72,
        84,
        79
       ]
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "多维雷达",
   "cat": "compare",
   "keywords": [
    "雷达图",
    "多维",
    "画像",
    "能力",
    "radar",
    "spider",
    "profile"
   ],
   "desc": "雷达图:几条曲线在若干维度上对比。适合能力画像、多维评分(3~6 个维度为宜)。",
   "content": [
    "title.text",
    "title.subtext",
    "radar.indicator",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "graphic[0].style.text"
   ]
  }
 },
 "river-keywords": {
  "option": {
   "backgroundColor": "#FAF8F5",
   "animation": false,
   "textStyle": {
    "color": "#1F2421"
   },
   "title": {
    "text": "2023 年起，AI 成了 HN 高分帖标题里占比最大的词",
    "subtext": "色带厚度＝该词出现在当年 100 分以上帖子标题里的比例（%）；同一标题可命中多个词，故纵向总和大于 100%",
    "left": 40,
    "top": 20,
    "textStyle": {
     "color": "#1F2421",
     "fontSize": 20,
     "fontWeight": 600
    },
    "subtextStyle": {
     "color": "#646D68",
     "fontSize": 12.5
    }
   },
   "grid": {
    "left": 58,
    "right": 44,
    "top": 104,
    "bottom": 104
   },
   "graphic": [
    {
     "type": "text",
     "left": 40,
     "bottom": 12,
     "silent": true,
     "style": {
      "text": "数据源：Hacker News Algolia API（按抓取时点历史索引统计）",
      "fill": "#646D68",
      "font": "12px sans-serif"
     }
    }
   ],
   "legend": {
    "bottom": 42,
    "left": 40,
    "itemWidth": 15,
    "itemHeight": 9,
    "itemGap": 17,
    "icon": "roundRect",
    "data": [
     "Linux",
     "Python",
     "SQLite",
     "Docker",
     "Kubernetes",
     "Rust",
     "Show HN",
     "AI/LLM"
    ],
    "textStyle": {
     "color": "#646D68",
     "fontSize": 12
    }
   },
   "singleAxis": {
    "type": "time",
    "left": 58,
    "right": 38,
    "top": 116,
    "bottom": 108,
    "axisLine": {
     "lineStyle": {
      "color": "#E6E2DC"
     }
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "color": "#646D68",
     "fontSize": 12,
     "hideOverlap": true
    },
    "splitLine": {
     "show": true,
     "lineStyle": {
      "color": "#E6E2DC",
      "type": "dashed",
      "opacity": 0.9
     }
    }
   },
   "tooltip": {
    "trigger": "item"
   },
   "series": [
    {
     "type": "themeRiver",
     "color": [
      "#2A7B76",
      "#6FA8A3",
      "#A9CFCA",
      "#3B6E9C",
      "#7FA3C2",
      "#B2571D",
      "#E7A472",
      "#D96B27"
     ],
     "smooth": 0.5,
     "lineStyle": {
      "width": 0
     },
     "areaStyle": {
      "opacity": 0.92
     },
     "label": {
      "show": false
     },
     "emphasis": {
      "focus": "series"
     },
     "data": [
      [
       "2012-01-01",
       1.31,
       "Linux"
      ],
      [
       "2013-01-01",
       1.07,
       "Linux"
      ],
      [
       "2014-01-01",
       1.11,
       "Linux"
      ],
      [
       "2015-01-01",
       0.97,
       "Linux"
      ],
      [
       "2016-01-01",
       1.32,
       "Linux"
      ],
      [
       "2017-01-01",
       1.1,
       "Linux"
      ],
      [
       "2018-01-01",
       1.03,
       "Linux"
      ],
      [
       "2019-01-01",
       1.02,
       "Linux"
      ],
      [
       "2020-01-01",
       1.54,
       "Linux"
      ],
      [
       "2021-01-01",
       1.43,
       "Linux"
      ],
      [
       "2022-01-01",
       1.34,
       "Linux"
      ],
      [
       "2023-01-01",
       1.49,
       "Linux"
      ],
      [
       "2024-01-01",
       1.42,
       "Linux"
      ],
      [
       "2025-01-01",
       1.4,
       "Linux"
      ],
      [
       "2026-01-01",
       1.4,
       "Linux"
      ],
      [
       "2012-01-01",
       1.68,
       "Python"
      ],
      [
       "2013-01-01",
       1.32,
       "Python"
      ],
      [
       "2014-01-01",
       1.21,
       "Python"
      ],
      [
       "2015-01-01",
       1.26,
       "Python"
      ],
      [
       "2016-01-01",
       1.18,
       "Python"
      ],
      [
       "2017-01-01",
       1.15,
       "Python"
      ],
      [
       "2018-01-01",
       1.12,
       "Python"
      ],
      [
       "2019-01-01",
       0.93,
       "Python"
      ],
      [
       "2020-01-01",
       0.92,
       "Python"
      ],
      [
       "2021-01-01",
       0.97,
       "Python"
      ],
      [
       "2022-01-01",
       0.91,
       "Python"
      ],
      [
       "2023-01-01",
       0.85,
       "Python"
      ],
      [
       "2024-01-01",
       1.06,
       "Python"
      ],
      [
       "2025-01-01",
       0.9,
       "Python"
      ],
      [
       "2026-01-01",
       0.38,
       "Python"
      ],
      [
       "2012-01-01",
       0.01,
       "SQLite"
      ],
      [
       "2013-01-01",
       0.04,
       "SQLite"
      ],
      [
       "2014-01-01",
       0.09,
       "SQLite"
      ],
      [
       "2015-01-01",
       0.09,
       "SQLite"
      ],
      [
       "2016-01-01",
       0.07,
       "SQLite"
      ],
      [
       "2017-01-01",
       0.08,
       "SQLite"
      ],
      [
       "2018-01-01",
       0.18,
       "SQLite"
      ],
      [
       "2019-01-01",
       0.06,
       "SQLite"
      ],
      [
       "2020-01-01",
       0.13,
       "SQLite"
      ],
      [
       "2021-01-01",
       0.27,
       "SQLite"
      ],
      [
       "2022-01-01",
       0.46,
       "SQLite"
      ],
      [
       "2023-01-01",
       0.33,
       "SQLite"
      ],
      [
       "2024-01-01",
       0.4,
       "SQLite"
      ],
      [
       "2025-01-01",
       0.28,
       "SQLite"
      ],
      [
       "2026-01-01",
       0.24,
       "SQLite"
      ],
      [
       "2012-01-01",
       0,
       "Docker"
      ],
      [
       "2013-01-01",
       0.28,
       "Docker"
      ],
      [
       "2014-01-01",
       0.53,
       "Docker"
      ],
      [
       "2015-01-01",
       0.45,
       "Docker"
      ],
      [
       "2016-01-01",
       0.41,
       "Docker"
      ],
      [
       "2017-01-01",
       0.23,
       "Docker"
      ],
      [
       "2018-01-01",
       0.2,
       "Docker"
      ],
      [
       "2019-01-01",
       0.21,
       "Docker"
      ],
      [
       "2020-01-01",
       0.2,
       "Docker"
      ],
      [
       "2021-01-01",
       0.22,
       "Docker"
      ],
      [
       "2022-01-01",
       0.15,
       "Docker"
      ],
      [
       "2023-01-01",
       0.17,
       "Docker"
      ],
      [
       "2024-01-01",
       0.13,
       "Docker"
      ],
      [
       "2025-01-01",
       0.2,
       "Docker"
      ],
      [
       "2026-01-01",
       0.12,
       "Docker"
      ],
      [
       "2012-01-01",
       0,
       "Kubernetes"
      ],
      [
       "2013-01-01",
       0,
       "Kubernetes"
      ],
      [
       "2014-01-01",
       0.01,
       "Kubernetes"
      ],
      [
       "2015-01-01",
       0.09,
       "Kubernetes"
      ],
      [
       "2016-01-01",
       0.27,
       "Kubernetes"
      ],
      [
       "2017-01-01",
       0.25,
       "Kubernetes"
      ],
      [
       "2018-01-01",
       0.4,
       "Kubernetes"
      ],
      [
       "2019-01-01",
       0.29,
       "Kubernetes"
      ],
      [
       "2020-01-01",
       0.32,
       "Kubernetes"
      ],
      [
       "2021-01-01",
       0.17,
       "Kubernetes"
      ],
      [
       "2022-01-01",
       0.23,
       "Kubernetes"
      ],
      [
       "2023-01-01",
       0.16,
       "Kubernetes"
      ],
      [
       "2024-01-01",
       0.15,
       "Kubernetes"
      ],
      [
       "2025-01-01",
       0.13,
       "Kubernetes"
      ],
      [
       "2026-01-01",
       0.07,
       "Kubernetes"
      ],
      [
       "2012-01-01",
       0.14,
       "Rust"
      ],
      [
       "2013-01-01",
       0.28,
       "Rust"
      ],
      [
       "2014-01-01",
       0.64,
       "Rust"
      ],
      [
       "2015-01-01",
       0.91,
       "Rust"
      ],
      [
       "2016-01-01",
       1.04,
       "Rust"
      ],
      [
       "2017-01-01",
       0.94,
       "Rust"
      ],
      [
       "2018-01-01",
       0.92,
       "Rust"
      ],
      [
       "2019-01-01",
       1.26,
       "Rust"
      ],
      [
       "2020-01-01",
       1.33,
       "Rust"
      ],
      [
       "2021-01-01",
       1.23,
       "Rust"
      ],
      [
       "2022-01-01",
       1.15,
       "Rust"
      ],
      [
       "2023-01-01",
       1.24,
       "Rust"
      ],
      [
       "2024-01-01",
       1.31,
       "Rust"
      ],
      [
       "2025-01-01",
       1.42,
       "Rust"
      ],
      [
       "2026-01-01",
       1.3,
       "Rust"
      ],
      [
       "2012-01-01",
       2.98,
       "Show HN"
      ],
      [
       "2013-01-01",
       2.54,
       "Show HN"
      ],
      [
       "2014-01-01",
       3.12,
       "Show HN"
      ],
      [
       "2015-01-01",
       2.76,
       "Show HN"
      ],
      [
       "2016-01-01",
       3.12,
       "Show HN"
      ],
      [
       "2017-01-01",
       3.44,
       "Show HN"
      ],
      [
       "2018-01-01",
       3.19,
       "Show HN"
      ],
      [
       "2019-01-01",
       3.23,
       "Show HN"
      ],
      [
       "2020-01-01",
       4.14,
       "Show HN"
      ],
      [
       "2021-01-01",
       3.2,
       "Show HN"
      ],
      [
       "2022-01-01",
       3.64,
       "Show HN"
      ],
      [
       "2023-01-01",
       3.68,
       "Show HN"
      ],
      [
       "2024-01-01",
       5.97,
       "Show HN"
      ],
      [
       "2025-01-01",
       5.22,
       "Show HN"
      ],
      [
       "2026-01-01",
       5.13,
       "Show HN"
      ],
      [
       "2012-01-01",
       0.39,
       "AI/LLM"
      ],
      [
       "2013-01-01",
       0.32,
       "AI/LLM"
      ],
      [
       "2014-01-01",
       0.59,
       "AI/LLM"
      ],
      [
       "2015-01-01",
       1.06,
       "AI/LLM"
      ],
      [
       "2016-01-01",
       2.31,
       "AI/LLM"
      ],
      [
       "2017-01-01",
       2.38,
       "AI/LLM"
      ],
      [
       "2018-01-01",
       2.45,
       "AI/LLM"
      ],
      [
       "2019-01-01",
       1.72,
       "AI/LLM"
      ],
      [
       "2020-01-01",
       1.46,
       "AI/LLM"
      ],
      [
       "2021-01-01",
       1.44,
       "AI/LLM"
      ],
      [
       "2022-01-01",
       2.44,
       "AI/LLM"
      ],
      [
       "2023-01-01",
       9.34,
       "AI/LLM"
      ],
      [
       "2024-01-01",
       8.76,
       "AI/LLM"
      ],
      [
       "2025-01-01",
       12.6,
       "AI/LLM"
      ],
      [
       "2026-01-01",
       16.49,
       "AI/LLM"
      ]
     ]
    }
   ]
  },
  "meta": {
   "title": "2023 年起，AI 成了 HN 高分帖标题里占比最大的词",
   "cat": "trend",
   "keywords": [
    "主题河",
    "关键词",
    "HN",
    "themeriver",
    "stream"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:2023 年起，AI 成了 HN 高分帖标题里占比最大的词。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].type",
    "series[0].data",
    "legend.data",
    "graphic[0].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552311050)",
   "size": [
    1000,
    580
   ]
  }
 },
 "sankey-flow": {
  "option": {
   "animation": false,
   "title": {
    "text": "流量去向",
    "subtext": "从来源到落地页",
    "left": 16,
    "top": 12
   },
   "tooltip": {
    "trigger": "item"
   },
   "series": [
    {
     "name": "流量",
     "type": "sankey",
     "left": 16,
     "right": 110,
     "top": 56,
     "bottom": 24,
     "nodeWidth": 14,
     "nodeGap": 14,
     "label": {
      "fontSize": 12
     },
     "data": [
      {
       "name": "广告"
      },
      {
       "name": "自然搜索"
      },
      {
       "name": "直接访问"
      },
      {
       "name": "落地页"
      },
      {
       "name": "注册"
      }
     ],
     "links": [
      {
       "source": "广告",
       "target": "落地页",
       "value": 30
      },
      {
       "source": "自然搜索",
       "target": "落地页",
       "value": 45
      },
      {
       "source": "直接访问",
       "target": "落地页",
       "value": 25
      },
      {
       "source": "落地页",
       "target": "注册",
       "value": 62
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "流向桑基",
   "cat": "flow",
   "keywords": [
    "桑基",
    "流向",
    "流转",
    "sankey",
    "flow",
    "alluvial"
   ],
   "desc": "桑基图:节点之间的流量。适合来源→去向、预算流向、用户路径的转化。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[0].links",
    "graphic[0].style.text"
   ]
  }
 },
 "scatter-agent-models": {
  "option": {
   "backgroundColor": "#0b0d12",
   "animation": false,
   "title": {
    "text": "All models",
    "subtext": "FrontierHarness v1.1 · cost / pass rate",
    "left": 18,
    "top": 12,
    "textStyle": {
     "color": "#e6edf3",
     "fontSize": 18
    },
    "subtextStyle": {
     "color": "#8b949e",
     "fontSize": 12
    }
   },
   "grid": {
    "left": 64,
    "right": 190,
    "top": 88,
    "bottom": 64
   },
   "xAxis": {
    "type": "value",
    "name": "average cost per task →",
    "nameLocation": "end",
    "nameGap": 12,
    "min": 0.5,
    "max": 0.95,
    "interval": 0.05,
    "axisLabel": {
     "formatter": "${value}",
     "color": "#8b949e"
    },
    "nameTextStyle": {
     "color": "#8b949e"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#22262d"
     }
    }
   },
   "yAxis": {
    "type": "value",
    "name": "↑ pass rate",
    "nameLocation": "end",
    "nameGap": 16,
    "min": 50,
    "max": 64,
    "interval": 2,
    "axisLabel": {
     "formatter": "{value}%",
     "color": "#8b949e"
    },
    "nameTextStyle": {
     "color": "#8b949e"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#22262d"
     }
    }
   },
   "series": [
    {
     "name": "Pareto frontier",
     "type": "line",
     "data": [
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
     "showSymbol": false,
     "lineStyle": {
      "type": "dashed",
      "color": "#6e7681",
      "width": 1.5
     },
     "silent": true,
     "z": 1
    },
    {
     "name": "Harness",
     "type": "scatter",
     "symbolSize": 14,
     "data": [
      {
       "name": "Codex CLI",
       "value": [
        0.573,
        61.1
       ],
       "itemStyle": {
        "color": "#39c5cf"
       },
       "label": {
        "color": "#39c5cf",
        "position": "left"
       }
      },
      {
       "name": "Pi",
       "value": [
        0.563,
        57.7
       ],
       "itemStyle": {
        "color": "#c678dd"
       },
       "label": {
        "color": "#c678dd",
        "position": "left"
       }
      },
      {
       "name": "Oh My Pi",
       "value": [
        0.564,
        57.3
       ],
       "itemStyle": {
        "color": "#a371f7"
       },
       "label": {
        "color": "#a371f7",
        "position": "bottom"
       }
      },
      {
       "name": "ZCode",
       "value": [
        0.659,
        61.9
       ],
       "itemStyle": {
        "color": "#d4b57e"
       },
       "label": {
        "color": "#d4b57e",
        "position": "right"
       }
      },
      {
       "name": "KimiCode",
       "value": [
        0.653,
        60.2
       ],
       "itemStyle": {
        "color": "#f778ba"
       },
       "label": {
        "color": "#f778ba",
        "position": "left"
       }
      },
      {
       "name": "OpenCode",
       "value": [
        0.646,
        57.4
       ],
       "itemStyle": {
        "color": "#e3b341"
       },
       "label": {
        "color": "#e3b341",
        "position": "left"
       }
      },
      {
       "name": "Maka",
       "value": [
        0.654,
        57.7
       ],
       "itemStyle": {
        "color": "#f0df72"
       },
       "label": {
        "color": "#f0df72",
        "position": "top"
       }
      },
      {
       "name": "MiniMax Code",
       "value": [
        0.647,
        56.8
       ],
       "itemStyle": {
        "color": "#ff7b72"
       },
       "label": {
        "color": "#ff7b72",
        "position": "bottom"
       }
      },
      {
       "name": "DeepSeek Harness: Minimal",
       "value": [
        0.661,
        57.4
       ],
       "itemStyle": {
        "color": "#79c0ff"
       },
       "label": {
        "color": "#79c0ff",
        "position": "right"
       }
      },
      {
       "name": "Hermes Agent",
       "value": [
        0.692,
        59.9
       ],
       "itemStyle": {
        "color": "#d2a8ff"
       },
       "label": {
        "color": "#d2a8ff",
        "position": "left"
       }
      },
      {
       "name": "Cline CLI",
       "value": [
        0.689,
        57.7
       ],
       "itemStyle": {
        "color": "#56d4dd"
       },
       "label": {
        "color": "#56d4dd",
        "position": "right"
       }
      },
      {
       "name": "Grok Build",
       "value": [
        0.723,
        60
       ],
       "itemStyle": {
        "color": "#e3b341"
       },
       "label": {
        "color": "#e3b341",
        "position": "right"
       }
      },
      {
       "name": "Alma",
       "value": [
        0.731,
        59.7
       ],
       "itemStyle": {
        "color": "#ffa657"
       },
       "label": {
        "color": "#ffa657",
        "position": "right"
       }
      },
      {
       "name": "DeepSeek Harness: Standard",
       "value": [
        0.697,
        55
       ],
       "itemStyle": {
        "color": "#a5d6ff"
       },
       "label": {
        "color": "#a5d6ff",
        "position": "left"
       }
      },
      {
       "name": "DeepSeek Harness: Creator",
       "value": [
        0.713,
        56.1
       ],
       "itemStyle": {
        "color": "#1f6feb"
       },
       "label": {
        "color": "#1f6feb",
        "position": "left"
       }
      },
      {
       "name": "mini-SWE-agent",
       "value": [
        0.757,
        58.6
       ],
       "itemStyle": {
        "color": "#8b949e"
       },
       "label": {
        "color": "#8b949e",
        "position": "right"
       }
      },
      {
       "name": "DeepSeek Harness: Code",
       "value": [
        0.732,
        55.2
       ],
       "itemStyle": {
        "color": "#56d4dd"
       },
       "label": {
        "color": "#56d4dd",
        "position": "bottom"
       }
      },
      {
       "name": "Exo",
       "value": [
        0.691,
        50.6
       ],
       "itemStyle": {
        "color": "#56d364"
       },
       "label": {
        "color": "#56d364",
        "position": "right"
       }
      },
      {
       "name": "GitHub Copilot CLI",
       "value": [
        0.787,
        56.9
       ],
       "itemStyle": {
        "color": "#d2a8ff"
       },
       "label": {
        "color": "#d2a8ff",
        "position": "right"
       }
      },
      {
       "name": "Claude Code",
       "value": [
        0.915,
        58.9
       ],
       "itemStyle": {
        "color": "#ff9e80"
       },
       "label": {
        "color": "#ff9e80",
        "position": "left"
       }
      },
      {
       "name": "Antigravity CLI",
       "value": [
        0.897,
        55
       ],
       "itemStyle": {
        "color": "#7ee787"
       },
       "label": {
        "color": "#7ee787",
        "position": "right"
       }
      }
     ],
     "label": {
      "show": true,
      "formatter": "{b}",
      "position": "right",
      "fontSize": 11,
      "distance": 8
     },
     "labelLayout": {
      "moveOverlap": "shiftY"
     },
     "itemStyle": {
      "borderColor": "#0b0d12",
      "borderWidth": 2
     },
     "z": 3
    }
   ]
  },
  "meta": {
   "title": "All models",
   "cat": "relation",
   "keywords": [
    "agent",
    "模型",
    "成本",
    "通过率",
    "pareto",
    "benchmark"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:All models。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.name",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data[0].name",
    "series[1].data[0].value",
    "series[1].data[1].name",
    "series[1].data[1].value",
    "series[1].data[2].name",
    "series[1].data[2].value",
    "series[1].data[3].name",
    "series[1].data[3].value",
    "series[1].data[4].name",
    "series[1].data[4].value",
    "series[1].data[5].name",
    "series[1].data[5].value",
    "series[1].data[6].name",
    "series[1].data[6].value",
    "series[1].data[7].name",
    "series[1].data[7].value",
    "series[1].data[8].name",
    "series[1].data[8].value",
    "series[1].data[9].name",
    "series[1].data[9].value",
    "series[1].data[10].name",
    "series[1].data[10].value",
    "series[1].data[11].name",
    "series[1].data[11].value",
    "series[1].data[12].name",
    "series[1].data[12].value",
    "series[1].data[13].name",
    "series[1].data[13].value",
    "series[1].data[14].name",
    "series[1].data[14].value",
    "series[1].data[15].name",
    "series[1].data[15].value",
    "series[1].data[16].name",
    "series[1].data[16].value",
    "series[1].data[17].name",
    "series[1].data[17].value",
    "series[1].data[18].name",
    "series[1].data[18].value",
    "series[1].data[19].name",
    "series[1].data[19].value",
    "series[1].data[20].name",
    "series[1].data[20].value"
   ],
   "source": "x-cmd/gallery#19 (comment 7552017122)",
   "size": [
    960,
    540
   ]
  }
 },
 "scatter-ai-decomposition": {
  "option": {
   "backgroundColor": "#282A36",
   "animation": false,
   "grid": {
    "left": 0,
    "right": 0,
    "top": 0,
    "bottom": 0
   },
   "xAxis": {
    "type": "value",
    "min": 0,
    "max": 100,
    "show": false
   },
   "yAxis": {
    "type": "value",
    "min": 0,
    "max": 100,
    "show": false
   },
   "series": [
    {
     "type": "scatter",
     "symbolSize": 28,
     "z": 10,
     "data": [
      {
       "value": [
        14.499999999999998,
        75
       ],
       "symbol": "path://M18.8 2.1c-.8-2.8-4.8-2.8-5.6 0l-.2 .7a2.9 2.9 0 0 1-4.2 1.7l-.6-.3c-2.6-1.4-5.4 1.4-4 4l.3 .6c.9 1.6 0 3.7-1.7 4.2l-.7 .2c-2.8 .8-2.8 4.8 0 5.6l.7 .2a2.9 2.9 0 0 1 1.7 4.2l-.3 .6c-1.4 2.6 1.4 5.4 4 4l.6-.3a2.9 2.9 0 0 1 4.2 1.7l.2 .7c.8 2.8 4.8 2.8 5.6 0l.2-.7a2.9 2.9 0 0 1 4.2-1.7l.6 .3c2.6 1.4 5.4-1.4 4-4l-.3-.6a2.9 2.9 0 0 1 1.7-4.2l.7-.2c2.8-.8 2.8-4.8 0-5.6l-.7-.2a2.9 2.9 0 0 1-1.7-4.2l.3-.6c1.4-2.6-1.4-5.4-4-4l-.6 .3a2.9 2.9 0 0 1-4.2-1.7zM16 21.9a5.9 5.9 0 1 1 0-11.7 5.9 5.9 0 0 1 0 11.7z",
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        6,
        54.46428571428571
       ],
       "symbol": "path://M21 3.3a1 1 0 1 0-1.9-.6l-8 26a1 1 0 0 0 1.9 .6zM9.7 8.3a1 1 0 0 1 0 1.4L3.4 16l6.3 6.3a1 1 0 0 1-1.4 1.4l-7-7a1 1 0 0 1 0-1.4l7-7a1 1 0 0 1 1.4 0m12.6 0a1 1 0 0 0 0 1.4L28.6 16l-6.3 6.3a1 1 0 0 0 1.4 1.4l7-7a1 1 0 0 0 0-1.4l-7-7a1 1 0 0 0-1.4 0",
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        6,
        43.392857142857146
       ],
       "symbol": "path://M5 16a11 11 0 0 1 16.5-9.5 1 1 0 0 0 1-1.7A13 13 0 1 0 29 16a1 1 0 0 0-2 0 11 11 0 1 1-22 0M30.7 6.7a1 1 0 0 0-1.4-1.4L16 18.6 10.7 13.3a1 1 0 1 0-1.4 1.4l6 6a1 1 0 0 0 1.4 0z",
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        38.166666666666664,
        75
       ],
       "symbol": "path://M16 3.6C14 1.9 11.2 1.6 8.6 1.9c-3 .3-6.1 1.3-8 2.2A1 1 0 0 0 0 5v22a1 1 0 0 0 1.4 .9c1.8-.8 4.6-1.8 7.4-2 2.8-.3 5.2 .2 6.4 1.8a1 1 0 0 0 1.6 0c1.3-1.6 3.6-2 6.4-1.8 2.8 .3 5.6 1.2 7.4 2A1 1 0 0 0 32 27v-22a1 1 0 0 0-.6-.9c-1.9-.9-5-1.9-8-2.2C20.8 1.6 18 1.9 16 3.6",
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        29.666666666666668,
        54.46428571428571
       ],
       "symbol": "path://M2 5.7c1.8-.7 4.3-1.5 6.8-1.8 2.7-.3 4.9 .1 6.2 1.5v19.5c-1.9-1.1-4.2-1.2-6.4-1-2.4 .2-4.7 .9-6.6 1.6zm15-.3c1.3-1.4 3.6-1.8 6.2-1.5 2.5 .2 5 1 6.8 1.8v19.8c-1.8-.7-4.2-1.4-6.6-1.6-2.2-.2-4.6-.1-6.4 1zM16 3.6C14 1.9 11.2 1.6 8.6 1.9c-3 .3-6.1 1.3-8 2.2A1 1 0 0 0 0 5v22a1 1 0 0 0 1.4 .9c1.8-.8 4.6-1.8 7.4-2 2.8-.3 5.2 .2 6.4 1.8a1 1 0 0 0 1.6 0c1.3-1.6 3.6-2 6.4-1.8 2.8 .3 5.6 1.2 7.4 2A1 1 0 0 0 32 27v-22a1 1 0 0 0-.6-.9c-1.9-.9-5-1.9-8-2.2C20.8 1.6 18 1.9 16 3.6",
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        29.666666666666668,
        43.392857142857146
       ],
       "symbol": "path://M15.9 4A.3 .3 0 0 1 16 4a.3 .3 0 0 1 .1 0 .3 .3 0 0 1 .1 .1l13.7 23.3c.1 .1 .1 .2 0 .4a.4 .4 0 0 1-.1 .1 .2 .2 0 0 1-.1 0H2.3a.2 .2 0 0 1-.1-0 .4 .4 0 0 1-.1-.1 .4 .4 0 0 1 0-.4L15.8 4.1a.3 .3 0 0 1 .1-.1m2.1-.9a2.3 2.3 0 0 0-3.9 0L.3 26.5c-.9 1.6 .2 3.5 2 3.5h27.4c1.8 0 2.9-2 2-3.5zM14 24a2 2 0 1 1 4 0 2 2 0 0 1-4 0M14.2 12a1.8 1.8 0 1 1 3.6 0l-.7 7a1.1 1.1 0 0 1-2.2 0z",
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        61.83333333333333,
        75
       ],
       "symbol": "path://M12 7A3 3 0 0 1 15 4h2A3 3 0 0 1 20 7v2A3 3 0 0 1 17 12v2H28a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0v-2A1 1 0 0 1 4 14h11V12A3 3 0 0 1 12 9zm-12 16A3 3 0 0 1 3 20h2A3 3 0 0 1 8 23v2A3 3 0 0 1 5 28h-2A3 3 0 0 1 0 25zm12 0A3 3 0 0 1 15 20h2a3 3 0 0 1 3 3v2A3 3 0 0 1 17 28h-2A3 3 0 0 1 12 25zm12 0a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3z",
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        53.333333333333336,
        54.46428571428571
       ],
       "symbol": "path://M12 7A3 3 0 0 1 15 4h2A3 3 0 0 1 20 7v2A3 3 0 0 1 17 12v2H28a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0v-2A1 1 0 0 1 4 14h11V12A3 3 0 0 1 12 9zM17 10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1zM0 23A3 3 0 0 1 3 20h2A3 3 0 0 1 8 23v2A3 3 0 0 1 5 28h-2A3 3 0 0 1 0 25zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm9 1A3 3 0 0 1 15 20h2a3 3 0 0 1 3 3v2A3 3 0 0 1 17 28h-2A3 3 0 0 1 12 25zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm9 1a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1z",
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        53.333333333333336,
        43.392857142857146
       ],
       "symbol": "path://M10 4V0H0v10h4v12H0v10h10v-4h12v4h10v-10h-4V10h4V0h-10v4zm12 2v4h4v12h-4v4H10v-4H6V10h4V6zm2-4h6v6h-6zm6 22v6h-6v-6zM8 30H2v-6h6zM2 8V2h6v6z",
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        85.5,
        75
       ],
       "symbol": "path://M10.1 1.1C12.3 .5 14.6 0 16 0s3.7 .5 5.9 1.1c2.2 .6 4.5 1.3 5.8 1.7a3.1 3.1 0 0 1 2.1 2.5c1.2 9-1.6 15.6-4.9 20a23.6 23.6 0 0 1-5 4.9 14 14 0 0 1-2.1 1.2c-.6 .3-1.2 .5-1.7 .5s-1.1-.2-1.7-.5a14 14 0 0 1-2.1-1.2 23.6 23.6 0 0 1-5-4.9C3.9 21 1.1 14.3 2.3 5.4A3.1 3.1 0 0 1 4.4 2.9 126 126 0 0 1 10.1 1.1",
       "itemStyle": {
        "color": "#FF5555"
       }
      },
      {
       "value": [
        77,
        54.46428571428571
       ],
       "symbol": "path://M32 16s-6-11-16-11S0 16 0 16s6 11 16 11S32 16 32 16M2.3 16a26 26 0 0 1 3.3-4.1C8.2 9.3 11.8 7 16 7s7.8 2.3 10.3 4.9A26 26 0 0 1 29.7 16q-.2 .3-.4 .6c-.7 1-1.7 2.2-2.9 3.5C23.8 22.7 20.2 25 16 25s-7.8-2.3-10.3-4.9A26 26 0 0 1 2.3 16zM16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10M9 16a7 7 0 1 1 14 0 7 7 0 0 1-14 0",
       "itemStyle": {
        "color": "#FF5555"
       }
      },
      {
       "value": [
        77,
        43.392857142857146
       ],
       "symbol": "path://M14 2.8V8H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10v12h4v-12h7.1a2 2 0 0 0 1.5-.7l3.9-4.6a1 1 0 0 0 0-1.3L26.6 8.7a2 2 0 0 0-1.5-.7H18V2.8a2 2 0 0 0-4 0M25.1 10l3.3 4-3.3 4H4V10z",
       "itemStyle": {
        "color": "#FF5555"
       }
      },
      {
       "value": [
        43.666666666666664,
        8.571428571428571
       ],
       "symbol": "path://M2 16a1 1 0 0 1 1-1h23.6l-6.3-6.3a1 1 0 0 1 1.4-1.4l8 8a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4-1.4L26.6 17H3A1 1 0 0 1 2 16",
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        89.5,
        8.571428571428571
       ],
       "symbol": "path://M2 16a1 1 0 0 1 1-1h23.6l-6.3-6.3a1 1 0 0 1 1.4-1.4l8 8a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4-1.4L26.6 17H3A1 1 0 0 1 2 16",
       "itemStyle": {
        "color": "#FF5555"
       }
      }
     ],
     "markArea": {
      "silent": true,
      "label": {
       "show": false
      },
      "data": [
       [
        {
         "xAxis": 3.3333333333333335,
         "yAxis": 62.142857142857146,
         "itemStyle": {
          "color": "#50FA7B"
         }
        },
        {
         "xAxis": 25.666666666666664,
         "yAxis": 63.92857142857142
        }
       ],
       [
        {
         "xAxis": 3.3333333333333335,
         "yAxis": 32.142857142857146,
         "itemStyle": {
          "color": "#50FA7B",
          "opacity": 0.09
         }
        },
        {
         "xAxis": 25.666666666666664,
         "yAxis": 62.142857142857146
        }
       ],
       [
        {
         "xAxis": 10.321875,
         "yAxis": 23.57142857142857,
         "itemStyle": {
          "color": "#50FA7B",
          "opacity": 0.16
         }
        },
        {
         "xAxis": 18.678124999999998,
         "yAxis": 30
        }
       ],
       [
        {
         "xAxis": 27,
         "yAxis": 62.142857142857146,
         "itemStyle": {
          "color": "#8BE9FD"
         }
        },
        {
         "xAxis": 49.333333333333336,
         "yAxis": 63.92857142857142
        }
       ],
       [
        {
         "xAxis": 27,
         "yAxis": 32.142857142857146,
         "itemStyle": {
          "color": "#8BE9FD",
          "opacity": 0.09
         }
        },
        {
         "xAxis": 49.333333333333336,
         "yAxis": 62.142857142857146
        }
       ],
       [
        {
         "xAxis": 32.30104166666667,
         "yAxis": 23.57142857142857,
         "itemStyle": {
          "color": "#8BE9FD",
          "opacity": 0.16
         }
        },
        {
         "xAxis": 44.03229166666667,
         "yAxis": 30
        }
       ],
       [
        {
         "xAxis": 50.66666666666667,
         "yAxis": 62.142857142857146,
         "itemStyle": {
          "color": "#BD93F9"
         }
        },
        {
         "xAxis": 73,
         "yAxis": 63.92857142857142
        }
       ],
       [
        {
         "xAxis": 50.66666666666667,
         "yAxis": 32.142857142857146,
         "itemStyle": {
          "color": "#BD93F9",
          "opacity": 0.09
         }
        },
        {
         "xAxis": 73,
         "yAxis": 62.142857142857146
        }
       ],
       [
        {
         "xAxis": 55.967708333333334,
         "yAxis": 23.57142857142857,
         "itemStyle": {
          "color": "#BD93F9",
          "opacity": 0.16
         }
        },
        {
         "xAxis": 67.69895833333334,
         "yAxis": 30
        }
       ],
       [
        {
         "xAxis": 74.33333333333333,
         "yAxis": 62.142857142857146,
         "itemStyle": {
          "color": "#FF5555"
         }
        },
        {
         "xAxis": 96.66666666666667,
         "yAxis": 63.92857142857142
        }
       ],
       [
        {
         "xAxis": 74.33333333333333,
         "yAxis": 32.142857142857146,
         "itemStyle": {
          "color": "#FF5555",
          "opacity": 0.09
         }
        },
        {
         "xAxis": 96.66666666666667,
         "yAxis": 62.142857142857146
        }
       ],
       [
        {
         "xAxis": 80.5625,
         "yAxis": 23.57142857142857,
         "itemStyle": {
          "color": "#FF5555",
          "opacity": 0.16
         }
        },
        {
         "xAxis": 90.4375,
         "yAxis": 30
        }
       ]
      ]
     }
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 474.575,
     "top": 22.02,
     "style": {
      "text": "AI 拆解职业的思路",
      "fill": "#F8F8F2",
      "fontSize": 29,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 540,
     "top": 68.7,
     "style": {
      "text": "下面以程序员为例",
      "fill": "#A9ADC7",
      "fontSize": 15,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "circle",
     "shape": {
      "cx": 132,
      "cy": 182,
      "r": 14
     },
     "style": {
      "fill": "#50FA7B"
     }
    },
    {
     "type": "text",
     "left": 127.875,
     "top": 173.7,
     "style": {
      "text": "1",
      "fill": "#282A36",
      "fontSize": 15,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 154,
     "top": 170.22,
     "style": {
      "text": "可标准化",
      "fill": "#50FA7B",
      "fontSize": 19,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 96,
     "top": 245.39,
     "style": {
      "text": "写常规业务代码",
      "fill": "#F8F8F2",
      "fontSize": 15.5,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 96,
     "top": 307.39,
     "style": {
      "text": "写单元测试",
      "fill": "#F8F8F2",
      "fontSize": 15.5,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 135.8625,
     "top": 401.63,
     "style": {
      "text": "AI 直接接手",
      "fill": "#50FA7B",
      "fontSize": 13.5,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "circle",
     "shape": {
      "cx": 368.5,
      "cy": 182,
      "r": 14
     },
     "style": {
      "fill": "#8BE9FD"
     }
    },
    {
     "type": "text",
     "left": 364.375,
     "top": 173.7,
     "style": {
      "text": "2",
      "fill": "#282A36",
      "fontSize": 15,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 390.5,
     "top": 170.22,
     "style": {
      "text": "信息处理与知识检索",
      "fill": "#8BE9FD",
      "fontSize": 19,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 380,
     "top": 245.39,
     "style": {
      "text": "查文档",
      "fill": "#F8F8F2",
      "fontSize": 15.5,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 380,
     "top": 307.39,
     "style": {
      "text": "排查常见报错",
      "fill": "#F8F8F2",
      "fontSize": 15.5,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 399.6125,
     "top": 401.63,
     "style": {
      "text": "AI 提效，人做取舍",
      "fill": "#8BE9FD",
      "fontSize": 13.5,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "circle",
     "shape": {
      "cx": 681,
      "cy": 182,
      "r": 14
     },
     "style": {
      "fill": "#BD93F9"
     }
    },
    {
     "type": "text",
     "left": 676.875,
     "top": 173.7,
     "style": {
      "text": "3",
      "fill": "#282A36",
      "fontSize": 15,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 703,
     "top": 170.22,
     "style": {
      "text": "深入理解业务",
      "fill": "#BD93F9",
      "fontSize": 19,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 664,
     "top": 245.39,
     "style": {
      "text": "拆解模糊需求",
      "fill": "#F8F8F2",
      "fontSize": 15.5,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 664,
     "top": 307.39,
     "style": {
      "text": "设计系统边界",
      "fill": "#F8F8F2",
      "fontSize": 15.5,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 683.6125,
     "top": 401.63,
     "style": {
      "text": "人主导，AI 当副驾",
      "fill": "#BD93F9",
      "fontSize": 13.5,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "circle",
     "shape": {
      "cx": 946,
      "cy": 182,
      "r": 14
     },
     "style": {
      "fill": "#FF5555"
     }
    },
    {
     "type": "text",
     "left": 941.875,
     "top": 173.7,
     "style": {
      "text": "4",
      "fill": "#282A36",
      "fontSize": 15,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 968,
     "top": 170.22,
     "style": {
      "text": "人承担判断与责任",
      "fill": "#FF5555",
      "fontSize": 19,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 948,
     "top": 245.39,
     "style": {
      "text": "审查代码风险",
      "fill": "#F8F8F2",
      "fontSize": 15.5,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 948,
     "top": 307.39,
     "style": {
      "text": "生产环境决策",
      "fill": "#F8F8F2",
      "fontSize": 15.5,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 978.75,
     "top": 401.63,
     "style": {
      "text": "短期内难以外包",
      "fill": "#FF5555",
      "fontSize": 13.5,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "text",
     "left": 200.25,
     "top": 468.7,
     "style": {
      "text": "AI 接手 · 标准化执行，工时快速下降",
      "fill": "#8BE9FD",
      "fontSize": 15,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 150,
      "y1": 512,
      "x2": 505,
      "y2": 512
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3,
      "lineDash": null
     }
    },
    {
     "type": "text",
     "left": 757.625,
     "top": 468.7,
     "style": {
      "text": "人来做主 · 判断与责任，价值上升",
      "fill": "#FF5555",
      "fontSize": 15,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif"
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 700,
      "y1": 512,
      "x2": 1055,
      "y2": 512
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3,
      "lineDash": null
     }
    }
   ]
  },
  "meta": {
   "title": "",
   "cat": "relation",
   "keywords": [
    "AI",
    "拆解",
    "象限",
    "decomposition"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:。",
   "content": [
    "series[0].type",
    "series[0].data[0].value",
    "series[0].data[1].value",
    "series[0].data[2].value",
    "series[0].data[3].value",
    "series[0].data[4].value",
    "series[0].data[5].value",
    "series[0].data[6].value",
    "series[0].data[7].value",
    "series[0].data[8].value",
    "series[0].data[9].value",
    "series[0].data[10].value",
    "series[0].data[11].value",
    "series[0].data[12].value",
    "series[0].data[13].value",
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[3].style.text",
    "graphic[4].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[7].style.text",
    "graphic[9].style.text",
    "graphic[10].style.text",
    "graphic[11].style.text",
    "graphic[12].style.text",
    "graphic[13].style.text",
    "graphic[15].style.text",
    "graphic[16].style.text",
    "graphic[17].style.text",
    "graphic[18].style.text",
    "graphic[19].style.text",
    "graphic[21].style.text",
    "graphic[22].style.text",
    "graphic[23].style.text",
    "graphic[24].style.text",
    "graphic[25].style.text",
    "graphic[26].style.text",
    "graphic[28].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7551970364)",
   "size": [
    1200,
    560
   ],
   "portrait": "scale",
   "portraitNote": "纯示意图(框与字都按像素写死)⇒ 竖版等比缩到宽度、垂直居中 ✓"
  }
 },
 "scatter-ai-jobs": {
  "option": {
   "backgroundColor": "#282A36",
   "animation": false,
   "title": {
    "text": "你的工作会被 AI 抢走吗？",
    "subtext": "43个中国常见职业：纵轴=薪资，横轴=AI对职业的适用性",
    "left": "center",
    "top": 24,
    "textStyle": {
     "fontSize": 32,
     "fontWeight": "bold",
     "color": "#F8F8F2"
    },
    "subtextStyle": {
     "fontSize": 14,
     "color": "#A9ADC7",
     "lineHeight": 20
    }
   },
   "grid": {
    "left": 86,
    "right": 42,
    "top": 124,
    "bottom": 96
   },
   "xAxis": {
    "type": "value",
    "min": 0,
    "max": 0.5,
    "name": "AI 适用性评分 →",
    "nameLocation": "end",
    "nameTextStyle": {
     "color": "#E6E6F0",
     "fontSize": 14,
     "fontWeight": "bold"
    },
    "axisLabel": {
     "color": "#A9ADC7",
     "fontSize": 13
    },
    "axisLine": {
     "lineStyle": {
      "color": "#44475A"
     }
    },
    "splitLine": {
     "lineStyle": {
      "color": "#34374D",
      "type": "dashed"
     }
    }
   },
   "yAxis": {
    "type": "log",
    "min": 4,
    "max": 45,
    "name": "年薪 (万元)",
    "nameTextStyle": {
     "color": "#E6E6F0",
     "fontSize": 14,
     "fontWeight": "bold"
    },
    "axisLabel": {
     "show": false
    },
    "axisLine": {
     "lineStyle": {
      "color": "#44475A"
     }
    },
    "splitLine": {
     "lineStyle": {
      "color": "#34374D",
      "type": "dashed"
     }
    }
   },
   "series": [
    {
     "name": "y轴刻度",
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 3,
     "z": 5,
     "itemStyle": {
      "color": "#44475A"
     },
     "label": {
      "show": true,
      "position": "left",
      "distance": 8,
      "fontSize": 12,
      "color": "#A9ADC7",
      "formatter": "{b}"
     },
     "data": [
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
     ]
    },
    {
     "name": "AI 冲击高",
     "type": "scatter",
     "symbolSize": 18,
     "itemStyle": {
      "color": "#FF5555"
     },
     "label": {
      "show": true,
      "position": "right",
      "distance": 4,
      "fontSize": 12.5,
      "color": "#F8F8F2",
      "formatter": "{b}",
      "textBorderColor": "#282A36",
      "textBorderWidth": 2.5
     },
     "data": [
      {
       "name": "券商投资",
       "value": [
        0.278,
        25
       ],
       "symbol": "path://M0 0h2v30h30v2H0zm20 7a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v8a1 1 0 0 1-2 0V10l-7 9a1 1 0 0 1-1 .05L14 14l-7 10a1 1 0 0 1-2-1l8-11a1 1 0 0 1 2 .05l5 5L27 8H21a1 1 0 0 1-1-1"
      },
      {
       "name": "程序员",
       "value": [
        0.31,
        17.1
       ],
       "symbol": "path://M21 3a1 1 0 1 0-2-1l-8 26a1 1 0 0 0 2 1zM10 8a1 1 0 0 1 0 1L3 16l6 6a1 1 0 0 1-1 1l-7-7a1 1 0 0 1 0-1l7-7a1 1 0 0 1 1 0m13 0a1 1 0 0 0 0 1L29 16l-6 6a1 1 0 0 0 1 1l7-7a1 1 0 0 0 0-1l-7-7a1 1 0 0 0-1 0"
      },
      {
       "name": "公务员",
       "value": [
        0.242,
        16.3
       ],
       "symbol": "path://M13 4a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2zM22 16a6 6 0 1 1-12 0 6 6 0 0 1 12 0M9 0A5 5 0 0 0 4 5V28a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4V5A5 5 0 0 0 23 0zM6 5A3 3 0 0 1 9 2h14A3 3 0 0 1 26 5v22a8 8 0 0 0-2-1C23 25 20 24 16 24s-7 1-8 2a8 8 0 0 0-2 1z"
      },
      {
       "name": "空乘",
       "value": [
        0.238,
        14.1
       ],
       "symbol": "path://M31 15A7 7 0 1 0 17 15A7 7 0 1 0 31 15ZM24 22c-3 0-5-1-5-3h10c0 2-2 3-5 3ZM11 43c0-8 6-14 13-14s13 6 13 14zM19 29 24 37l5-8"
      },
      {
       "name": "数据分析师",
       "value": [
        0.357,
        13.9
       ],
       "symbol": "path://M2 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm10-8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2zm10-10a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v24a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z",
       "label": {
        "position": "left"
       }
      },
      {
       "name": "记者",
       "value": [
        0.382,
        13.8
       ],
       "symbol": "path://M0 5A3 3 0 0 1 3 2h22A3 3 0 0 1 28 5v21c0 1 .05 1 .05 2h1a1 1 0 0 0 1-1v-18a1 1 0 0 1 2 0v18a3 3 0 0 1-3 3H3A3 3 0 0 1 0 27zM24 28c1 0 1 .05 2-1 .05 .05 .05-1 .05-1V5a1 1 0 0 0-1-1h-22a1 1 0 0 0-1 1v22c0 1 .05 1 1 1zM4 6h20v4H4zm0 6h8v6H4zm0 8h8v2H4zm0 4h8v2H4zm10-12h4v2H14zm6 0h4v2h-4zM14 16h4v2H14zm6 0h4v2h-4zm-6 4h4v2H14zm6 0h4v2h-4zm-6 4h4v2H14zm6 0h4v2h-4z"
      },
      {
       "name": "银行柜员",
       "value": [
        0.249,
        12.7
       ],
       "symbol": "path://m16 0 13 6h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H30v14a1 1 0 0 1 1 1l1 4a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1l1-4A1 1 0 0 1 2 26V12H1a1 1 0 0 1-1-1v-4A1 1 0 0 1 1 6h2zM8 6h17L16 2zM4 12v14h2V12zm4 0v14h5V12zm7 0v14h2V12zm4 0v14H24V12zM26 12v14h2V12zm4-2V8H2v2zm-1 18H3l.05 2h27z"
      },
      {
       "name": "平面设计",
       "value": [
        0.228,
        12.7
       ],
       "symbol": "path://M25 20C28 21 32 22 32 16a16 16 0 1 0-16 16c4 0 4-3 3-6 .05-2-1-4 1-6 1-1 3 .05 5 .05M16 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6m9 6a3 3 0 1 1 0-6 3 3 0 0 1 0 6M10 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0m1 13a3 3 0 1 1 0-6 3 3 0 0 1 0 6",
       "label": {
        "position": "left"
       }
      },
      {
       "name": "保险代理人",
       "value": [
        0.228,
        11.5
       ],
       "symbol": "path://M16 0a1 1 0 0 1 1 1v1C25 2 32 8 32 16c0 0 0 1-1 1 .05 0-1 .05-1 .05l.05 .05 .05 .05a7 7 0 0 0-1-1A6 6 0 0 0 26 15c-1 0-2 .05-3 1a7 7 0 0 0-1 1l.05 .05 .05 .05s.05 .05-1 .05-1 .05-1 .05l.05 .05 .05 .05a7 7 0 0 0-1-1 7 7 0 0 0-2-1V27H16h1v.05l.05 .05a6 6 0 0 1-1 2 5 5 0 0 1-2 2C14 32 13 32 12 32s-2 .05-3-1a5 5 0 0 1-2-2 6 6 0 0 1-1-2v.05l.05 .05v.05s0 .05 1 .05h-1V26a1 1 0 0 1 2 0v1l.05 .05a4 4 0 0 0 .05 1c.05 .05 .05 1 1 1 .05 .05 1 .05 2 .05s1 .05 2 .05c.05 .05 1-1 1-1a4 4 0 0 0 .05-2V15a7 7 0 0 0-2 1 7 7 0 0 0-1 1l.05 .05S11 17 11 17s-1 .05-1 .05l.05 .05a7 7 0 0 0-1-1A6 6 0 0 0 6 15c-1 0-2 .05-3 1a7 7 0 0 0-1 1l.05 .05S1 17 1 17C0 17 0 16 0 16c0-8 7-14 15-14V1A1 1 0 0 1 16 0"
      },
      {
       "name": "带货主播",
       "value": [
        0.309,
        11.5
       ],
       "symbol": "path://M10 6a6 6 0 0 1 12 0v10a6 6 0 0 1-12 0zM7 13A1 1 0 0 1 8 14v2a8 8 0 0 0 16 0V14a1 1 0 0 1 2 0v2a10 10 0 0 1-9 10V30h6a1 1 0 0 1 0 2h-14a1 1 0 0 1 0-2h6v-4A10 10 0 0 1 6 16V14a1 1 0 0 1 1-1"
      },
      {
       "name": "市场营销",
       "value": [
        0.349,
        10.9
       ],
       "symbol": "path://M26 5a3 3 0 0 1 6 0v22a3 3 0 0 1-6 0v.05c-4-2-9-4-14-4l1 5A2 2 0 0 1 11 30h-1a2 2 0 0 1-2-1l-4-7 .05 .05A4 4 0 0 1 0 18V14a4 4 0 0 1 4-4 150 150 0 0 0 5 .05c6 .05 12-2 17-4zm2 0v22a1 1 0 0 0 2 0v-22a1 1 0 0 0-2 0m-2 3c-5 2-10 4-16 4v8q1 .05 1 .05c5 .05 10 1 15 4zm-18 12v-8a190 190 0 0 1-4 .05A2 2 0 0 0 2 14v4c0 1 1 2 2 2A122 122 0 0 1 8 20m-1 2 3 6 .05 .05h1l.05 .05-1-6a136 136 0 0 0-3 .05z"
      },
      {
       "name": "摄影师",
       "value": [
        0.246,
        10.1
       ],
       "symbol": "path://M10 14L38 14L43 19L43 35L38 40L10 40L5 35L5 19ZM17 14V10a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3V14M32 27A8 8 0 1 0 16 27A8 8 0 1 0 32 27ZM28 27A4 4 0 1 0 20 27A4 4 0 1 0 28 27Z"
      },
      {
       "name": "外贸业务员",
       "value": [
        0.304,
        9.1
       ],
       "symbol": "path://m16 0 1 .05A16 16 0 0 1 27 4a16 16 0 0 1 5 9 16 16 0 1 1-31 0 16 16 0 0 1 3-6A16 16 0 0 1 5 4 16 16 0 0 1 16 0m0 2a14 14 0 0 0-12 7C5 12 13 16 13 16c-1 1-2 2-2 3 .05 2 5 2 5 4 .05 2-2 6 0 6 3-1 8-6 8-10 .05-2-4-4-7-5-2-1-2 1-3 1S9 11 11 10s2 0 3 1c2 1 1-2 2-3 2-2 6-3 7-4A14 14 0 0 0 16 2",
       "label": {
        "position": "top"
       }
      },
      {
       "name": "新媒体小编",
       "value": [
        0.368,
        9.6
       ],
       "symbol": "path://M16 30c9 0 16-6 16-14s-7-14-16-14-16 6-16 14c0 4 1 7 4 9 .05 2-1 4-2 6 .05 .05 .05 1 1 1 5-1 7-2 8-2A18 18 0 0 0 16 30"
      },
      {
       "name": "HR",
       "value": [
        0.201,
        9.6
       ],
       "symbol": "path://M14 28s-2 0-2-2 2-8 10-8 10 6 10 8-2 2-2 2zm8-12a6 6 0 1 0 0-12 6 6 0 0 0 0 12m-12 12A4 4 0 0 1 10 26c0-3 1-6 4-7A13 13 0 0 0 10 18c-8 0-10 6-10 8s2 2 2 2zM9 16a5 5 0 1 0 0-10 5 5 0 0 0 0 10"
      },
      {
       "name": "房产中介",
       "value": [
        0.264,
        8.5
       ],
       "symbol": "path://M17 3a2 2 0 0 0-3 0L1 16a1 1 0 0 0 1 1L16 4l13 13a1 1 0 0 0 1-1L26 12V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3zm16 7 12 12V27a3 3 0 0 1-3 3h-18A3 3 0 0 1 4 27V19z"
      },
      {
       "name": "医药代表",
       "value": [
        0.313,
        8.7
       ],
       "symbol": "path://M4 18 18 4a8 8 0 1 1 11 11l-14 14A8 8 0 1 1 4 18Zm18 2 6-6a6 6 0 1 0-8-8L13 11z"
      },
      {
       "name": "翻译",
       "value": [
        0.492,
        8.7
       ],
       "symbol": "path://M9 13 8 16H6l4-10h3L16 16H14l-1-3zm3-1L11 8h.05l-1 4zM0 4a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v6h6a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4v-6H4a4 4 0 0 1-4-4zm4-2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm14 20q1 1 1 2c-1 1-3 2-6 3 .05 .05 1 1 1 2 2-1 4-2 6-3 2 1 3 2 6 3 .05-1 1-1 1-2-2-1-4-1-6-3 1-1 2-3 3-6H28V16h-6v2h2c-1 2-1 3-3 4a12 12 0 0 1-1-1 4 4 0 0 1-2 1"
      },
      {
       "name": "客服/电销",
       "value": [
        0.408,
        7.5
       ],
       "symbol": "path://M16 2a10 10 0 0 0-10 10v2h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V12a12 12 0 1 1 24 0v12a5 5 0 0 1-5 5H19a2 2 0 0 1-2 1h-2a2 2 0 1 1 0-4h2a2 2 0 0 1 2 1H23A3 3 0 0 0 26 24h-2a2 2 0 0 1-2-2V16a2 2 0 0 1 2-2h2V12a10 10 0 0 0-10-10"
      },
      {
       "name": "门店导购",
       "value": [
        0.299,
        5.4
       ],
       "symbol": "path://M0 3A1 1 0 0 1 1 2H4a1 1 0 0 1 1 1L6 6H29a1 1 0 0 1 1 1l-3 16A1 1 0 0 1 26 24H8a1 1 0 0 1-1-1L4 7 3 4H1a1 1 0 0 1-1-1M10 24a4 4 0 1 0 0 8 4 4 0 0 0 0-8m14 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8m-14 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4m14 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4"
      },
      {
       "name": "餐厅服务员",
       "value": [
        0.261,
        5
       ],
       "symbol": "path://M7 23h34a17 17 0 0 1-34 0Z",
       "label": {
        "position": "left"
       }
      },
      {
       "name": "收银员",
       "value": [
        0.298,
        4.8
       ],
       "symbol": "path://M11 19c.05 2 2 3 4 4V24h1v-1c3 .05 4-2 4-4 0-2-1-3-3-4l-1 .05V11c1 .05 2 1 2 2h2c.05-2-2-3-4-3V8h-1v1c-2 .05-4 2-4 4 0 2 1 3 3 3l1 .05v4c-1 .05-2-1-2-2zm4-4c-1 .05-2-1-2-2 0-1 1-2 2-2v4h.05zm1 2c1 .05 2 1 2 2 0 1-1 2-2 2V17zM16 30A14 14 0 1 1 16 2a14 14 0 0 1 0 28m0 2A16 16 0 1 0 16 0a16 16 0 0 0 0 32M16 27a11 11 0 1 1 0-22 11 11 0 0 1 0 22m0 1A12 12 0 1 0 16 4a12 12 0 0 0 0 24"
      }
     ],
     "z": 4,
     "markLine": {
      "silent": true,
      "symbol": "none",
      "lineStyle": {
       "color": "#3A3D55",
       "type": "dashed",
       "width": 1.6
      },
      "label": {
       "show": false
      },
      "data": [
       {
        "xAxis": 0.2
       },
       {
        "yAxis": 8.75
       }
      ]
     },
     "markArea": {
      "silent": true,
      "data": [
       [
        {
         "name": "钱多又稳",
         "xAxis": 0,
         "yAxis": 45,
         "itemStyle": {
          "color": "#50FA7B",
          "opacity": 0.075
         },
         "label": {
          "show": true,
          "position": "insideTopLeft",
          "color": "#50FA7B",
          "fontSize": 17,
          "fontWeight": "bold",
          "textBorderColor": "#282A36",
          "textBorderWidth": 3
         }
        },
        {
         "xAxis": 0.2,
         "yAxis": 8.75
        }
       ],
       [
        {
         "name": "钱多但危险",
         "xAxis": 0.2,
         "yAxis": 45,
         "itemStyle": {
          "color": "#FF5555",
          "opacity": 0.075
         },
         "label": {
          "show": true,
          "position": "insideTopRight",
          "color": "#FF5555",
          "fontSize": 17,
          "fontWeight": "bold",
          "textBorderColor": "#282A36",
          "textBorderWidth": 3
         }
        },
        {
         "xAxis": 0.5,
         "yAxis": 8.75
        }
       ],
       [
        {
         "name": "钱少但稳",
         "xAxis": 0,
         "yAxis": 8.75,
         "itemStyle": {
          "color": "#50FA7B",
          "opacity": 0.05
         },
         "label": {
          "show": true,
          "position": "insideBottomLeft",
          "color": "#50FA7B",
          "fontSize": 17,
          "fontWeight": "bold",
          "textBorderColor": "#282A36",
          "textBorderWidth": 3
         }
        },
        {
         "xAxis": 0.2,
         "yAxis": 4
        }
       ],
       [
        {
         "name": "钱少还危险",
         "xAxis": 0.2,
         "yAxis": 8.75,
         "itemStyle": {
          "color": "#FF5555",
          "opacity": 0.05
         },
         "label": {
          "show": true,
          "position": "insideBottomRight",
          "color": "#FF5555",
          "fontSize": 17,
          "fontWeight": "bold",
          "textBorderColor": "#282A36",
          "textBorderWidth": 3
         }
        },
        {
         "xAxis": 0.5,
         "yAxis": 4
        }
       ]
      ]
     }
    },
    {
     "name": "AI 冲击低",
     "type": "scatter",
     "symbolSize": 18,
     "itemStyle": {
      "color": "#50FA7B"
     },
     "label": {
      "show": true,
      "position": "right",
      "distance": 4,
      "fontSize": 12.5,
      "color": "#F8F8F2",
      "formatter": "{b}",
      "textBorderColor": "#282A36",
      "textBorderWidth": 2.5
     },
     "data": [
      {
       "name": "飞行员",
       "value": [
        0.099,
        40
       ],
       "symbol": "path://M24 4c2 0 3 2 4 4l1 10 14 8v4l-15-4 1 9 5 3v3L24 40l-10 2v-3l5-3 1-9-15 4v-4l14-8 1-10c.05-3 2-4 4-4Z"
      },
      {
       "name": "企业总经理",
       "value": [
        0.155,
        21.7
       ],
       "symbol": "path://M13 2A3 3 0 0 0 10 5V6H3A3 3 0 0 0 0 9v3l15 4a3 3 0 0 0 2 0L32 12V9A3 3 0 0 0 29 6H22v-1A3 3 0 0 0 19 2zm0 2h6a1 1 0 0 1 1 1V6H12v-1a1 1 0 0 1 1-1M0 25A3 3 0 0 0 3 28h26a3 3 0 0 0 3-3V14L16 18a1 1 0 0 1-1 0L0 14z"
      },
      {
       "name": "医生护士",
       "value": [
        0.144,
        19.4
       ],
       "symbol": "path://M3 18C5 22 10 26 16 30c6-4 11-8 13-12H24a1 1 0 0 1-1-1l-3-7-3 11a1 1 0 0 1-2 .05L12 13l-3 4A1 1 0 0 1 8 18zM2 16C-5 3 9-4 16 2q.05 .05 .05 .05a6 6 0 0 1 .05 .05C23-4 37 3 30 16h-6l-4-9a1 1 0 0 0-2 .05L16 18 13 11a1 1 0 0 0-2 .05L7 16z"
      },
      {
       "name": "中小学老师",
       "value": [
        0.181,
        16.5
       ],
       "symbol": "path://M8 7L40 7L43 10L43 27L40 30L8 30L5 27L5 10ZM14 33L34 33L35 34L35 35L34 37L14 37L13 35L13 34Z"
      },
      {
       "name": "律师",
       "value": [
        0.18,
        15.6
       ],
       "symbol": "path://M10 14H32C41 14 48 21 48 30V84C48 77 43 72 36 72H10V14ZM86 14H64C55 14 48 21 48 30V84C48 77 53 72 60 72H86V14Z",
       "label": {
        "position": "left"
       }
      },
      {
       "name": "建筑设计",
       "value": [
        0.175,
        11.3
       ],
       "symbol": "path://M30 .05A1 1 0 0 1 30 1v30a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V28h-2v3a1 1 0 0 1-1 1h-18a1 1 0 0 1-1-1V20a1 1 0 0 1 1-1L12 15V9a1 1 0 0 1 1-1l16-8a1 1 0 0 1 1 .05M12 17 2 21V30h10zM14 30h4v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V30h4V3l-14 7zM4 22h2v2H4zm4 0h2v2H8zm-4 4h2v2H4zm4 0h2v2H8zm8-8h2v2H16zm4 0h2v2h-2zm-4 4h2v2H16zm4 0h2v2h-2zm4-4h2v2h-2zm0 4h2v2h-2zM16 14h2v2H16zm4 0h2v2h-2zm4 0h2v2h-2zM16 10h2v2H16zm4 0h2v2h-2zm4 0h2v2h-2zm0-4h2v2h-2z"
      },
      {
       "name": "会计",
       "value": [
        0.194,
        8.8
       ],
       "symbol": "path://M13 5L35 5L39 9L39 39L35 43L13 43L9 39L9 9ZM15 10L33 10L34 12L34 17L33 19L15 19L14 17L14 12ZM20 26A3 3 0 1 0 14 26A3 3 0 1 0 20 26ZM27 26A3 3 0 1 0 21 26A3 3 0 1 0 27 26ZM34 26A3 3 0 1 0 28 26A3 3 0 1 0 34 26ZM20 35A3 3 0 1 0 14 35A3 3 0 1 0 20 35ZM27 35A3 3 0 1 0 21 35A3 3 0 1 0 27 35ZM30 32L33 32L34 33L34 37L33 38L30 38L28 37L28 33Z"
      },
      {
       "name": "短视频剪辑",
       "value": [
        0.115,
        8.4
       ],
       "symbol": "path://M0 2a2 2 0 0 1 2-2h28a2 2 0 0 1 2 2v28a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm8 0v12h16V2zm16 16H8v12h16zM2 2v4h4V2zm4 6H2v4h4zM2 14v4h4V14zm4 6H2v4h4zm-4 6v4h4v-4zM30 2h-4v4h4zm-4 6v4h4V8zm4 6h-4v4h4zm-4 6v4h4v-4zm4 6h-4v4h4z"
      },
      {
       "name": "焊工",
       "value": [
        0.075,
        8.6
       ],
       "symbol": "path://M41 10a9 9 0 0 1-12 12L12 38a5 5 0 0 1-7-7l17-16a9 9 0 0 1 12-12l-6 6 3 3 6-6Z"
      },
      {
       "name": "快递员",
       "value": [
        0.125,
        7.8
       ],
       "symbol": "path://M7 14L23 14L26 17L26 29L23 32L7 32L4 29L4 17ZM26 20h8l8 7v5h-16zM18 35A4 4 0 1 0 9 35A4 4 0 1 0 18 35ZM38 35A4 4 0 1 0 29 35A4 4 0 1 0 38 35Z",
       "label": {
        "position": "left"
       }
      },
      {
       "name": "电工",
       "value": [
        0.151,
        7.5
       ],
       "symbol": "path://M2 6a2 2 0 0 0-2 2v15A2 2 0 0 0 1 24L4 27a2 2 0 0 0 1 1h21a2 2 0 0 0 1-1L31 24a2 2 0 0 0 1-1V8a2 2 0 0 0-2-2zm5 6h18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-18a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1",
       "label": {
        "position": "left"
       }
      },
      {
       "name": "网约车司机",
       "value": [
        0.16,
        7.1
       ],
       "symbol": "path://M8 70V55C8 51 11 47 15 45L16 44L21 28C21 25 25 22 28 22H68C72 22 75 25 76 28L80 44L81 45C85 47 88 51 88 55V70C88 73 85 76 82 76H78V78C78 82 74 86 70 86C66 86 62 82 62 78V76H34V78C34 82 30 86 26 86C22 86 18 82 18 78V76H14C11 76 8 73 8 70ZM27 66C30 66 32 64 32 61C32 58 30 56 27 56C24 56 22 58 22 61C22 64 24 66 27 66ZM69 66C72 66 74 64 74 61C74 58 72 56 69 56C66 56 64 58 64 61C64 64 66 66 69 66Z"
      },
      {
       "name": "养老护理员",
       "value": [
        0.051,
        6.7
       ],
       "symbol": "path://M16 3C25-6 47 9 16 30-15 9 7-6 16 3"
      },
      {
       "name": "工厂普工",
       "value": [
        0.115,
        6.6
       ],
       "symbol": "path://M8 88V8H24V40L56 24V40L88 24V88H8ZM24 56L40 56L40 72L24 72ZM56 56L72 56L72 72L56 72Z"
      },
      {
       "name": "厨师",
       "value": [
        0.173,
        6.2
       ],
       "symbol": "path://M31 17A7 7 0 1 0 17 17A7 7 0 1 0 31 17ZM10 43c0-11 7-20 14-20s14 9 14 20zM17 7c0-3 2-6 5-6 1-2 5-2 6 0 2 0 5 2 5 6 0 2-2 4-4 4h-7c-2 0-4-2-4-4ZM20 10L28 10L30 11L30 11L28 13L20 13L18 11L18 11Z"
      },
      {
       "name": "家政",
       "value": [
        0.008,
        6.1
       ],
       "symbol": "path://M16 14C19 11 28 16 16 24 4 16 13 11 16 14M17 3a2 2 0 0 0-3 0L1 16a1 1 0 0 0 1 1L4 16V27A3 3 0 0 0 7 30h18a3 3 0 0 0 3-3V16l1 1a1 1 0 0 0 1-1L26 12V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3zM26 14V27a1 1 0 0 1-1 1h-18a1 1 0 0 1-1-1V14l10-10z",
       "label": {
        "position": "top"
       }
      },
      {
       "name": "建筑工人",
       "value": [
        0.03,
        6.1
       ],
       "symbol": "path://M12 28C12 8 28 8 28 8V48H12C12 48 12 48 12 28ZM28 20L84 20L84 32L28 32ZM12 60H84C84 60 84 76 72 76C60 76 58 76 58 76L62 88H26L30 76H12V60Z"
      },
      {
       "name": "理发师",
       "value": [
        0.069,
        5.9
       ],
       "symbol": "path://M7 7c-1-2 .05-4 2-5L16 14 23 2c2 1 3 3 2 5L18 17l3 5a5 5 0 1 1-2 1L16 19l-3 4a5 5 0 1 1-2-1L14 17zm5 20a3 3 0 1 0-6 0 3 3 0 0 0 6 0m14 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0"
      },
      {
       "name": "保安",
       "value": [
        0.139,
        5.4
       ],
       "symbol": "path://M10 1C12 1 15 0 16 0s4 1 6 1c2 1 4 1 6 2a3 3 0 0 1 2 3c1 9-2 16-5 20a24 24 0 0 1-5 5 14 14 0 0 1-2 1c-1 .05-1 .05-2 .05s-1 .05-2 .05a14 14 0 0 1-2-1 24 24 0 0 1-5-5C4 21 1 14 2 5A3 3 0 0 1 4 3 126 126 0 0 1 10 1"
      },
      {
       "name": "外卖骑手",
       "value": [
        0.07,
        4.2
       ],
       "symbol": "path://M8 9a1 1 0 0 1 1-1H12a1 1 0 0 1 0 2v1h8l1-2A1 1 0 0 1 22 8h2a1 1 0 0 1 0 2h-1l-1 2 2 3a6 6 0 1 1-2 1l-1-2-4 7A1 1 0 0 1 16 21H12a6 6 0 1 1-4-7L10 12V10h-1a1 1 0 0 1-1-1m3 5-1 2c1 1 2 2 2 3h2zM16 18 19 13H13zM10 19a4 4 0 0 0-1-2l-1 2zM7 16A4 4 0 1 0 10 21H6a1 1 0 0 1-1-2zm16 1a4 4 0 1 0 2-1l2 3a1 1 0 1 1-2 1z"
      },
      {
       "name": "保洁",
       "value": [
        0.108,
        4.3
       ],
       "symbol": "path://M38 34c-1-1-1-4 0-5L65 2C66 1 69 1 70 2c1 1 1 4 0 5L43 34c-1 1-4 1-5 0zM18 55l.05 .05c-2-2-2-5 0-7l17-17c2-2 5-2 7 0l.05 .05c2 2 2 5 0 7l-17 17c-2 2-5 2-7 0zM39 53c3-3 1-11-4-16s-12-7-16-4L0 52 20 72l19-19zM4 56l17-17 1 1L5 58zm3 3l17-17 1 1-17 17zm3 3L28 46l1 1-17 17zm3 3l17-17 1 1-17 17zM20 33c.05 .05 .05 .05 .05 .05L15 38l20 20 4-4c.05 .05 .05 .05 .05 .05L20 33zM18 36l.05-1 18 18-1 .05z"
      }
     ],
     "z": 4
    }
   ]
  },
  "meta": {
   "title": "你的工作会被 AI 抢走吗？",
   "cat": "relation",
   "keywords": [
    "AI",
    "职业",
    "冲击",
    "薪资",
    "jobs",
    "career"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:你的工作会被 AI 抢走吗？。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.name",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data[0].name",
    "series[1].data[0].value",
    "series[1].data[1].name",
    "series[1].data[1].value",
    "series[1].data[2].name",
    "series[1].data[2].value",
    "series[1].data[3].name",
    "series[1].data[3].value",
    "series[1].data[4].name",
    "series[1].data[4].value",
    "series[1].data[5].name",
    "series[1].data[5].value",
    "series[1].data[6].name",
    "series[1].data[6].value",
    "series[1].data[7].name",
    "series[1].data[7].value",
    "series[1].data[8].name",
    "series[1].data[8].value",
    "series[1].data[9].name",
    "series[1].data[9].value",
    "series[1].data[10].name",
    "series[1].data[10].value",
    "series[1].data[11].name",
    "series[1].data[11].value",
    "series[1].data[12].name",
    "series[1].data[12].value",
    "series[1].data[13].name",
    "series[1].data[13].value",
    "series[1].data[14].name",
    "series[1].data[14].value",
    "series[1].data[15].name",
    "series[1].data[15].value",
    "series[1].data[16].name",
    "series[1].data[16].value",
    "series[1].data[17].name",
    "series[1].data[17].value",
    "series[1].data[18].name",
    "series[1].data[18].value",
    "series[1].data[19].name",
    "series[1].data[19].value",
    "series[1].data[20].name",
    "series[1].data[20].value",
    "series[1].data[21].name",
    "series[1].data[21].value",
    "series[2].name",
    "series[2].type",
    "series[2].data[0].name",
    "series[2].data[0].value",
    "series[2].data[1].name",
    "series[2].data[1].value",
    "series[2].data[2].name",
    "series[2].data[2].value",
    "series[2].data[3].name",
    "series[2].data[3].value",
    "series[2].data[4].name",
    "series[2].data[4].value",
    "series[2].data[5].name",
    "series[2].data[5].value",
    "series[2].data[6].name",
    "series[2].data[6].value",
    "series[2].data[7].name",
    "series[2].data[7].value",
    "series[2].data[8].name",
    "series[2].data[8].value",
    "series[2].data[9].name",
    "series[2].data[9].value",
    "series[2].data[10].name",
    "series[2].data[10].value",
    "series[2].data[11].name",
    "series[2].data[11].value",
    "series[2].data[12].name",
    "series[2].data[12].value",
    "series[2].data[13].name",
    "series[2].data[13].value",
    "series[2].data[14].name",
    "series[2].data[14].value",
    "series[2].data[15].name",
    "series[2].data[15].value",
    "series[2].data[16].name",
    "series[2].data[16].value",
    "series[2].data[17].name",
    "series[2].data[17].value",
    "series[2].data[18].name",
    "series[2].data[18].value",
    "series[2].data[19].name",
    "series[2].data[19].value",
    "series[2].data[20].name",
    "series[2].data[20].value"
   ],
   "source": "x-cmd/gallery#19 (comment 7551950179)",
   "size": [
    1200,
    780
   ]
  }
 },
 "scatter-calorie-food": {
  "option": {
   "backgroundColor": "#111615",
   "textStyle": {
    "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif",
    "color": "#F0F5F3"
   },
   "title": {
    "text": "常见高热量饮食与慢跑单次热量消耗对比",
    "left": "center",
    "top": 16,
    "textStyle": {
     "color": "#F0F5F3",
     "fontSize": 19,
     "fontWeight": 600,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    }
   },
   "graphic": [
    {
     "type": "text",
     "left": 26,
     "top": 104.74,
     "style": {
      "text": "一份汉堡快餐套餐",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 121.74,
     "style": {
      "text": "≈ 86 分钟慢跑",
      "fill": "#8A9E99",
      "fontSize": 9.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 158.45,
     "style": {
      "text": "60 分钟慢跑",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 175.45,
     "style": {
      "text": "7.5 METs × 60 分钟",
      "fill": "#8A9E99",
      "fontSize": 9.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 212.17,
     "style": {
      "text": "一杯全糖奶茶",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 229.17,
     "style": {
      "text": "500ml，≈ 51 分钟慢跑",
      "fill": "#8A9E99",
      "fontSize": 9.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 265.88,
     "style": {
      "text": "一块奶油蛋糕",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 282.88,
     "style": {
      "text": "≈ 40 分钟慢跑",
      "fill": "#8A9E99",
      "fontSize": 9.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 319.59,
     "style": {
      "text": "一份中份薯条",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 336.59,
     "style": {
      "text": "≈ 39 分钟慢跑",
      "fill": "#8A9E99",
      "fontSize": 9.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 373.31,
     "style": {
      "text": "30 分钟慢跑",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 390.31,
     "style": {
      "text": "7.5 METs × 30 分钟",
      "fill": "#8A9E99",
      "fontSize": 9.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 427.02,
     "style": {
      "text": "一罐可乐",
      "fill": "#F0F5F3",
      "fontSize": 12.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 26,
     "top": 444.02,
     "style": {
      "text": "330ml，≈ 16 分钟慢跑",
      "fill": "#8A9E99",
      "fontSize": 9.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 20,
     "bottom": 12,
     "style": {
      "text": "来源：慢跑按 2024 Adult Compendium of Physical Activities METs 换算（70kg 体重）；饮食热量为常见食品包装与公开营养数据的典型值",
      "fill": "#8A9E99",
      "fontSize": 10.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 300,
      "y": 522,
      "width": 14,
      "height": 9,
      "r": 2
     },
     "style": {
      "fill": "#10B981"
     }
    },
    {
     "type": "text",
     "left": 320,
     "top": 518,
     "style": {
      "text": "慢跑",
      "fill": "#8A9E99",
      "fontSize": 11,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 420,
      "y": 522,
      "width": 14,
      "height": 9,
      "r": 2
     },
     "style": {
      "fill": "#F59E0B"
     }
    },
    {
     "type": "text",
     "left": 440,
     "top": 518,
     "style": {
      "text": "高热量饮食",
      "fill": "#8A9E99",
      "fontSize": 11,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    }
   ],
   "grid": {
    "left": 210,
    "right": 90,
    "top": 88,
    "bottom": 96
   },
   "xAxis": {
    "type": "value",
    "min": 0,
    "max": 800,
    "name": "千卡",
    "nameTextStyle": {
     "color": "#8A9E99",
     "fontSize": 11,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "axisLine": {
     "lineStyle": {
      "color": "#25322F"
     }
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "color": "#8A9E99",
     "fontSize": 11,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#25322F",
      "type": "dashed"
     }
    }
   },
   "yAxis": {
    "type": "category",
    "inverse": true,
    "data": [
     "一份汉堡快餐套餐",
     "60 分钟慢跑",
     "一杯全糖奶茶",
     "一块奶油蛋糕",
     "一份中份薯条",
     "30 分钟慢跑",
     "一罐可乐"
    ],
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "show": false
    }
   },
   "series": [
    {
     "type": "scatter",
     "z": 4,
     "silent": true,
     "clip": false,
     "data": [
      {
       "value": [
        -46,
        0
       ],
       "symbol": "path://M44 22C44 12.0589 35.0457 4 24 4C12.9543 4 4 12.0589 4 22H44ZM4 28L9.45455 32L16.7273 28L24 32L31.2727 28L38.5455 32L44 28",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#F59E0B",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -46,
        1
       ],
       "symbol": "path://M36 15C38.7614 15 41 12.7614 41 10C41 7.23858 38.7614 5 36 5C33.2386 5 31 7.23858 31 10C31 12.7614 33.2386 15 36 15ZM12 16.7691L20.0031 13.998L31 19.2466L20.0031 27.4442L31 34.6834L24.0083 43.998M35.3203 21.6434L38.002 23.1018L44.0003 17.4658M16.849 31.5454L13.8793 35.4572L4.00391 40.9964",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#10B981",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -46,
        2
       ],
       "symbol": "path://M2 20C2 32.1503 8 42 20 42C32 42 38 32.1503 38 20H2ZM20 14V6M30 14V10M10 14V10M36.1904 30.6229C37.1802 28.039 37.764 25.1374 37.9417 22.0511C38.2868 22.0174 38.6402 22 39 22C42.866 22 46 24.0147 46 26.5C46 28.9853 42.866 31 39 31C38.0007 31 37.0504 30.8654 36.1904 30.6229Z",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#F59E0B",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -46,
        3
       ],
       "symbol": "path://M24 12V17M8 27V40C8 41.1046 8.89543 42 10 42H38C39.1046 42 40 41.1046 40 40V27M4 21.9691C4 19.2247 6.22474 17 8.96909 17H39.0309C41.7753 17 44 19.2247 44 21.9691V22.2481C44 24.1115 42.8655 25.7871 41.1355 26.4791C40.3093 26.8096 39.3797 26.7613 38.5923 26.3468L38.25 26.1667C37.2589 25.645 36.0744 25.645 35.0833 26.1667C34.0922 26.6883 32.9078 26.6883 31.9167 26.1667C30.9256 25.645 29.7411 25.645 28.75 26.1667C27.7589 26.6883 26.5744 26.6883 25.5833 26.1667C24.5922 25.645 23.4078 25.645 22.4167 26.1667C21.4256 26.6883 20.2411 26.6883 19.25 26.1667C18.2589 25.645 17.0744 25.645 16.0833 26.1667C15.0922 26.6883 13.9078 26.6883 12.9167 26.1667C11.9256 25.645 10.7411 25.645 9.75 26.1667L9.40772 26.3468C8.62028 26.7613 7.69073 26.8096 6.86453 26.4791C5.13445 25.7871 4 24.1115 4 22.2481V21.9691ZM27 8C26.2 4 24.0001 4 24.0001 4C24.0001 4 21.8008 4 21.0008 8C20.0008 13 28 13 27 8Z",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#F59E0B",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -46,
        4
       ],
       "symbol": "path://M21 22V12C21 10.8954 20.1046 10 19 10H16C14.8954 10 14 10.8954 14 12V21M35 21V14C35 12.8954 34.1046 12 33 12H30C28.8954 12 28 12.8954 28 14V22M28 22V6C28 4.89543 27.1046 4 26 4H23C21.8954 4 21 4.89543 21 6V22M7 18C7 18 14 23 24 23C34 23 41 18 41 18L36.1819 44H11.8182L7 18Z",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#F59E0B",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -46,
        5
       ],
       "symbol": "path://M36 15C38.7614 15 41 12.7614 41 10C41 7.23858 38.7614 5 36 5C33.2386 5 31 7.23858 31 10C31 12.7614 33.2386 15 36 15ZM12 16.7691L20.0031 13.998L31 19.2466L20.0031 27.4442L31 34.6834L24.0083 43.998M35.3203 21.6434L38.002 23.1018L44.0003 17.4658M16.849 31.5454L13.8793 35.4572L4.00391 40.9964",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#10B981",
        "borderWidth": 2
       }
      },
      {
       "value": [
        -46,
        6
       ],
       "symbol": "path://M36 37L33.2091 43.3997C33.0502 43.7643 32.6902 44 32.2925 44H15.7075C15.3098 44 14.9498 43.7643 14.7909 43.3997L12 37M12 11L14.7909 4.60027C14.9498 4.2357 15.3098 4 15.7075 4H32.2925C32.6902 4 33.0502 4.2357 33.2091 4.60027L36 11M12 12C12 10.8954 12.8954 10 14 10H34C35.1046 10 36 10.8954 36 12V36C36 37.1046 35.1046 38 34 38H14C12.8954 38 12 37.1046 12 36V12ZM13 22.5L19.3961 21.4901C21.4051 21.1729 23.2457 20.1798 24.6138 18.6748V18.6748C26.4382 16.668 29.0754 15.5985 31.7823 15.7676L35.5 16M12.5 32.5L18.053 32.2476C21.4281 32.0942 24.4704 30.167 26.0512 27.1811V27.1811C27.2938 24.834 29.4584 23.1111 32.0245 22.4268L35.5 21.5M36 12V32M12 16V36",
       "symbolSize": 21,
       "itemStyle": {
        "color": "rgba(0,0,0,0)",
        "borderColor": "#F59E0B",
        "borderWidth": 2
       }
      }
     ]
    },
    {
     "type": "bar",
     "barWidth": 15,
     "silent": true,
     "emphasis": {
      "disabled": true
     },
     "label": {
      "show": true,
      "position": "right",
      "distance": 7,
      "color": "#F0F5F3",
      "fontSize": 11.5,
      "fontWeight": 600,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     },
     "data": [
      {
       "value": 750,
       "itemStyle": {
        "color": "#F59E0B",
        "opacity": 0.85,
        "borderRadius": [
         0,
         3,
         3,
         0
        ]
       },
       "label": {
        "formatter": "750"
       }
      },
      {
       "value": 525,
       "itemStyle": {
        "color": "#10B981",
        "opacity": 0.85,
        "borderRadius": [
         0,
         3,
         3,
         0
        ]
       },
       "label": {
        "formatter": "525"
       }
      },
      {
       "value": 450,
       "itemStyle": {
        "color": "#F59E0B",
        "opacity": 0.85,
        "borderRadius": [
         0,
         3,
         3,
         0
        ]
       },
       "label": {
        "formatter": "450"
       }
      },
      {
       "value": 350,
       "itemStyle": {
        "color": "#F59E0B",
        "opacity": 0.85,
        "borderRadius": [
         0,
         3,
         3,
         0
        ]
       },
       "label": {
        "formatter": "350"
       }
      },
      {
       "value": 340,
       "itemStyle": {
        "color": "#F59E0B",
        "opacity": 0.85,
        "borderRadius": [
         0,
         3,
         3,
         0
        ]
       },
       "label": {
        "formatter": "340"
       }
      },
      {
       "value": 263,
       "itemStyle": {
        "color": "#10B981",
        "opacity": 0.85,
        "borderRadius": [
         0,
         3,
         3,
         0
        ]
       },
       "label": {
        "formatter": "263"
       }
      },
      {
       "value": 140,
       "itemStyle": {
        "color": "#F59E0B",
        "opacity": 0.85,
        "borderRadius": [
         0,
         3,
         3,
         0
        ]
       },
       "label": {
        "formatter": "140"
       }
      }
     ]
    }
   ]
  },
  "meta": {
   "title": "常见高热量饮食与慢跑单次热量消耗对比",
   "cat": "relation",
   "keywords": [
    "热量",
    "饮食",
    "慢跑",
    "calorie",
    "food"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:常见高热量饮食与慢跑单次热量消耗对比。",
   "content": [
    "title.text",
    "xAxis.name",
    "yAxis.data",
    "series[0].type",
    "series[0].data[0].value",
    "series[0].data[1].value",
    "series[0].data[2].value",
    "series[0].data[3].value",
    "series[0].data[4].value",
    "series[0].data[5].value",
    "series[0].data[6].value",
    "series[1].type",
    "series[1].data[0].value",
    "series[1].data[1].value",
    "series[1].data[2].value",
    "series[1].data[3].value",
    "series[1].data[4].value",
    "series[1].data[5].value",
    "series[1].data[6].value",
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[2].style.text",
    "graphic[3].style.text",
    "graphic[4].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[7].style.text",
    "graphic[8].style.text",
    "graphic[9].style.text",
    "graphic[10].style.text",
    "graphic[11].style.text",
    "graphic[12].style.text",
    "graphic[13].style.text",
    "graphic[14].style.text",
    "graphic[16].style.text",
    "graphic[18].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552219218)"
  }
 },
 "scatter-compression": {
  "option": {
   "backgroundColor": "#0f172a",
   "title": {
    "text": "Compression: speed vs ratio",
    "subtext": "Silesia · i7-9700K · lzbench · bubble size = decompression speed",
    "left": "center",
    "textStyle": {
     "color": "#f8fafc"
    },
    "subtextStyle": {
     "color": "#94a3b8"
    }
   },
   "grid": {
    "left": 70,
    "right": 40,
    "top": 80,
    "bottom": 60
   },
   "xAxis": {
    "name": "Compression speed MB/s (faster →)",
    "min": 0,
    "max": 800,
    "nameLocation": "middle",
    "nameGap": 32,
    "nameTextStyle": {
     "color": "#94a3b8"
    },
    "axisLabel": {
     "color": "#94a3b8"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#1e293b"
     }
    }
   },
   "yAxis": {
    "name": "Ratio (smaller output ↑)",
    "min": 1.9,
    "max": 3,
    "nameLocation": "middle",
    "nameGap": 45,
    "nameTextStyle": {
     "color": "#94a3b8"
    },
    "axisLabel": {
     "color": "#94a3b8"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#1e293b"
     }
    }
   },
   "series": [
    {
     "type": "scatter",
     "data": [
      {
       "name": "zstd -1",
       "value": [
        510,
        2.896
       ],
       "symbolSize": 28,
       "itemStyle": {
        "color": "#22d3ee"
       },
       "label": {
        "position": "top"
       }
      },
      {
       "name": "zstd --fast=1",
       "value": [
        545,
        2.439
       ],
       "symbolSize": 30,
       "itemStyle": {
        "color": "#22d3ee"
       },
       "label": {
        "position": "top"
       }
      },
      {
       "name": "zstd --fast=4",
       "value": [
        665,
        2.146
       ],
       "symbolSize": 31,
       "itemStyle": {
        "color": "#22d3ee"
       },
       "label": {
        "position": "top"
       }
      },
      {
       "name": "brotli -1",
       "value": [
        290,
        2.883
       ],
       "symbolSize": 21,
       "itemStyle": {
        "color": "#a78bfa"
       },
       "label": {
        "position": "top"
       }
      },
      {
       "name": "zlib -1",
       "value": [
        105,
        2.743
       ],
       "symbolSize": 20,
       "itemStyle": {
        "color": "#f87171"
       },
       "label": {
        "position": "top"
       }
      },
      {
       "name": "lz4",
       "value": [
        675,
        2.101
       ],
       "symbolSize": 38,
       "itemStyle": {
        "color": "#fbbf24"
       },
       "label": {
        "position": "right"
       }
      },
      {
       "name": "lzo1x",
       "value": [
        650,
        2.106
       ],
       "symbolSize": 24,
       "itemStyle": {
        "color": "#94a3b8"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "snappy",
       "value": [
        520,
        2.089
       ],
       "symbolSize": 28,
       "itemStyle": {
        "color": "#94a3b8"
       },
       "label": {
        "position": "bottom"
       }
      },
      {
       "name": "quicklz",
       "value": [
        520,
        2.238
       ],
       "symbolSize": 23,
       "itemStyle": {
        "color": "#94a3b8"
       },
       "label": {
        "position": "top"
       }
      },
      {
       "name": "lzf",
       "value": [
        410,
        2.077
       ],
       "symbolSize": 24,
       "itemStyle": {
        "color": "#94a3b8"
       },
       "label": {
        "position": "bottom"
       }
      }
     ],
     "itemStyle": {
      "opacity": 0.85,
      "borderColor": "#fff",
      "borderWidth": 1
     },
     "label": {
      "show": true,
      "formatter": "{b}",
      "color": "#e2e8f0",
      "fontSize": 12
     }
    }
   ]
  },
  "meta": {
   "title": "Compression: speed vs ratio",
   "cat": "relation",
   "keywords": [
    "压缩",
    "速度",
    "比率",
    "compression",
    "benchmark"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:Compression: speed vs ratio。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.name",
    "yAxis.name",
    "series[0].type",
    "series[0].data[0].name",
    "series[0].data[0].value",
    "series[0].data[1].name",
    "series[0].data[1].value",
    "series[0].data[2].name",
    "series[0].data[2].value",
    "series[0].data[3].name",
    "series[0].data[3].value",
    "series[0].data[4].name",
    "series[0].data[4].value",
    "series[0].data[5].name",
    "series[0].data[5].value",
    "series[0].data[6].name",
    "series[0].data[6].value",
    "series[0].data[7].name",
    "series[0].data[7].value",
    "series[0].data[8].name",
    "series[0].data[8].value",
    "series[0].data[9].name",
    "series[0].data[9].value"
   ],
   "source": "x-cmd/gallery#19 (comment 7552033344)"
  }
 },
 "scatter-diff-tour": {
  "option": {
   "backgroundColor": "#FAF8F4",
   "animation": false,
   "title": {
    "text": "diff-tour 工作原理",
    "subtext": "把一次 git 变更,变成一场资深工程师式的只读导览\n导出 → 撰写 → 校验 → 展示,全程不改你的任何文件",
    "left": "center",
    "top": 14,
    "textStyle": {
     "fontSize": 30,
     "fontWeight": "bold",
     "color": "#262626"
    },
    "subtextStyle": {
     "fontSize": 14,
     "color": "#6F6A63",
     "lineHeight": 22
    }
   },
   "grid": {
    "left": 0,
    "right": 0,
    "top": 0,
    "bottom": 0
   },
   "xAxis": {
    "show": false,
    "type": "value",
    "min": 0,
    "max": 1560,
    "axisLabel": {
     "color": "var(--d-muted)"
    },
    "axisLine": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "axisTick": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "yAxis": {
    "show": false,
    "type": "value",
    "min": 0,
    "max": 820,
    "inverse": true,
    "axisLabel": {
     "color": "var(--d-muted)"
    },
    "axisLine": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "axisTick": {
     "lineStyle": {
      "color": "var(--d-baseline)"
     }
    },
    "splitLine": {
     "lineStyle": {
      "color": "var(--d-grid)"
     }
    }
   },
   "series": [
    {
     "type": "scatter",
     "symbol": "rect",
     "z": 0,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderColor": "#D8D1C6",
      "borderWidth": 1.5,
      "borderType": "dashed"
     },
     "label": {
      "show": true,
      "position": "insideTopLeft",
      "formatter": "{b}",
      "fontSize": 13,
      "fontWeight": "bold",
      "padding": [
       12,
       0,
       0,
       16
      ],
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     },
     "data": [
      {
       "value": [
        144,
        358
       ],
       "symbolSize": [
        236,
        356
       ],
       "name": "你的仓库 · 只读",
       "label": {
        "color": "#D9814C"
       }
      },
      {
       "value": [
        605,
        419
       ],
       "symbolSize": [
        598,
        478
       ],
       "name": "只读沙箱 · 写完即删",
       "label": {
        "color": "#B3382E"
       }
      },
      {
       "value": [
        1244,
        390
       ],
       "symbolSize": [
        576,
        420
       ],
       "name": "tour 本体 · 无网络请求 · 无遥测",
       "label": {
        "color": "#4F8A86"
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "roundRect",
     "z": 1,
     "itemStyle": {
      "color": "rgba(255,255,255,.55)",
      "borderColor": "#D8D1C6",
      "borderWidth": 1.3
     },
     "label": {
      "show": true,
      "position": "inside",
      "formatter": "{b}",
      "rich": {
       "o": {
        "fontSize": 13,
        "fontWeight": "bold",
        "color": "#D9814C"
       },
       "t": {
        "fontSize": 13,
        "fontWeight": "bold",
        "color": "#4F8A86"
       },
       "r": {
        "fontSize": 13,
        "fontWeight": "bold",
        "color": "#B3382E"
       },
       "z": {
        "fontSize": 14.5,
        "fontWeight": "bold",
        "color": "#262626"
       }
      },
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     },
     "data": [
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
     ]
    },
    {
     "type": "scatter",
     "symbol": "rect",
     "z": 2,
     "itemStyle": {
      "color": "rgba(217,129,76,.13)",
      "borderColor": "#D9814C",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "inside",
      "formatter": "{b}",
      "rich": {
       "t": {
        "fontSize": 16,
        "fontWeight": "bold",
        "color": "#262626",
        "lineHeight": 26
       },
       "s": {
        "fontSize": 12,
        "color": "#6F6A63",
        "lineHeight": 18
       }
      },
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     },
     "data": [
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
     ]
    },
    {
     "type": "scatter",
     "symbol": "rect",
     "z": 2,
     "itemStyle": {
      "color": "rgba(79,138,134,.11)",
      "borderColor": "#4F8A86",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "inside",
      "formatter": "{b}",
      "rich": {
       "t": {
        "fontSize": 16,
        "fontWeight": "bold",
        "color": "#262626",
        "lineHeight": 26
       },
       "s": {
        "fontSize": 12,
        "color": "#6F6A63",
        "lineHeight": 18
       }
      },
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     },
     "data": [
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
       "name": "{t|TUI 逐步展示}\n{s|→ ← 翻页 · ? 追问\no 开编辑器}"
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
     ]
    },
    {
     "type": "scatter",
     "symbol": "rect",
     "z": 2,
     "itemStyle": {
      "color": "rgba(179,56,46,.09)",
      "borderColor": "#B3382E",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "inside",
      "formatter": "{b}",
      "rich": {
       "t": {
        "fontSize": 16,
        "fontWeight": "bold",
        "color": "#262626",
        "lineHeight": 26
       },
       "s": {
        "fontSize": 12,
        "color": "#6F6A63",
        "lineHeight": 18
       }
      },
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     },
     "data": [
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
     ]
    },
    {
     "type": "lines",
     "coordinateSystem": "cartesian2d",
     "polyline": true,
     "z": 3,
     "lineStyle": {
      "color": "#9A9186",
      "width": 1.6,
      "opacity": 1
     },
     "data": [
      {
       "coords": [
        [
         244,
         255
        ],
        [
         284,
         255
        ],
        [
         284,
         300
        ],
        [
         324,
         300
        ]
       ]
      },
      {
       "coords": [
        [
         244,
         365
        ],
        [
         324,
         365
        ]
       ]
      },
      {
       "coords": [
        [
         244,
         475
        ],
        [
         284,
         475
        ],
        [
         284,
         430
        ],
        [
         324,
         430
        ]
       ]
      },
      {
       "coords": [
        [
         244,
         660
        ],
        [
         284,
         660
        ],
        [
         284,
         600
        ],
        [
         324,
         600
        ]
       ]
      },
      {
       "coords": [
        [
         1079,
         295
        ],
        [
         1079,
         345
        ]
       ]
      },
      {
       "coords": [
        [
         1394,
         470
        ],
        [
         1394,
         350
        ]
       ]
      }
     ],
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "type": "lines",
     "coordinateSystem": "cartesian2d",
     "polyline": true,
     "z": 3,
     "lineStyle": {
      "color": "#4F8A86",
      "width": 2.4,
      "opacity": 1
     },
     "data": [
      {
       "coords": [
        [
         524,
         330
        ],
        [
         569,
         330
        ],
        [
         569,
         275
        ],
        [
         614,
         275
        ]
       ]
      },
      {
       "coords": [
        [
         884,
         255
        ],
        [
         974,
         255
        ]
       ]
      },
      {
       "coords": [
        [
         1079,
         425
        ],
        [
         1079,
         475
        ]
       ]
      },
      {
       "coords": [
        [
         1184,
         515
        ],
        [
         1229,
         515
        ],
        [
         1229,
         275
        ],
        [
         1274,
         275
        ]
       ]
      }
     ],
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "type": "lines",
     "coordinateSystem": "cartesian2d",
     "polyline": true,
     "z": 3,
     "lineStyle": {
      "color": "#B3382E",
      "width": 1.8,
      "opacity": 1,
      "type": "dashed"
     },
     "data": [
      {
       "coords": [
        [
         749,
         470
        ],
        [
         749,
         350
        ]
       ]
      },
      {
       "coords": [
        [
         974,
         395
        ],
        [
         929,
         395
        ],
        [
         929,
         325
        ],
        [
         884,
         325
        ]
       ]
      }
     ],
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "type": "scatter",
     "symbol": "triangle",
     "symbolSize": [
      11,
      11
     ],
     "z": 4,
     "itemStyle": {
      "color": "#9A9186"
     },
     "data": [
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
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "type": "scatter",
     "symbol": "triangle",
     "symbolSize": [
      11,
      11
     ],
     "z": 4,
     "itemStyle": {
      "color": "#4F8A86"
     },
     "data": [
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
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "type": "scatter",
     "symbol": "triangle",
     "symbolSize": [
      11,
      11
     ],
     "z": 4,
     "itemStyle": {
      "color": "#B3382E"
     },
     "data": [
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
     "label": {
      "textBorderWidth": 0,
      "color": "var(--d-text)"
     }
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 1,
     "itemStyle": {
      "color": "rgba(0,0,0,0)"
     },
     "z": 6,
     "label": {
      "show": true,
      "position": "inside",
      "formatter": "{b}",
      "color": "#8A5A2B",
      "fontSize": 11.5,
      "fontWeight": "bold",
      "textBorderWidth": 0
     },
     "data": [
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
     ]
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 1,
     "itemStyle": {
      "color": "rgba(0,0,0,0)"
     },
     "z": 6,
     "label": {
      "show": true,
      "position": "right",
      "formatter": "{b}",
      "color": "#8A5A2B",
      "fontSize": 12,
      "fontWeight": "bold",
      "textBorderWidth": 0
     },
     "data": [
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
     ]
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 1,
     "itemStyle": {
      "color": "rgba(0,0,0,0)"
     },
     "z": 6,
     "label": {
      "show": true,
      "position": "inside",
      "formatter": "{b}",
      "color": "#B3382E",
      "fontSize": 11.5,
      "fontWeight": "bold",
      "textBorderWidth": 0
     },
     "data": [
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
     ]
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 1,
     "itemStyle": {
      "color": "rgba(0,0,0,0)"
     },
     "z": 6,
     "label": {
      "show": true,
      "position": "right",
      "formatter": "{b}",
      "color": "#B3382E",
      "fontSize": 12,
      "fontWeight": "bold",
      "textBorderWidth": 0
     },
     "data": [
      {
       "value": [
        780,
        412
       ],
       "name": "约束"
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 1,
     "itemStyle": {
      "color": "rgba(0,0,0,0)"
     },
     "z": 6,
     "label": {
      "show": true,
      "position": "right",
      "formatter": "{b}",
      "color": "#8A5A2B",
      "fontSize": 14,
      "fontWeight": "bold",
      "textBorderWidth": 0
     },
     "data": [
      {
       "value": [
        40,
        775
       ],
       "name": "实线 = 数据流  ·  虚线 = 约束 / 出错回传"
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 1,
     "itemStyle": {
      "color": "rgba(0,0,0,0)"
     },
     "z": 6,
     "label": {
      "show": true,
      "position": "right",
      "formatter": "{b}",
      "color": "#6F6A63",
      "fontSize": 12.5,
      "fontWeight": "normal",
      "textBorderWidth": 0
     },
     "data": [
      {
       "value": [
        40,
        803
       ],
       "name": "Source: github.com/init-co-jp/diff-tour  (README · How it works)"
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 12,
     "z": 6,
     "label": {
      "show": true,
      "position": "right",
      "formatter": "{b}",
      "color": "#6F6A63",
      "fontSize": 13.5,
      "distance": 8,
      "textBorderWidth": 0
     },
     "data": [
      {
       "value": [
        500,
        735
       ],
       "name": "数据来源(git / 内置)",
       "itemStyle": {
        "color": "#D9814C"
       }
      },
      {
       "value": [
        730,
        735
       ],
       "name": "处理与产出",
       "itemStyle": {
        "color": "#4F8A86"
       }
      },
      {
       "value": [
        890,
        735
       ],
       "name": "安全把关(权限 / 校验)",
       "itemStyle": {
        "color": "#B3382E"
       }
      }
     ]
    }
   ]
  },
  "meta": {
   "title": "diff-tour 工作原理",
   "cat": "relation",
   "keywords": [
    "diff",
    "tour",
    "走查",
    "diff"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:diff-tour 工作原理。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].type",
    "series[0].data[0].value",
    "series[0].data[0].name",
    "series[0].data[1].value",
    "series[0].data[1].name",
    "series[0].data[2].value",
    "series[0].data[2].name",
    "series[1].type",
    "series[1].data",
    "series[2].type",
    "series[2].data",
    "series[3].type",
    "series[3].data",
    "series[4].type",
    "series[4].data",
    "series[5].type",
    "series[6].type",
    "series[7].type",
    "series[8].type",
    "series[8].data",
    "series[9].type",
    "series[9].data",
    "series[10].type",
    "series[10].data",
    "series[11].type",
    "series[11].data",
    "series[12].type",
    "series[12].data",
    "series[13].type",
    "series[13].data",
    "series[14].type",
    "series[14].data",
    "series[15].type",
    "series[15].data",
    "series[16].type",
    "series[16].data",
    "series[17].type",
    "series[17].data[0].value",
    "series[17].data[0].name",
    "series[17].data[1].value",
    "series[17].data[1].name",
    "series[17].data[2].value",
    "series[17].data[2].name"
   ],
   "source": "x-cmd/gallery#19 (comment 7552302325)",
   "portraitNote": "竖版另画一稿(另画一稿 ⇒ 排版整个换掉 ✓):scatter-diff-tour.portrait.echart.json ✓"
  }
 },
 "scatter-exercise-fatigue": {
  "option": {
   "backgroundColor": "#111615",
   "textStyle": {
    "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif",
    "color": "#F0F5F3"
   },
   "title": {
    "text": "34 项常见运动的疲劳评分与单次训练净消耗散点图",
    "left": "center",
    "top": 14,
    "textStyle": {
     "color": "#F0F5F3",
     "fontSize": 18,
     "fontWeight": 600,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    }
   },
   "grid": {
    "left": 66,
    "right": 30,
    "top": 100,
    "bottom": 96
   },
   "xAxis": {
    "type": "value",
    "min": 0,
    "max": 10,
    "interval": 2,
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "show": false
    },
    "splitLine": {
     "show": false
    }
   },
   "yAxis": {
    "type": "value",
    "min": 0,
    "max": 440,
    "interval": 100,
    "axisLine": {
     "show": false
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "show": false
    },
    "splitLine": {
     "show": false
    }
   },
   "graphic": [
    {
     "type": "text",
     "left": 20,
     "bottom": 10,
     "style": {
      "text": "数据来源：2024 Adult Compendium of Physical Activities；单次净消耗 = METs × 70kg × 有效做功分钟",
      "fill": "#8A9E99",
      "fontSize": 10.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 20,
     "top": 72,
     "style": {
      "text": "单次训练净消耗（千卡）",
      "fill": "#8A9E99",
      "fontSize": 11.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 483.6,
     "top": 650,
     "style": {
      "text": "主观疲劳评分（0–10）",
      "fill": "#8A9E99",
      "fontSize": 11.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    }
   ],
   "series": [
    {
     "type": "scatter",
     "symbol": "path://M19 8C20.7657 15.8788 21.7826 32.8365 13.3074 36.6184C12.8258 36.9335 11.1564 37.4693 7.68928 37.0911C5.68266 36.8722 3.40467 39.3542 6.56568 42.7639C7.34236 43.6016 9.06974 44.4657 13.3074 43.7093H21.0122C22.9384 43.7093 26.1166 41.3457 29.1985 35.6729C30.3221 34.0971 33.5324 30.8511 37.3848 30.4729C39.7926 30.3153 44.2228 28.3929 42.6819 21.9637C39.9259 15.5052 33.541 9.29458 32 4",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#34D399"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        1,
        196
       ],
       "label": {
        "formatter": "散步",
        "position": "right",
        "distance": 8
       }
      },
      {
       "value": [
        3,
        224
       ],
       "label": {
        "formatter": "快走",
        "position": "left",
        "distance": 8
       },
       "symbolOffset": [
        -34,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M26 22.5C26 22.5 26 13 26 10C26 7 28 4 32 4C36 4 38 7 38 10C38 13 38 34 38 34M32.75 34H43.25L44 40H32L32.75 34ZM10 40H25.8864C25.9491 40 26 39.9491 26 39.8864V23.2546C26 15.9343 20.0657 10 12.7454 10V10C9.57228 10 7 12.5723 7 15.7454V29M14 10V29",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#A78BFA"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        2,
        122.5
       ],
       "label": {
        "formatter": "家务",
        "position": "left",
        "distance": 8
       },
       "symbolOffset": [
        -17,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M41 8L29 17.5909V44M10.1111 23.25L19 18V28.9167L7 41",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#A78BFA"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        2,
        134.2
       ],
       "label": {
        "formatter": "哈他瑜伽",
        "position": "right",
        "distance": 8
       },
       "symbolOffset": [
        17,
        0
       ]
      },
      {
       "value": [
        3,
        141.8
       ],
       "label": {
        "formatter": "流瑜伽",
        "position": "right",
        "distance": 8
       }
      },
      {
       "value": [
        4,
        186.7
       ],
       "label": {
        "formatter": "力量瑜伽",
        "position": "top",
        "distance": 6
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M33 14C35.7614 14 38 11.7614 38 9C38 6.23858 35.7614 4 33 4C30.2386 4 28 6.23858 28 9C28 11.7614 30.2386 14 33 14ZM40.0002 22.9998H32.3702C31.8102 22.9998 31.2702 22.7598 30.8902 22.3498L25.5502 16.5698C24.9002 15.8598 23.8402 15.7098 23.0202 16.2098L15.5702 20.7898C14.9402 21.1798 14.9402 22.0998 15.5702 22.4898L23.0302 27.0598C23.6202 27.4198 23.9902 28.0698 23.9902 28.7698L24.0002 37.9998",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        2,
        280
       ],
       "label": {
        "formatter": "骑行·休闲",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#34D399"
       }
      },
      {
       "value": [
        4,
        277.7
       ],
       "label": {
        "formatter": "室内单车",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#34D399"
       }
      },
      {
       "value": [
        4,
        420
       ],
       "label": {
        "formatter": "骑行·中速",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#34D399"
       }
      },
      {
       "value": [
        6,
        262.5
       ],
       "label": {
        "formatter": "动感单车",
        "position": "left",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#38BDF8"
       },
       "symbolOffset": [
        -34,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M4 34L6.5 35.3514C8.1 36.2162 9.9 36.2162 11.5 35.3514C13.1 34.4865 14.9 34.4865 16.5 35.3514C18.1 36.2162 19.9 36.2162 21.5 35.3514C23.1 34.4865 24.9 34.4865 26.5 35.3514C28.1 36.2162 29.9 36.2162 31.5 35.3514C33.1 34.4865 34.9 34.4865 36.5 35.3514C38.1 36.2162 39.9 36.2162 41.5 35.3514L44 34M4 40L6.5 41.3514C8.1 42.2162 9.9 42.2162 11.5 41.3514C13.1 40.4865 14.9 40.4865 16.5 41.3514C18.1 42.2162 19.9 42.2162 21.5 41.3514C23.1 40.4865 24.9 40.4865 26.5 41.3514C28.1 42.2162 29.9 42.2162 31.5 41.3514C33.1 40.4865 34.9 40.4865 36.5 41.3514C38.1 42.2162 39.9 42.2162 41.5 41.3514L44 40M43.5877 28C44.3774 24.171 44.0475 20.0621 42.398 16.1932C38.0894 6.02588 26.343 1.27715 16.1861 5.596C7.28884 9.37498 2.5503 18.8325 4.38973 27.94M16 6C14.47 13.17 17.7899 20.11 23.9999 24M23.3896 28C23.7396 26.71 23.9496 25.37 23.9996 24M44 26.0002C38.55 21.0902 30.47 20.5602 24 24.0002M18 16C18 16 28.56 7.50998 41 14M13 28C10.01 24.73 7.26 20.29 7 14M34.3097 22.0898C34.3097 22.0898 34.5297 24.5898 33.9297 28.0398",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        3,
        203
       ],
       "label": {
        "formatter": "自由泳·慢",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#34D399"
       }
      },
      {
       "value": [
        3,
        247.3
       ],
       "label": {
        "formatter": "蛙泳",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#34D399"
       },
       "symbolOffset": [
        34,
        0
       ]
      },
      {
       "value": [
        5,
        228.7
       ],
       "label": {
        "formatter": "自由泳·快",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#34D399"
       }
      },
      {
       "value": [
        6,
        161
       ],
       "label": {
        "formatter": "蝶泳",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#F59E0B"
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M39.75 44.0001H9.31C6.38 44.0001 4 41.6201 4 38.6901V33.2701C4 32.0601 5.06 31.1301 6.25 31.2801L40.27 35.5301C42.4 35.8001 44 37.6101 44 39.7501C44 42.1001 42.1 44.0001 39.75 44.0001ZM16 32L4 4H10.43M6 31L12 23M25 15H9",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#34D399"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        3,
        233.3
       ],
       "label": {
        "formatter": "椭圆机·中",
        "position": "top",
        "distance": 28
       }
      },
      {
       "value": [
        5,
        210
       ],
       "label": {
        "formatter": "椭圆机·高",
        "position": "right",
        "distance": 8
       },
       "symbolOffset": [
        17,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M43 25.9999C40.5466 24.992 36 21 28 26.9997C25.8971 25.8237 22 23 16 27.9997C15.299 25.1441 15.1588 18.6438 16 12.9997C16.3505 12.1598 17.7943 11.5652 22 15.9998L27 10.9999C26.6495 8.81612 24 6 16 6C13 6 10.2617 8.56527 9 12.9998C7.42284 17.5353 5 27.9998 5 33.9998C4.99999 35.8476 7.5 39.9999 17 39.9999C19 39.9999 24.8502 40.225 32 36.9998L38 41.9997",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#A78BFA"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        4,
        13.1
       ],
       "label": {
        "formatter": "平板支撑",
        "position": "right",
        "distance": 8
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M30.0195 16C32.781 16 35.0195 13.7614 35.0195 11C35.0195 8.23858 32.781 6 30.0195 6C27.2581 6 25.0195 8.23858 25.0195 11C25.0195 13.7614 27.2581 16 30.0195 16ZM42 31L35 44M32.01 40L26 29L9 40L21 20L44 25M4 40H44",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        4,
        145.8
       ],
       "label": {
        "formatter": "划船机·中",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#A78BFA"
       }
      },
      {
       "value": [
        6,
        192.5
       ],
       "label": {
        "formatter": "划船机·高",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#F59E0B"
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M24 27C26.7614 27 29 24.7614 29 22C29 19.2386 26.7614 17 24 17C21.2386 17 19 19.2386 19 22C19 24.7614 21.2386 27 24 27ZM4 9H44M4 4V14M44 4V14M11 9V26.1L24 34L37 26V9M24 34V44",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        5,
        102.1
       ],
       "label": {
        "formatter": "力量·中",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#A78BFA"
       }
      },
      {
       "value": [
        7,
        140
       ],
       "label": {
        "formatter": "举铁",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#F59E0B"
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M19.5 44C21.99 44 24 41.99 24 39.5V19H20L15 39.5C15 41.99 17.01 44 19.5 44ZM20.0004 19H16.0004L6.68045 37.9C5.57045 40.51 7.16045 43.64 9.98045 43.97C10.1504 43.99 10.3204 44 10.5004 44C12.9904 44 15.0004 41.99 15.0004 39.5M28.5 44C26.01 44 24 41.99 24 39.5V19H28L33 39.5C33 41.99 30.99 44 28.5 44ZM28 19H32L41.32 37.9C42.43 40.51 40.84 43.64 38.02 43.97C37.85 43.99 37.68 44 37.5 44C35.01 44 33 41.99 33 39.5M16.06 13C16.02 12.67 16 12.34 16 12C16 7.58 19.58 4 24 4C28.42 4 32 7.58 32 12C32 12.34 31.98 12.67 31.94 13H16.06Z",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        5,
        192.5
       ],
       "label": {
        "formatter": "羽毛球·社交",
        "position": "bottom",
        "distance": 6
       },
       "itemStyle": {
        "borderColor": "#A78BFA"
       },
       "symbolOffset": [
        -17,
        0
       ]
      },
      {
       "value": [
        7,
        262.5
       ],
       "label": {
        "formatter": "羽毛球·竞技",
        "position": "bottom",
        "distance": 6
       },
       "itemStyle": {
        "borderColor": "#38BDF8"
       },
       "symbolOffset": [
        -17,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M35 13L13 35H4V44H13L35 22H44V13H35ZM19 13L28 4M22 4H28V10M14 18L5 27M11 27H5V21",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#F59E0B"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        6,
        79.3
       ],
       "label": {
        "formatter": "爬楼梯",
        "position": "left",
        "distance": 8
       },
       "symbolOffset": [
        -17,
        0
       ]
      },
      {
       "value": [
        8,
        86.8
       ],
       "label": {
        "formatter": "爬楼梯·快",
        "position": "right",
        "distance": 8
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M13 10V38M44 24L4 24M35 10V38M7 14L7 34M41 14L41 34",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#F59E0B"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        6,
        87.5
       ],
       "label": {
        "formatter": "深蹲/硬拉",
        "position": "right",
        "distance": 8
       },
       "symbolOffset": [
        17,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44ZM24 4C23.8991 10.6682 22.2619 15.6696 19.0884 19.0044C15.9148 22.3391 10.8853 24.0071 4 24.0083M43.9682 25.0052C37.4557 24.5585 32.4795 25.9505 29.0395 29.1812C25.5994 32.4119 23.9206 37.3515 24.0029 43.9999",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#38BDF8"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        6,
        280
       ],
       "label": {
        "formatter": "网球",
        "position": "top",
        "distance": 6
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M24 22C26.7614 22 29 19.7614 29 17C29 14.2386 26.7614 12 24 12C21.2386 12 19 14.2386 19 17C19 19.7614 21.2386 22 24 22ZM23 29L21 36L12 34L7 44M21 36L23 44H34M7 22.9998L23 28.9998L35 26.9998L41.04 22.0298M12 3.99985C26 1.99985 36 5.99985 44 14.9998",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#38BDF8"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        6,
        280
       ],
       "label": {
        "formatter": "有氧操",
        "position": "top",
        "distance": 6
       },
       "symbolOffset": [
        34,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M36 15C38.7614 15 41 12.7614 41 10C41 7.23858 38.7614 5 36 5C33.2386 5 31 7.23858 31 10C31 12.7614 33.2386 15 36 15ZM12 16.7691L20.0031 13.998L31 19.2466L20.0031 27.4442L31 34.6834L24.0083 43.998M35.3203 21.6434L38.002 23.1018L44.0003 17.4658M16.849 31.5454L13.8793 35.4572L4.00391 40.9964",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#38BDF8"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        6,
        350
       ],
       "label": {
        "formatter": "慢跑",
        "position": "right",
        "distance": 8
       }
      },
      {
       "value": [
        7,
        271.2
       ],
       "label": {
        "formatter": "跑步6mph",
        "position": "right",
        "distance": 8
       },
       "symbolOffset": [
        17,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M10 32C10 32 10 14.866 10 11C10 7.13401 13.134 4 17 4C20.866 4 24 7.13401 24 11C24 11 24 33.134 24 37C24 40.866 27.134 44 31 44C34.866 44 38 40.866 38 37V16M41 4V16H35V4H41ZM32 16H35M44 16H41M41 16V4H35V16M41 16H35M7 44V32H13V44H7ZM16 32H13M4 32H7M7 32V44H13V32M7 32H13",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        7,
        193.7
       ],
       "label": {
        "formatter": "跳绳·慢",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#F59E0B"
       }
      },
      {
       "value": [
        9,
        143.5
       ],
       "label": {
        "formatter": "跳绳·快",
        "position": "left",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#F59E0B"
       },
       "symbolOffset": [
        -17,
        0
       ]
      },
      {
       "value": [
        9,
        206.5
       ],
       "label": {
        "formatter": "跳绳·中",
        "position": "right",
        "distance": 8
       },
       "itemStyle": {
        "borderColor": "#38BDF8"
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbol": "path://M8 10L20 20.254V29.9683L10.8571 44M40 10L28 20.254V29.9683L37.1429 44",
     "symbolSize": 18,
     "itemStyle": {
      "color": "rgba(0,0,0,0)",
      "borderWidth": 1.6,
      "borderColor": "#F59E0B"
     },
     "label": {
      "show": true,
      "position": "bottom",
      "distance": 8,
      "fontSize": 10,
      "color": "#C9D6D2",
      "backgroundColor": "#111615",
      "padding": [
       1,
       2
      ]
     },
     "z": 4,
     "data": [
      {
       "value": [
        9,
        154
       ],
       "label": {
        "formatter": "波比HIIT",
        "position": "right",
        "distance": 8
       },
       "symbolOffset": [
        17,
        0
       ]
      }
     ]
    },
    {
     "type": "scatter",
     "data": [],
     "markLine": {
      "symbol": [
       "none",
       "arrow"
      ],
      "symbolSize": [
       7,
       9
      ],
      "silent": true,
      "lineStyle": {
       "color": "#9FB3AC",
       "width": 1.2,
       "type": "solid"
      },
      "label": {
       "show": false
      },
      "data": [
       {
        "xAxis": 5
       },
       {
        "yAxis": 194.85
       }
      ]
     },
     "markPoint": {
      "symbol": "circle",
      "symbolSize": 1,
      "itemStyle": {
       "color": "rgba(0,0,0,0)"
      },
      "label": {
       "show": true,
       "position": "inside",
       "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif",
       "formatter": "{b}"
      },
      "data": [
       {
        "coord": [
         0.4,
         405
        ],
        "name": "低疲劳 · 消耗多",
        "label": {
         "position": "right",
         "distance": 3,
         "color": "#34D399",
         "fontSize": 10.5,
         "backgroundColor": "#111615",
         "padding": [
          1,
          2
         ]
        }
       },
       {
        "coord": [
         9.6,
         405
        ],
        "name": "高疲劳 · 消耗多",
        "label": {
         "position": "left",
         "distance": 3,
         "color": "#38BDF8",
         "fontSize": 10.5,
         "backgroundColor": "#111615",
         "padding": [
          1,
          2
         ]
        }
       },
       {
        "coord": [
         0.4,
         25
        ],
        "name": "低疲劳 · 消耗少",
        "label": {
         "position": "right",
         "distance": 3,
         "color": "#A78BFA",
         "fontSize": 10.5,
         "backgroundColor": "#111615",
         "padding": [
          1,
          2
         ]
        }
       },
       {
        "coord": [
         9.6,
         25
        ],
        "name": "高疲劳 · 消耗少",
        "label": {
         "position": "left",
         "distance": 3,
         "color": "#F59E0B",
         "fontSize": 10.5,
         "backgroundColor": "#111615",
         "padding": [
          1,
          2
         ]
        }
       }
      ]
     }
    }
   ]
  },
  "meta": {
   "title": "34 项常见运动的疲劳评分与单次训练净消耗散点图",
   "cat": "relation",
   "keywords": [
    "运动",
    "疲劳",
    "热量",
    "exercise",
    "scatter"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:34 项常见运动的疲劳评分与单次训练净消耗散点图。",
   "content": [
    "title.text",
    "series[0].type",
    "series[0].data[0].value",
    "series[0].data[1].value",
    "series[1].type",
    "series[1].data[0].value",
    "series[2].type",
    "series[2].data[0].value",
    "series[2].data[1].value",
    "series[2].data[2].value",
    "series[3].type",
    "series[3].data[0].value",
    "series[3].data[1].value",
    "series[3].data[2].value",
    "series[3].data[3].value",
    "series[4].type",
    "series[4].data[0].value",
    "series[4].data[1].value",
    "series[4].data[2].value",
    "series[4].data[3].value",
    "series[5].type",
    "series[5].data[0].value",
    "series[5].data[1].value",
    "series[6].type",
    "series[6].data[0].value",
    "series[7].type",
    "series[7].data[0].value",
    "series[7].data[1].value",
    "series[8].type",
    "series[8].data[0].value",
    "series[8].data[1].value",
    "series[9].type",
    "series[9].data[0].value",
    "series[9].data[1].value",
    "series[10].type",
    "series[10].data[0].value",
    "series[10].data[1].value",
    "series[11].type",
    "series[11].data[0].value",
    "series[12].type",
    "series[12].data[0].value",
    "series[13].type",
    "series[13].data[0].value",
    "series[14].type",
    "series[14].data[0].value",
    "series[14].data[1].value",
    "series[15].type",
    "series[15].data[0].value",
    "series[15].data[1].value",
    "series[15].data[2].value",
    "series[16].type",
    "series[16].data[0].value",
    "series[17].type",
    "series[17].data",
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[2].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552193393)"
  }
 },
 "scatter-labeled": {
  "option": {
   "animation": false,
   "title": {
    "text": "终端模拟器评分",
    "subtext": "横轴:配置分 · 纵轴:易用分",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": 62,
    "right": 44,
    "top": 76,
    "bottom": 56
   },
   "tooltip": {
    "trigger": "item"
   },
   "xAxis": {
    "type": "value",
    "name": "配置分",
    "nameLocation": "end"
   },
   "yAxis": {
    "type": "value",
    "name": "易用分"
   },
   "series": [
    {
     "name": "终端",
     "type": "scatter",
     "symbolSize": 14,
     "label": {
      "show": true,
      "position": "right",
      "formatter": "{b}"
     },
     "data": [
      {
       "name": "Ghostty",
       "value": [
        65,
        88
       ]
      },
      {
       "name": "Warp",
       "value": [
        88,
        66
       ]
      },
      {
       "name": "iTerm2",
       "value": [
        60,
        74
       ]
      },
      {
       "name": "Kitty",
       "value": [
        35,
        70
       ]
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "带标注散点",
   "cat": "relation",
   "keywords": [
    "散点",
    "相关",
    "象限",
    "标注",
    "scatter",
    "bubble",
    "quadrant"
   ],
   "desc": "散点图:每个点带名字标签,两轴各一个量纲。适合两个指标的相关性、四象限定位。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.name",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ]
  }
 },
 "scatter-llm-latency": {
  "option": {
   "backgroundColor": "#11161D",
   "textStyle": {
    "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif",
    "color": "#F0F4F8"
   },
   "title": {
    "text": "主流大模型首答案等待时间与输出速度分布（2026-12 实测）",
    "left": "center",
    "top": 16,
    "textStyle": {
     "color": "#F0F4F8",
     "fontSize": 20,
     "fontWeight": 600,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    }
   },
   "graphic": [
    {
     "type": "text",
     "left": "center",
     "bottom": 10,
     "style": {
      "text": "数据来源：Artificial Analysis 基准实测（2026-12-01）；首答案等待时间含推理模型的思考阶段",
      "fill": "#8B9BB0",
      "fontSize": 12,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 640,
     "top": 115,
     "style": {
      "text": "气泡大小 = 输出单价（美元/百万 Tokens）",
      "fill": "#8B9BB0",
      "fontSize": 11.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 363,
     "top": 558,
     "style": {
      "text": "实时交互体感阈值 5s",
      "fill": "#8B9BB0",
      "fontSize": 11.5,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 410,
     "top": 112,
     "style": {
      "text": "Muse Ember Xhigh/Max 档",
      "fill": "#F0F4F8",
      "fontSize": 12,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 410,
     "top": 129,
     "style": {
      "text": "351 t/s，输出价 $0.5/M",
      "fill": "#F0F4F8",
      "fontSize": 12,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 404,
      "y1": 140,
      "x2": 380,
      "y2": 157
     },
     "style": {
      "stroke": "#8B9BB0",
      "lineWidth": 1
     }
    },
    {
     "type": "circle",
     "shape": {
      "cx": 839,
      "cy": 444,
      "r": 17
     },
     "style": {
      "stroke": "#FB7185",
      "lineWidth": 1.5,
      "fill": "none"
     }
    },
    {
     "type": "text",
     "left": 865,
     "top": 420,
     "style": {
      "text": "Claude Opus 5.5",
      "fill": "#F0F4F8",
      "fontSize": 12,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "text",
     "left": 865,
     "top": 437,
     "style": {
      "text": "Max 档等待 368s",
      "fill": "#F0F4F8",
      "fontSize": 12,
      "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 862,
      "y1": 433,
      "x2": 856,
      "y2": 439
     },
     "style": {
      "stroke": "#8B9BB0",
      "lineWidth": 1
     }
    }
   ],
   "legend": {
    "top": 52,
    "left": "center",
    "icon": "roundRect",
    "itemWidth": 16,
    "itemHeight": 9,
    "itemGap": 22,
    "textStyle": {
     "color": "#8B9BB0",
     "fontSize": 13,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "data": [
     "非推理模型",
     "推理模型 Low/Medium 档",
     "推理模型 High/Max 档"
    ]
   },
   "grid": {
    "left": 70,
    "right": 150,
    "top": 105,
    "bottom": 60
   },
   "xAxis": {
    "axisLine": {
     "lineStyle": {
      "color": "#25303F"
     }
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "color": "#8B9BB0",
     "fontSize": 12,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#25303F",
      "type": "dashed"
     }
    },
    "type": "log",
    "name": "首答案等待时间 TTFT（秒，对数）",
    "nameTextStyle": {
     "color": "#8B9BB0",
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "max": 500,
    "min": 0.4
   },
   "yAxis": {
    "axisLine": {
     "lineStyle": {
      "color": "#25303F"
     }
    },
    "axisTick": {
     "show": false
    },
    "axisLabel": {
     "color": "#8B9BB0",
     "fontSize": 12,
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "splitLine": {
     "lineStyle": {
      "color": "#25303F",
      "type": "dashed"
     }
    },
    "type": "value",
    "name": "输出速度（Tokens/s）",
    "nameTextStyle": {
     "color": "#8B9BB0",
     "fontFamily": "Noto Sans CJK SC, PingFang SC, Microsoft YaHei, sans-serif"
    },
    "max": 400
   },
   "series": [
    {
     "name": "非推理模型",
     "type": "scatter",
     "data": [
      {
       "value": [
        2.87,
        60.2,
        4.8,
        "Qwen3.5 Omni Plus"
       ],
       "name": "Qwen3.5 Omni Plus",
       "symbolSize": 13.8
      },
      {
       "value": [
        4.49,
        98.6,
        3.2,
        "Qwen3.5 122B A10B (Non-reasoning)"
       ],
       "name": "Qwen3.5 122B A10B (Non-reasoning)",
       "symbolSize": 12.2
      },
      {
       "value": [
        1.23,
        74.7,
        0.97,
        "Qwen3 Omni 30B A3B Instruct"
       ],
       "name": "Qwen3 Omni 30B A3B Instruct",
       "symbolSize": 8.9
      },
      {
       "value": [
        2.07,
        58.9,
        5,
        "GPT-6.1 Terra (Non-reasoning)"
       ],
       "name": "GPT-6.1 Terra (Non-reasoning)",
       "symbolSize": 13.9
      },
      {
       "value": [
        2.71,
        129.5,
        0.6,
        "Mistral Small 4 (Non-reasoning)"
       ],
       "name": "Mistral Small 4 (Non-reasoning)",
       "symbolSize": 8.1
      },
      {
       "value": [
        1.38,
        115,
        0.25,
        "Qwen3.5 9B (Non-reasoning)"
       ],
       "name": "Qwen3.5 9B (Non-reasoning)",
       "symbolSize": 7
      },
      {
       "value": [
        1.08,
        105.9,
        1.1,
        "Qwen3 Next 80B A3B Instruct"
       ],
       "name": "Qwen3 Next 80B A3B Instruct",
       "symbolSize": 9.2
      },
      {
       "value": [
        2.51,
        44.6,
        3.6,
        "Qwen3.5 397B A17B (Non-reasoning)"
       ],
       "name": "Qwen3.5 397B A17B (Non-reasoning)",
       "symbolSize": 12.6
      },
      {
       "value": [
        4.77,
        56.6,
        3,
        "Qwen3.8 27B (Non-reasoning)"
       ],
       "name": "Qwen3.8 27B (Non-reasoning)",
       "symbolSize": 11.9
      },
      {
       "value": [
        0.95,
        155.4,
        1.2,
        "DeepSeek V4.1 Flash 1017 (Non-reasoning)"
       ],
       "name": "DeepSeek V4.1 Flash 1017 (Non-reasoning)",
       "symbolSize": 9.4
      },
      {
       "value": [
        1.44,
        101.6,
        0.5,
        "GPT-6 Luna (Non-reasoning)"
       ],
       "name": "GPT-6 Luna (Non-reasoning)",
       "symbolSize": 7.8
      },
      {
       "value": [
        3.2,
        77.4,
        2.25,
        "Qwen3.6 35B A3B (Non-reasoning)"
       ],
       "name": "Qwen3.6 35B A3B (Non-reasoning)",
       "symbolSize": 11
      },
      {
       "value": [
        2.52,
        182,
        0.1,
        "Ministral 3 3B"
       ],
       "name": "Ministral 3 3B",
       "symbolSize": 6.3
      },
      {
       "value": [
        2.97,
        30.5,
        0.8,
        "Qwen3.5 Omni Flash"
       ],
       "name": "Qwen3.5 Omni Flash",
       "symbolSize": 8.6
      },
      {
       "value": [
        1.7,
        95.3,
        0.37,
        "Gemma 4 26B A4B (Non-reasoning)"
       ],
       "name": "Gemma 4 26B A4B (Non-reasoning)",
       "symbolSize": 7.4
      },
      {
       "value": [
        2.22,
        88.5,
        0.2,
        "Ministral 3 14B"
       ],
       "name": "Ministral 3 14B",
       "symbolSize": 6.8
      },
      {
       "value": [
        1.3,
        122.5,
        1,
        "Llama 4 Maverick"
       ],
       "name": "Llama 4 Maverick",
       "symbolSize": 9
      },
      {
       "value": [
        2.29,
        83.8,
        0.15,
        "Ministral 3 8B"
       ],
       "name": "Ministral 3 8B",
       "symbolSize": 6.5
      },
      {
       "value": [
        1.65,
        72,
        0.71,
        "Llama 3.3 Instruct 70B"
       ],
       "name": "Llama 3.3 Instruct 70B",
       "symbolSize": 8.4
      },
      {
       "value": [
        1.14,
        77.4,
        0.6799999999999999,
        "Llama 4 Scout"
       ],
       "name": "Llama 4 Scout",
       "symbolSize": 8.3
      },
      {
       "value": [
        3.53,
        62.3,
        0.4,
        "Gemma 4 31B (Non-reasoning)"
       ],
       "name": "Gemma 4 31B (Non-reasoning)",
       "symbolSize": 7.5
      },
      {
       "value": [
        2.92,
        73.8,
        3.96,
        "DeepSeek V4 Pro 0813 (Non-reasoning)"
       ],
       "name": "DeepSeek V4 Pro 0813 (Non-reasoning)",
       "symbolSize": 13
      },
      {
       "value": [
        1.36,
        69.9,
        1,
        "Qwen3 Coder Next"
       ],
       "name": "Qwen3 Coder Next",
       "symbolSize": 9
      }
     ],
     "itemStyle": {
      "color": "#2DD4BF",
      "opacity": 0.75
     },
     "tooltip": {
      "formatter": "{b}"
     },
     "markLine": {
      "symbol": "none",
      "silent": true,
      "lineStyle": {
       "color": "#F0F4F8",
       "type": "dashed",
       "width": 1.5
      },
      "label": {
       "show": false
      },
      "data": [
       {
        "xAxis": 5
       }
      ]
     }
    },
    {
     "name": "推理模型 Low/Medium 档",
     "type": "scatter",
     "data": [
      {
       "value": [
        4.73,
        136,
        10,
        "Claude Sonnet 5.5 (Medium, Default Fallback)"
       ],
       "name": "Claude Sonnet 5.5 (Medium, Default Fallback)",
       "symbolSize": 17.6
      },
      {
       "value": [
        15.2,
        95.3,
        15,
        "Gemini 4 Neon (Low)"
       ],
       "name": "Gemini 4 Neon (Low)",
       "symbolSize": 20.5
      },
      {
       "value": [
        12.48,
        106.9,
        40,
        "Claude Fable 5.2 (Medium, Default Fallback)"
       ],
       "name": "Claude Fable 5.2 (Medium, Default Fallback)",
       "symbolSize": 30.3
      },
      {
       "value": [
        30.62,
        65.5,
        20,
        "Gemini 4 Carbon (Medium)"
       ],
       "name": "Gemini 4 Carbon (Medium)",
       "symbolSize": 22.9
      },
      {
       "value": [
        1.27,
        173.9,
        0.3,
        "gpt-oss-20b (Low)"
       ],
       "name": "gpt-oss-20b (Low)",
       "symbolSize": 7.2
      },
      {
       "value": [
        8.11,
        73.3,
        6,
        "Grok 4.7 (Low)"
       ],
       "name": "Grok 4.7 (Low)",
       "symbolSize": 14.8
      },
      {
       "value": [
        26.09,
        83.2,
        2.1,
        "Mistral Large 4 (Medium)"
       ],
       "name": "Mistral Large 4 (Medium)",
       "symbolSize": 10.8
      },
      {
       "value": [
        24.51,
        99.1,
        15,
        "Gemini 4 Neon (Medium)"
       ],
       "name": "Gemini 4 Neon (Medium)",
       "symbolSize": 20.5
      },
      {
       "value": [
        4.65,
        118,
        0.5,
        "GPT-6 Luna (Medium)"
       ],
       "name": "GPT-6 Luna (Medium)",
       "symbolSize": 7.8
      },
      {
       "value": [
        6.32,
        209.8,
        0.5,
        "Claude Haiku 5.5 (Low)"
       ],
       "name": "Claude Haiku 5.5 (Low)",
       "symbolSize": 7.8
      },
      {
       "value": [
        5.32,
        104.2,
        20,
        "Claude Opus 5.5 (Low, Default Fallback)"
       ],
       "name": "Claude Opus 5.5 (Low, Default Fallback)",
       "symbolSize": 22.9
      },
      {
       "value": [
        8.53,
        72.8,
        20,
        "Gemini 4 Argon (Medium)"
       ],
       "name": "Gemini 4 Argon (Medium)",
       "symbolSize": 22.9
      },
      {
       "value": [
        22.13,
        63,
        3,
        "Qwen3.8 27B (Medium)"
       ],
       "name": "Qwen3.8 27B (Medium)",
       "symbolSize": 11.9
      },
      {
       "value": [
        15.22,
        67.6,
        3,
        "Qwen3.8 27B (Low)"
       ],
       "name": "Qwen3.8 27B (Low)",
       "symbolSize": 11.9
      },
      {
       "value": [
        3.5,
        62,
        10,
        "GPT-6.2 Sol (Medium)"
       ],
       "name": "GPT-6.2 Sol (Medium)",
       "symbolSize": 17.6
      },
      {
       "value": [
        8.3,
        153.9,
        7.5,
        "Gemini 4 Hydrogen (Low)"
       ],
       "name": "Gemini 4 Hydrogen (Low)",
       "symbolSize": 16
      },
      {
       "value": [
        4.8,
        40,
        40,
        "GPT-6.2 Astra (Medium)"
       ],
       "name": "GPT-6.2 Astra (Medium)",
       "symbolSize": 30.3
      },
      {
       "value": [
        2.18,
        60.2,
        10,
        "GPT-6.2 Sol (Low)"
       ],
       "name": "GPT-6.2 Sol (Low)",
       "symbolSize": 17.6
      },
      {
       "value": [
        10.1,
        210.1,
        0.5,
        "Claude Haiku 5.5 (Medium)"
       ],
       "name": "Claude Haiku 5.5 (Medium)",
       "symbolSize": 7.8
      },
      {
       "value": [
        8.99,
        50.3,
        20,
        "Gemini 4 Carbon (Low)"
       ],
       "name": "Gemini 4 Carbon (Low)",
       "symbolSize": 22.9
      },
      {
       "value": [
        3.44,
        131,
        10,
        "Claude Sonnet 5.5 (Low, Default Fallback)"
       ],
       "name": "Claude Sonnet 5.5 (Low, Default Fallback)",
       "symbolSize": 17.6
      },
      {
       "value": [
        2.29,
        106.9,
        0.5,
        "GPT-6 Luna (Low)"
       ],
       "name": "GPT-6 Luna (Low)",
       "symbolSize": 7.8
      },
      {
       "value": [
        5.33,
        61.3,
        5,
        "GPT-6.1 Terra (Medium)"
       ],
       "name": "GPT-6.1 Terra (Medium)",
       "symbolSize": 13.9
      },
      {
       "value": [
        2.95,
        58.1,
        5,
        "GPT-6.1 Terra (Low)"
       ],
       "name": "GPT-6.1 Terra (Low)",
       "symbolSize": 13.9
      },
      {
       "value": [
        1.8,
        190.6,
        0.6,
        "gpt-oss-120b (Low)"
       ],
       "name": "gpt-oss-120b (Low)",
       "symbolSize": 8.1
      },
      {
       "value": [
        5.44,
        74.2,
        4.4,
        "GLM-5.3 (Low)"
       ],
       "name": "GLM-5.3 (Low)",
       "symbolSize": 13.4
      },
      {
       "value": [
        2.89,
        38.6,
        40,
        "GPT-6.2 Astra (Low)"
       ],
       "name": "GPT-6.2 Astra (Low)",
       "symbolSize": 30.3
      },
      {
       "value": [
        9.06,
        107.7,
        40,
        "Claude Fable 5.2 (Low, Default Fallback)"
       ],
       "name": "Claude Fable 5.2 (Low, Default Fallback)",
       "symbolSize": 30.3
      },
      {
       "value": [
        15.14,
        101.1,
        20,
        "Claude Opus 5.5 (Medium, Default Fallback)"
       ],
       "name": "Claude Opus 5.5 (Medium, Default Fallback)",
       "symbolSize": 22.9
      },
      {
       "value": [
        12.38,
        163.6,
        7.5,
        "Gemini 4 Hydrogen (Medium)"
       ],
       "name": "Gemini 4 Hydrogen (Medium)",
       "symbolSize": 16
      }
     ],
     "itemStyle": {
      "color": "#38BDF8",
      "opacity": 0.75
     },
     "tooltip": {
      "formatter": "{b}"
     }
    },
    {
     "name": "推理模型 High/Max 档",
     "type": "scatter",
     "data": [
      {
       "value": [
        92.61,
        52.4,
        0.5,
        "GLM-5.3-Flash (Max)"
       ],
       "name": "GLM-5.3-Flash (Max)",
       "symbolSize": 7.8
      },
      {
       "value": [
        15.56,
        126.6,
        0.5,
        "GPT-6 Luna (Xhigh)"
       ],
       "name": "GPT-6 Luna (Xhigh)",
       "symbolSize": 7.8
      },
      {
       "value": [
        20.29,
        217.7,
        0.5,
        "Claude Haiku 5.5 (High)"
       ],
       "name": "Claude Haiku 5.5 (High)",
       "symbolSize": 7.8
      },
      {
       "value": [
        10.98,
        132.3,
        10,
        "Claude Sonnet 5.5 (High, Default Fallback)"
       ],
       "name": "Claude Sonnet 5.5 (High, Default Fallback)",
       "symbolSize": 17.6
      },
      {
       "value": [
        29.72,
        78.9,
        6,
        "Grok 4.7 (High)"
       ],
       "name": "Grok 4.7 (High)",
       "symbolSize": 14.8
      },
      {
       "value": [
        44.54,
        63.8,
        10,
        "GPT-6.2 Sol (Xhigh)"
       ],
       "name": "GPT-6.2 Sol (Xhigh)",
       "symbolSize": 17.6
      },
      {
       "value": [
        368.36,
        114.8,
        20,
        "Claude Opus 5.5 (Max, Default Fallback)"
       ],
       "name": "Claude Opus 5.5 (Max, Default Fallback)",
       "symbolSize": 22.9
      },
      {
       "value": [
        9.95,
        205.5,
        4.25,
        "Muse Spark Open (Xhigh)"
       ],
       "name": "Muse Spark Open (Xhigh)",
       "symbolSize": 13.2
      },
      {
       "value": [
        20.8,
        150.6,
        0.22,
        "gpt-oss-20b (High)"
       ],
       "name": "gpt-oss-20b (High)",
       "symbolSize": 6.9
      },
      {
       "value": [
        14.53,
        77.8,
        20,
        "Muse Wonder (High)"
       ],
       "name": "Muse Wonder (High)",
       "symbolSize": 22.9
      },
      {
       "value": [
        47.2,
        225,
        0.5,
        "Claude Haiku 5.5 (Xhigh)"
       ],
       "name": "Claude Haiku 5.5 (Xhigh)",
       "symbolSize": 7.8
      },
      {
       "value": [
        11.04,
        93.5,
        1.2,
        "Muse Glimmer (High)"
       ],
       "name": "Muse Glimmer (High)",
       "symbolSize": 9.4
      },
      {
       "value": [
        60,
        39.2,
        40,
        "GPT-6.2 Astra (Xhigh)"
       ],
       "name": "GPT-6.2 Astra (Xhigh)",
       "symbolSize": 30.3
      },
      {
       "value": [
        217.67,
        109.3,
        40,
        "Claude Fable 5.2 (Max, Default Fallback)"
       ],
       "name": "Claude Fable 5.2 (Max, Default Fallback)",
       "symbolSize": 30.3
      },
      {
       "value": [
        48.41,
        77,
        6,
        "Grok 4.7 (Xhigh)"
       ],
       "name": "Grok 4.7 (Xhigh)",
       "symbolSize": 14.8
      },
      {
       "value": [
        38.77,
        94,
        14,
        "GPT-5.3 Codex (Xhigh)"
       ],
       "name": "GPT-5.3 Codex (Xhigh)",
       "symbolSize": 20
      },
      {
       "value": [
        58.63,
        139.2,
        0.5,
        "GPT-6 Luna (Max)"
       ],
       "name": "GPT-6 Luna (Max)",
       "symbolSize": 7.8
      },
      {
       "value": [
        199.99,
        40.2,
        40,
        "GPT-6.2 Astra (Max)"
       ],
       "name": "GPT-6.2 Astra (Max)",
       "symbolSize": 30.3
      },
      {
       "value": [
        69.56,
        108.5,
        40,
        "Claude Fable 5.2 (Xhigh, Default Fallback)"
       ],
       "name": "Claude Fable 5.2 (Xhigh, Default Fallback)",
       "symbolSize": 30.3
      },
      {
       "value": [
        42.06,
        161.6,
        1.32,
        "DeepSeek V4 Flash Vision (Max)"
       ],
       "name": "DeepSeek V4 Flash Vision (Max)",
       "symbolSize": 9.6
      },
      {
       "value": [
        4.55,
        351.3,
        0.5,
        "Muse Ember (Xhigh)"
       ],
       "name": "Muse Ember (Xhigh)",
       "symbolSize": 7.8
      },
      {
       "value": [
        68.03,
        102.3,
        15,
        "Gemini 4 Neon (Xhigh)"
       ],
       "name": "Gemini 4 Neon (Xhigh)",
       "symbolSize": 20.5
      },
      {
       "value": [
        209.13,
        245.8,
        0.5,
        "Claude Haiku 5.5 (Max)"
       ],
       "name": "Claude Haiku 5.5 (Max)",
       "symbolSize": 7.8
      },
      {
       "value": [
        9.49,
        122,
        0.5,
        "GPT-6 Luna (High)"
       ],
       "name": "GPT-6 Luna (High)",
       "symbolSize": 7.8
      },
      {
       "value": [
        78.11,
        75.7,
        3.96,
        "DeepSeek V4 Pro 0813 (Max)"
       ],
       "name": "DeepSeek V4 Pro 0813 (Max)",
       "symbolSize": 13
      },
      {
       "value": [
        77,
        60,
        20,
        "Gemini 4 Carbon (High)"
       ],
       "name": "Gemini 4 Carbon (High)",
       "symbolSize": 22.9
      },
      {
       "value": [
        29.5,
        142,
        10,
        "Claude Sonnet 5.5 (Xhigh, Default Fallback)"
       ],
       "name": "Claude Sonnet 5.5 (Xhigh, Default Fallback)",
       "symbolSize": 17.6
      },
      {
       "value": [
        30.18,
        96.9,
        15,
        "Gemini 4 Neon (High)"
       ],
       "name": "Gemini 4 Neon (High)",
       "symbolSize": 20.5
      },
      {
       "value": [
        107.73,
        63.6,
        10,
        "GPT-6.2 Sol (Max)"
       ],
       "name": "GPT-6.2 Sol (Max)",
       "symbolSize": 17.6
      },
      {
       "value": [
        109.46,
        66.8,
        3,
        "Qwen3.8 27B (Xhigh)"
       ],
       "name": "Qwen3.8 27B (Xhigh)",
       "symbolSize": 11.9
      },
      {
       "value": [
        191.33,
        64,
        5,
        "GPT-6.1 Terra (Max)"
       ],
       "name": "GPT-6.1 Terra (Max)",
       "symbolSize": 13.9
      },
      {
       "value": [
        268.44,
        151,
        10,
        "Claude Sonnet 5.5 (Max, Default Fallback)"
       ],
       "name": "Claude Sonnet 5.5 (Max, Default Fallback)",
       "symbolSize": 17.6
      },
      {
       "value": [
        19.74,
        172.4,
        1.2,
        "DeepSeek V4.1 Flash 1017 (High)"
       ],
       "name": "DeepSeek V4.1 Flash 1017 (High)",
       "symbolSize": 9.4
      },
      {
       "value": [
        70.35,
        79.9,
        4.4,
        "GLM-5.3 (Max)"
       ],
       "name": "GLM-5.3 (Max)",
       "symbolSize": 13.4
      },
      {
       "value": [
        15.37,
        60.2,
        10,
        "GPT-6.2 Sol (High)"
       ],
       "name": "GPT-6.2 Sol (High)",
       "symbolSize": 17.6
      },
      {
       "value": [
        36.66,
        77.9,
        20,
        "Gemini 4 Argon (High)"
       ],
       "name": "Gemini 4 Argon (High)",
       "symbolSize": 22.9
      },
      {
       "value": [
        46.08,
        169.3,
        7.5,
        "Gemini 4 Hydrogen (Xhigh)"
       ],
       "name": "Gemini 4 Hydrogen (Xhigh)",
       "symbolSize": 16
      },
      {
       "value": [
        17.22,
        168.2,
        7.5,
        "Gemini 4 Hydrogen (High)"
       ],
       "name": "Gemini 4 Hydrogen (High)",
       "symbolSize": 16
      },
      {
       "value": [
        6.07,
        350.7,
        0.5,
        "Muse Ember (Max)"
       ],
       "name": "Muse Ember (Max)",
       "symbolSize": 7.8
      },
      {
       "value": [
        78.53,
        107.8,
        20,
        "Claude Opus 5.5 (Xhigh, Default Fallback)"
       ],
       "name": "Claude Opus 5.5 (Xhigh, Default Fallback)",
       "symbolSize": 22.9
      },
      {
       "value": [
        36.92,
        64.7,
        5,
        "GPT-6.1 Terra (Xhigh)"
       ],
       "name": "GPT-6.1 Terra (Xhigh)",
       "symbolSize": 13.9
      },
      {
       "value": [
        60.91,
        78.5,
        3.96,
        "DeepSeek V4 Pro 0813 (High)"
       ],
       "name": "DeepSeek V4 Pro 0813 (High)",
       "symbolSize": 13
      },
      {
       "value": [
        12.33,
        62.6,
        5,
        "GPT-6.1 Terra (High)"
       ],
       "name": "GPT-6.1 Terra (High)",
       "symbolSize": 13.9
      },
      {
       "value": [
        47.37,
        92.2,
        2.1,
        "Mistral Large 4 (High)"
       ],
       "name": "Mistral Large 4 (High)",
       "symbolSize": 10.8
      },
      {
       "value": [
        8.3,
        189.5,
        0.6,
        "gpt-oss-120b (High)"
       ],
       "name": "gpt-oss-120b (High)",
       "symbolSize": 8.1
      },
      {
       "value": [
        46.05,
        166.6,
        1.2,
        "DeepSeek V4.1 Flash 1017 (Max)"
       ],
       "name": "DeepSeek V4.1 Flash 1017 (Max)",
       "symbolSize": 9.4
      },
      {
       "value": [
        25.7,
        104.6,
        20,
        "Claude Opus 5.5 (High, Default Fallback)"
       ],
       "name": "Claude Opus 5.5 (High, Default Fallback)",
       "symbolSize": 22.9
      },
      {
       "value": [
        24.36,
        107.5,
        40,
        "Claude Fable 5.2 (High, Default Fallback)"
       ],
       "name": "Claude Fable 5.2 (High, Default Fallback)",
       "symbolSize": 30.3
      },
      {
       "value": [
        24.29,
        39.8,
        40,
        "GPT-6.2 Astra (High)"
       ],
       "name": "GPT-6.2 Astra (High)",
       "symbolSize": 30.3
      },
      {
       "value": [
        32.66,
        78.9,
        20,
        "Muse Wonder (Max)"
       ],
       "name": "Muse Wonder (Max)",
       "symbolSize": 22.9
      }
     ],
     "itemStyle": {
      "color": "#FB7185",
      "opacity": 0.75
     },
     "tooltip": {
      "formatter": "{b}"
     }
    }
   ]
  },
  "meta": {
   "title": "主流大模型首答案等待时间与输出速度分布（2026-12 实测）",
   "cat": "relation",
   "keywords": [
    "大模型",
    "首答案",
    "延迟",
    "llm",
    "latency"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:主流大模型首答案等待时间与输出速度分布（2026-12 实测）。",
   "content": [
    "title.text",
    "xAxis.name",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "legend.data",
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[2].style.text",
    "graphic[3].style.text",
    "graphic[4].style.text",
    "graphic[7].style.text",
    "graphic[8].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552236021)"
  }
 },
 "scatter-terminals": {
  "option": {
   "backgroundColor": "#0A0C12",
   "animation": false,
   "title": {
    "text": "哪款终端模拟器最适合 AI Builder？",
    "left": "center",
    "top": 22,
    "textStyle": {
     "fontSize": 34,
     "fontWeight": "bold",
     "color": "#E6EDF3"
    }
   },
   "grid": {
    "left": 50,
    "right": 50,
    "top": 148,
    "bottom": 110
   },
   "xAxis": {
    "type": "value",
    "min": 0,
    "max": 100,
    "show": false
   },
   "yAxis": {
    "type": "value",
    "min": 10,
    "max": 95,
    "show": false
   },
   "series": [
    {
     "type": "scatter",
     "symbol": "circle",
     "symbolSize": 14,
     "itemStyle": {
      "borderColor": "#0A0C12",
      "borderWidth": 2
     },
     "label": {
      "show": true,
      "formatter": "{b}",
      "position": "right",
      "distance": 6,
      "fontSize": 16,
      "color": "#E6EDF3",
      "textBorderColor": "#0A0C12",
      "textBorderWidth": 3
     },
     "data": [
      {
       "name": "Ghostty",
       "value": [
        65,
        88
       ],
       "itemStyle": {
        "color": "#FF2E88"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "cmux",
       "value": [
        78,
        80
       ],
       "itemStyle": {
        "color": "#9B5CFF"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Rex",
       "value": [
        58,
        80
       ],
       "itemStyle": {
        "color": "#9B5CFF"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "iTerm2",
       "value": [
        60,
        74
       ],
       "itemStyle": {
        "color": "#00D5E6"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "WezTerm",
       "value": [
        20,
        72
       ],
       "itemStyle": {
        "color": "#FF2E88"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Kitty",
       "value": [
        35,
        70
       ],
       "itemStyle": {
        "color": "#FF2E88"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Windows Terminal",
       "value": [
        82,
        68
       ],
       "itemStyle": {
        "color": "#8FE829"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Warp",
       "value": [
        88,
        66
       ],
       "itemStyle": {
        "color": "#9B5CFF"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Wave Terminal",
       "value": [
        75,
        62
       ],
       "itemStyle": {
        "color": "#9B5CFF"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Rio",
       "value": [
        54.6,
        58
       ],
       "itemStyle": {
        "color": "#FF2E88"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Alacritty",
       "value": [
        24.599999999999994,
        55
       ],
       "itemStyle": {
        "color": "#FF2E88"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Tabby",
       "value": [
        70,
        52
       ],
       "itemStyle": {
        "color": "#00D5E6"
       },
       "label": {
        "position": "bottom"
       }
      },
      {
       "name": "Ptyxis",
       "value": [
        92,
        50
       ],
       "itemStyle": {
        "color": "#8FE829"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Contour",
       "value": [
        40,
        49
       ],
       "itemStyle": {
        "color": "#FF2E88"
       }
      },
      {
       "name": "Ratty",
       "value": [
        38,
        40
       ],
       "itemStyle": {
        "color": "#9B5CFF"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "zt",
       "value": [
        42,
        41
       ],
       "itemStyle": {
        "color": "#FF2E88"
       }
      },
      {
       "name": "Terminal.app",
       "value": [
        95.7,
        38
       ],
       "itemStyle": {
        "color": "#8FE829"
       },
       "label": {
        "position": "bottom"
       }
      },
      {
       "name": "st",
       "value": [
        2,
        36
       ],
       "itemStyle": {
        "color": "#00D5E6"
       }
      },
      {
       "name": "xfce4-terminal",
       "value": [
        88.2,
        34
       ],
       "itemStyle": {
        "color": "#8FE829"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Bobcat",
       "value": [
        50,
        31.5
       ],
       "itemStyle": {
        "color": "#00D5E6"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "xterm",
       "value": [
        15,
        30
       ],
       "itemStyle": {
        "color": "#00D5E6"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "Hyper",
       "value": [
        64.6,
        30
       ],
       "itemStyle": {
        "color": "#00D5E6"
       },
       "label": {
        "position": "left"
       }
      },
      {
       "name": "PuTTY",
       "value": [
        70,
        23
       ],
       "itemStyle": {
        "color": "#00D5E6"
       },
       "label": {
        "position": "left"
       }
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "rect",
     "left": 50,
     "top": 148,
     "shape": {
      "width": 550,
      "height": 311
     },
     "style": {
      "fill": "#00D5E6",
      "opacity": 0.05
     }
    },
    {
     "type": "rect",
     "left": 600,
     "top": 148,
     "shape": {
      "width": 550,
      "height": 311
     },
     "style": {
      "fill": "#8FE829",
      "opacity": 0.05
     }
    },
    {
     "type": "rect",
     "left": 50,
     "top": 459,
     "shape": {
      "width": 550,
      "height": 311
     },
     "style": {
      "fill": "#FF2E88",
      "opacity": 0.05
     }
    },
    {
     "type": "rect",
     "left": 600,
     "top": 459,
     "shape": {
      "width": 550,
      "height": 311
     },
     "style": {
      "fill": "#9B5CFF",
      "opacity": 0.05
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 325,
      "y1": 148,
      "x2": 325,
      "y2": 770
     },
     "style": {
      "stroke": "#1B2230",
      "lineWidth": 1.2,
      "lineDash": [
       5,
       5
      ]
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 50,
      "y1": 660.2352941176471,
      "x2": 1150,
      "y2": 660.2352941176471
     },
     "style": {
      "stroke": "#1B2230",
      "lineWidth": 1.2,
      "lineDash": [
       5,
       5
      ]
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 875,
      "y1": 148,
      "x2": 875,
      "y2": 770
     },
     "style": {
      "stroke": "#1B2230",
      "lineWidth": 1.2,
      "lineDash": [
       5,
       5
      ]
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 50,
      "y1": 294.3529411764706,
      "x2": 1150,
      "y2": 294.3529411764706
     },
     "style": {
      "stroke": "#1B2230",
      "lineWidth": 1.2,
      "lineDash": [
       5,
       5
      ]
     }
    },
    {
     "type": "rect",
     "left": 599,
     "top": 148,
     "shape": {
      "width": 2,
      "height": 622
     },
     "style": {
      "fill": "#6E7B89"
     }
    },
    {
     "type": "polygon",
     "left": 592,
     "top": 133,
     "shape": {
      "points": [
       [
        600,
        133
       ],
       [
        592,
        149
       ],
       [
        608,
        149
       ]
      ]
     },
     "style": {
      "fill": "#8B98A5"
     }
    },
    {
     "type": "rect",
     "left": 50,
     "top": 458,
     "shape": {
      "width": 1100,
      "height": 2
     },
     "style": {
      "fill": "#6E7B89"
     }
    },
    {
     "type": "polygon",
     "left": 1134,
     "top": 451,
     "shape": {
      "points": [
       [
        1150,
        459
       ],
       [
        1134,
        451
       ],
       [
        1134,
        467
       ]
      ]
     },
     "style": {
      "fill": "#8B98A5"
     }
    },
    {
     "type": "text",
     "left": 575,
     "top": 102,
     "style": {
      "text": "使用体验",
      "fill": "#B8C4CF",
      "fontSize": 18,
      "align": "left",
      "verticalAlign": "middle",
      "fontWeight": "bold"
     }
    },
    {
     "type": "text",
     "left": 1078,
     "top": 423,
     "style": {
      "text": "开箱即用",
      "fill": "#B8C4CF",
      "fontSize": 18,
      "align": "left",
      "verticalAlign": "middle",
      "fontWeight": "bold"
     }
    },
    {
     "type": "text",
     "left": 68,
     "top": 164,
     "style": {
      "text": "折腾但值得",
      "fill": "#00D5E6",
      "fontSize": 15,
      "align": "left",
      "verticalAlign": "middle",
      "fontWeight": "bold"
     }
    },
    {
     "type": "text",
     "left": 1072,
     "top": 164,
     "style": {
      "text": "省心好用",
      "fill": "#8FE829",
      "fontSize": 15,
      "align": "left",
      "verticalAlign": "middle",
      "fontWeight": "bold"
     }
    },
    {
     "type": "text",
     "left": 68,
     "top": 740,
     "style": {
      "text": "折腾还不好用",
      "fill": "#FF2E88",
      "fontSize": 15,
      "align": "left",
      "verticalAlign": "middle",
      "fontWeight": "bold"
     }
    },
    {
     "type": "text",
     "left": 1057,
     "top": 740,
     "style": {
      "text": "省心但平庸",
      "fill": "#9B5CFF",
      "fontSize": 15,
      "align": "left",
      "verticalAlign": "middle",
      "fontWeight": "bold"
     }
    },
    {
     "type": "circle",
     "left": 391.04999999999995,
     "top": 828,
     "shape": {
      "cx": 6,
      "cy": 6,
      "r": 6
     },
     "style": {
      "fill": "#9B5CFF"
     }
    },
    {
     "type": "text",
     "left": 407.04999999999995,
     "top": 827,
     "style": {
      "text": "集成AI",
      "fill": "#8B98A5",
      "fontSize": 14,
      "align": "left",
      "verticalAlign": "middle"
     }
    },
    {
     "type": "circle",
     "left": 480.44999999999993,
     "top": 828,
     "shape": {
      "cx": 6,
      "cy": 6,
      "r": 6
     },
     "style": {
      "fill": "#FF2E88"
     }
    },
    {
     "type": "text",
     "left": 496.44999999999993,
     "top": 827,
     "style": {
      "text": "现代 GPU 派",
      "fill": "#8B98A5",
      "fontSize": 14,
      "align": "left",
      "verticalAlign": "middle"
     }
    },
    {
     "type": "circle",
     "left": 606.9499999999999,
     "top": 828,
     "shape": {
      "cx": 6,
      "cy": 6,
      "r": 6
     },
     "style": {
      "fill": "#8FE829"
     }
    },
    {
     "type": "text",
     "left": 622.9499999999999,
     "top": 827,
     "style": {
      "text": "桌面系统自带",
      "fill": "#8B98A5",
      "fontSize": 14,
      "align": "left",
      "verticalAlign": "middle"
     }
    },
    {
     "type": "circle",
     "left": 736.9499999999999,
     "top": 828,
     "shape": {
      "cx": 6,
      "cy": 6,
      "r": 6
     },
     "style": {
      "fill": "#00D5E6"
     }
    },
    {
     "type": "text",
     "left": 752.9499999999999,
     "top": 827,
     "style": {
      "text": "经典终端",
      "fill": "#8B98A5",
      "fontSize": 14,
      "align": "left",
      "verticalAlign": "middle"
     }
    },
    {
     "type": "text",
     "left": 50,
     "top": 843,
     "style": {
      "text": "作者主观评分，仅供参考",
      "fill": "#8B98A5",
      "fontSize": 13,
      "align": "left",
      "verticalAlign": "middle"
     }
    }
   ]
  },
  "meta": {
   "title": "哪款终端模拟器最适合 AI Builder？",
   "cat": "relation",
   "keywords": [
    "终端",
    "评分",
    "terminal",
    "scatter"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:哪款终端模拟器最适合 AI Builder？。",
   "content": [
    "title.text",
    "series[0].type",
    "series[0].data[0].name",
    "series[0].data[0].value",
    "series[0].data[1].name",
    "series[0].data[1].value",
    "series[0].data[2].name",
    "series[0].data[2].value",
    "series[0].data[3].name",
    "series[0].data[3].value",
    "series[0].data[4].name",
    "series[0].data[4].value",
    "series[0].data[5].name",
    "series[0].data[5].value",
    "series[0].data[6].name",
    "series[0].data[6].value",
    "series[0].data[7].name",
    "series[0].data[7].value",
    "series[0].data[8].name",
    "series[0].data[8].value",
    "series[0].data[9].name",
    "series[0].data[9].value",
    "series[0].data[10].name",
    "series[0].data[10].value",
    "series[0].data[11].name",
    "series[0].data[11].value",
    "series[0].data[12].name",
    "series[0].data[12].value",
    "series[0].data[13].name",
    "series[0].data[13].value",
    "series[0].data[14].name",
    "series[0].data[14].value",
    "series[0].data[15].name",
    "series[0].data[15].value",
    "series[0].data[16].name",
    "series[0].data[16].value",
    "series[0].data[17].name",
    "series[0].data[17].value",
    "series[0].data[18].name",
    "series[0].data[18].value",
    "series[0].data[19].name",
    "series[0].data[19].value",
    "series[0].data[20].name",
    "series[0].data[20].value",
    "series[0].data[21].name",
    "series[0].data[21].value",
    "series[0].data[22].name",
    "series[0].data[22].value",
    "graphic[12].style.text",
    "graphic[13].style.text",
    "graphic[14].style.text",
    "graphic[15].style.text",
    "graphic[16].style.text",
    "graphic[17].style.text",
    "graphic[19].style.text",
    "graphic[21].style.text",
    "graphic[23].style.text",
    "graphic[25].style.text",
    "graphic[26].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552261027)",
   "size": [
    1200,
    880
   ]
  }
 },
 "stacked-bar-share": {
  "option": {
   "animation": false,
   "title": {
    "text": "营收构成",
    "subtext": "各渠道占比(%)",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": 56,
    "right": 28,
    "top": 76,
    "bottom": 68
   },
   "legend": {
    "bottom": 26,
    "left": "center",
    "itemWidth": 14,
    "itemHeight": 9,
    "itemGap": 18
   },
   "tooltip": {
    "trigger": "axis",
    "axisPointer": {
     "type": "shadow"
    }
   },
   "xAxis": {
    "type": "category",
    "data": [
     "Q1",
     "Q2",
     "Q3",
     "Q4"
    ]
   },
   "yAxis": {
    "type": "value",
    "max": 100,
    "name": "%"
   },
   "series": [
    {
     "name": "线上",
     "type": "bar",
     "stack": "s",
     "barMaxWidth": 40,
     "data": [
      30,
      28,
      35,
      31
     ]
    },
    {
     "name": "门店",
     "type": "bar",
     "stack": "s",
     "barMaxWidth": 40,
     "data": [
      45,
      50,
      42,
      48
     ]
    },
    {
     "name": "其他",
     "type": "bar",
     "stack": "s",
     "barMaxWidth": 40,
     "data": [
      25,
      22,
      23,
      21
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "占比堆叠条",
   "cat": "part",
   "keywords": [
    "堆叠",
    "占比",
    "构成",
    "百分比",
    "stacked",
    "share",
    "composition"
   ],
   "desc": "百分比堆叠柱:每一根柱子切成几段,段与段比的是构成。适合构成随时间怎么变。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "series[2].name",
    "series[2].type",
    "series[2].data",
    "graphic[0].style.text"
   ]
  }
 },
 "timeline-milestone": {
  "option": {
   "animation": false,
   "title": {
    "text": "项目里程碑",
    "subtext": "2019 → 2024",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": "4%",
    "right": "4%",
    "top": 64,
    "bottom": 44
   },
   "tooltip": {
    "trigger": "item"
   },
   "xAxis": {
    "type": "category",
    "axisLabel": {
     "fontSize": 11
    },
    "data": [
     "2019",
     "2020",
     "2021",
     "2022",
     "2023",
     "2024"
    ]
   },
   "yAxis": {
    "type": "value",
    "min": -0.6,
    "max": 0.4,
    "axisLabel": {
     "show": false
    },
    "axisLine": {
     "show": false
    },
    "splitLine": {
     "show": false
    }
   },
   "series": [
    {
     "name": "轴",
     "type": "line",
     "data": [
      [
       0,
       0
      ],
      [
       5,
       0
      ]
     ],
     "symbol": "none",
     "lineStyle": {
      "width": 2,
      "color": "var(--d-baseline)"
     },
     "tooltip": {
      "show": false
     },
     "silent": true,
     "z": 1
    },
    {
     "name": "节点",
     "type": "scatter",
     "symbolSize": 13,
     "z": 2,
     "label": {
      "show": true,
      "position": "top",
      "distance": 10,
      "formatter": "{b}",
      "fontSize": 12
     },
     "data": [
      {
       "name": "2019\n立项",
       "value": [
        0,
        0
       ]
      },
      {
       "name": "2020\n首个原型",
       "value": [
        1,
        0
       ]
      },
      {
       "name": "2021\n内部试用",
       "value": [
        2,
        0
       ]
      },
      {
       "name": "2022\n公开发布",
       "value": [
        3,
        0
       ]
      },
      {
       "name": "2023\n规模化",
       "value": [
        4,
        0
       ]
      },
      {
       "name": "2024\n生态开放",
       "value": [
        5,
        0
       ]
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "里程碑时间线",
   "cat": "flow",
   "keywords": [
    "时间线",
    "里程碑",
    "大事记",
    "timeline",
    "milestone",
    "history"
   ],
   "desc": "横向时间线:一条轴上一串节点,每个节点带一段说明。适合大事记、版本演进、方案沿革。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "graphic[0].style.text"
   ],
   "size": [
    960,
    320
   ]
  }
 },
 "timeline-riemann": {
  "option": {
   "backgroundColor": "#fdf8ec",
   "title": {
    "text": "黎曼猜想时间线",
    "subtext": "示意，非等比 · 线上为相邻节点的实际间隔",
    "left": "center",
    "top": 14,
    "textStyle": {
     "color": "#2b3440",
     "fontSize": 26,
     "fontWeight": "bold"
    },
    "subtextStyle": {
     "color": "#6b7385",
     "fontSize": 13
    }
   },
   "grid": {
    "left": 20,
    "right": 20,
    "top": 100,
    "bottom": 55
   },
   "xAxis": {
    "type": "value",
    "min": 0.2,
    "max": 7.8,
    "show": false
   },
   "yAxis": {
    "type": "value",
    "min": -3.2,
    "max": 3.2,
    "show": false
   },
   "series": [
    {
     "type": "line",
     "z": 1,
     "symbol": "none",
     "lineStyle": {
      "color": "#c79a3b",
      "width": 6
     },
     "data": [
      [
       0.45,
       0
      ],
      [
       7.55,
       0
      ]
     ]
    },
    {
     "type": "line",
     "z": 2,
     "symbol": "none",
     "lineStyle": {
      "color": "#8a5a2f",
      "width": 3
     },
     "data": [
      [
       1,
       0
      ],
      [
       1,
       0.9
      ]
     ]
    },
    {
     "type": "line",
     "z": 2,
     "symbol": "none",
     "lineStyle": {
      "color": "#8a5a2f",
      "width": 3
     },
     "data": [
      [
       2,
       0
      ],
      [
       2,
       -0.9
      ]
     ]
    },
    {
     "type": "line",
     "z": 2,
     "symbol": "none",
     "lineStyle": {
      "color": "#8a5a2f",
      "width": 3
     },
     "data": [
      [
       3,
       0
      ],
      [
       3,
       0.9
      ]
     ]
    },
    {
     "type": "line",
     "z": 2,
     "symbol": "none",
     "lineStyle": {
      "color": "#3f7360",
      "width": 3
     },
     "data": [
      [
       4,
       0
      ],
      [
       4,
       -0.9
      ]
     ]
    },
    {
     "type": "line",
     "z": 2,
     "symbol": "none",
     "lineStyle": {
      "color": "#3f7360",
      "width": 3
     },
     "data": [
      [
       5,
       0
      ],
      [
       5,
       0.9
      ]
     ]
    },
    {
     "type": "line",
     "z": 2,
     "symbol": "none",
     "lineStyle": {
      "color": "#b5322a",
      "width": 3
     },
     "data": [
      [
       6,
       0
      ],
      [
       6,
       -0.9
      ]
     ]
    },
    {
     "type": "line",
     "z": 2,
     "symbol": "none",
     "lineStyle": {
      "color": "#6b7385",
      "width": 3
     },
     "data": [
      [
       7,
       0
      ],
      [
       7,
       0.9
      ]
     ]
    },
    {
     "type": "scatter",
     "symbolSize": 24,
     "data": [
      {
       "value": [
        1,
        0
       ],
       "itemStyle": {
        "color": "#8a5a2f",
        "borderColor": "#fff",
        "borderWidth": 3
       }
      },
      {
       "value": [
        2,
        0
       ],
       "itemStyle": {
        "color": "#8a5a2f",
        "borderColor": "#fff",
        "borderWidth": 3
       }
      },
      {
       "value": [
        3,
        0
       ],
       "itemStyle": {
        "color": "#8a5a2f",
        "borderColor": "#fff",
        "borderWidth": 3
       }
      },
      {
       "value": [
        4,
        0
       ],
       "itemStyle": {
        "color": "#3f7360",
        "borderColor": "#fff",
        "borderWidth": 3
       }
      },
      {
       "value": [
        5,
        0
       ],
       "itemStyle": {
        "color": "#3f7360",
        "borderColor": "#fff",
        "borderWidth": 3
       }
      },
      {
       "value": [
        6,
        0
       ],
       "itemStyle": {
        "color": "#b5322a",
        "borderColor": "#fff",
        "borderWidth": 3
       }
      },
      {
       "value": [
        7,
        0
       ],
       "itemStyle": {
        "color": "#6b7385",
        "borderColor": "#fff",
        "borderWidth": 3
       }
      }
     ]
    },
    {
     "type": "scatter",
     "symbolSize": 1,
     "data": [
      {
       "value": [
        1,
        0.9
       ],
       "label": {
        "position": "top",
        "formatter": "{d1|1793}\n{t|高斯的起点}\n{s|16 岁开始研究素数分布}\n{s|发现素数出现频率逐渐降低}",
        "borderColor": "#8a5a2f"
       }
      },
      {
       "value": [
        2,
        -0.9
       ],
       "label": {
        "position": "bottom",
        "formatter": "{d2|1859}\n{t|黎曼提出猜想}\n{s|把素数计数误差转化为}\n{s|Zeta 函数零点的位置问题}",
        "borderColor": "#8a5a2f"
       }
      },
      {
       "value": [
        3,
        0.9
       ],
       "label": {
        "position": "top",
        "formatter": "{d3|2000}\n{t|Clay 千禧年难题}\n{s|七大千禧年数学难题之一}\n{s|悬赏奖金 100 万美元}",
        "borderColor": "#8a5a2f"
       }
      },
      {
       "value": [
        4,
        -0.9
       ],
       "label": {
        "position": "bottom",
        "formatter": "{d4|2026 年 8 月}\n{t|Claude 刷新下限}\n{s|临界线上零点比例下限}\n{s|41.6% → 67.2%，且为简单零点}",
        "borderColor": "#3f7360"
       }
      },
      {
       "value": [
        5,
        0.9
       ],
       "label": {
        "position": "top",
        "formatter": "{d5|2026 年 9 月}\n{t|Lamzouri 新证明}\n{s|arXiv 上给出同一结果}\n{s|概念上更简洁的证明}",
        "borderColor": "#3f7360"
       }
      },
      {
       "value": [
        6,
        -0.9
       ],
       "label": {
        "position": "bottom",
        "formatter": "{d6|2026-11-20}\n{t|Alpöge 宣称证出}\n{s|与 Claude 找到完整证明}\n{s|14 个 Lean 包，可推广到 GRH}",
        "borderColor": "#b5322a"
       }
      },
      {
       "value": [
        7,
        0.9
       ],
       "label": {
        "position": "top",
        "formatter": "{d7|目前}\n{t|独立验证进行中}\n{s|陶哲轩：仍需验证与整理}\n{s|尚无人类可读的正式论文}",
        "borderColor": "#6b7385"
       }
      }
     ],
     "label": {
      "show": true,
      "distance": 0,
      "backgroundColor": "#fff",
      "borderWidth": 1.6,
      "borderRadius": 10,
      "padding": [
       10,
       12
      ],
      "rich": {
       "d1": {
        "width": 176,
        "align": "center",
        "color": "#8a5a2f",
        "fontSize": 16,
        "fontWeight": "bold",
        "lineHeight": 24
       },
       "d2": {
        "width": 176,
        "align": "center",
        "color": "#8a5a2f",
        "fontSize": 16,
        "fontWeight": "bold",
        "lineHeight": 24
       },
       "d3": {
        "width": 176,
        "align": "center",
        "color": "#8a5a2f",
        "fontSize": 16,
        "fontWeight": "bold",
        "lineHeight": 24
       },
       "d4": {
        "width": 176,
        "align": "center",
        "color": "#3f7360",
        "fontSize": 16,
        "fontWeight": "bold",
        "lineHeight": 24
       },
       "d5": {
        "width": 176,
        "align": "center",
        "color": "#3f7360",
        "fontSize": 16,
        "fontWeight": "bold",
        "lineHeight": 24
       },
       "d6": {
        "width": 176,
        "align": "center",
        "color": "#b5322a",
        "fontSize": 16,
        "fontWeight": "bold",
        "lineHeight": 24
       },
       "d7": {
        "width": 176,
        "align": "center",
        "color": "#6b7385",
        "fontSize": 16,
        "fontWeight": "bold",
        "lineHeight": 24
       },
       "t": {
        "width": 176,
        "align": "center",
        "color": "#2b3440",
        "fontSize": 15,
        "fontWeight": "bold",
        "lineHeight": 24
       },
       "s": {
        "width": 176,
        "align": "center",
        "color": "#4a5568",
        "fontSize": 13,
        "lineHeight": 21
       }
      }
     }
    },
    {
     "type": "scatter",
     "symbolSize": 1,
     "data": [
      {
       "name": "66 年",
       "value": [
        1.5,
        0
       ]
      },
      {
       "name": "141 年",
       "value": [
        2.5,
        0
       ]
      },
      {
       "name": "约 26 年",
       "value": [
        3.5,
        0
       ]
      },
      {
       "name": "约 1 个月",
       "value": [
        4.5,
        0
       ]
      },
      {
       "name": "两个多月",
       "value": [
        5.5,
        0
       ]
      },
      {
       "name": "进行中",
       "value": [
        6.5,
        0
       ]
      }
     ],
     "label": {
      "show": true,
      "formatter": "{b}",
      "position": "top",
      "distance": 10,
      "color": "#8a6a2a",
      "fontSize": 13,
      "fontWeight": "bold"
     }
    }
   ],
   "graphic": {
    "type": "text",
    "left": "center",
    "bottom": 12,
    "style": {
     "text": "来源：Anthropic 声明、arXiv、陶哲轩博客与克雷数学研究所（据本文整理）｜状态：宣称，尚未经数学界独立审查",
     "fill": "#6b7385",
     "fontSize": 12
    }
   }
  },
  "meta": {
   "title": "黎曼猜想时间线",
   "cat": "other",
   "keywords": [
    "timeline-riemann"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:黎曼猜想时间线。",
   "portraitNote": "竖版另画一稿(时间从上往下流 ✓):timeline-riemann.portrait.echart.json ✓",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].type",
    "series[0].data",
    "series[1].type",
    "series[1].data",
    "series[2].type",
    "series[2].data",
    "series[3].type",
    "series[3].data",
    "series[4].type",
    "series[4].data",
    "series[5].type",
    "series[5].data",
    "series[6].type",
    "series[6].data",
    "series[7].type",
    "series[7].data",
    "series[8].type",
    "series[8].data[0].value",
    "series[8].data[1].value",
    "series[8].data[2].value",
    "series[8].data[3].value",
    "series[8].data[4].value",
    "series[8].data[5].value",
    "series[8].data[6].value",
    "series[9].type",
    "series[9].data[0].value",
    "series[9].data[1].value",
    "series[9].data[2].value",
    "series[9].data[3].value",
    "series[9].data[4].value",
    "series[9].data[5].value",
    "series[9].data[6].value",
    "series[10].type",
    "series[10].data"
   ],
   "source": "x-cmd/gallery#19 (comment 7552071265)",
   "size": [
    1500,
    620
   ]
  }
 },
 "treemap-share": {
  "option": {
   "animation": false,
   "title": {
    "text": "流量构成",
    "subtext": "按业务线",
    "left": 16,
    "top": 12
   },
   "tooltip": {
    "formatter": "{b}: {c}"
   },
   "series": [
    {
     "name": "占比",
     "type": "treemap",
     "top": 56,
     "bottom": 32,
     "left": 16,
     "right": 16,
     "roam": false,
     "nodeClick": false,
     "breadcrumb": {
      "show": false
     },
     "label": {
      "show": true,
      "fontSize": 12
     },
     "upperLabel": {
      "show": false
     },
     "itemStyle": {
      "borderWidth": 2,
      "borderColor": "var(--d-card)"
     },
     "data": [
      {
       "name": "前端",
       "value": 40
      },
      {
       "name": "后端",
       "value": 35
      },
      {
       "name": "数据",
       "value": 25
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "矩形树图",
   "cat": "part",
   "keywords": [
    "树图",
    "矩形",
    "层级",
    "占比",
    "treemap",
    "hierarchy",
    "area"
   ],
   "desc": "矩形树图:面积即占比,支持一级分组。适合构成占比 + 分类归属。",
   "content": [
    "title.text",
    "title.subtext",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "graphic[0].style.text"
   ]
  }
 },
 "trend-line": {
  "option": {
   "animation": false,
   "title": {
    "text": "季度营收",
    "subtext": "单位:万元",
    "left": 16,
    "top": 12
   },
   "grid": {
    "left": 62,
    "right": 28,
    "top": 76,
    "bottom": 72
   },
   "legend": {
    "bottom": 28,
    "left": "center",
    "itemWidth": 14,
    "itemHeight": 9,
    "itemGap": 18
   },
   "tooltip": {
    "trigger": "axis"
   },
   "xAxis": {
    "type": "category",
    "boundaryGap": false,
    "data": [
     "Q1",
     "Q2",
     "Q3",
     "Q4"
    ]
   },
   "yAxis": {
    "type": "value",
    "name": "万元"
   },
   "series": [
    {
     "name": "营收",
     "type": "line",
     "smooth": true,
     "symbol": "circle",
     "symbolSize": 6,
     "data": [
      120,
      168,
      145,
      210
     ]
    },
    {
     "name": "成本",
     "type": "line",
     "smooth": true,
     "symbol": "circle",
     "symbolSize": 6,
     "data": [
      80,
      96,
      104,
      118
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 16,
     "bottom": 6,
     "style": {
      "text": "来源:示例数据",
      "fill": "var(--d-muted)",
      "fontSize": 11
     }
    }
   ]
  },
  "meta": {
   "title": "趋势折线",
   "cat": "trend",
   "keywords": [
    "折线",
    "趋势",
    "时间序列",
    "走势",
    "折线图",
    "line",
    "trend",
    "timeseries"
   ],
   "desc": "多序列折线趋势图:类目横轴 + 数值纵轴 + 图例 + 脚注来源。适合营收走势、KPI 变化、多方对比。",
   "content": [
    "title.text",
    "title.subtext",
    "xAxis.data",
    "yAxis.name",
    "series[0].name",
    "series[0].type",
    "series[0].data",
    "series[1].name",
    "series[1].type",
    "series[1].data",
    "graphic[0].style.text"
   ],
   "styles": [
    "compact",
    "labels"
   ]
  }
 }
};

/** 样式层:链 id("trend-line.compact")→ 路径→值 ✓ 叠在基础模板上 ✓ */
export const ECHART_TEMPLATE_STYLES = {
 "bar-compare.labels": {
  "series[0].label.show": true,
  "series[0].label.position": "top",
  "series[1].label.show": true,
  "series[1].label.position": "top"
 },
 "trend-line.compact": {
  "legend.show": false,
  "grid.top": 62,
  "grid.bottom": 40,
  "graphic": []
 },
 "trend-line.labels": {
  "series[0].label.show": true,
  "series[0].label.position": "top",
  "series[1].label.show": true,
  "series[1].label.position": "bottom"
 }
};

/**
 * 竖版那一稿 —— <name>.portrait.echart.json ✓
 * (手机版的排版要**重新设计** ✓ —— 缩放解决不了 ✓)
 * 每份带自己的 `$tpl` ⇒ 竖版稿认哪些路径,那份稿自己说了算 ✓
 */
export const ECHART_TEMPLATE_PORTRAITS = {
 "diagram-price-attribution": {
  "option": {
   "backgroundColor": "#0C0F14",
   "animation": false,
   "graphic": [
    {
     "type": "rect",
     "shape": {
      "x": 0,
      "y": 0,
      "width": 900,
      "height": 1020
     },
     "style": {
      "fill": {
       "type": "linear",
       "x": 0,
       "y": 0,
       "x2": 0,
       "y2": 1,
       "colorStops": [
        {
         "offset": 0,
         "color": "#151A23"
        },
        {
         "offset": 1,
         "color": "#0C0F14"
        }
       ]
      }
     },
     "silent": true,
     "z": 0
    },
    {
     "type": "text",
     "left": 40,
     "top": 28.8,
     "style": {
      "text": "每百万付费 Token 综合均价的下降归因",
      "fill": "#E9EDF4",
      "fontSize": 30,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 39,
      "fontWeight": 600
     },
     "silent": true,
     "z": 60
    },
    {
     "type": "line",
     "shape": {
      "x1": 40,
      "y1": 82,
      "x2": 860,
      "y2": 82
     },
     "style": {
      "stroke": "#262E3A",
      "lineWidth": 1
     },
     "silent": true,
     "z": 2
    },
    {
     "type": "rect",
     "shape": {
      "x": 28,
      "y": 100,
      "width": 844,
      "height": 852,
      "r": 12
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1,
      "stroke": "#262E3A",
      "lineWidth": 1
     },
     "silent": true,
     "z": 1
    },
    {
     "type": "rect",
     "shape": {
      "x": 40,
      "y": 128,
      "width": 820,
      "height": 72,
      "r": 8
     },
     "style": {
      "fill": "#1E2530",
      "opacity": 1,
      "stroke": "#262E3A",
      "lineWidth": 1
     },
     "silent": true,
     "z": 1
    },
    {
     "type": "rect",
     "shape": {
      "x": 58,
      "y": 139,
      "width": 9,
      "height": 50,
      "r": 4
     },
     "style": {
      "fill": "#C9804F",
      "opacity": 1
     },
     "silent": true,
     "z": 5
    },
    {
     "type": "text",
     "left": 86,
     "top": 143.52,
     "style": {
      "text": "$0.88",
      "fill": "#C9804F",
      "fontSize": 32,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 42,
      "fontWeight": 700
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "text",
     "left": 186.64,
     "top": 151.84,
     "style": {
      "text": "1 月均价",
      "fill": "#8E99A8",
      "fontSize": 19,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 25
     },
     "silent": true,
     "z": 6
    },
    {
     "type": "text",
     "left": 58,
     "top": 256.56,
     "style": {
      "text": "缓存命中",
      "fill": "#E9EDF4",
      "fontSize": 21,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 27,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "rect",
     "shape": {
      "x": 300,
      "y": 252,
      "width": 440,
      "height": 36,
      "r": 4
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "silent": true,
     "z": 5
    },
    {
     "type": "text",
     "left": 756,
     "top": 254.64,
     "style": {
      "text": "−33%",
      "fill": "#E9EDF4",
      "fontSize": 24,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 31,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "text",
     "left": 58,
     "top": 366.56,
     "style": {
      "text": "开放权重",
      "fill": "#E9EDF4",
      "fontSize": 21,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 27,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "rect",
     "shape": {
      "x": 300,
      "y": 362,
      "width": 373,
      "height": 36,
      "r": 4
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "silent": true,
     "z": 5
    },
    {
     "type": "text",
     "left": 689,
     "top": 364.64,
     "style": {
      "text": "−28%",
      "fill": "#E9EDF4",
      "fontSize": 24,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 31,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "text",
     "left": 58,
     "top": 476.56,
     "style": {
      "text": "输入密集",
      "fill": "#E9EDF4",
      "fontSize": 21,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 27,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "rect",
     "shape": {
      "x": 300,
      "y": 472,
      "width": 213,
      "height": 36,
      "r": 4
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "silent": true,
     "z": 5
    },
    {
     "type": "text",
     "left": 529,
     "top": 474.64,
     "style": {
      "text": "−16%",
      "fill": "#E9EDF4",
      "fontSize": 24,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 31,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "text",
     "left": 58,
     "top": 586.56,
     "style": {
      "text": "新模型降价",
      "fill": "#E9EDF4",
      "fontSize": 21,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 27,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "rect",
     "shape": {
      "x": 300,
      "y": 582,
      "width": 40,
      "height": 36,
      "r": 4
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "silent": true,
     "z": 5
    },
    {
     "type": "text",
     "left": 356,
     "top": 584.64,
     "style": {
      "text": "−3%",
      "fill": "#E9EDF4",
      "fontSize": 24,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 31,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "text",
     "left": 58,
     "top": 696.56,
     "style": {
      "text": "其他结构项",
      "fill": "#E9EDF4",
      "fontSize": 21,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 27,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "rect",
     "shape": {
      "x": 300,
      "y": 692,
      "width": 267,
      "height": 36,
      "r": 4
     },
     "style": {
      "fill": "#59636F",
      "opacity": 1
     },
     "silent": true,
     "z": 5
    },
    {
     "type": "text",
     "left": 583,
     "top": 694.64,
     "style": {
      "text": "−20%",
      "fill": "#E9EDF4",
      "fontSize": 24,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 31,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "rect",
     "shape": {
      "x": 40,
      "y": 766,
      "width": 820,
      "height": 72,
      "r": 8
     },
     "style": {
      "fill": "#1E2530",
      "opacity": 1,
      "stroke": "#262E3A",
      "lineWidth": 1
     },
     "silent": true,
     "z": 1
    },
    {
     "type": "rect",
     "shape": {
      "x": 58,
      "y": 777,
      "width": 9,
      "height": 50,
      "r": 4
     },
     "style": {
      "fill": "#7CB5A8",
      "opacity": 1
     },
     "silent": true,
     "z": 5
    },
    {
     "type": "text",
     "left": 86,
     "top": 781.52,
     "style": {
      "text": "$0.14",
      "fill": "#7CB5A8",
      "fontSize": 32,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 42,
      "fontWeight": 700
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "text",
     "left": 186.64,
     "top": 789.84,
     "style": {
      "text": "11 月均价",
      "fill": "#8E99A8",
      "fontSize": 19,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 25
     },
     "silent": true,
     "z": 6
    },
    {
     "type": "rect",
     "shape": {
      "x": 40,
      "y": 852,
      "width": 820,
      "height": 84,
      "r": 10
     },
     "style": {
      "fill": "#16212A",
      "opacity": 1,
      "stroke": "#9FCDC1",
      "lineWidth": 1.5
     },
     "silent": true,
     "z": 4
    },
    {
     "type": "text",
     "left": 421.5,
     "top": 862.84,
     "style": {
      "text": "总降幅",
      "fill": "#8E99A8",
      "fontSize": 19,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 25,
      "fontWeight": 600
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "text",
     "left": 410.4,
     "top": 880.96,
     "style": {
      "text": "−84%",
      "fill": "#9FCDC1",
      "fontSize": 36,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 47,
      "fontWeight": 700
     },
     "silent": true,
     "z": 8
    },
    {
     "type": "text",
     "left": 40,
     "top": 974.76,
     "style": {
      "text": "每百万付费 Token 综合均价，2026 年 1 月初至 11 月下旬",
      "fill": "#8E99A8",
      "fontSize": 16,
      "fontFamily": "Inter, 'Noto Sans SC', 'PingFang SC', sans-serif",
      "lineHeight": 21
     },
     "silent": true,
     "z": 8
    }
   ]
  },
  "meta": {
   "title": "",
   "cat": "other",
   "keywords": [
    "diagram-price-attribution"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:。",
   "content": [
    "graphic[1].style.text",
    "graphic[6].style.text",
    "graphic[7].style.text",
    "graphic[8].style.text",
    "graphic[10].style.text",
    "graphic[11].style.text",
    "graphic[13].style.text",
    "graphic[14].style.text",
    "graphic[16].style.text",
    "graphic[17].style.text",
    "graphic[19].style.text",
    "graphic[20].style.text",
    "graphic[22].style.text",
    "graphic[25].style.text",
    "graphic[26].style.text",
    "graphic[28].style.text",
    "graphic[29].style.text",
    "graphic[30].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552010585)",
   "portrait": "hand",
   "portraitNote": "竖版重画:一行一个因子的横向条(PC 版的竖向瀑布在手机上不好读 ✓)"
  }
 },
 "scatter-ai-decomposition.l": {
  "option": {
   "backgroundColor": "#282A36",
   "animation": false,
   "grid": {
    "left": 0,
    "right": 0,
    "top": 0,
    "bottom": 0
   },
   "xAxis": {
    "type": "value",
    "min": 0,
    "max": 100,
    "show": false
   },
   "yAxis": {
    "type": "value",
    "min": 0,
    "max": 100,
    "show": false
   },
   "series": [
    {
     "type": "scatter",
     "symbolSize": 28,
     "z": 10,
     "data": [
      {
       "value": [
        7.11,
        37.45
       ],
       "symbol": "path://M18.8 2.1c-.8-2.8-4.8-2.8-5.6 0l-.2 .7a2.9 2.9 0 0 1-4.2 1.7l-.6-.3c-2.6-1.4-5.4 1.4-4 4l.3 .6c.9 1.6 0 3.7-1.7 4.2l-.7 .2c-2.8 .8-2.8 4.8 0 5.6l.7 .2a2.9 2.9 0 0 1 1.7 4.2l-.3 .6c-1.4 2.6 1.4 5.4 4 4l.6-.3a2.9 2.9 0 0 1 4.2 1.7l.2 .7c.8 2.8 4.8 2.8 5.6 0l.2-.7a2.9 2.9 0 0 1 4.2-1.7l.6 .3c2.6 1.4 5.4-1.4 4-4l-.3-.6a2.9 2.9 0 0 1 1.7-4.2l.7-.2c2.8-.8 2.8-4.8 0-5.6l-.7-.2a2.9 2.9 0 0 1-1.7-4.2l.3-.6c1.4-2.6-1.4-5.4-4-4l-.6 .3a2.9 2.9 0 0 1-4.2-1.7zM16 21.9a5.9 5.9 0 1 1 0-11.7 5.9 5.9 0 0 1 0 11.7z",
       "symbolSize": 30,
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        6.67,
        33.73
       ],
       "symbol": "path://M21 3.3a1 1 0 1 0-1.9-.6l-8 26a1 1 0 0 0 1.9 .6zM9.7 8.3a1 1 0 0 1 0 1.4L3.4 16l6.3 6.3a1 1 0 0 1-1.4 1.4l-7-7a1 1 0 0 1 0-1.4l7-7a1 1 0 0 1 1.4 0m12.6 0a1 1 0 0 0 0 1.4L28.6 16l-6.3 6.3a1 1 0 0 0 1.4 1.4l7-7a1 1 0 0 0 0-1.4l-7-7a1 1 0 0 0-1.4 0",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        6.67,
        30.39
       ],
       "symbol": "path://M5 16a11 11 0 0 1 16.5-9.5 1 1 0 0 0 1-1.7A13 13 0 1 0 29 16a1 1 0 0 0-2 0 11 11 0 1 1-22 0M30.7 6.7a1 1 0 0 0-1.4-1.4L16 18.6 10.7 13.3a1 1 0 1 0-1.4 1.4l6 6a1 1 0 0 0 1.4 0z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        38.22,
        37.45
       ],
       "symbol": "path://M16 3.6C14 1.9 11.2 1.6 8.6 1.9c-3 .3-6.1 1.3-8 2.2A1 1 0 0 0 0 5v22a1 1 0 0 0 1.4 .9c1.8-.8 4.6-1.8 7.4-2 2.8-.3 5.2 .2 6.4 1.8a1 1 0 0 0 1.6 0c1.3-1.6 3.6-2 6.4-1.8 2.8 .3 5.6 1.2 7.4 2A1 1 0 0 0 32 27v-22a1 1 0 0 0-.6-.9c-1.9-.9-5-1.9-8-2.2C20.8 1.6 18 1.9 16 3.6",
       "symbolSize": 30,
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        37.78,
        33.73
       ],
       "symbol": "path://M2 5.7c1.8-.7 4.3-1.5 6.8-1.8 2.7-.3 4.9 .1 6.2 1.5v19.5c-1.9-1.1-4.2-1.2-6.4-1-2.4 .2-4.7 .9-6.6 1.6zm15-.3c1.3-1.4 3.6-1.8 6.2-1.5 2.5 .2 5 1 6.8 1.8v19.8c-1.8-.7-4.2-1.4-6.6-1.6-2.2-.2-4.6-.1-6.4 1zM16 3.6C14 1.9 11.2 1.6 8.6 1.9c-3 .3-6.1 1.3-8 2.2A1 1 0 0 0 0 5v22a1 1 0 0 0 1.4 .9c1.8-.8 4.6-1.8 7.4-2 2.8-.3 5.2 .2 6.4 1.8a1 1 0 0 0 1.6 0c1.3-1.6 3.6-2 6.4-1.8 2.8 .3 5.6 1.2 7.4 2A1 1 0 0 0 32 27v-22a1 1 0 0 0-.6-.9c-1.9-.9-5-1.9-8-2.2C20.8 1.6 18 1.9 16 3.6",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        37.78,
        30.39
       ],
       "symbol": "path://M15.9 4A.3 .3 0 0 1 16 4a.3 .3 0 0 1 .1 0 .3 .3 0 0 1 .1 .1l13.7 23.3c.1 .1 .1 .2 0 .4a.4 .4 0 0 1-.1 .1 .2 .2 0 0 1-.1 0H2.3a.2 .2 0 0 1-.1-0 .4 .4 0 0 1-.1-.1 .4 .4 0 0 1 0-.4L15.8 4.1a.3 .3 0 0 1 .1-.1m2.1-.9a2.3 2.3 0 0 0-3.9 0L.3 26.5c-.9 1.6 .2 3.5 2 3.5h27.4c1.8 0 2.9-2 2-3.5zM14 24a2 2 0 1 1 4 0 2 2 0 0 1-4 0M14.2 12a1.8 1.8 0 1 1 3.6 0l-.7 7a1.1 1.1 0 0 1-2.2 0z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        69.33,
        37.45
       ],
       "symbol": "path://M12 7A3 3 0 0 1 15 4h2A3 3 0 0 1 20 7v2A3 3 0 0 1 17 12v2H28a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0v-2A1 1 0 0 1 4 14h11V12A3 3 0 0 1 12 9zm-12 16A3 3 0 0 1 3 20h2A3 3 0 0 1 8 23v2A3 3 0 0 1 5 28h-2A3 3 0 0 1 0 25zm12 0A3 3 0 0 1 15 20h2a3 3 0 0 1 3 3v2A3 3 0 0 1 17 28h-2A3 3 0 0 1 12 25zm12 0a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3z",
       "symbolSize": 30,
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        68.89,
        33.73
       ],
       "symbol": "path://M12 7A3 3 0 0 1 15 4h2A3 3 0 0 1 20 7v2A3 3 0 0 1 17 12v2H28a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0v-2A1 1 0 0 1 4 14h11V12A3 3 0 0 1 12 9zM17 10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1zM0 23A3 3 0 0 1 3 20h2A3 3 0 0 1 8 23v2A3 3 0 0 1 5 28h-2A3 3 0 0 1 0 25zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm9 1A3 3 0 0 1 15 20h2a3 3 0 0 1 3 3v2A3 3 0 0 1 17 28h-2A3 3 0 0 1 12 25zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm9 1a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        68.89,
        30.39
       ],
       "symbol": "path://M10 4V0H0v10h4v12H0v10h10v-4h12v4h10v-10h-4V10h4V0h-10v4zm12 2v4h4v12h-4v4H10v-4H6V10h4V6zm2-4h6v6h-6zm6 22v6h-6v-6zM8 30H2v-6h6zM2 8V2h6v6z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        69.33,
        65.1
       ],
       "symbol": "path://M10.1 1.1C12.3 .5 14.6 0 16 0s3.7 .5 5.9 1.1c2.2 .6 4.5 1.3 5.8 1.7a3.1 3.1 0 0 1 2.1 2.5c1.2 9-1.6 15.6-4.9 20a23.6 23.6 0 0 1-5 4.9 14 14 0 0 1-2.1 1.2c-.6 .3-1.2 .5-1.7 .5s-1.1-.2-1.7-.5a14 14 0 0 1-2.1-1.2 23.6 23.6 0 0 1-5-4.9C3.9 21 1.1 14.3 2.3 5.4A3.1 3.1 0 0 1 4.4 2.9 126 126 0 0 1 10.1 1.1",
       "symbolSize": 30,
       "itemStyle": {
        "color": "#FF5555"
       }
      },
      {
       "value": [
        68.89,
        61.37
       ],
       "symbol": "path://M32 16s-6-11-16-11S0 16 0 16s6 11 16 11S32 16 32 16M2.3 16a26 26 0 0 1 3.3-4.1C8.2 9.3 11.8 7 16 7s7.8 2.3 10.3 4.9A26 26 0 0 1 29.7 16q-.2 .3-.4 .6c-.7 1-1.7 2.2-2.9 3.5C23.8 22.7 20.2 25 16 25s-7.8-2.3-10.3-4.9A26 26 0 0 1 2.3 16zM16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10M9 16a7 7 0 1 1 14 0 7 7 0 0 1-14 0",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#FF5555"
       }
      },
      {
       "value": [
        68.89,
        58.04
       ],
       "symbol": "path://M14 2.8V8H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10v12h4v-12h7.1a2 2 0 0 0 1.5-.7l3.9-4.6a1 1 0 0 0 0-1.3L26.6 8.7a2 2 0 0 0-1.5-.7H18V2.8a2 2 0 0 0-4 0M25.1 10l3.3 4-3.3 4H4V10z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#FF5555"
       }
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 30,
     "top": 35,
     "style": {
      "text": "AI 拆解职业的思路",
      "fill": "#F8F8F2",
      "fontSize": 34,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 32,
     "top": 84.5,
     "style": {
      "text": "下面以程序员为例",
      "fill": "#A9ADC7",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 20,
      "y": 604,
      "width": 232,
      "height": 216,
      "r": 16
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 20,
      "y": 604,
      "width": 6,
      "height": 216,
      "r": 3
     },
     "style": {
      "fill": "#50FA7B",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 112,
      "cy": 638,
      "r": 15
     },
     "style": {
      "fill": "#50FA7B"
     }
    },
    {
     "type": "text",
     "left": 107.6,
     "top": 630,
     "style": {
      "text": "1",
      "fill": "#282A36",
      "fontSize": 16,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 138,
     "top": 628.5,
     "style": {
      "text": "可标准化",
      "fill": "#50FA7B",
      "fontSize": 19,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 86,
     "top": 668,
     "style": {
      "text": "写常规业务代码",
      "fill": "#F8F8F2",
      "fontSize": 16,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 86,
     "top": 702,
     "style": {
      "text": "写单元测试",
      "fill": "#F8F8F2",
      "fontSize": 16,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 86,
      "y": 786,
      "width": 116,
      "height": 26,
      "r": 13
     },
     "style": {
      "fill": "#50FA7B",
      "opacity": 0.16
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 104.45,
     "top": 792,
     "style": {
      "text": "AI 直接接手",
      "fill": "#50FA7B",
      "fontSize": 14,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 300,
      "y": 604,
      "width": 232,
      "height": 216,
      "r": 16
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 300,
      "y": 604,
      "width": 6,
      "height": 216,
      "r": 3
     },
     "style": {
      "fill": "#8BE9FD",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 392,
      "cy": 638,
      "r": 15
     },
     "style": {
      "fill": "#8BE9FD"
     }
    },
    {
     "type": "text",
     "left": 387.6,
     "top": 630,
     "style": {
      "text": "2",
      "fill": "#282A36",
      "fontSize": 16,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 418,
     "top": 630.5,
     "style": {
      "text": "信息处理与知识检索",
      "fill": "#8BE9FD",
      "fontSize": 15,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 366,
     "top": 668,
     "style": {
      "text": "查文档",
      "fill": "#F8F8F2",
      "fontSize": 16,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 366,
     "top": 702,
     "style": {
      "text": "排查常见报错",
      "fill": "#F8F8F2",
      "fontSize": 16,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 366,
      "y": 786,
      "width": 158,
      "height": 26,
      "r": 13
     },
     "style": {
      "fill": "#8BE9FD",
      "opacity": 0.16
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 384.45,
     "top": 792,
     "style": {
      "text": "AI 提效，人做取舍",
      "fill": "#8BE9FD",
      "fontSize": 14,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 580,
      "y": 604,
      "width": 232,
      "height": 216,
      "r": 16
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 580,
      "y": 604,
      "width": 6,
      "height": 216,
      "r": 3
     },
     "style": {
      "fill": "#BD93F9",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 672,
      "cy": 638,
      "r": 15
     },
     "style": {
      "fill": "#BD93F9"
     }
    },
    {
     "type": "text",
     "left": 667.6,
     "top": 630,
     "style": {
      "text": "3",
      "fill": "#282A36",
      "fontSize": 16,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 698,
     "top": 628.5,
     "style": {
      "text": "深入理解业务",
      "fill": "#BD93F9",
      "fontSize": 19,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 646,
     "top": 668,
     "style": {
      "text": "拆解模糊需求",
      "fill": "#F8F8F2",
      "fontSize": 16,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 646,
     "top": 702,
     "style": {
      "text": "设计系统边界",
      "fill": "#F8F8F2",
      "fontSize": 16,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 646,
      "y": 786,
      "width": 158,
      "height": 26,
      "r": 13
     },
     "style": {
      "fill": "#BD93F9",
      "opacity": 0.16
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 664.45,
     "top": 792,
     "style": {
      "text": "人主导，AI 当副驾",
      "fill": "#BD93F9",
      "fontSize": 14,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 580,
      "y": 322,
      "width": 232,
      "height": 216,
      "r": 16
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 580,
      "y": 322,
      "width": 6,
      "height": 216,
      "r": 3
     },
     "style": {
      "fill": "#FF5555",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 672,
      "cy": 356,
      "r": 15
     },
     "style": {
      "fill": "#FF5555"
     }
    },
    {
     "type": "text",
     "left": 667.6,
     "top": 348,
     "style": {
      "text": "4",
      "fill": "#282A36",
      "fontSize": 16,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 698,
     "top": 348.5,
     "style": {
      "text": "人承担判断与责任",
      "fill": "#FF5555",
      "fontSize": 15,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 646,
     "top": 386,
     "style": {
      "text": "审查代码风险",
      "fill": "#F8F8F2",
      "fontSize": 16,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 646,
     "top": 420,
     "style": {
      "text": "生产环境决策",
      "fill": "#F8F8F2",
      "fontSize": 16,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 646,
      "y": 504,
      "width": 116,
      "height": 26,
      "r": 13
     },
     "style": {
      "fill": "#FF5555",
      "opacity": 0.16
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 655,
     "top": 510,
     "style": {
      "text": "短期内难以外包",
      "fill": "#FF5555",
      "fontSize": 14,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 696,
      "y1": 576,
      "x2": 696,
      "y2": 559
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 689,
      "y1": 563.2,
      "x2": 696,
      "y2": 552
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 703,
      "y1": 563.2,
      "x2": 696,
      "y2": 552
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 248,
      "y1": 638,
      "x2": 267,
      "y2": 638
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 267,
      "y1": 626.8,
      "x2": 271.2,
      "y2": 638
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 267,
      "y1": 649.2,
      "x2": 271.2,
      "y2": 638
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "text",
     "left": 20,
     "top": 861.5,
     "style": {
      "text": "AI 接手 · 标准化执行，工时快速下降",
      "fill": "#8BE9FD",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 20,
      "y1": 896,
      "x2": 490,
      "y2": 896
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 474,
      "y1": 896,
      "x2": 497,
      "y2": 896
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 497,
      "y1": 884.8,
      "x2": 501.2,
      "y2": 896
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 497,
      "y1": 907.2,
      "x2": 501.2,
      "y2": 896
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 337.5,
     "style": {
      "text": "人",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 357.5,
     "style": {
      "text": "来",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 377.5,
     "style": {
      "text": "做",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 397.5,
     "style": {
      "text": "主",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 829.325,
     "top": 417.5,
     "style": {
      "text": "·",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 437.5,
     "style": {
      "text": "判",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 457.5,
     "style": {
      "text": "断",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 477.5,
     "style": {
      "text": "与",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 497.5,
     "style": {
      "text": "责",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 517.5,
     "style": {
      "text": "任",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 829.325,
     "top": 537.5,
     "style": {
      "text": ",",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 557.5,
     "style": {
      "text": "价",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 577.5,
     "style": {
      "text": "值",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 597.5,
     "style": {
      "text": "上",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 825.5,
     "top": 617.5,
     "style": {
      "text": "升",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 849,
      "y1": 646,
      "x2": 849,
      "y2": 362
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 849,
      "y1": 378,
      "x2": 849,
      "y2": 369
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 842,
      "y1": 373.2,
      "x2": 849,
      "y2": 362
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 856,
      "y1": 373.2,
      "x2": 849,
      "y2": 362
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    }
   ]
  },
  "meta": {
   "title": "",
   "cat": "relation",
   "keywords": [
    "AI",
    "拆解",
    "象限",
    "decomposition"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:。",
   "content": [
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[7].style.text",
    "graphic[8].style.text",
    "graphic[10].style.text",
    "graphic[14].style.text",
    "graphic[15].style.text",
    "graphic[16].style.text",
    "graphic[17].style.text",
    "graphic[19].style.text",
    "graphic[23].style.text",
    "graphic[24].style.text",
    "graphic[25].style.text",
    "graphic[26].style.text",
    "graphic[28].style.text",
    "graphic[32].style.text",
    "graphic[33].style.text",
    "graphic[34].style.text",
    "graphic[35].style.text",
    "graphic[37].style.text",
    "graphic[44].style.text",
    "graphic[49].style.text",
    "graphic[50].style.text",
    "graphic[51].style.text",
    "graphic[52].style.text",
    "graphic[53].style.text",
    "graphic[54].style.text",
    "graphic[55].style.text",
    "graphic[56].style.text",
    "graphic[57].style.text",
    "graphic[58].style.text",
    "graphic[59].style.text",
    "graphic[60].style.text",
    "graphic[61].style.text",
    "graphic[62].style.text",
    "graphic[63].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7551970364)",
   "size": [
    1200,
    560
   ],
   "portrait": "hand",
   "portraitNote": "竖版变体 B(倒 L 形 ✓):1 2 3 在底、4 在 3 的上面;AI 那条箭头跨 1 2 的底下、人那条在 3 4 的右侧从下指上 ✓"
  }
 },
 "scatter-ai-decomposition": {
  "option": {
   "backgroundColor": "#282A36",
   "animation": false,
   "grid": {
    "left": 0,
    "right": 0,
    "top": 0,
    "bottom": 0
   },
   "xAxis": {
    "type": "value",
    "min": 0,
    "max": 100,
    "show": false
   },
   "yAxis": {
    "type": "value",
    "min": 0,
    "max": 100,
    "show": false
   },
   "series": [
    {
     "type": "scatter",
     "symbolSize": 28,
     "z": 10,
     "data": [
      {
       "value": [
        34.67,
        84.9
       ],
       "symbol": "path://M18.8 2.1c-.8-2.8-4.8-2.8-5.6 0l-.2 .7a2.9 2.9 0 0 1-4.2 1.7l-.6-.3c-2.6-1.4-5.4 1.4-4 4l.3 .6c.9 1.6 0 3.7-1.7 4.2l-.7 .2c-2.8 .8-2.8 4.8 0 5.6l.7 .2a2.9 2.9 0 0 1 1.7 4.2l-.3 .6c-1.4 2.6 1.4 5.4 4 4l.6-.3a2.9 2.9 0 0 1 4.2 1.7l.2 .7c.8 2.8 4.8 2.8 5.6 0l.2-.7a2.9 2.9 0 0 1 4.2-1.7l.6 .3c2.6 1.4 5.4-1.4 4-4l-.3-.6a2.9 2.9 0 0 1 1.7-4.2l.7-.2c2.8-.8 2.8-4.8 0-5.6l-.7-.2a2.9 2.9 0 0 1-1.7-4.2l.3-.6c1.4-2.6-1.4-5.4-4-4l-.6 .3a2.9 2.9 0 0 1-4.2-1.7zM16 21.9a5.9 5.9 0 1 1 0-11.7 5.9 5.9 0 0 1 0 11.7z",
       "symbolSize": 30,
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        34.22,
        81.18
       ],
       "symbol": "path://M21 3.3a1 1 0 1 0-1.9-.6l-8 26a1 1 0 0 0 1.9 .6zM9.7 8.3a1 1 0 0 1 0 1.4L3.4 16l6.3 6.3a1 1 0 0 1-1.4 1.4l-7-7a1 1 0 0 1 0-1.4l7-7a1 1 0 0 1 1.4 0m12.6 0a1 1 0 0 0 0 1.4L28.6 16l-6.3 6.3a1 1 0 0 0 1.4 1.4l7-7a1 1 0 0 0 0-1.4l-7-7a1 1 0 0 0-1.4 0",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        34.22,
        77.84
       ],
       "symbol": "path://M5 16a11 11 0 0 1 16.5-9.5 1 1 0 0 0 1-1.7A13 13 0 1 0 29 16a1 1 0 0 0-2 0 11 11 0 1 1-22 0M30.7 6.7a1 1 0 0 0-1.4-1.4L16 18.6 10.7 13.3a1 1 0 1 0-1.4 1.4l6 6a1 1 0 0 0 1.4 0z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#50FA7B"
       }
      },
      {
       "value": [
        34.67,
        67.75
       ],
       "symbol": "path://M16 3.6C14 1.9 11.2 1.6 8.6 1.9c-3 .3-6.1 1.3-8 2.2A1 1 0 0 0 0 5v22a1 1 0 0 0 1.4 .9c1.8-.8 4.6-1.8 7.4-2 2.8-.3 5.2 .2 6.4 1.8a1 1 0 0 0 1.6 0c1.3-1.6 3.6-2 6.4-1.8 2.8 .3 5.6 1.2 7.4 2A1 1 0 0 0 32 27v-22a1 1 0 0 0-.6-.9c-1.9-.9-5-1.9-8-2.2C20.8 1.6 18 1.9 16 3.6",
       "symbolSize": 30,
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        34.22,
        64.02
       ],
       "symbol": "path://M2 5.7c1.8-.7 4.3-1.5 6.8-1.8 2.7-.3 4.9 .1 6.2 1.5v19.5c-1.9-1.1-4.2-1.2-6.4-1-2.4 .2-4.7 .9-6.6 1.6zm15-.3c1.3-1.4 3.6-1.8 6.2-1.5 2.5 .2 5 1 6.8 1.8v19.8c-1.8-.7-4.2-1.4-6.6-1.6-2.2-.2-4.6-.1-6.4 1zM16 3.6C14 1.9 11.2 1.6 8.6 1.9c-3 .3-6.1 1.3-8 2.2A1 1 0 0 0 0 5v22a1 1 0 0 0 1.4 .9c1.8-.8 4.6-1.8 7.4-2 2.8-.3 5.2 .2 6.4 1.8a1 1 0 0 0 1.6 0c1.3-1.6 3.6-2 6.4-1.8 2.8 .3 5.6 1.2 7.4 2A1 1 0 0 0 32 27v-22a1 1 0 0 0-.6-.9c-1.9-.9-5-1.9-8-2.2C20.8 1.6 18 1.9 16 3.6",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        34.22,
        60.69
       ],
       "symbol": "path://M15.9 4A.3 .3 0 0 1 16 4a.3 .3 0 0 1 .1 0 .3 .3 0 0 1 .1 .1l13.7 23.3c.1 .1 .1 .2 0 .4a.4 .4 0 0 1-.1 .1 .2 .2 0 0 1-.1 0H2.3a.2 .2 0 0 1-.1-0 .4 .4 0 0 1-.1-.1 .4 .4 0 0 1 0-.4L15.8 4.1a.3 .3 0 0 1 .1-.1m2.1-.9a2.3 2.3 0 0 0-3.9 0L.3 26.5c-.9 1.6 .2 3.5 2 3.5h27.4c1.8 0 2.9-2 2-3.5zM14 24a2 2 0 1 1 4 0 2 2 0 0 1-4 0M14.2 12a1.8 1.8 0 1 1 3.6 0l-.7 7a1.1 1.1 0 0 1-2.2 0z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#8BE9FD"
       }
      },
      {
       "value": [
        34.67,
        45.2
       ],
       "symbol": "path://M12 7A3 3 0 0 1 15 4h2A3 3 0 0 1 20 7v2A3 3 0 0 1 17 12v2H28a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0v-2A1 1 0 0 1 4 14h11V12A3 3 0 0 1 12 9zm-12 16A3 3 0 0 1 3 20h2A3 3 0 0 1 8 23v2A3 3 0 0 1 5 28h-2A3 3 0 0 1 0 25zm12 0A3 3 0 0 1 15 20h2a3 3 0 0 1 3 3v2A3 3 0 0 1 17 28h-2A3 3 0 0 1 12 25zm12 0a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3z",
       "symbolSize": 30,
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        34.22,
        41.47
       ],
       "symbol": "path://M12 7A3 3 0 0 1 15 4h2A3 3 0 0 1 20 7v2A3 3 0 0 1 17 12v2H28a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0V16h-10v1a1 1 0 0 1-2 0v-2A1 1 0 0 1 4 14h11V12A3 3 0 0 1 12 9zM17 10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1zM0 23A3 3 0 0 1 3 20h2A3 3 0 0 1 8 23v2A3 3 0 0 1 5 28h-2A3 3 0 0 1 0 25zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm9 1A3 3 0 0 1 15 20h2a3 3 0 0 1 3 3v2A3 3 0 0 1 17 28h-2A3 3 0 0 1 12 25zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm9 1a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3zm3-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        34.22,
        38.14
       ],
       "symbol": "path://M10 4V0H0v10h4v12H0v10h10v-4h12v4h10v-10h-4V10h4V0h-10v4zm12 2v4h4v12h-4v4H10v-4H6V10h4V6zm2-4h6v6h-6zm6 22v6h-6v-6zM8 30H2v-6h6zM2 8V2h6v6z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#BD93F9"
       }
      },
      {
       "value": [
        34.67,
        28.04
       ],
       "symbol": "path://M10.1 1.1C12.3 .5 14.6 0 16 0s3.7 .5 5.9 1.1c2.2 .6 4.5 1.3 5.8 1.7a3.1 3.1 0 0 1 2.1 2.5c1.2 9-1.6 15.6-4.9 20a23.6 23.6 0 0 1-5 4.9 14 14 0 0 1-2.1 1.2c-.6 .3-1.2 .5-1.7 .5s-1.1-.2-1.7-.5a14 14 0 0 1-2.1-1.2 23.6 23.6 0 0 1-5-4.9C3.9 21 1.1 14.3 2.3 5.4A3.1 3.1 0 0 1 4.4 2.9 126 126 0 0 1 10.1 1.1",
       "symbolSize": 30,
       "itemStyle": {
        "color": "#FF5555"
       }
      },
      {
       "value": [
        34.22,
        24.31
       ],
       "symbol": "path://M32 16s-6-11-16-11S0 16 0 16s6 11 16 11S32 16 32 16M2.3 16a26 26 0 0 1 3.3-4.1C8.2 9.3 11.8 7 16 7s7.8 2.3 10.3 4.9A26 26 0 0 1 29.7 16q-.2 .3-.4 .6c-.7 1-1.7 2.2-2.9 3.5C23.8 22.7 20.2 25 16 25s-7.8-2.3-10.3-4.9A26 26 0 0 1 2.3 16zM16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10M9 16a7 7 0 1 1 14 0 7 7 0 0 1-14 0",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#FF5555"
       }
      },
      {
       "value": [
        34.22,
        20.98
       ],
       "symbol": "path://M14 2.8V8H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10v12h4v-12h7.1a2 2 0 0 0 1.5-.7l3.9-4.6a1 1 0 0 0 0-1.3L26.6 8.7a2 2 0 0 0-1.5-.7H18V2.8a2 2 0 0 0-4 0M25.1 10l3.3 4-3.3 4H4V10z",
       "symbolSize": 24,
       "itemStyle": {
        "color": "#FF5555"
       }
      }
     ]
    }
   ],
   "graphic": [
    {
     "type": "text",
     "left": 302.95,
     "top": 35,
     "style": {
      "text": "AI 拆解职业的思路",
      "fill": "#F8F8F2",
      "fontSize": 34,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 374,
     "top": 84.5,
     "style": {
      "text": "下面以程序员为例",
      "fill": "#A9ADC7",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 268,
      "y": 120,
      "width": 364,
      "height": 150,
      "r": 16
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 268,
      "y": 120,
      "width": 6,
      "height": 150,
      "r": 3
     },
     "style": {
      "fill": "#50FA7B",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 360,
      "cy": 154,
      "r": 15
     },
     "style": {
      "fill": "#50FA7B"
     }
    },
    {
     "type": "text",
     "left": 355.6,
     "top": 146,
     "style": {
      "text": "1",
      "fill": "#282A36",
      "fontSize": 16,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 386,
     "top": 143,
     "style": {
      "text": "可标准化",
      "fill": "#50FA7B",
      "fontSize": 22,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 334,
     "top": 182.5,
     "style": {
      "text": "写常规业务代码",
      "fill": "#F8F8F2",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 334,
     "top": 216.5,
     "style": {
      "text": "写单元测试",
      "fill": "#F8F8F2",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 334,
      "y": 236,
      "width": 137,
      "height": 26,
      "r": 13
     },
     "style": {
      "fill": "#50FA7B",
      "opacity": 0.16
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 354.475,
     "top": 240.5,
     "style": {
      "text": "AI 直接接手",
      "fill": "#50FA7B",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 272,
      "x2": 450,
      "y2": 285
     },
     "style": {
      "stroke": "#50FA7B",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 443,
      "y1": 280.8,
      "x2": 450,
      "y2": 292
     },
     "style": {
      "stroke": "#50FA7B",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 457,
      "y1": 280.8,
      "x2": 450,
      "y2": 292
     },
     "style": {
      "stroke": "#50FA7B",
      "lineWidth": 3
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 268,
      "y": 295,
      "width": 364,
      "height": 150,
      "r": 16
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 268,
      "y": 295,
      "width": 6,
      "height": 150,
      "r": 3
     },
     "style": {
      "fill": "#8BE9FD",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 360,
      "cy": 329,
      "r": 15
     },
     "style": {
      "fill": "#8BE9FD"
     }
    },
    {
     "type": "text",
     "left": 355.6,
     "top": 321,
     "style": {
      "text": "2",
      "fill": "#282A36",
      "fontSize": 16,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 386,
     "top": 318,
     "style": {
      "text": "信息处理与知识检索",
      "fill": "#8BE9FD",
      "fontSize": 22,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 334,
     "top": 357.5,
     "style": {
      "text": "查文档",
      "fill": "#F8F8F2",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 334,
     "top": 391.5,
     "style": {
      "text": "排查常见报错",
      "fill": "#F8F8F2",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 334,
      "y": 411,
      "width": 188,
      "height": 26,
      "r": 13
     },
     "style": {
      "fill": "#8BE9FD",
      "opacity": 0.16
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 354.475,
     "top": 415.5,
     "style": {
      "text": "AI 提效，人做取舍",
      "fill": "#8BE9FD",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 268,
      "y": 525,
      "width": 364,
      "height": 150,
      "r": 16
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 268,
      "y": 525,
      "width": 6,
      "height": 150,
      "r": 3
     },
     "style": {
      "fill": "#BD93F9",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 360,
      "cy": 559,
      "r": 15
     },
     "style": {
      "fill": "#BD93F9"
     }
    },
    {
     "type": "text",
     "left": 355.6,
     "top": 551,
     "style": {
      "text": "3",
      "fill": "#282A36",
      "fontSize": 16,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 386,
     "top": 548,
     "style": {
      "text": "深入理解业务",
      "fill": "#BD93F9",
      "fontSize": 22,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 334,
     "top": 587.5,
     "style": {
      "text": "拆解模糊需求",
      "fill": "#F8F8F2",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 334,
     "top": 621.5,
     "style": {
      "text": "设计系统边界",
      "fill": "#F8F8F2",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 334,
      "y": 641,
      "width": 188,
      "height": 26,
      "r": 13
     },
     "style": {
      "fill": "#BD93F9",
      "opacity": 0.16
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 354.475,
     "top": 645.5,
     "style": {
      "text": "人主导，AI 当副驾",
      "fill": "#BD93F9",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 677,
      "x2": 450,
      "y2": 690
     },
     "style": {
      "stroke": "#BD93F9",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 443,
      "y1": 685.8,
      "x2": 450,
      "y2": 697
     },
     "style": {
      "stroke": "#BD93F9",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 457,
      "y1": 685.8,
      "x2": 450,
      "y2": 697
     },
     "style": {
      "stroke": "#BD93F9",
      "lineWidth": 3
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 268,
      "y": 700,
      "width": 364,
      "height": 150,
      "r": 16
     },
     "style": {
      "fill": "#171C25",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 268,
      "y": 700,
      "width": 6,
      "height": 150,
      "r": 3
     },
     "style": {
      "fill": "#FF5555",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 360,
      "cy": 734,
      "r": 15
     },
     "style": {
      "fill": "#FF5555"
     }
    },
    {
     "type": "text",
     "left": 355.6,
     "top": 726,
     "style": {
      "text": "4",
      "fill": "#282A36",
      "fontSize": 16,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 386,
     "top": 723,
     "style": {
      "text": "人承担判断与责任",
      "fill": "#FF5555",
      "fontSize": 22,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 334,
     "top": 762.5,
     "style": {
      "text": "审查代码风险",
      "fill": "#F8F8F2",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 334,
     "top": 796.5,
     "style": {
      "text": "生产环境决策",
      "fill": "#F8F8F2",
      "fontSize": 19,
      "fontWeight": "normal",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "rect",
     "shape": {
      "x": 334,
      "y": 816,
      "width": 137,
      "height": 26,
      "r": 13
     },
     "style": {
      "fill": "#FF5555",
      "opacity": 0.16
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 343,
     "top": 820.5,
     "style": {
      "text": "短期内难以外包",
      "fill": "#FF5555",
      "fontSize": 17,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "text",
     "left": 294.29999999999995,
     "top": 463,
     "style": {
      "text": "AI 接手 · 标准化执行，工时快速下降",
      "fill": "#8BE9FD",
      "fontSize": 18,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 300,
      "y1": 494,
      "x2": 578,
      "y2": 494
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 560,
      "y1": 494,
      "x2": 585,
      "y2": 494
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 585,
      "y1": 482.8,
      "x2": 589.2,
      "y2": 494
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 585,
      "y1": 505.2,
      "x2": 589.2,
      "y2": 494
     },
     "style": {
      "stroke": "#8BE9FD",
      "lineWidth": 3
     }
    },
    {
     "type": "text",
     "left": 309.15,
     "top": 873,
     "style": {
      "text": "人来做主 · 判断与责任，价值上升",
      "fill": "#FF5555",
      "fontSize": 18,
      "fontWeight": "bold",
      "align": "left",
      "verticalAlign": "middle",
      "fontFamily": "sans-serif",
      "lineHeight": 26
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 300,
      "y1": 904,
      "x2": 578,
      "y2": 904
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 560,
      "y1": 904,
      "x2": 585,
      "y2": 904
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 585,
      "y1": 892.8,
      "x2": 589.2,
      "y2": 904
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    },
    {
     "type": "line",
     "shape": {
      "x1": 585,
      "y1": 915.2,
      "x2": 589.2,
      "y2": 904
     },
     "style": {
      "stroke": "#FF5555",
      "lineWidth": 3
     }
    }
   ]
  },
  "meta": {
   "title": "",
   "cat": "relation",
   "keywords": [
    "AI",
    "拆解",
    "象限",
    "decomposition"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:。",
   "content": [
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[7].style.text",
    "graphic[8].style.text",
    "graphic[10].style.text",
    "graphic[17].style.text",
    "graphic[18].style.text",
    "graphic[19].style.text",
    "graphic[20].style.text",
    "graphic[22].style.text",
    "graphic[26].style.text",
    "graphic[27].style.text",
    "graphic[28].style.text",
    "graphic[29].style.text",
    "graphic[31].style.text",
    "graphic[38].style.text",
    "graphic[39].style.text",
    "graphic[40].style.text",
    "graphic[41].style.text",
    "graphic[43].style.text",
    "graphic[44].style.text",
    "graphic[49].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7551970364)",
   "size": [
    1200,
    560
   ],
   "portrait": "hand",
   "portraitNote": "竖版稿:排版整个重画了 ⇒ 它的 content 是**自己**那些路径 ⇒ 参数只贴这些 ✓"
  }
 },
 "scatter-diff-tour": {
  "option": {
   "backgroundColor": "#FAF8F4",
   "animation": false,
   "graphic": [
    {
     "type": "text",
     "left": 318.45,
     "top": 23,
     "style": {
      "text": "diff-tour 工作原理",
      "fill": "#262626",
      "fontSize": 30,
      "fontFamily": "sans-serif",
      "lineHeight": 39,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 140.11,
     "top": 58,
     "style": {
      "text": "把一次 git 变更,变成一场资深工程师式的只读导览\n导出 → 撰写 → 校验 → 展示,全程不改你的任何文件",
      "fill": "#6F6A63",
      "fontSize": 14,
      "fontFamily": "sans-serif",
      "lineHeight": 22
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 60,
      "cy": 134,
      "r": 14
     },
     "style": {
      "fill": "#D9814C"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 52.85,
     "top": 127.5,
     "style": {
      "text": "01",
      "fill": "#FAF8F4",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 84,
     "top": 124,
     "style": {
      "text": "导出",
      "fill": "#262626",
      "fontSize": 20,
      "fontFamily": "sans-serif",
      "lineHeight": 26,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 134,
     "top": 128.5,
     "style": {
      "text": "EXPORT",
      "fill": "#D9814C",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 199.48,
     "top": 128.5,
     "style": {
      "text": "你的仓库 · 只读",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 152,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(217,129,76,.13)",
      "opacity": 1,
      "stroke": "#D9814C",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 159,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#D9814C",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 152.75,
     "style": {
      "text": "git archive <base>",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 172,
     "style": {
      "text": "变更前的文件",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 195,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(217,129,76,.13)",
      "opacity": 1,
      "stroke": "#D9814C",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 202,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#D9814C",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 195.75,
     "style": {
      "text": "git archive <head>",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 215,
     "style": {
      "text": "变更后的文件",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 238,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(217,129,76,.13)",
      "opacity": 1,
      "stroke": "#D9814C",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 245,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#D9814C",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 238.75,
     "style": {
      "text": "git diff · git log",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 258,
     "style": {
      "text": "change.diff · commits.txt",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 281,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(217,129,76,.13)",
      "opacity": 1,
      "stroke": "#D9814C",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 288,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#D9814C",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 281.75,
     "style": {
      "text": "内置 lessons",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 301,
     "style": {
      "text": "资深工程师的审查经验",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 322,
      "x2": 450,
      "y2": 340
     },
     "style": {
      "stroke": "#4F8A86",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 340,
      "x2": 454.0776045305957,
      "y2": 330.8691105968769
     },
     "style": {
      "stroke": "#4F8A86",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 340,
      "x2": 445.9223954694043,
      "y2": 330.8691105968769
     },
     "style": {
      "stroke": "#4F8A86",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 464,
     "top": 326,
     "style": {
      "text": "导出",
      "fill": "#4F8A86",
      "fontSize": 14,
      "fontFamily": "sans-serif",
      "lineHeight": 18,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 60,
      "cy": 366,
      "r": 14
     },
     "style": {
      "fill": "#4F8A86"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 52.85,
     "top": 359.5,
     "style": {
      "text": "02",
      "fill": "#FAF8F4",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 84,
     "top": 356,
     "style": {
      "text": "撰写",
      "fill": "#262626",
      "fontSize": 20,
      "fontFamily": "sans-serif",
      "lineHeight": 26,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 134,
     "top": 360.5,
     "style": {
      "text": "WRITE",
      "fill": "#4F8A86",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 186.48,
     "top": 360.5,
     "style": {
      "text": "只读沙箱 · 写完即删",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 384,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(79,138,134,.11)",
      "opacity": 1,
      "stroke": "#4F8A86",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 391,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#4F8A86",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 384.75,
     "style": {
      "text": "缓存导出目录",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 404,
     "style": {
      "text": "base · head · diff log · lessons",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 427,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(79,138,134,.11)",
      "opacity": 1,
      "stroke": "#4F8A86",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 434,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#4F8A86",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 427.75,
     "style": {
      "text": "LLM CLI 撰写导览",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 447,
     "style": {
      "text": "Claude · Codex · Gemini OpenCode · Copilot",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 470,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(179,56,46,.09)",
      "opacity": 1,
      "stroke": "#B3382E",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 477,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#B3382E",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 470.75,
     "style": {
      "text": "只读权限 · 启动参数强制",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 490,
     "style": {
      "text": "仅 Read / Grep / Glob 无网络 · 无 MCP",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 342.5,
      "y": 512.5,
      "width": 215,
      "height": 25,
      "r": 12.5
     },
     "style": {
      "fill": "rgba(255,255,255,.55)",
      "opacity": 1,
      "stroke": "#B3382E",
      "lineWidth": 1.5
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 352.44,
     "top": 518.75,
     "style": {
      "text": "约束:只读权限 → LLM CLI 撰写导览",
      "fill": "#B3382E",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 533,
      "x2": 450,
      "y2": 551
     },
     "style": {
      "stroke": "#4F8A86",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 551,
      "x2": 454.0776045305957,
      "y2": 541.8691105968769
     },
     "style": {
      "stroke": "#4F8A86",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 551,
      "x2": 445.9223954694043,
      "y2": 541.8691105968769
     },
     "style": {
      "stroke": "#4F8A86",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 464,
     "top": 537,
     "style": {
      "text": "写出",
      "fill": "#4F8A86",
      "fontSize": 14,
      "fontFamily": "sans-serif",
      "lineHeight": 18,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 60,
      "cy": 577,
      "r": 14
     },
     "style": {
      "fill": "#B3382E"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 52.85,
     "top": 570.5,
     "style": {
      "text": "03",
      "fill": "#FAF8F4",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 84,
     "top": 567,
     "style": {
      "text": "校验",
      "fill": "#262626",
      "fontSize": 20,
      "fontFamily": "sans-serif",
      "lineHeight": 26,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 134,
     "top": 571.5,
     "style": {
      "text": "CHECK",
      "fill": "#B3382E",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 190.9,
     "top": 571.5,
     "style": {
      "text": "tour 本体 · 无网络请求 · 无推测",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 595,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(79,138,134,.11)",
      "opacity": 1,
      "stroke": "#4F8A86",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 602,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#4F8A86",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 595.75,
     "style": {
      "text": "Tour JSON",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 615,
     "style": {
      "text": "指向文件与行号",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 638,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(179,56,46,.09)",
      "opacity": 1,
      "stroke": "#B3382E",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 645,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#B3382E",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 638.75,
     "style": {
      "text": "校验",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 658,
     "style": {
      "text": "文件与行号是否真实存在",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 681,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(79,138,134,.11)",
      "opacity": 1,
      "stroke": "#4F8A86",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 688,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#4F8A86",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 681.75,
     "style": {
      "text": "保存导览",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 701,
     "style": {
      "text": "~/.cache/tour/tours/",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 348,
      "y": 723.5,
      "width": 204,
      "height": 25,
      "r": 12.5
     },
     "style": {
      "fill": "rgba(255,255,255,.55)",
      "opacity": 1,
      "stroke": "#B3382E",
      "lineWidth": 1.5
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 357.94,
     "top": 729.75,
     "style": {
      "text": "出错回传 最多 2 次 → Tour JSON",
      "fill": "#B3382E",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 744,
      "x2": 450,
      "y2": 762
     },
     "style": {
      "stroke": "#9A9186",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 762,
      "x2": 454.0776045305957,
      "y2": 752.8691105968769
     },
     "style": {
      "stroke": "#9A9186",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 450,
      "y1": 762,
      "x2": 445.9223954694043,
      "y2": 752.8691105968769
     },
     "style": {
      "stroke": "#9A9186",
      "lineWidth": 2.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 464,
     "top": 748,
     "style": {
      "text": "代码 / diff",
      "fill": "#262626",
      "fontSize": 14,
      "fontFamily": "sans-serif",
      "lineHeight": 18,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 60,
      "cy": 788,
      "r": 14
     },
     "style": {
      "fill": "#4F8A86"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 52.85,
     "top": 781.5,
     "style": {
      "text": "04",
      "fill": "#FAF8F4",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 84,
     "top": 778,
     "style": {
      "text": "展示",
      "fill": "#262626",
      "fontSize": 20,
      "fontFamily": "sans-serif",
      "lineHeight": 26,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 134,
     "top": 782.5,
     "style": {
      "text": "SHOW",
      "fill": "#4F8A86",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 806,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(79,138,134,.11)",
      "opacity": 1,
      "stroke": "#4F8A86",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 813,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#4F8A86",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 806.75,
     "style": {
      "text": "TUI 逐步展示",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 826,
     "style": {
      "text": "← 翻页 · ? 追问 ⏎ 开编辑器",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 849,
      "width": 780,
      "height": 37,
      "r": 9
     },
     "style": {
      "fill": "rgba(79,138,134,.11)",
      "opacity": 1,
      "stroke": "#4F8A86",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 60,
      "y": 856,
      "width": 4,
      "height": 23,
      "r": 2
     },
     "style": {
      "fill": "#4F8A86",
      "opacity": 1
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 849.75,
     "style": {
      "text": "从 git 读取真实代码",
      "fill": "#262626",
      "fontSize": 15.5,
      "fontFamily": "sans-serif",
      "lineHeight": 20,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 76,
     "top": 869,
     "style": {
      "text": "绝不照抄 LLM 的复刻",
      "fill": "#6F6A63",
      "fontSize": 13,
      "fontFamily": "sans-serif",
      "lineHeight": 17
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 232.0925,
      "cy": 916,
      "r": 7
     },
     "style": {
      "fill": "#D9814C"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 246.09,
     "top": 909.25,
     "style": {
      "text": "数据来源(git / 内置)",
      "fill": "#6F6A63",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 396.7825,
      "cy": 916,
      "r": 7
     },
     "style": {
      "fill": "#4F8A86"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 410.78,
     "top": 909.25,
     "style": {
      "text": "处理与产出",
      "fill": "#6F6A63",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 508.2825,
      "cy": 916,
      "r": 7
     },
     "style": {
      "fill": "#B3382E"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 522.28,
     "top": 909.25,
     "style": {
      "text": "安全把关(权限 / 校验)",
      "fill": "#6F6A63",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 324,
     "top": 939,
     "style": {
      "text": "实线 = 数据流  ·  虚线 = 约束 / 出错回传",
      "fill": "#262626",
      "fontSize": 14,
      "fontFamily": "sans-serif",
      "lineHeight": 18,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 256.44,
     "top": 965.75,
     "style": {
      "text": "Source: github.com/init-co-jp/diff-tour  (README · How it works)",
      "fill": "#6F6A63",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16
     },
     "silent": true
    }
   ]
  },
  "meta": {
   "title": "diff-tour 工作原理",
   "cat": "relation",
   "keywords": [
    "diff",
    "tour",
    "走查",
    "diff"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:diff-tour 工作原理。",
   "content": [
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[3].style.text",
    "graphic[4].style.text",
    "graphic[5].style.text",
    "graphic[6].style.text",
    "graphic[9].style.text",
    "graphic[10].style.text",
    "graphic[13].style.text",
    "graphic[14].style.text",
    "graphic[17].style.text",
    "graphic[18].style.text",
    "graphic[21].style.text",
    "graphic[22].style.text",
    "graphic[26].style.text",
    "graphic[28].style.text",
    "graphic[29].style.text",
    "graphic[30].style.text",
    "graphic[31].style.text",
    "graphic[34].style.text",
    "graphic[35].style.text",
    "graphic[38].style.text",
    "graphic[39].style.text",
    "graphic[42].style.text",
    "graphic[43].style.text",
    "graphic[45].style.text",
    "graphic[49].style.text",
    "graphic[51].style.text",
    "graphic[52].style.text",
    "graphic[53].style.text",
    "graphic[54].style.text",
    "graphic[57].style.text",
    "graphic[58].style.text",
    "graphic[61].style.text",
    "graphic[62].style.text",
    "graphic[65].style.text",
    "graphic[66].style.text",
    "graphic[68].style.text",
    "graphic[72].style.text",
    "graphic[74].style.text",
    "graphic[75].style.text",
    "graphic[76].style.text",
    "graphic[79].style.text",
    "graphic[80].style.text",
    "graphic[83].style.text",
    "graphic[84].style.text",
    "graphic[86].style.text",
    "graphic[88].style.text",
    "graphic[90].style.text",
    "graphic[91].style.text",
    "graphic[92].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552302325)",
   "portrait": "hand",
   "portraitNote": "竖版重画过 ✓(四段竖排 ⇒ 手机上从上往下流 ✓)"
  }
 },
 "timeline-riemann": {
  "option": {
   "backgroundColor": "#fdf8ec",
   "animation": false,
   "graphic": [
    {
     "type": "text",
     "left": 345,
     "top": 29,
     "style": {
      "text": "黎曼猜想时间线",
      "fill": "#2b3440",
      "fontSize": 30,
      "fontFamily": "sans-serif",
      "lineHeight": 39,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 306.68,
     "top": 74.5,
     "style": {
      "text": "示意，非等比 · 线上为相邻节点的实际间隔",
      "fill": "#6b7385",
      "fontSize": 15,
      "fontFamily": "sans-serif",
      "lineHeight": 20
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 96,
      "y1": 118,
      "x2": 96,
      "y2": 890
     },
     "style": {
      "stroke": "#c79a3b",
      "lineWidth": 6
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 86,
      "y1": 118,
      "x2": 106,
      "y2": 118
     },
     "style": {
      "stroke": "#c79a3b",
      "lineWidth": 4
     },
     "silent": true
    },
    {
     "type": "line",
     "shape": {
      "x1": 86,
      "y1": 890,
      "x2": 106,
      "y2": 890
     },
     "style": {
      "stroke": "#c79a3b",
      "lineWidth": 4
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 150,
      "r": 10
     },
     "style": {
      "fill": "#8a5a2f",
      "stroke": "#ffffff",
      "lineWidth": 3
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 136,
      "y": 98,
      "width": 734,
      "height": 104,
      "r": 12
     },
     "style": {
      "fill": "#ffffff",
      "opacity": 1,
      "stroke": "#8a5a2f",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 107.5,
     "style": {
      "text": "1793",
      "fill": "#8a5a2f",
      "fontSize": 19,
      "fontFamily": "sans-serif",
      "lineHeight": 25,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 130.5,
     "style": {
      "text": "高斯的起点",
      "fill": "#2b3440",
      "fontSize": 17,
      "fontFamily": "sans-serif",
      "lineHeight": 22,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 152.25,
     "style": {
      "text": "16 岁开始研究素数分布",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 171.25,
     "style": {
      "text": "发现素数出现频率逐渐降低",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 268,
      "r": 10
     },
     "style": {
      "fill": "#8a5a2f",
      "stroke": "#ffffff",
      "lineWidth": 3
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 136,
      "y": 216,
      "width": 734,
      "height": 104,
      "r": 12
     },
     "style": {
      "fill": "#ffffff",
      "opacity": 1,
      "stroke": "#8a5a2f",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 225.5,
     "style": {
      "text": "1859",
      "fill": "#8a5a2f",
      "fontSize": 19,
      "fontFamily": "sans-serif",
      "lineHeight": 25,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 248.5,
     "style": {
      "text": "黎曼提出猜想",
      "fill": "#2b3440",
      "fontSize": 17,
      "fontFamily": "sans-serif",
      "lineHeight": 22,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 270.25,
     "style": {
      "text": "把素数计数误差转化为",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 289.25,
     "style": {
      "text": "Zeta 函数零点的位置问题",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 386,
      "r": 10
     },
     "style": {
      "fill": "#8a5a2f",
      "stroke": "#ffffff",
      "lineWidth": 3
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 136,
      "y": 334,
      "width": 734,
      "height": 104,
      "r": 12
     },
     "style": {
      "fill": "#ffffff",
      "opacity": 1,
      "stroke": "#8a5a2f",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 343.5,
     "style": {
      "text": "2000",
      "fill": "#8a5a2f",
      "fontSize": 19,
      "fontFamily": "sans-serif",
      "lineHeight": 25,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 366.5,
     "style": {
      "text": "Clay 千禧年难题",
      "fill": "#2b3440",
      "fontSize": 17,
      "fontFamily": "sans-serif",
      "lineHeight": 22,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 388.25,
     "style": {
      "text": "七大千禧年数学难题之一",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 407.25,
     "style": {
      "text": "悬赏奖金 100 万美元",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 504,
      "r": 10
     },
     "style": {
      "fill": "#3f7360",
      "stroke": "#ffffff",
      "lineWidth": 3
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 136,
      "y": 452,
      "width": 734,
      "height": 104,
      "r": 12
     },
     "style": {
      "fill": "#ffffff",
      "opacity": 1,
      "stroke": "#3f7360",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 461.5,
     "style": {
      "text": "2026 年 8 月",
      "fill": "#3f7360",
      "fontSize": 19,
      "fontFamily": "sans-serif",
      "lineHeight": 25,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 484.5,
     "style": {
      "text": "Claude 刷新下限",
      "fill": "#2b3440",
      "fontSize": 17,
      "fontFamily": "sans-serif",
      "lineHeight": 22,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 506.25,
     "style": {
      "text": "临界线上零点比例下限",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 525.25,
     "style": {
      "text": "41.6% → 67.2%，且为简单零点",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 622,
      "r": 10
     },
     "style": {
      "fill": "#3f7360",
      "stroke": "#ffffff",
      "lineWidth": 3
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 136,
      "y": 570,
      "width": 734,
      "height": 104,
      "r": 12
     },
     "style": {
      "fill": "#ffffff",
      "opacity": 1,
      "stroke": "#3f7360",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 579.5,
     "style": {
      "text": "2026 年 9 月",
      "fill": "#3f7360",
      "fontSize": 19,
      "fontFamily": "sans-serif",
      "lineHeight": 25,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 602.5,
     "style": {
      "text": "Lamzouri 新证明",
      "fill": "#2b3440",
      "fontSize": 17,
      "fontFamily": "sans-serif",
      "lineHeight": 22,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 624.25,
     "style": {
      "text": "arXiv 上给出同一结果",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 643.25,
     "style": {
      "text": "概念上更简洁的证明",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 740,
      "r": 10
     },
     "style": {
      "fill": "#b5322a",
      "stroke": "#ffffff",
      "lineWidth": 3
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 136,
      "y": 688,
      "width": 734,
      "height": 104,
      "r": 12
     },
     "style": {
      "fill": "#ffffff",
      "opacity": 1,
      "stroke": "#b5322a",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 697.5,
     "style": {
      "text": "2026-11-20",
      "fill": "#b5322a",
      "fontSize": 19,
      "fontFamily": "sans-serif",
      "lineHeight": 25,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 720.5,
     "style": {
      "text": "Alpöge 宣称证出",
      "fill": "#2b3440",
      "fontSize": 17,
      "fontFamily": "sans-serif",
      "lineHeight": 22,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 742.25,
     "style": {
      "text": "与 Claude 找到完整证明",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 761.25,
     "style": {
      "text": "14 个 Lean 包，可推广到 GRH",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 858,
      "r": 10
     },
     "style": {
      "fill": "#6b7385",
      "stroke": "#ffffff",
      "lineWidth": 3
     },
     "silent": true
    },
    {
     "type": "rect",
     "shape": {
      "x": 136,
      "y": 806,
      "width": 734,
      "height": 104,
      "r": 12
     },
     "style": {
      "fill": "#ffffff",
      "opacity": 1,
      "stroke": "#6b7385",
      "lineWidth": 1.6
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 815.5,
     "style": {
      "text": "目前",
      "fill": "#6b7385",
      "fontSize": 19,
      "fontFamily": "sans-serif",
      "lineHeight": 25,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 838.5,
     "style": {
      "text": "独立验证进行中",
      "fill": "#2b3440",
      "fontSize": 17,
      "fontFamily": "sans-serif",
      "lineHeight": 22,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 860.25,
     "style": {
      "text": "陶哲轩：仍需验证与整理",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 156,
     "top": 879.25,
     "style": {
      "text": "尚无人类可读的正式论文",
      "fill": "#4a5568",
      "fontSize": 13.5,
      "fontFamily": "sans-serif",
      "lineHeight": 18
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 209,
      "r": 3.5
     },
     "style": {
      "fill": "#8a6a2a"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 52.25,
     "top": 202.75,
     "style": {
      "text": "66 年",
      "fill": "#8a6a2a",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 327,
      "r": 3.5
     },
     "style": {
      "fill": "#8a6a2a"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 45.38,
     "top": 320.75,
     "style": {
      "text": "141 年",
      "fill": "#8a6a2a",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 445,
      "r": 3.5
     },
     "style": {
      "fill": "#8a6a2a"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 36.25,
     "top": 438.75,
     "style": {
      "text": "约 26 年",
      "fill": "#8a6a2a",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 563,
      "r": 3.5
     },
     "style": {
      "fill": "#8a6a2a"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 30.62,
     "top": 556.75,
     "style": {
      "text": "约 1 个月",
      "fill": "#8a6a2a",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 681,
      "r": 3.5
     },
     "style": {
      "fill": "#8a6a2a"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 32,
     "top": 674.75,
     "style": {
      "text": "两个多月",
      "fill": "#8a6a2a",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "circle",
     "shape": {
      "cx": 96,
      "cy": 799,
      "r": 3.5
     },
     "style": {
      "fill": "#8a6a2a"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 44.5,
     "top": 792.75,
     "style": {
      "text": "进行中",
      "fill": "#8a6a2a",
      "fontSize": 12.5,
      "fontFamily": "sans-serif",
      "lineHeight": 16,
      "fontWeight": "bold"
     },
     "silent": true
    },
    {
     "type": "text",
     "left": 153.82,
     "top": 982.25,
     "style": {
      "text": "来源：Anthropic 声明、arXiv、陶哲轩博客与克雷数学研究所（据本文整理）｜状态：宣称，尚未经数学界独立审查",
      "fill": "#6b7385",
      "fontSize": 11.5,
      "fontFamily": "sans-serif",
      "lineHeight": 15
     },
     "silent": true
    }
   ]
  },
  "meta": {
   "title": "黎曼猜想时间线",
   "cat": "other",
   "keywords": [
    "timeline-riemann"
   ],
   "desc": "来自 x-cmd/gallery#19 的例子:黎曼猜想时间线。",
   "portrait": "hand",
   "portraitNote": "竖版重画过 ✓(时间线从上往下流 ⇒ 竖排 + 卡片 ✓)",
   "content": [
    "graphic[0].style.text",
    "graphic[1].style.text",
    "graphic[7].style.text",
    "graphic[8].style.text",
    "graphic[9].style.text",
    "graphic[10].style.text",
    "graphic[13].style.text",
    "graphic[14].style.text",
    "graphic[15].style.text",
    "graphic[16].style.text",
    "graphic[19].style.text",
    "graphic[20].style.text",
    "graphic[21].style.text",
    "graphic[22].style.text",
    "graphic[25].style.text",
    "graphic[26].style.text",
    "graphic[27].style.text",
    "graphic[28].style.text",
    "graphic[31].style.text",
    "graphic[32].style.text",
    "graphic[33].style.text",
    "graphic[34].style.text",
    "graphic[37].style.text",
    "graphic[38].style.text",
    "graphic[39].style.text",
    "graphic[40].style.text",
    "graphic[43].style.text",
    "graphic[44].style.text",
    "graphic[45].style.text",
    "graphic[46].style.text",
    "graphic[48].style.text",
    "graphic[50].style.text",
    "graphic[52].style.text",
    "graphic[54].style.text",
    "graphic[56].style.text",
    "graphic[58].style.text",
    "graphic[59].style.text"
   ],
   "source": "x-cmd/gallery#19 (comment 7552071265)",
   "size": [
    900,
    1020
   ]
  }
 }
};
