---
x-title: Chart templates and parameter replacement — short links, editable charts, contributable templates
x-desc: 'A chart template is a complete chart — palette, grid, axis, series types, labels and data. Opening it is an example in itself; the URL then carries only what you changed, as a flat map of paths to values. Short links, editable charts, and the same picture either way.'
x-sidebar: overview
x-keywords: datalink, template, url, short link, editable data, chart template, x-cmd/draw, agent, ai context
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Chart templates and parameter replacement — short links, editable charts, contributable templates'
      inLanguage: 'en'
      about: 'How x-cmd/draw keeps chart URLs short and editable with chart templates, and how to contribute one'
---

# Chart templates and parameter replacement

> **The template carries the picture; the link carries your change.**
> The same idea, told from the link's side: [datalink.ac](https://datalink.ac).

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

## 2. The split: the template carries the picture, the link carries the change

A chart template is **a complete chart** — palette, fonts, grid, axis styling,
series types, labels, legend, *and the data*. Open it and you get that chart:
`?tpl=trend-line` renders it, exactly as it is.

The link then carries only **what you changed**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

That is the whole mechanism:

- **The template is the default.** Opening it *is* an example — a ready-made chart
  with a URL of a few dozen characters.
- **The parameters replace.** `d=` is a flat map from *paths inside the option* to
  values; what it names is replaced, everything else stays as the template has it.
- **Paths are ECharts vocabulary** (`title.text`, `xAxis.data`, `series[0].data`)
  ⇒ an agent needs no new syntax, a human can edit it by hand.
- **Any attribute can be replaced** — the template says where the content lives,
  it does not fence it in.

### The parameter set

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

One form, one link: **the template plus what you changed.** The template is
always there — the editor shows it in the panel next to the chart — so the link
never has to repeat the data.

## 3. Six charts, six short links

Each of these is one link. Open it and you get that chart; change one number in
the link and the chart follows.

**A trend with two series** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**A heatmap of release times** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Bars and a ratio on two axes** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**A labelled scatter** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**A flow** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**A timeline** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Customising one is a matter of naming the path:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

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
