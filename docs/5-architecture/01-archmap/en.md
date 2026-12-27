---
x-title: Architecture diagram — you place the cells, the engine routes
x-desc: 'x-cmd/draw architecture diagram (`/draw/archmap`). Grid-placed nodes, engine-routed edges, boundary groups. Params: `n=` node (`id;type;label[;sub][;pos]`), `e=` edge (`from;to[;label][;variant]`), `b=` boundary (`label;id id`), `t=` style (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: architecture diagram
x-keywords: architecture diagram, 架构图, draw, svg, topology, system design, kubernetes
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw architecture diagram'
      inLanguage: 'en'
      about: 'x-cmd/draw 01-archmap'
---

# Architecture diagram — you place the cells, the engine routes

You name the boxes and say which one points at which. The engine sizes the
boxes, packs them onto the grid you gave, routes the lines around them and
draws the boundary groups. Nothing is positioned by hand.

## Examples (what you see is what the URL gives; click to explore)

### A three-tier web app

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

The `Data Layer` box is a **boundary**: the two nodes named in it are boxed
together, so the reader sees which tier owns what.

### The same diagram in the other two styles

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` drops the fills and leaves line art — the one that survives a
photocopy. `soft` (below) is the pastel version:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### A Kubernetes topology with a namespace boundary

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parameters

| param | meaning | default |
|---|---|---|
| `n=` | a node: `id;type;label[;sublabel][;position]` — repeat for each node | — |
| `e=` | an edge: `from;to[;label][;variant]` | — |
| `b=` | a boundary: `label;id id …` | — |
| `t=` | style: `base`, `mono` (line art) or `soft` (pastel) | `base` |
| `grid=` | force the grid to 1–12 columns | auto |
| `title=` | diagram title | — |
| `w=` / `h=` | minimum width / height | natural size |
| `v=` | freeze the response at a version | latest |

## 2. A newer look: `/draw/arch2`

Same URL model (`n=` / `e=` / `b=`), different face — the node types get
colours, each node carries a type badge, and the diagram ends with a legend:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` is unchanged and stays where it is; `/draw/arch2` is the one
to reach for when the diagram is going in front of people. In v2 the boundary
frames are coloured — pick one with an optional third field
(`b=AWS Region;cdn lb api;9`), or let draw choose a colour the node types
are not using. Edges that have to go around a box stay inside the frame they
belong to.

## 3. The node line

```
n=id;type;label[;sublabel][;position]
```

- **id** — the name you use in `e=` and `b=`. Letters, digits, dot, dash,
  underscore; it may not start with a digit or a punctuation mark.
- **type** — what the box is, which decides its colour and its icon:

| type | it is |
|---|---|
| `fe` | front end — browser, app, UI |
| `be` | back end — service, worker, API |
| `db` | database — Postgres, Redis, a store |
| `cloud` | cloud or managed service |
| `ext` | external system — a third party |
| `sec` | security — auth, gateway, WAF |
| `bus` | bus — queue, topic, stream |
| `svc` | generic service |

- **label** — the text in the box.
- **sublabel** — the smaller second line, optional.
- **position** — where the box goes, optional. A grid cell `r0c1` (row 0,
  column 1) or `r0c1w2` to span two columns; or pixels `p40,80` or
  `p40,80,120x48` for an exact box.

Leave the position out and the engine packs the boxes itself, in the order
you gave them (`/draw/arch2` does better: it lays the graph out in layers —
ranked by dependency, few crossings — see
[diagram URLs](../../1-overview/06-diagram-urls/en.md)).

## 4. The edge line

```
e=from;to[;label][;variant]
```

- **from** / **to** — node ids. Both must exist.
- **label** — text on the line.
- **variant** — `main` for the line that carries the main flow, `dash` for a
  secondary one.

## 5. The boundary line

```
b=label;id id …
```

Everything named after the semicolon is boxed together under the label. A
boundary with no members is a 400.

## 6. The spec as JSON (`?d=`)

A diagram can also be written as one JSON document handed over in `?d=`.
**The JSON shape is the shape `<metadata>` reads back** ⇒ a stored spec can be
drawn again as it is.

```json
{
  "type": "archmap",
  "title": "The life of a request",
  "nodes": ["web;fe;Browser;r0c0", "gw;be;API Gateway;r1c0"],
  "edges": ["web;gw;GET /draw"],
  "boundaries": ["Data Layer;pg cache"]
}
```

- Nodes, edges and boundaries take either form: the **compact string** above
  (same grammar as the URL) or the expanded object
  (`{"id":"web","type":"fe","label":"Browser","pos":"r0c0"}`).
- A position is a grid cell (`pos: "r0c0"`) or pixels (`p40,80`).

## 7. A diagram that moves (`story`)

Add a `story` to the spec and the diagram **moves by itself**:

```json
{
  "type": "archmap",
  "nodes": ["web;fe;Browser;r0c0", "gw;be;API Gateway;r1c0"],
  "edges": ["web;gw;GET /draw"],
  "story": {
    "steps": [
      { "caption": "The browser asks", "reveal": ["web"] },
      { "caption": "The gateway takes it", "reveal": ["gw"], "pulse": [{ "edge": "web->gw", "label": "GET /draw" }] }
    ]
  }
}
```

