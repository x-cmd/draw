---
x-title: 图表模板与参数替换 —— 短链接、可改的图、可贡献的模板
x-desc: '一个图表模板就是一张完整的图 —— 配色、网格、坐标轴、系列类型、标签,还有数据。打开模板本身就是一个例子;链接里只带你改过的那部分,写法是「路径 → 值」的扁平表。于是链接短、能翻译、能勘误,而渲染出来始终是同一张图。'
x-sidebar: 总览
x-keywords: datalink, 模板, url, 短链接, 可改数据, 图表模板, x-cmd/draw, agent, ai 上下文
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: '图表模板与参数替换 —— 短链接、可改的图、可贡献的模板'
      inLanguage: 'zh-CN'
      about: 'x-cmd/draw 如何用图表模板让链接既短又能改,以及如何贡献一个模板'
---

# 图表模板与参数替换

> **模板带着那张图,链接带着你的改动。**
> 同一个想法的另一种讲法见 [datalink.ac](https://datalink.ac)。

---

## 1. "整张图塞进 URL"这件事不成立

一份像样的 ECharts option 不小:标题、副标题、两个轴、三个系列、图例、来源脚注,
还没填数据就已经 2–3 KB;URL 编码之后是 4–6 KB 的链接。
真正有人会发的图 —— 36 个点的带注时间序列、43 个点每个都带名字的散点 —— 能到 **12–15 KB**。

这么长的链接哪儿都去不了:GitHub 在 issue 评论里会截断,Slack 会折行,
README 徽章里 15 KB 的查询串能把渲染器撑坏。
"把图分享出去"这个本能,恰好在最需要它的地方失效了。

常见的补救是把链接缩短 —— 办法是把数据丢掉。可那样链接就不再**是**那张图了,
它变成了指向图的指针。手里剩的是一张"数字的画像",数字本身没了。

## 2. 拆开:模板带着那张图,链接带着你的改动

一个模板就是**一张完整的图** —— 配色、字体、网格、轴样式、系列类型、标签、图例,*还有数据*。
打开它就是那张图:`?tpl=trend-line` 渲染出来正是它 ✓。

链接里于是只放**你改过的部分**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

整套机制就这些:

- **模板是默认显示** ✓ 打开模板**本身就是一个例子** ✓ —— 一张现成的图,链接只有几十个字符 ✓
- **参数负责替换** ✓ `d=` 是一张"路径 → 值"的扁平表:点到哪儿就替换哪儿,别的照模板 ✓
- **路径就是 ECharts 的词汇**(`title.text` / `xAxis.data` / `series[0].data`)
  ⇒ agent 不用学新语法 ✓ 人也能直接改 ✓
- **任何属性能替换** ✓ 模板只是声明"内容在哪儿",不是把内容圈起来 ✓

### 参数长什么样

```json
{"title.text":"季度营收","title.subtext":"单位:万元","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"万元","series[0].name":"营收","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"成本","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"来源:示例数据"}
```

就一种形态、一条链接:**模板 + 你的改动** ✓
模板一直都在(编辑器右边那一档里看得见 ✓)⇒ 链接不必再抄一遍数据 ✓

## 3. 六张图,六条短链接

每一个都是一条链接 ✓ 打开就是那张图 ✓ 改链接里的一个数,图跟着动 ✓

**双序列趋势** —— <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**发版时段热力** —— <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**柱线双轴** —— <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**带标注散点** —— <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**流向桑基** —— <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**里程碑时间线** —— <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

要改一份,点出那个路径就行:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. 现在随包发布的模板

| id | 适合画什么 |
|---|---|
| `trend-line` | 有序轴上的多序列趋势 |
| `bar-compare` | 两组(或多组)并排比 |
| `bar-rank` | 横着的排行、名字很长的类目 |
| `combo-bar-line` | 柱 + 比率,双轴 |
| `radar-compare` | 多维评分 |
| `pie-share` | 占整体多少 |
| `stacked-bar-share` | 构成随时间怎么变 |
| `treemap-share` | 占整体多少,用面积表示 |
| `scatter-labeled` | 两个指标,每个点都有名字 |
| `heatmap-matrix` | 两个离散维度交叉 |
| `sankey-flow` | 流量往哪去 |
| `funnel-convert` | 一步步的转化与流失 |
| `timeline-milestone` | 一串带日期的事件 |
| `gauge-kpi` | 就一个数,现在多少 |
| `candlestick-price` | 开高低收 |

样式可以叠在上面:`tpl=trend-line.compact`(收紧网格、去掉图例)、
`tpl=trend-line.labels`(标数值),还能叠着用 —— `tpl=trend-line.compact.labels`。

## 5. 怎么贡献一个模板

模板就在本仓里:
[`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart)
—— 跟 agent skill 打包的是同一个目录,所以 skill 不联网也能读到它们。

```
.x-cmd/clawhub/gallery/
  index.tsv                       生成物:每个模板一行
  echart/
    trend-line.echart.json        模板本体
    trend-line.README.md          干什么用的、内容都在哪些路径上
    trend-line.compact.style.echart.json   可选的样式层
```

一个模板文件 = 一份完整的 ECharts option + 一个 `$tpl` 块:

```json
{
  "$tpl": {
    "title": "趋势折线",
    "cat": "trend",
    "keywords": ["折线", "趋势", "line", "trend"],
    "desc": "有序轴上的多序列趋势图。",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "季度营收" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "营收", "type": "line", "data": [120, 168] }]
}
```

- `content` 是那份契约:**哪些路径上的值该进 URL**。
  编辑器总会把它们写出来 ⇒ 用这个模板做出来的链接自带标题、类目、系列名与数值。
- 样式层是一张"路径 → 值"的扁平表,叠在基础模板上。
- `npm run templates` 重新生成打包的那份与 `index.tsv`;
  `npm run templates:check` 在产物过期时报错。

然后开一个 PR。如果希望模板也出现在站点的模板列表里,在 PR 里说一声 —— 图库读的是同一份索引。

## 6. 这套东西在哪儿

- **站点** —— <https://www.x-cmd.com/draw> —— 编辑器、图库、模板挑选。
- **文档** —— <https://www.x-cmd.com/draw/docs/> —— 就是这一页与它的邻居。
- **同一个理念的另一种讲法** —— <https://datalink.ac> —— "数据在链接里,给 agent 当上下文,给人当画面"。
- **仓库** —— <https://github.com/x-cmd/draw> —— 库、模板、skill。
