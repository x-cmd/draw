// 预览:带标注的那两张(评论气泡躲开图里的字)—— #185。
// 用法: npx tsx scripts/preview-anno.mjs
import { renderMindmapFromUrl } from '../src/render/mindmap.ts';
import { renderArchmapFromUrl } from '../src/render/archmap.ts';
import { injectAnnos, parseAnnos } from '../src/render/anno.ts';
import { svgToPng } from '../src/render/png.ts';
import { writeFileSync } from 'node:fs';

const CASES = {
  // 导图:气泡没指定位置(自己挑)⇒ 原来压在「Agents」上
  'anno-mindmap': {
    fn: renderMindmapFromUrl,
    q: 'n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560',
    anno: '_note=18,30;the layer that grew fastest',
  },
  // 架构图:气泡没指定位置 ⇒ 原来压住 API Gateway 的「auth」
  'anno-archmap': {
    fn: renderArchmapFromUrl,
    q: 'n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache&w=560',
    anno: '_note=48,49;authorised here',
  },
};

for (const [name, c] of Object.entries(CASES)) {
  try {
    const { svg } = c.fn(new URL('http://x/draw?' + c.q));
    const withAnno = injectAnnos(svg, parseAnnos(new URLSearchParams(c.anno)));
    writeFileSync(`/tmp/${name}.svg`, withAnno);
    writeFileSync(`/tmp/${name}.png`, await svgToPng(withAnno, 'light'));
    console.log(`/tmp/${name}.png`);
  } catch (e) {
    console.log(`${name}: 渲染失败 — ${e.message}`);
  }
}
