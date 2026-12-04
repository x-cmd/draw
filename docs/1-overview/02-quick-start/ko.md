---
x-title: 한국어 — draw quick start
x-desc: 'AI 시대의 SVG 차트 생성: 단일 엔드포인트 `/draw?type=.'
x-sidebar: quick start
x-keywords: draw, quickstart, svg, chart
---

# draw — 데이터가 URL에 담긴 SVG 차트

AI 시대의 SVG 차트 생성: 단일 엔드포인트 `/draw?type=...`, 데이터는 URL 안, 모든 출력에 머신 판독 가능한 `<metadata>` 포함. 스타일 시스템은 디자인 사양을 따르며 차트 유형별 여러 변형 제공.

## 미리보기

```text
https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2
```

[![pie](https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2)](https://x-cmd.com/draw/explore?type=pie&labels=A,B&values=3,2)

## 3가지 사용 방법

**호스티드 서비스(설치 불필요)** · **npm 라이브러리 + CLI(오프라인·동기)** · Deno:

```ts
import { draw } from "jsr:@x-cmd/draw";
const { svg } = draw({ type: "pie", labels: "A,B", values: "3,2" });
```

## 엔드포인트

<table>
<thead><tr><th>type</th><th></th></tr></thead>
<tbody>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>pie</code></td><td>도넛; <code>donut=0</code> = 원형<br><br><strong><u>≤100개(>9는 Other 병합)</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language"><img src="https://x-cmd.com/draw?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language" alt="pie example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>bar</code></td><td>묶은 세로 막대; <code>stack=1</code> 누적<br><br><strong><u>≤30그룹</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6"><img src="https://x-cmd.com/draw?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6" alt="bar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>hbar</code></td><td>수평 막대(랭킹)<br><br><strong><u>≤30개</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area"><img src="https://x-cmd.com/draw?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area" alt="hbar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>line</code></td><td>부드러운 선 + 그라데이션/다중 선<br><br><strong><u>≤60점</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars"><img src="https://x-cmd.com/draw?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars" alt="line example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>area</code></td><td>면적 / 다중 면적<br><br><strong><u>≤60점</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads"><img src="https://x-cmd.com/draw?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads" alt="area example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>radar</code></td><td>레이더<br><br><strong><u>3–12축</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8"><img src="https://x-cmd.com/draw?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8" alt="radar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>gauge</code></td><td>게이지(240° 호, 중앙 값)<br><br><strong><u>value+max; 링 ≤8</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100"><img src="https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100" alt="gauge example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>scatter</code></td><td>산점도, 두 숫자 축, 음수 가능<br><br><strong><u>x=&y=, ≤200점</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency"><img src="https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency" alt="scatter example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>combo</code></td><td>막대(<code>series=</code>)+선(<code>line=</code>); 5× 차이부터 이중 축<br><br><strong><u>≤30그룹, ≤6계열</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads"><img src="https://x-cmd.com/draw?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads" alt="combo example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>sankey</code></td><td>플로우 다이어그램(폭=량)<br><br><strong><u>labels=+links=A>B:30, ≤24노드</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel"><img src="https://x-cmd.com/draw?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel" alt="sankey example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>qr</code></td><td>QR 코드<br><br><strong><u>d≤1000자, fg/bg, title/unit</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me"><img src="https://x-cmd.com/draw?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me" alt="qr example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
</tbody>
</table>

코드 Apache-2.0; 글꼴 OFL — [README (EN)](../../../README.md)
