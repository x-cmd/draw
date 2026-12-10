/* eslint-disable */
/**
 * ECharts 模板 —— 源在 .x-cmd/clawhub/gallery/echart/ ✓
 * 生成: scripts/gallery-templates.mjs ✓(别手改 ✓)
 *
 * 模板 = option 的骨架(配色/网格/轴/系列结构);
 * 参数(URL 里的 d=)只放内容 ⇒ URL 短,且光读 URL 就知道图画的是什么 ✓
 */
export const ECHART_TEMPLATES = {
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
     "top": 24,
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
