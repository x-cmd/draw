// 预览:导图/架构图那两张(分支线压字、note 气泡压副标题)—— #185。
// 用法: npx tsx scripts/preview-source.mjs
import { renderMindmapFromUrl } from '../src/render/mindmap.ts';
import { renderArchmapFromUrl } from '../src/render/archmap.ts';
import { svgToPng } from '../src/render/png.ts';
import { writeFileSync } from 'node:fs';

const ARCH_Q = 'n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&e=b=Data%20Layer';

const CASES = {
  'mm-radial': { fn: renderMindmapFromUrl, q: 'n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560' },
  'mm-tree': { fn: renderMindmapFromUrl, q: 'n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560' },
  'mm-organic': { fn: renderMindmapFromUrl, q: 'n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560' },
  'arch-base': { fn: renderArchmapFromUrl, q: 'n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache&w=560' },
};

for (const [name, c] of Object.entries(CASES)) {
  try {
    const { svg } = c.fn(new URL('http://x/draw?' + c.q));
    writeFileSync(`/tmp/${name}.svg`, svg);
    writeFileSync(`/tmp/${name}.png`, await svgToPng(svg, 'light'));
    console.log(`/tmp/${name}.png`);
  } catch (e) {
    console.log(`${name}: 渲染失败 — ${e.message}`);
  }
}
