import { renderEchartsFromUrl, echartTemplateCatalog } from '../src/lib.js';
import { writeFileSync } from 'node:fs';
for (const c of echartTemplateCatalog()) {
  for (const scheme of ['light', 'dark']) {
    const r = await renderEchartsFromUrl(new URL(`https://x-cmd.com/draw/echarts?tpl=${c.id}&scheme=${scheme}&w=960&h=540`));
    const black = (r.svg.match(/fill="rgb\(0,0,0\)"(?![^>]*fill-opacity="0")/g) ?? []).length;
    if (black) console.log(`✗ ${c.id} ${scheme}: black fills=${black}`);
  }
  const r = await renderEchartsFromUrl(new URL(`https://x-cmd.com/draw/echarts?tpl=${c.id}&scheme=dark&w=960&h=540`));
  writeFileSync(`/tmp/tpl-${c.id}.svg`, r.svg);
}
console.log('scan done');
