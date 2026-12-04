---
x-title: ไทย — draw quick start
x-desc: 'กราฟ SVG สำหรับยุค AI: endpoint เดียว `/draw?type=.'
x-sidebar: quick start
x-keywords: draw, quickstart, svg, chart
---

# draw — กราฟ SVG ที่ข้อมูลอยู่ใน URL

กราฟ SVG สำหรับยุค AI: endpoint เดียว `/draw?type=...` ข้อมูลอยู่ใน URL และมี `<metadata>` ที่เครื่องอ่านได้ในทุกผลลัพธ์ ระบบสไตล์ตามสเปกดีไซเนอร์ มีหลายVariant ต่อชนิดกราฟ

## ตัวอย่าง

```text
https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2
```

[![pie](https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2)](https://x-cmd.com/draw/explore?type=pie&labels=A,B&values=3,2)

## 3 วิธีใช้งาน

**บริการโฮสต์ (ไม่ต้องติดตั้ง)** · **ไลบรารี npm + CLI (ออฟไลน์, ซิงค์)** · Deno:

```ts
import { draw } from "jsr:@x-cmd/draw";
const { svg } = draw({ type: "pie", labels: "A,B", values: "3,2" });
```

## Endpoint

<table>
<thead><tr><th>type</th><th></th></tr></thead>
<tbody>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>pie</code></td><td>โดนัท; <code>donut=0</code> = วงกลมเต็ม<br><br><strong><u>≤100 หมวด (>9 → Other)</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language"><img src="https://x-cmd.com/draw?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language" alt="pie example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>bar</code></td><td>แท่งแนวตั้งกลุ่ม; <code>stack=1</code> ซ้อน<br><br><strong><u>≤30 กลุ่ม</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6"><img src="https://x-cmd.com/draw?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6" alt="bar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>hbar</code></td><td>แท่งแนวนอน (อันดับ)<br><br><strong><u>≤30 แท่ง</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area"><img src="https://x-cmd.com/draw?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area" alt="hbar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>line</code></td><td>เส้นเรียบ + ไล่เฉด / หลายเส้น<br><br><strong><u>≤60 จุด</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars"><img src="https://x-cmd.com/draw?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars" alt="line example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>area</code></td><td>พื้นที่ / หลายพื้นที่<br><br><strong><u>≤60 จุด</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads"><img src="https://x-cmd.com/draw?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads" alt="area example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>radar</code></td><td>เรดาร์<br><br><strong><u>3–12 แกน</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8"><img src="https://x-cmd.com/draw?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8" alt="radar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>gauge</code></td><td>เกจ (ส่วนโค้ง 240° ค่ากลาง)<br><br><strong><u>value+max; วง ≤8</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100"><img src="https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100" alt="gauge example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>scatter</code></td><td>กระจาย สองแกนตัวเลข ค่าลบได้<br><br><strong><u>x=&y=, ≤200 จุด</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency"><img src="https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency" alt="scatter example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>combo</code></td><td>แท่ง (<code>series=</code>) + เส้น (<code>line=</code>); สองแกนเมื่อต่าง 5×<br><br><strong><u>≤30 กลุ่ม, ≤6 ชุด</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads"><img src="https://x-cmd.com/draw?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads" alt="combo example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>sankey</code></td><td>แผนภาพการไหลตามความกว้าง<br><br><strong><u>labels=+links=A>B:30, ≤24 โหนด</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel"><img src="https://x-cmd.com/draw?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel" alt="sankey example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>qr</code></td><td>คิวอาร์โค้ด<br><br><strong><u>d≤1000 อักขระ, fg/bg, title/unit</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me"><img src="https://x-cmd.com/draw?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me" alt="qr example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
</tbody>
</table>

โค้ด Apache-2.0; ฟอนต์ OFL — [README (EN)](../../../README.md)
