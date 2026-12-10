---
x-title: Datalink 与图表模板 —— 短链接、可改的数据、可贡献的模板
x-desc: 'Datalink 把数据本身装进链接:人看到图,agent 读到数。图表模板把体积大头(配色、网格、坐标轴、系列结构)放到服务端,URL 里只留内容 —— 标题、类目、系列名、每一个数值 —— 于是链接短、能翻译、能勘误,读到链接的人不用去取图、不用花 vision token。'
x-sidebar: 总览
x-keywords: datalink, 模板, url, 短链接, 可改数据, 图表模板, x-cmd/draw, agent, ai 上下文
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Datalink 与图表模板 —— 短链接、可改的数据、可贡献的模板'
      inLanguage: 'zh-CN'
      about: 'x-cmd/draw 如何让图表链接既短又能自我说明,以及如何贡献一个模板'
---

# Datalink 与图表模板

> **数据在链接里 —— 给 agent 当上下文,给人当画面。**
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

## 2. 拆开:骨架在后端,内容在链接里

一张图是两样东西穿了同一件外套:

- **骨架** —— 配色、字体、网格留白、坐标轴样式、系列类型、标签位置、图例位置。
  体积大、重复,几千张图都长一个样。
- **内容** —— 标题、副标题、轴上的类目、系列的名字、每一个数值、来源那一行。
  体积小,而且是**读者真正需要的**部分。

**模板**放骨架,**URL** 放内容。服务端每次请求时把两者拼回去。

```
https://x-cmd.com/draw/echarts?tpl=trend-line&d={"title.text":"季度营收",…}
```

`d=` 不再是"整份 option",而是**参数**:一张扁平的映射表 —— 键是 **option 里的路径**,值是那个位置该有的东西。

```json
{
  "title.text": "季度营收",
  "title.subtext": "单位:万元",
  "xAxis.data": ["Q1", "Q2", "Q3", "Q4"],
  "yAxis.name": "万元",
  "series[0].name": "营收",
  "series[0].type": "line",
  "series[0].data": [120, 168, 145, 210],
  "series[1].name": "成本",
  "series[1].type": "line",
  "series[1].data": [80, 96, 104, 118],
  "graphic[0].style.text": "来源:示例数据"
}
```

三件事因此成立 —— 这就是全部要点:

1. **链接短。** 那张图的参数是 292 个字符,整条链接 704 —— 同样的图写成裸 option 要 1398。图越大,差距越大:一个 36 个点、带注释的序列,从约 8000 字符的链接缩到约 1800。
2. **链接自己说明自己。** 它带着**全部**可见文字与**每一个**数值 —— 不是只打一两个补丁。
   agent 读链接就知道这张图画的是什么,不用去取图,也不用为一张图花一个 vision token。
3. **链接可以改。** 改 `title.text` 就是翻译;改 `series[0].data` 就是勘误;
   改 `graphic[0].style.text` 就是换个来源。别的都不用动。
   路径用的是 ECharts 的词汇 ⇒ **任何属性都能覆盖** —— 模板只是声明"内容在哪儿",不是把内容圈起来。

## 3. 六个值得读一读的链接

每一个都是一张完整的图。链接就是图;打开它、改一个数,图跟着动。

**一条双序列的趋势。**