A step does four things:

| field | meaning |
|---|---|
| `reveal` | the elements this step **talks about** (node id as is; edge as `from->to`; boundary by its name) — they get a flash of a ring |
| `focus` | the elements this step **focuses** — the rest step back into the background (they do not disappear) |
| `pulse` | send a dot along an edge (`edge` / `label` / `dur` / `reverse`) |
| `caption` | one sentence for this step — drawn under the diagram |

**The whole picture is there from the first frame**: what a step does not talk
about is not hidden, it is **dimmed** (still legible) — and the same goes for
the edges: an edge that has not been animated yet is dim, not missing.
The reader sees the full picture immediately; the story points at parts of it
rather than making them wait for it to grow.

**Two channels** (`?animation=`):

| value | meaning |
|---|---|
| `never` | nothing moves at all (a still: mail, print, screenshots) |
| `only-start` | the entrance only (it settles, then stays still) |
| `only-flow` | the breathing only (a slow flow keeps it alive) |
| `both` (default) | both |

- **start (the entrance)**: the first two or three seconds settle the picture.
- **flow (the breathing)**: after that, a slow movement keeps going — **one small
  particle drifts along each edge** (data in flight), and when a story pulse
  arrives, a ring opens on the destination node. The frequency is deliberately
  low (seconds per round): it is "aliveness", not animation.

- An element nobody names in `reveal` follows its neighbours: an edge follows
  its two ends, a boundary box follows its **last** member (a box that appears
  before its members is empty; one that appears after is hanging in the air).
- Every id the story names must exist ⇒ a typo is a 400 (never a silently
  missing piece).
- A step lasts 1.6 s (`story.stepDur` changes that); the reveal fades in and
  rises over 0.35 s.

The SVG carries a **SMIL timeline**: it loops on its own in a GitHub README,
and the **Play @X-CMD** badge in the corner opens `/draw/play` — a page that
steps through it in the browser, with no server-side rendering.

```text
https://x-cmd.com/draw/archmap?d=<that JSON>
```

**What each side does** (consistency comes from the same data, not the same
technology):

| | the README side (SMIL SVG) | the web side (`/draw/play`) |
|---|---|---|
| who moves it | the browser, on its own (looping) | the browser, at your pace |
| what it can do | reveal, fade, draw a line, data in flight | all of that, plus **the camera pushing in on whatever the step focuses on**, narration, beat markers, keyboard |
| computing | none (the SVG is a static file) | none (the page is a shell, the diagram is a static file) |

⇒ **The web side has to be the stronger one**, or nobody clicks through.
The camera is exactly the kind of thing SMIL cannot do.

**The SVG is the artefact, not an intermediate**: what comes out is one
self-contained static file — GitHub, a CDN, a repository, anywhere. The player
fetches that file and needs no computing at all.

## 8. A base file plus a change (`?src=`)

Keep the spec in a repository as the **base**, point the link at it, and add a
few changes of your own:

```text
https://x-cmd.com/draw/archmap?src=https://x-cmd.com/draw/scenes/request-life.json&n=gw;be;Gateway&title=My variant
```

- The file behind `src=` is one JSON document (GitHub blob links turn into raw
  automatically; http(s) only; 1MB cap).
- The link **wins** over the base: nodes are matched by `id`, edges by
  `from;to`, boundaries by name. A field you leave out is unchanged; `-` clears
  it.
- An id the base does not have is a 400 (no node gets added behind your back).
- The base can change and the link still works — the base is alive, the link
  only says what this time differs.

Bases you can point at right now:
[request-life.json](https://x-cmd.com/draw/scenes/request-life.json),
[deploy-pipeline.json](https://x-cmd.com/draw/scenes/deploy-pipeline.json),
[review-to-report.json](https://x-cmd.com/draw/scenes/review-to-report.json),
[data-pipeline.json](https://x-cmd.com/draw/scenes/data-pipeline.json),
[auth-flow.json](https://x-cmd.com/draw/scenes/auth-flow.json).

## 9. Pitfalls

- **An edge can only point at a node that exists** — a typo in an id is a
  400, not a silently dropped line.
- **One `n=` per node.** Repeated ids are a 400; every box needs its own id.
- **A boundary lists members by id**, space separated — it does not create
  the nodes.
- **Positions are grid cells, not pixels**, unless you write the `p` form.
  A node without a position is packed by the engine.
- **`grid=` sets the column count** (1–12) for the packed nodes; nodes with
  an explicit cell keep their place.

- **A moving diagram**: SMIL only touches `opacity` / `transform` /
  `stroke-dashoffset` ⇒ when the animation is stripped (some platforms do
  that) the elements fall back to their natural state ⇒ a still picture, not
  half a picture.
- **A system with "reduce motion" on**: the diagram shows its final state
  (everything visible, nothing moving) — CSS `!important` wins over SMIL.
