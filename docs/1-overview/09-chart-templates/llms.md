---
name: docs/1-overview/09-chart-templates
description: 'Chart templates and parameter replacement in x-cmd/draw — a template is a complete chart (palette, grid, axis, series types, labels and data); opening it is an example in itself, and the URL carries only what you changed as a flat path→value parameter set. tpl=<id>&d=<patch> keeps chart URLs short and editable; templates live in .x-cmd/clawhub/gallery/echart/ and are indexed in .x-cmd/clawhub/gallery/index.tsv.'
type: reference
---

# Core Content

core_features:

  - `?tpl=<id>` — the template alone renders that chart; `d=` is the **patch** (path → value) that replaces parts of it
  - Patch paths are **ECharts vocabulary** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ any attribute can be replaced
  - The template holds the data — the link never repeats it ⇒ ~70 characters per chart
  - Style layers: `tpl=trend-line.compact`, `tpl=trend-line.labels`, composable (`trend-line.compact.labels`)
  - Templates ship in the repo at `.x-cmd/clawhub/gallery/echart/`; `.x-cmd/clawhub/gallery/index.tsv` is the generated index
  - `npm run templates` regenerates the bundled copy + index; `npm run templates:check` fails when stale
  - Same idea from the link's side: https://datalink.ac

# Key Information

highlights:

  - **Short** — a two-series trend is ~292 chars instead of ~4,000; charts that used to need 12–15 KB of query string now fit in a README badge or an issue comment
  - **Self-describing** — an agent reading the link knows the title, the labels, the series names and every value; no image fetch, no vision token
  - **Editable** — change `title.text` to translate, `series[0].data` to correct a figure, `graphic[0].style.text` to re-source
  - **Backward compatible** — without `tpl=`, `d=` still means "the whole option", exactly as before
  - The rendered SVG's `<metadata>` carries `{template, payload}` instead of the whole option when a template is used
  - Query strings are percent-encoded (the edge rejects raw non-ASCII with a 400); the browser's address bar shows the decoded Chinese anyway

# Use Cases

  - Publishing a chart in a README, issue, PR or chat message where the old link was too long to survive
  - Letting an agent read a chart's numbers directly from the link instead of OCR-ing an image
  - Translating or correcting a published chart by editing one URL, with no re-export
  - Shipping a **skill** that carries templates: the agent reads `index.tsv`, picks a template, writes the payload
  - Contributing a template: drop a `<name>.echart.json` + `<name>.README.md` into `.x-cmd/clawhub/gallery/echart/` and open a PR
