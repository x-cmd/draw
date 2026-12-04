---
x-title: Türkçe — draw quick start
x-desc: 'Yapay zekâ çağı için SVG grafikler: tek endpoint `/draw?type=.'
x-sidebar: quick start
x-keywords: draw, quickstart, svg, chart
---

# draw — Verileri URL’de taşıyan SVG grafikler

Yapay zekâ çağı için SVG grafikler: tek endpoint `/draw?type=...`, veriler URL’de ve her çıktıda makine tarafından okunabilir `<metadata>`. Stil sistemi bir tasarım spesifikasyonunu izler; her grafik türü için çeşitli varyantlar.

## Önizleme

```text
https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2
```

[![pie](https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2)](https://x-cmd.com/draw/explore?type=pie&labels=A,B&values=3,2)

## Üç kullanım yolu

**Hosted servis (kurulum yok)** · **npm kütüphanesi + CLI (çevrimdışı, eşzamanlı)** · Deno:

```ts
import { draw } from "jsr:@x-cmd/draw";
const { svg } = draw({ type: "pie", labels: "A,B", values: "3,2" });
```

## Endpoint’ler

<table>
<thead><tr><th>type</th><th></th></tr></thead>
<tbody>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>pie</code></td><td>Halka; <code>donut=0</code> = dolu pasta<br><br><strong><u>≤100 sınıf (>9 → Other)</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language"><img src="https://x-cmd.com/draw?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language" alt="pie example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>bar</code></td><td>Gruplu kolonlar; <code>stack=1</code> istifli<br><br><strong><u>≤30 grup</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6"><img src="https://x-cmd.com/draw?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6" alt="bar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>hbar</code></td><td>Yatay çubuklar (sıralama)<br><br><strong><u>≤30 çubuk</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area"><img src="https://x-cmd.com/draw?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area" alt="hbar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>line</code></td><td>Pürüzsüz çizgi + gradyan / çoklu çizgi<br><br><strong><u>≤60 nokta</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars"><img src="https://x-cmd.com/draw?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars" alt="line example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>area</code></td><td>Alan / çoklu alan<br><br><strong><u>≤60 nokta</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads"><img src="https://x-cmd.com/draw?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads" alt="area example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>radar</code></td><td>Radar<br><br><strong><u>3–12 eksen</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8"><img src="https://x-cmd.com/draw?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8" alt="radar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>gauge</code></td><td>Gösterge (240° yay, merkezde değer)<br><br><strong><u>value+max; halka ≤8</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100"><img src="https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100" alt="gauge example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>scatter</code></td><td>Saçılım, iki sayısal eksen, negatif ok<br><br><strong><u>x=&y=, ≤200 nokta</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency"><img src="https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency" alt="scatter example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>combo</code></td><td>Kolon (<code>series=</code>) + çizgi (<code>line=</code>); 5× farktan itibaren çift eksen<br><br><strong><u>≤30 grup, ≤6 seri</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads"><img src="https://x-cmd.com/draw?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads" alt="combo example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>sankey</code></td><td>Akış diyagramı (kalınlık = miktar)<br><br><strong><u>labels=+links=A>B:30, ≤24 düğüm</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel"><img src="https://x-cmd.com/draw?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel" alt="sankey example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>qr</code></td><td>QR kod<br><br><strong><u>d≤1000 karakter, fg/bg, title/unit</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me"><img src="https://x-cmd.com/draw?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me" alt="qr example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
</tbody>
</table>

Kod Apache-2.0; fontlar OFL — [README (EN)](../../../README.md)
