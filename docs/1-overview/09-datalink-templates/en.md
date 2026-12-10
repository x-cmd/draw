---
x-title: Datalinks and chart templates — short links, editable data, contributable templates
x-desc: 'A datalink carries the data itself: humans see the picture, agents read the numbers. Chart templates move the bulky part (palette, grid, axis, series structure) server-side so the URL keeps only the content — title, labels, series names, every value — short, translatable and easy to correct.'
x-sidebar: overview
x-keywords: datalink, template, url, short link, editable data, chart template, x-cmd/draw, agent, ai context
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Datalinks and chart templates — short links, editable data, contributable templates'
      inLanguage: 'en'
      about: 'How x-cmd/draw keeps chart URLs short and self-describing, and how to contribute a template'
---

# Datalinks and chart templates

> **Data in the link as context for agents, vision for humans.**
> Also published at [datalink.ac](https://datalink.ac) — the same idea, told from the link's side.

---

## 1. The problem with "the whole chart in the URL"

An ECharts option is not small. A respectable one — a title, a subtitle, two
axes, three series, a legend, a source line — is 2–3 KB of JSON before a
single value goes in. URL-encoded, that is 4–6 KB of link. The charts people
actually publish — a 36-point time series with annotations, a 43-point scatter
with a label on every point — run to **12–15 KB**.

A link that long cannot go anywhere. GitHub truncates it in an issue comment.
Slack wraps it. A README badge with 15 KB of query string breaks the renderer.
The "share the picture" instinct quietly stops working exactly where it is
most needed.

The usual fix is to shorten the link by dropping the data — but then the link
no longer *is* the chart. It points at one. What you have is a picture of a
number, and the number itself is gone.

## 2. The split: skeleton in the back, content in the link

A chart is two things wearing one coat:

- the **skeleton** — palette, fonts, grid margins, axis styling, series types,
  label placement, legend position. Large, repetitive, and identical for
  thousands of charts.
- the **content** — the title, the subtitle, the axis labels, the series names,
  every value, the source line. Small, and *the part a reader actually needs*.

A **template** holds the skeleton. The **URL** holds the content. The server
puts them back together on every request.

```
https://x-cmd.com/draw/echarts?tpl=trend-line&d={"title.text":"Quarterly revenue",…}
```

`d=` is no longer "the whole option" — it is a **parameter set**: a flat map
from *paths inside the option* to values.

```json
{
  "title.text": "Quarterly revenue",
  "title.subtext": "unit: 10k CNY",
  "xAxis.data": ["Q1", "Q2", "Q3", "Q4"],
  "yAxis.name": "10k CNY",
  "series[0].name": "Revenue",
  "series[0].type": "line",
  "series[0].data": [120, 168, 145, 210],
  "series[1].name": "Cost",
  "series[1].type": "line",
  "series[1].data": [80, 96, 104, 118],
  "graphic[0].style.text": "source: sample data"
}
```

Three properties fall out of this, and they are the whole point:

1. **The link is short.** The parameter set for that chart is 292 characters; the whole link is 704, against 1,398 for the same chart as a bare option. The bigger the chart, the bigger the gap: a 36-point series with annotations drops from ~8,000 characters of link to ~1,800.
2. **The link is self-describing.** It carries *every* piece of visible text and
   *every* value — not one or two patched fields. An agent reading it knows
   exactly what the chart says, without fetching an image and without spending
   a vision token on it.
3. **The link is editable.** Change `title.text` to translate it; change
   `series[0].data` to correct a figure; change `graphic[0].style.text` to
   name a different source. Nothing else has to move. Paths are ECharts
   vocabulary, so *any* attribute can be overridden — the template declares
   where the content lives, it does not fence it in.

## 3. Six links worth reading

Each of these is a complete chart. The link is the chart; open it, edit a
number, watch it move.

**A trend with two series.**

[![Quarterly revenue](https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B%22title.text%22%3A%22Quarterly%20revenue%22%2C%22title.subtext%22%3A%22unit%3A%2010k%20CNY%22%2C%22xAxis.data%22%3A%5B%22Q1%22%2C%22Q2%22%2C%22Q3%22%2C%22Q4%22%5D%2C%22yAxis.name%22%3A%2210k%20CNY%22%2C%22series%5B0%5D.name%22%3A%22Revenue%22%2C%22series%5B0%5D.type%22%3A%22line%22%2C%22series%5B0%5D.data%22%3A%5B120%2C168%2C145%2C210%5D%2C%22series%5B1%5D.name%22%3A%22Cost%22%2C%22series%5B1%5D.type%22%3A%22line%22%2C%22series%5B1%5D.data%22%3A%5B80%2C96%2C104%2C118%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=trend-line&d=%7B%22title.text%22%3A%22Quarterly%20revenue%22%2C%22title.subtext%22%3A%22unit%3A%2010k%20CNY%22%2C%22xAxis.data%22%3A%5B%22Q1%22%2C%22Q2%22%2C%22Q3%22%2C%22Q4%22%5D%2C%22yAxis.name%22%3A%2210k%20CNY%22%2C%22series%5B0%5D.name%22%3A%22Revenue%22%2C%22series%5B0%5D.type%22%3A%22line%22%2C%22series%5B0%5D.data%22%3A%5B120%2C168%2C145%2C210%5D%2C%22series%5B1%5D.name%22%3A%22Cost%22%2C%22series%5B1%5D.type%22%3A%22line%22%2C%22series%5B1%5D.data%22%3A%5B80%2C96%2C104%2C118%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D)

**A heatmap of release times.**

[![Release hour distribution](https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix&d=%7B%22title.text%22%3A%22Release%20hour%20distribution%22%2C%22title.subtext%22%3A%22weekday%20x%20hour%22%2C%22xAxis.data%22%3A%5B%22Mon%22%2C%22Tue%22%2C%22Wed%22%2C%22Thu%22%2C%22Fri%22%5D%2C%22yAxis.data%22%3A%5B%2200%22%2C%2204%22%2C%2208%22%2C%2212%22%2C%2216%22%5D%2C%22series%5B0%5D.name%22%3A%22Releases%22%2C%22series%5B0%5D.type%22%3A%22heatmap%22%2C%22series%5B0%5D.data%22%3A%5B%5B0%2C0%2C2%5D%2C%5B0%2C1%2C4%5D%2C%5B0%2C2%2C1%5D%2C%5B0%2C3%2C3%5D%2C%5B0%2C4%2C6%5D%2C%5B1%2C0%2C1%5D%2C%5B1%2C1%2C5%5D%2C%5B1%2C2%2C2%5D%2C%5B1%2C3%2C4%5D%2C%5B1%2C4%2C8%5D%2C%5B2%2C0%2C3%5D%2C%5B2%2C1%2C6%5D%2C%5B2%2C2%2C4%5D%2C%5B2%2C3%2C7%5D%2C%5B2%2C4%2C12%5D%2C%5B3%2C0%2C2%5D%2C%5B3%2C1%2C7%5D%2C%5B3%2C2%2C5%5D%2C%5B3%2C3%2C9%5D%2C%5B3%2C4%2C16%5D%2C%5B4%2C0%2C1%5D%2C%5B4%2C1%2C2%5D%2C%5B4%2C2%2C3%5D%2C%5B4%2C3%2C5%5D%2C%5B4%2C4%2C7%5D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=heatmap-matrix&d=%7B%22title.text%22%3A%22Release%20hour%20distribution%22%2C%22title.subtext%22%3A%22weekday%20x%20hour%22%2C%22xAxis.data%22%3A%5B%22Mon%22%2C%22Tue%22%2C%22Wed%22%2C%22Thu%22%2C%22Fri%22%5D%2C%22yAxis.data%22%3A%5B%2200%22%2C%2204%22%2C%2208%22%2C%2212%22%2C%2216%22%5D%2C%22series%5B0%5D.name%22%3A%22Releases%22%2C%22series%5B0%5D.type%22%3A%22heatmap%22%2C%22series%5B0%5D.data%22%3A%5B%5B0%2C0%2C2%5D%2C%5B0%2C1%2C4%5D%2C%5B0%2C2%2C1%5D%2C%5B0%2C3%2C3%5D%2C%5B0%2C4%2C6%5D%2C%5B1%2C0%2C1%5D%2C%5B1%2C1%2C5%5D%2C%5B1%2C2%2C2%5D%2C%5B1%2C3%2C4%5D%2C%5B1%2C4%2C8%5D%2C%5B2%2C0%2C3%5D%2C%5B2%2C1%2C6%5D%2C%5B2%2C2%2C4%5D%2C%5B2%2C3%2C7%5D%2C%5B2%2C4%2C12%5D%2C%5B3%2C0%2C2%5D%2C%5B3%2C1%2C7%5D%2C%5B3%2C2%2C5%5D%2C%5B3%2C3%2C9%5D%2C%5B3%2C4%2C16%5D%2C%5B4%2C0%2C1%5D%2C%5B4%2C1%2C2%5D%2C%5B4%2C2%2C3%5D%2C%5B4%2C3%2C5%5D%2C%5B4%2C4%2C7%5D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D)

**Bars and a ratio on two axes.**

[![Revenue and margin](https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line&d=%7B%22title.text%22%3A%22Revenue%20and%20margin%22%2C%22title.subtext%22%3A%22bars%3A%20revenue%20%C2%B7%20line%3A%20margin%22%2C%22xAxis.data%22%3A%5B%22Q1%22%2C%22Q2%22%2C%22Q3%22%2C%22Q4%22%5D%2C%22yAxis%5B0%5D.name%22%3A%2210k%20CNY%22%2C%22yAxis%5B1%5D.name%22%3A%22%25%22%2C%22series%5B0%5D.name%22%3A%22Revenue%22%2C%22series%5B0%5D.type%22%3A%22bar%22%2C%22series%5B0%5D.data%22%3A%5B120%2C168%2C145%2C210%5D%2C%22series%5B1%5D.name%22%3A%22Margin%22%2C%22series%5B1%5D.type%22%3A%22line%22%2C%22series%5B1%5D.data%22%3A%5B12.5%2C14.2%2C13.1%2C16.8%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=combo-bar-line&d=%7B%22title.text%22%3A%22Revenue%20and%20margin%22%2C%22title.subtext%22%3A%22bars%3A%20revenue%20%C2%B7%20line%3A%20margin%22%2C%22xAxis.data%22%3A%5B%22Q1%22%2C%22Q2%22%2C%22Q3%22%2C%22Q4%22%5D%2C%22yAxis%5B0%5D.name%22%3A%2210k%20CNY%22%2C%22yAxis%5B1%5D.name%22%3A%22%25%22%2C%22series%5B0%5D.name%22%3A%22Revenue%22%2C%22series%5B0%5D.type%22%3A%22bar%22%2C%22series%5B0%5D.data%22%3A%5B120%2C168%2C145%2C210%5D%2C%22series%5B1%5D.name%22%3A%22Margin%22%2C%22series%5B1%5D.type%22%3A%22line%22%2C%22series%5B1%5D.data%22%3A%5B12.5%2C14.2%2C13.1%2C16.8%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D)

**A labelled scatter.**

[![Terminal scores](https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled&d=%7B%22title.text%22%3A%22Terminal%20scores%22%2C%22title.subtext%22%3A%22x%3A%20power%20%C2%B7%20y%3A%20ease%20of%20use%22%2C%22xAxis.name%22%3A%22Power%22%2C%22yAxis.name%22%3A%22Ease%20of%20use%22%2C%22series%5B0%5D.name%22%3A%22Terminal%22%2C%22series%5B0%5D.type%22%3A%22scatter%22%2C%22series%5B0%5D.data%22%3A%5B%7B%22name%22%3A%22Ghostty%22%2C%22value%22%3A%5B65%2C88%5D%7D%2C%7B%22name%22%3A%22Warp%22%2C%22value%22%3A%5B88%2C66%5D%7D%2C%7B%22name%22%3A%22iTerm2%22%2C%22value%22%3A%5B60%2C74%5D%7D%2C%7B%22name%22%3A%22Kitty%22%2C%22value%22%3A%5B35%2C70%5D%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=scatter-labeled&d=%7B%22title.text%22%3A%22Terminal%20scores%22%2C%22title.subtext%22%3A%22x%3A%20power%20%C2%B7%20y%3A%20ease%20of%20use%22%2C%22xAxis.name%22%3A%22Power%22%2C%22yAxis.name%22%3A%22Ease%20of%20use%22%2C%22series%5B0%5D.name%22%3A%22Terminal%22%2C%22series%5B0%5D.type%22%3A%22scatter%22%2C%22series%5B0%5D.data%22%3A%5B%7B%22name%22%3A%22Ghostty%22%2C%22value%22%3A%5B65%2C88%5D%7D%2C%7B%22name%22%3A%22Warp%22%2C%22value%22%3A%5B88%2C66%5D%7D%2C%7B%22name%22%3A%22iTerm2%22%2C%22value%22%3A%5B60%2C74%5D%7D%2C%7B%22name%22%3A%22Kitty%22%2C%22value%22%3A%5B35%2C70%5D%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D)

**A flow.**

[![Traffic destinations](https://www.x-cmd.com/draw/echarts?tpl=sankey-flow&d=%7B%22title.text%22%3A%22Where%20traffic%20goes%22%2C%22title.subtext%22%3A%22from%20source%20to%20landing%22%2C%22series%5B0%5D.name%22%3A%22Traffic%22%2C%22series%5B0%5D.type%22%3A%22sankey%22%2C%22series%5B0%5D.data%22%3A%5B%7B%22name%22%3A%22Ads%22%7D%2C%7B%22name%22%3A%22Organic%22%7D%2C%7B%22name%22%3A%22Direct%22%7D%2C%7B%22name%22%3A%22Landing%22%7D%2C%7B%22name%22%3A%22Signup%22%7D%5D%2C%22series%5B0%5D.links%22%3A%5B%7B%22source%22%3A%22Ads%22%2C%22target%22%3A%22Landing%22%2C%22value%22%3A30%7D%2C%7B%22source%22%3A%22Organic%22%2C%22target%22%3A%22Landing%22%2C%22value%22%3A45%7D%2C%7B%22source%22%3A%22Direct%22%2C%22target%22%3A%22Landing%22%2C%22value%22%3A25%7D%2C%7B%22source%22%3A%22Landing%22%2C%22target%22%3A%22Signup%22%2C%22value%22%3A62%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D&w=960&h=540&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=sankey-flow&d=%7B%22title.text%22%3A%22Where%20traffic%20goes%22%2C%22title.subtext%22%3A%22from%20source%20to%20landing%22%2C%22series%5B0%5D.name%22%3A%22Traffic%22%2C%22series%5B0%5D.type%22%3A%22sankey%22%2C%22series%5B0%5D.data%22%3A%5B%7B%22name%22%3A%22Ads%22%7D%2C%7B%22name%22%3A%22Organic%22%7D%2C%7B%22name%22%3A%22Direct%22%7D%2C%7B%22name%22%3A%22Landing%22%7D%2C%7B%22name%22%3A%22Signup%22%7D%5D%2C%22series%5B0%5D.links%22%3A%5B%7B%22source%22%3A%22Ads%22%2C%22target%22%3A%22Landing%22%2C%22value%22%3A30%7D%2C%7B%22source%22%3A%22Organic%22%2C%22target%22%3A%22Landing%22%2C%22value%22%3A45%7D%2C%7B%22source%22%3A%22Direct%22%2C%22target%22%3A%22Landing%22%2C%22value%22%3A25%7D%2C%7B%22source%22%3A%22Landing%22%2C%22target%22%3A%22Signup%22%2C%22value%22%3A62%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D)

**A timeline.**

[![Project milestones](https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone&d=%7B%22title.text%22%3A%22Project%20milestones%22%2C%22title.subtext%22%3A%222019%20%E2%86%92%202024%22%2C%22xAxis.data%22%3A%5B%222019%22%2C%222020%22%2C%222021%22%2C%222022%22%2C%222023%22%2C%222024%22%5D%2C%22series%5B1%5D.name%22%3A%22Milestone%22%2C%22series%5B1%5D.type%22%3A%22scatter%22%2C%22series%5B1%5D.data%22%3A%5B%7B%22name%22%3A%222019%5Cnstarted%22%2C%22value%22%3A%5B0%2C0%5D%7D%2C%7B%22name%22%3A%222020%5Cnfirst%20prototype%22%2C%22value%22%3A%5B1%2C0%5D%7D%2C%7B%22name%22%3A%222021%5Cnpilot%22%2C%22value%22%3A%5B2%2C0%5D%7D%2C%7B%22name%22%3A%222022%5Cngeneral%20availability%22%2C%22value%22%3A%5B3%2C0%5D%7D%2C%7B%22name%22%3A%222023%5Cnat%20scale%22%2C%22value%22%3A%5B4%2C0%5D%7D%2C%7B%22name%22%3A%222024%5Cnecosystem%22%2C%22value%22%3A%5B5%2C0%5D%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D&w=960&h=320&scheme=auto)](https://www.x-cmd.com/draw/explore/echarts?tpl=timeline-milestone&d=%7B%22title.text%22%3A%22Project%20milestones%22%2C%22title.subtext%22%3A%222019%20%E2%86%92%202024%22%2C%22xAxis.data%22%3A%5B%222019%22%2C%222020%22%2C%222021%22%2C%222022%22%2C%222023%22%2C%222024%22%5D%2C%22series%5B1%5D.name%22%3A%22Milestone%22%2C%22series%5B1%5D.type%22%3A%22scatter%22%2C%22series%5B1%5D.data%22%3A%5B%7B%22name%22%3A%222019%5Cnstarted%22%2C%22value%22%3A%5B0%2C0%5D%7D%2C%7B%22name%22%3A%222020%5Cnfirst%20prototype%22%2C%22value%22%3A%5B1%2C0%5D%7D%2C%7B%22name%22%3A%222021%5Cnpilot%22%2C%22value%22%3A%5B2%2C0%5D%7D%2C%7B%22name%22%3A%222022%5Cngeneral%20availability%22%2C%22value%22%3A%5B3%2C0%5D%7D%2C%7B%22name%22%3A%222023%5Cnat%20scale%22%2C%22value%22%3A%5B4%2C0%5D%7D%2C%7B%22name%22%3A%222024%5Cnecosystem%22%2C%22value%22%3A%5B5%2C0%5D%7D%5D%2C%22graphic%5B0%5D.style.text%22%3A%22source%3A%20sample%20data%22%7D)

## 4. The templates that ship today

| id | what it is for |
|---|---|
| `trend-line` | multi-series trend over an ordered axis |
| `bar-compare` | two or more groups side by side |
| `bar-rank` | horizontal ranking, long names |
| `combo-bar-line` | bars and a ratio on two axes |
| `radar-compare` | multi-dimension scorecard |
| `pie-share` | part of a whole |
| `stacked-bar-share` | composition over time |
| `treemap-share` | part of a whole, area-coded |
| `scatter-labeled` | two measures, every point named |
| `heatmap-matrix` | two discrete dimensions crossed |
| `sankey-flow` | where the flow goes |
| `funnel-convert` | step-by-step conversion |
| `timeline-milestone` | a spine of dated events |
| `gauge-kpi` | one number, now |
| `candlestick-price` | OHLC over time |

Styles layer on top: `tpl=trend-line.compact` (tighter grid, no legend),
`tpl=trend-line.labels` (value labels), and they compose —
`tpl=trend-line.compact.labels`.

## 5. Contributing a template

Templates live in this repository, under
[`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) —
the same folder the agent skill is packaged from, so a skill can read them
without the network.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

A template file is a complete ECharts option plus a `$tpl` block:

```json
{
  "$tpl": {
    "title": "Trend line",
    "cat": "trend",
    "keywords": ["line", "trend", "timeseries"],
    "desc": "Multi-series trend over an ordered axis.",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "Quarterly revenue" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "Revenue", "type": "line", "data": [120, 168] }]
}
```

- `content` is the contract: **the paths whose values belong in the URL**. The
  editor always writes them out, so a link built from this template carries its
  own title, labels, series names and values.
- A style layer is a flat map of paths to values, applied on top of the base
  template.
- `npm run templates` regenerates the bundled copy and `index.tsv`;
  `npm run templates:check` fails if they are stale.

Then open a pull request. If you want the template to be listed on the site
too, say so in the PR — the gallery reads the same index.

## 6. Where this lives

- **The site** — <https://www.x-cmd.com/draw> — the editor, the gallery, and the
  template picker.
- **The docs** — <https://www.x-cmd.com/draw/docs/> — this page and its
  neighbours.
- **The concept, from the link's side** — <https://datalink.ac> — the same
  idea told as "data in the link as context for agents, vision for humans".
- **The repository** — <https://github.com/x-cmd/draw> — the library, the
  templates, the skill.
