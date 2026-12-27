---
name: docs/5-architecture/01-archmap
description: 'x-cmd/draw architecture diagram (/draw/archmap). Grid-placed nodes, engine-routed edges, boundary groups. Params: n (id;type;label[;sub][;pos]), e (from;to[;label][;variant]), b (label;id id), t (base/mono/soft), grid, title, w/h.'
type: reference
---

# Core Content

core_features:

  - `/draw/archmap` — you place the cells, the engine routes the edges
  - `n=` node: `id;type;label[;sublabel][;position]`, one per node
  - node types: `fe` `be` `db` `cloud` `ext` `sec` `bus` `svc`
  - position: a grid cell `r0c1` (optionally `r0c1w2`) or pixels `p40,80`
  - `e=` edge: `from;to[;label][;variant]` (variant `main` / `dash`)
  - `b=` boundary: `label;id id …` boxes the named nodes together
  - `t=` style: `base` / `mono` / `soft`; `grid=` forces 1–12 columns
  - `?d=` — the whole diagram as one JSON spec (same shape as the `<metadata>` readback)
  - `story` — a step list that makes the diagram move: `reveal` / `focus` / `pulse` / `caption`
  - `?src=` — the spec lives in a file; the URL carries the changes on top (`n=` by id, `e=` by from;to, `b=` by name)

# Key Information

highlights:

  - `/draw/archmap` — you place the cells, the engine routes the edges
  - `n=` node: `id;type;label[;sublabel][;position]`, one per node
  - node types: `fe` `be` `db` `cloud` `ext` `sec` `bus` `svc`
  - position: a grid cell `r0c1` (optionally `r0c1w2`) or pixels `p40,80`
  - `e=` edge: `from;to[;label][;variant]` (variant `main` / `dash`)
  - `b=` boundary: `label;id id …` boxes the named nodes together
  - `t=` style: `base` / `mono` / `soft`; `grid=` forces 1–12 columns
  - `?d=` — the whole diagram as one JSON spec (same shape as the `<metadata>` readback)
  - `story` — a step list that makes the diagram move: `reveal` / `focus` / `pulse` / `caption`
  - `?src=` — the spec lives in a file; the URL carries the changes on top (`n=` by id, `e=` by from;to, `b=` by name)

# Use Cases

use_cases:

  - System and service topology, written by hand or by an AI agent
  - Three-tier web app (browser → CDN → gateway → services → data layer)
  - Kubernetes namespaces and other boundary groups
  - Release and deployment overviews
  - A diagram that explains itself: the SVG plays in a README, `/draw/play` steps through it

# Related Resources

official:
  endpoint: https://x-cmd.com/draw/archmap
  repo: https://github.com/x-cmd/draw
related:
  overview: docs/1-overview/01-what-is-draw/cn.md
  scenes:
    - https://x-cmd.com/draw/scenes/request-life.json
    - https://x-cmd.com/draw/scenes/deploy-pipeline.json
    - https://x-cmd.com/draw/scenes/review-to-report.json
    - https://x-cmd.com/draw/scenes/data-pipeline.json
    - https://x-cmd.com/draw/scenes/auth-flow.json
  showcases: docs/9-showcases/01-github/cn.md
