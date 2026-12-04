---
x-title: draw quick start — up and running in 3 minutes (URL / npm / Deno)
x-desc: 'Fastest paths into x-cmd/draw: build a URL and render, npm library + CLI offline, Deno zero-permission sandbox. Complete chart-type table at the end.'
x-sidebar: quick start
x-keywords: draw, quickstart, svg, chart, url, npm, deno, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw quick start'
      inLanguage: 'en'
      about: 'x-cmd/draw quick start'
---

# draw quick start — up and running in 3 minutes

All the data lives in the URL; rendering is just assembling params:

```text
https://x-cmd.com/draw?type=pie&labels=TS,Py,Go&values=48,23,9&title=Stars
```

Open it in a browser for the SVG; `<img src>` and Markdown `![]()` work the same way.

Every example on this page is a click-to-explore link — the image is the SVG, a click opens the `/explore` app to hover the data, tweak the params and edit the values.

## Three paths

**1. Hosted service (zero install)** — build a URL, done. See above.

**2. npm library + CLI (offline)**

```sh
npm install @x-cmd/draw
draw --type pie --labels "TS,Py,Go" --values "48,23,9" --out pie.svg
```

```ts
import { draw } from '@x-cmd/draw';
const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });  // sync, no network
```

**3. Deno (JSR, zero-permission sandbox)**

```ts
import { draw } from "jsr:@x-cmd/draw";
const { svg } = draw({ type: "pie", labels: "A,B", values: "3,2" });
```

**PNG output** — any chart URL can rasterize instead: append `&format=png` (`scale=1–3` for retina; `scheme` is baked — omitting it means light; the embedded font subset is latin-only for now). The CLI picks it by extension: `--out chart.png`.

Deeper docs: [overview](../01-what-is-draw/en.md), [styles](../03-styles/en.md), [self-hosting](../05-self-hosting/en.md), per-type references from [pie](../../2-data-charts/01-pie/en.md).

## The complete table (13 types)

<table>
<thead><tr><th>type</th><th>chart</th></tr></thead>
<tbody>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>pie</code></td><td>donut; <code>donut=0</code> for a solid pie<br><br><strong><u>≤100 categories (>9 auto-merge into Other)</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language"><img src="https://x-cmd.com/draw?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language" alt="pie example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>bar</code></td><td>grouped columns; multi-series with <code>stack=1</code> for stacked<br><br><strong><u>≤30 groups</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6"><img src="https://x-cmd.com/draw?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6" alt="bar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>hbar</code></td><td>horizontal bars (rankings; labels left, values right)<br><br><strong><u>≤30 bars, single series (some styles take two)</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area"><img src="https://x-cmd.com/draw?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area" alt="hbar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>line</code></td><td>smooth line + gradient area / multi-line<br><br><strong><u>≤60 points</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars"><img src="https://x-cmd.com/draw?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars" alt="line example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>area</code></td><td>area / multi-series area (gradient fill)<br><br><strong><u>≤60 points</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads"><img src="https://x-cmd.com/draw?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads" alt="area example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>radar</code></td><td>radar chart<br><br><strong><u>3–12 axes</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8"><img src="https://x-cmd.com/draw?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8" alt="radar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>gauge</code></td><td>gauge (240° arc + center value)<br><br><strong><u><code>value</code>+<code>max</code> (default 100), value ≤ max; multi-ring ≤8</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100"><img src="https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100" alt="gauge example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>scatter</code></td><td>scatter (two numeric axes, negatives supported; no value labels by default)<br><br><strong><u><code>x=&y=</code>, ≤200 points</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency"><img src="https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency" alt="scatter example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>combo</code></td><td>bars (<code>series=</code>) + line (<code>line=</code>) in one chart; <code>stack=1</code> to stack the bars<br><br><strong><u>≤30 groups, ≤6 series total</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads"><img src="https://x-cmd.com/draw?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads" alt="combo example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>sankey</code></td><td>flow diagram with weighted bands<br><br><strong><u><code>labels=</code>+<code>links=A>B:30</code>, ≤24 nodes/60 links</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel"><img src="https://x-cmd.com/draw?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel" alt="sankey example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>qr</code></td><td>QR code<br><br><strong><u><code>d</code>=text (≤1000 chars), <code>fg</code>/<code>bg</code> colors, <code>title</code>/<code>unit</code> captions</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me"><img src="https://x-cmd.com/draw?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me" alt="qr example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>quadrant</code></td><td>2×2 matrix, or just two crossed axes; cells <code>quadrants=</code>, points <code>items=name@x,y</code><br><br><strong><u>exactly 4 cells; point coordinates 0..1</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Prioritisation&ylabel=Value&xlabel=Cost&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform@0.18,0.82;AI@0.38,0.55;Partners@0.62,0.28;Brand@0.78,0.12"><img src="https://x-cmd.com/draw?type=quadrant&frame=cross&title=Prioritisation&ylabel=Value&xlabel=Cost&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform@0.18,0.82;AI@0.38,0.55;Partners@0.62,0.28;Brand@0.78,0.12" alt="quadrant example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>compass</code></td><td>four labelled arrows around a centre (<code>up=</code> <code>right=</code> <code>down=</code> <code>left=</code>)<br><br><strong><u>at least one direction</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=compass&title=Four%20options&center=Core&up=Invest:grow%20share&right=Hold:protect%20cash&down=Shrink:cut%20cost&left=Exit:free%20resources"><img src="https://x-cmd.com/draw?type=compass&title=Four%20options&center=Core&up=Invest:grow%20share&right=Hold:protect%20cash&down=Shrink:cut%20cost&left=Exit:free%20resources" alt="compass example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
</tbody>
</table>
