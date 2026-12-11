import { renderEchartsFromUrl } from '../src/lib.js';
import { execFileSync } from 'node:child_process';
const cs = JSON.parse(execFileSync('gh', ['api','repos/x-cmd/gallery/issues/19/comments','--paginate'], { encoding:'utf8', maxBuffer: 1<<26 }));
let bad = 0, n = 0;
for (const c of cs) {
  const b = c.body;
  const m = /https:\/\/(?:www\.)?x-cmd\.com\/draw\/echarts\?tpl=([a-z0-9-]+)/.exec(b);
  if (!m) continue;
  const tpl = m[1];
  for (const mobile of [false, true]) {
    const r = await renderEchartsFromUrl(new URL(`https://x-cmd.com/draw/echarts?tpl=${tpl}${mobile?'&m=1':''}`));
    const tag = /<svg[^>]*width="(\d+)" height="(\d+)"/.exec(r.svg);
    const w = Number(tag?.[1]), h = Number(tag?.[2]);
    const over: string[] = [];
    for (const tm of r.svg.matchAll(/<text[^>]*x="(-?[\d.]+)"[^>]*y="(-?[\d.]+)"[^>]*>([^<]*)</g)) {
      const x = Number(tm[1]), y = Number(tm[2]);
      if (x < -2 || x > w + 2 || y < -2 || y > h + 2) over.push(`${tm[3].slice(0,12)}@${Math.round(x)},${Math.round(y)}`);
    }
    n += 1;
    if (over.length) { bad += 1; console.log(`${mobile?'·手机':'  '} ${tpl.padEnd(26)} 出界 ${over.length}: ${over.slice(0,3).join(' ')}`); }
  }
}
console.log(`共 ${n} 张 · 有文字出界的 ${bad} 张`);