[![季度营收](https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B%22title.text%22%3A%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%2C%22title.subtext%22%3A%22%E5%8D%95%E4%BD%8D%3A%E4%B8%87%E5%85%83%22%2C%22xAxis.data%22%3A%5B%22Q1%22%2C%22Q2%22%2C%22Q3%22%2C%22Q4%22%5D%2C%22yAxis.name%22%3A%22%E4%B8%87%E5%85%83%22%2C%22series%5B0%5D.name%22%3A%22%E8%90%A5%E6%94%B6%22%2C%22series%5B0%5D.type%22%3A%22line%22%2C%22series%5B0%5D.data%22%3A%5B120%2C168%2C145%2C210%5D%2C%22series%5B1%5D.name%22%3A%22%E6%88%90%E6%9C%AC%22%2C%22series%5B1%5D.type%22%3A%22line%22%2C%22series%5B1%5D.data%22%3A%5B80%2C96%2C104%2C118%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=trend-line&d=%7B%22title.text%22%3A%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%2C%22title.subtext%22%3A%22%E5%8D%95%E4%BD%8D%3A%E4%B8%87%E5%85%83%22%2C%22xAxis.data%22%3A%5B%22Q1%22%2C%22Q2%22%2C%22Q3%22%2C%22Q4%22%5D%2C%22yAxis.name%22%3A%22%E4%B8%87%E5%85%83%22%2C%22series%5B0%5D.name%22%3A%22%E8%90%A5%E6%94%B6%22%2C%22series%5B0%5D.type%22%3A%22line%22%2C%22series%5B0%5D.data%22%3A%5B120%2C168%2C145%2C210%5D%2C%22series%5B1%5D.name%22%3A%22%E6%88%90%E6%9C%AC%22%2C%22series%5B1%5D.type%22%3A%22line%22%2C%22series%5B1%5D.data%22%3A%5B80%2C96%2C104%2C118%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D)

**一张发版时段热力图。**

[![发版时段分布](https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix&d=%7B%22title.text%22%3A%22%E5%8F%91%E7%89%88%E6%97%B6%E6%AE%B5%E5%88%86%E5%B8%83%22%2C%22title.subtext%22%3A%22%E6%98%9F%E6%9C%9F%20%C3%97%20%E5%B0%8F%E6%97%B6%22%2C%22xAxis.data%22%3A%5B%22%E4%B8%80%22%2C%22%E4%BA%8C%22%2C%22%E4%B8%89%22%2C%22%E5%9B%9B%22%2C%22%E4%BA%94%22%5D%2C%22yAxis.data%22%3A%5B%2200%22%2C%2204%22%2C%2208%22%2C%2212%22%2C%2216%22%5D%2C%22series%5B0%5D.name%22%3A%22%E5%8F%91%E5%B8%83%E6%95%B0%22%2C%22series%5B0%5D.type%22%3A%22heatmap%22%2C%22series%5B0%5D.data%22%3A%5B%5B0%2C0%2C2%5D%2C%5B0%2C1%2C4%5D%2C%5B0%2C2%2C1%5D%2C%5B0%2C3%2C3%5D%2C%5B0%2C4%2C6%5D%2C%5B1%2C0%2C1%5D%2C%5B1%2C1%2C5%5D%2C%5B1%2C2%2C2%5D%2C%5B1%2C3%2C4%5D%2C%5B1%2C4%2C8%5D%2C%5B2%2C0%2C3%5D%2C%5B2%2C1%2C6%5D%2C%5B2%2C2%2C4%5D%2C%5B2%2C3%2C7%5D%2C%5B2%2C4%2C12%5D%2C%5B3%2C0%2C2%5D%2C%5B3%2C1%2C7%5D%2C%5B3%2C2%2C5%5D%2C%5B3%2C3%2C9%5D%2C%5B3%2C4%2C16%5D%2C%5B4%2C0%2C1%5D%2C%5B4%2C1%2C2%5D%2C%5B4%2C2%2C3%5D%2C%5B4%2C3%2C5%5D%2C%5B4%2C4%2C7%5D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=heatmap-matrix&d=%7B%22title.text%22%3A%22%E5%8F%91%E7%89%88%E6%97%B6%E6%AE%B5%E5%88%86%E5%B8%83%22%2C%22title.subtext%22%3A%22%E6%98%9F%E6%9C%9F%20%C3%97%20%E5%B0%8F%E6%97%B6%22%2C%22xAxis.data%22%3A%5B%22%E4%B8%80%22%2C%22%E4%BA%8C%22%2C%22%E4%B8%89%22%2C%22%E5%9B%9B%22%2C%22%E4%BA%94%22%5D%2C%22yAxis.data%22%3A%5B%2200%22%2C%2204%22%2C%2208%22%2C%2212%22%2C%2216%22%5D%2C%22series%5B0%5D.name%22%3A%22%E5%8F%91%E5%B8%83%E6%95%B0%22%2C%22series%5B0%5D.type%22%3A%22heatmap%22%2C%22series%5B0%5D.data%22%3A%5B%5B0%2C0%2C2%5D%2C%5B0%2C1%2C4%5D%2C%5B0%2C2%2C1%5D%2C%5B0%2C3%2C3%5D%2C%5B0%2C4%2C6%5D%2C%5B1%2C0%2C1%5D%2C%5B1%2C1%2C5%5D%2C%5B1%2C2%2C2%5D%2C%5B1%2C3%2C4%5D%2C%5B1%2C4%2C8%5D%2C%5B2%2C0%2C3%5D%2C%5B2%2C1%2C6%5D%2C%5B2%2C2%2C4%5D%2C%5B2%2C3%2C7%5D%2C%5B2%2C4%2C12%5D%2C%5B3%2C0%2C2%5D%2C%5B3%2C1%2C7%5D%2C%5B3%2C2%2C5%5D%2C%5B3%2C3%2C9%5D%2C%5B3%2C4%2C16%5D%2C%5B4%2C0%2C1%5D%2C%5B4%2C1%2C2%5D%2C%5B4%2C2%2C3%5D%2C%5B4%2C3%2C5%5D%2C%5B4%2C4%2C7%5D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D)

**双轴:柱 + 比率。**

[![营收与利润率](https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line&d=%7B%22title.text%22%3A%22%E8%90%A5%E6%94%B6%E4%B8%8E%E5%88%A9%E6%B6%A6%E7%8E%87%22%2C%22title.subtext%22%3A%22%E6%9F%B1%3A%E8%90%A5%E6%94%B6%20%C2%B7%20%E7%BA%BF%3A%E5%88%A9%E6%B6%A6%E7%8E%87%22%2C%22xAxis.data%22%3A%5B%22Q1%22%2C%22Q2%22%2C%22Q3%22%2C%22Q4%22%5D%2C%22yAxis%5B0%5D.name%22%3A%22%E4%B8%87%E5%85%83%22%2C%22yAxis%5B1%5D.name%22%3A%22%25%22%2C%22series%5B0%5D.name%22%3A%22%E8%90%A5%E6%94%B6%22%2C%22series%5B0%5D.type%22%3A%22bar%22%2C%22series%5B0%5D.data%22%3A%5B120%2C168%2C145%2C210%5D%2C%22series%5B1%5D.name%22%3A%22%E5%88%A9%E6%B6%A6%E7%8E%87%22%2C%22series%5B1%5D.type%22%3A%22line%22%2C%22series%5B1%5D.data%22%3A%5B12.5%2C14.2%2C13.1%2C16.8%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=combo-bar-line&d=%7B%22title.text%22%3A%22%E8%90%A5%E6%94%B6%E4%B8%8E%E5%88%A9%E6%B6%A6%E7%8E%87%22%2C%22title.subtext%22%3A%22%E6%9F%B1%3A%E8%90%A5%E6%94%B6%20%C2%B7%20%E7%BA%BF%3A%E5%88%A9%E6%B6%A6%E7%8E%87%22%2C%22xAxis.data%22%3A%5B%22Q1%22%2C%22Q2%22%2C%22Q3%22%2C%22Q4%22%5D%2C%22yAxis%5B0%5D.name%22%3A%22%E4%B8%87%E5%85%83%22%2C%22yAxis%5B1%5D.name%22%3A%22%25%22%2C%22series%5B0%5D.name%22%3A%22%E8%90%A5%E6%94%B6%22%2C%22series%5B0%5D.type%22%3A%22bar%22%2C%22series%5B0%5D.data%22%3A%5B120%2C168%2C145%2C210%5D%2C%22series%5B1%5D.name%22%3A%22%E5%88%A9%E6%B6%A6%E7%8E%87%22%2C%22series%5B1%5D.type%22%3A%22line%22%2C%22series%5B1%5D.data%22%3A%5B12.5%2C14.2%2C13.1%2C16.8%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D)

**带标注的散点。**

[![终端模拟器评分](https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled&d=%7B%22title.text%22%3A%22%E7%BB%88%E7%AB%AF%E6%A8%A1%E6%8B%9F%E5%99%A8%E8%AF%84%E5%88%86%22%2C%22title.subtext%22%3A%22%E6%A8%AA%E8%BD%B4%3A%E9%85%8D%E7%BD%AE%E5%88%86%20%C2%B7%20%E7%BA%B5%E8%BD%B4%3A%E6%98%93%E7%94%A8%E5%88%86%22%2C%22xAxis.name%22%3A%22%E9%85%8D%E7%BD%AE%E5%88%86%22%2C%22yAxis.name%22%3A%22%E6%98%93%E7%94%A8%E5%88%86%22%2C%22series%5B0%5D.name%22%3A%22%E7%BB%88%E7%AB%AF%22%2C%22series%5B0%5D.type%22%3A%22scatter%22%2C%22series%5B0%5D.data%22%3A%5B%7B%22name%22%3A%22Ghostty%22%2C%22value%22%3A%5B65%2C88%5D%7D%2C%7B%22name%22%3A%22Warp%22%2C%22value%22%3A%5B88%2C66%5D%7D%2C%7B%22name%22%3A%22iTerm2%22%2C%22value%22%3A%5B60%2C74%5D%7D%2C%7B%22name%22%3A%22Kitty%22%2C%22value%22%3A%5B35%2C70%5D%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=scatter-labeled&d=%7B%22title.text%22%3A%22%E7%BB%88%E7%AB%AF%E6%A8%A1%E6%8B%9F%E5%99%A8%E8%AF%84%E5%88%86%22%2C%22title.subtext%22%3A%22%E6%A8%AA%E8%BD%B4%3A%E9%85%8D%E7%BD%AE%E5%88%86%20%C2%B7%20%E7%BA%B5%E8%BD%B4%3A%E6%98%93%E7%94%A8%E5%88%86%22%2C%22xAxis.name%22%3A%22%E9%85%8D%E7%BD%AE%E5%88%86%22%2C%22yAxis.name%22%3A%22%E6%98%93%E7%94%A8%E5%88%86%22%2C%22series%5B0%5D.name%22%3A%22%E7%BB%88%E7%AB%AF%22%2C%22series%5B0%5D.type%22%3A%22scatter%22%2C%22series%5B0%5D.data%22%3A%5B%7B%22name%22%3A%22Ghostty%22%2C%22value%22%3A%5B65%2C88%5D%7D%2C%7B%22name%22%3A%22Warp%22%2C%22value%22%3A%5B88%2C66%5D%7D%2C%7B%22name%22%3A%22iTerm2%22%2C%22value%22%3A%5B60%2C74%5D%7D%2C%7B%22name%22%3A%22Kitty%22%2C%22value%22%3A%5B35%2C70%5D%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D)

**一张流向图。**

[![流量去向](https://www.x-cmd.com/draw/echarts?tpl=sankey-flow&d=%7B%22title.text%22%3A%22%E6%B5%81%E9%87%8F%E5%8E%BB%E5%90%91%22%2C%22title.subtext%22%3A%22%E4%BB%8E%E6%9D%A5%E6%BA%90%E5%88%B0%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22series%5B0%5D.name%22%3A%22%E6%B5%81%E9%87%8F%22%2C%22series%5B0%5D.type%22%3A%22sankey%22%2C%22series%5B0%5D.data%22%3A%5B%7B%22name%22%3A%22%E5%B9%BF%E5%91%8A%22%7D%2C%7B%22name%22%3A%22%E8%87%AA%E7%84%B6%E6%90%9C%E7%B4%A2%22%7D%2C%7B%22name%22%3A%22%E7%9B%B4%E6%8E%A5%E8%AE%BF%E9%97%AE%22%7D%2C%7B%22name%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%7D%2C%7B%22name%22%3A%22%E6%B3%A8%E5%86%8C%22%7D%5D%2C%22series%5B0%5D.links%22%3A%5B%7B%22source%22%3A%22%E5%B9%BF%E5%91%8A%22%2C%22target%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22value%22%3A30%7D%2C%7B%22source%22%3A%22%E8%87%AA%E7%84%B6%E6%90%9C%E7%B4%A2%22%2C%22target%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22value%22%3A45%7D%2C%7B%22source%22%3A%22%E7%9B%B4%E6%8E%A5%E8%AE%BF%E9%97%AE%22%2C%22target%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22value%22%3A25%7D%2C%7B%22source%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22target%22%3A%22%E6%B3%A8%E5%86%8C%22%2C%22value%22%3A62%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=sankey-flow&d=%7B%22title.text%22%3A%22%E6%B5%81%E9%87%8F%E5%8E%BB%E5%90%91%22%2C%22title.subtext%22%3A%22%E4%BB%8E%E6%9D%A5%E6%BA%90%E5%88%B0%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22series%5B0%5D.name%22%3A%22%E6%B5%81%E9%87%8F%22%2C%22series%5B0%5D.type%22%3A%22sankey%22%2C%22series%5B0%5D.data%22%3A%5B%7B%22name%22%3A%22%E5%B9%BF%E5%91%8A%22%7D%2C%7B%22name%22%3A%22%E8%87%AA%E7%84%B6%E6%90%9C%E7%B4%A2%22%7D%2C%7B%22name%22%3A%22%E7%9B%B4%E6%8E%A5%E8%AE%BF%E9%97%AE%22%7D%2C%7B%22name%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%7D%2C%7B%22name%22%3A%22%E6%B3%A8%E5%86%8C%22%7D%5D%2C%22series%5B0%5D.links%22%3A%5B%7B%22source%22%3A%22%E5%B9%BF%E5%91%8A%22%2C%22target%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22value%22%3A30%7D%2C%7B%22source%22%3A%22%E8%87%AA%E7%84%B6%E6%90%9C%E7%B4%A2%22%2C%22target%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22value%22%3A45%7D%2C%7B%22source%22%3A%22%E7%9B%B4%E6%8E%A5%E8%AE%BF%E9%97%AE%22%2C%22target%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22value%22%3A25%7D%2C%7B%22source%22%3A%22%E8%90%BD%E5%9C%B0%E9%A1%B5%22%2C%22target%22%3A%22%E6%B3%A8%E5%86%8C%22%2C%22value%22%3A62%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D)

**一条里程碑时间线。**

[![项目里程碑](https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone&d=%7B%22title.text%22%3A%22%E9%A1%B9%E7%9B%AE%E9%87%8C%E7%A8%8B%E7%A2%91%22%2C%22title.subtext%22%3A%222019%20%E2%86%92%202024%22%2C%22xAxis.data%22%3A%5B%222019%22%2C%222020%22%2C%222021%22%2C%222022%22%2C%222023%22%2C%222024%22%5D%2C%22series%5B1%5D.name%22%3A%22%E8%8A%82%E7%82%B9%22%2C%22series%5B1%5D.type%22%3A%22scatter%22%2C%22series%5B1%5D.data%22%3A%5B%7B%22name%22%3A%222019%5Cn%E7%AB%8B%E9%A1%B9%22%2C%22value%22%3A%5B0%2C0%5D%7D%2C%7B%22name%22%3A%222020%5Cn%E9%A6%96%E4%B8%AA%E5%8E%9F%E5%9E%8B%22%2C%22value%22%3A%5B1%2C0%5D%7D%2C%7B%22name%22%3A%222021%5Cn%E5%86%85%E9%83%A8%E8%AF%95%E7%94%A8%22%2C%22value%22%3A%5B2%2C0%5D%7D%2C%7B%22name%22%3A%222022%5Cn%E5%85%AC%E5%BC%80%E5%8F%91%E5%B8%83%22%2C%22value%22%3A%5B3%2C0%5D%7D%2C%7B%22name%22%3A%222023%5Cn%E8%A7%84%E6%A8%A1%E5%8C%96%22%2C%22value%22%3A%5B4%2C0%5D%7D%2C%7B%22name%22%3A%222024%5Cn%E7%94%9F%E6%80%81%E5%BC%80%E6%94%BE%22%2C%22value%22%3A%5B5%2C0%5D%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D&w=960&h=320&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=timeline-milestone&d=%7B%22title.text%22%3A%22%E9%A1%B9%E7%9B%AE%E9%87%8C%E7%A8%8B%E7%A2%91%22%2C%22title.subtext%22%3A%222019%20%E2%86%92%202024%22%2C%22xAxis.data%22%3A%5B%222019%22%2C%222020%22%2C%222021%22%2C%222022%22%2C%222023%22%2C%222024%22%5D%2C%22series%5B1%5D.name%22%3A%22%E8%8A%82%E7%82%B9%22%2C%22series%5B1%5D.type%22%3A%22scatter%22%2C%22series%5B1%5D.data%22%3A%5B%7B%22name%22%3A%222019%5Cn%E7%AB%8B%E9%A1%B9%22%2C%22value%22%3A%5B0%2C0%5D%7D%2C%7B%22name%22%3A%222020%5Cn%E9%A6%96%E4%B8%AA%E5%8E%9F%E5%9E%8B%22%2C%22value%22%3A%5B1%2C0%5D%7D%2C%7B%22name%22%3A%222021%5Cn%E5%86%85%E9%83%A8%E8%AF%95%E7%94%A8%22%2C%22value%22%3A%5B2%2C0%5D%7D%2C%7B%22name%22%3A%222022%5Cn%E5%85%AC%E5%BC%80%E5%8F%91%E5%B8%83%22%2C%22value%22%3A%5B3%2C0%5D%7D%2C%7B%22name%22%3A%222023%5Cn%E8%A7%84%E6%A8%A1%E5%8C%96%22%2C%22value%22%3A%5B4%2C0%5D%7D%2C%7B%22name%22%3A%222024%5Cn%E7%94%9F%E6%80%81%E5%BC%80%E6%94%BE%22%2C%22value%22%3A%5B5%2C0%5D%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22%E6%9D%A5%E6%BA%90%3A%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE%22%7D)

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
