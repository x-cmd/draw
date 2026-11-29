import { renderWavedrom } from '../src/render/wavedrom.ts';
import { svgToPng } from '../src/render/png.ts';
import { writeFileSync } from 'node:fs';
const variants = {
  'pw-a': '{"signal":[{"name":"analog","wave":["pw",{"d":["m",0,0,"l",1,1,"l",2,0]}]}]}',
  'pw-b': '{"signal":[{"name":"analog","wave":["pw",{"d":["m",0,0,"l",1.25,1,"l",2.5,0]}]}]}',
};
for (const [n, src] of Object.entries(variants)) {
  const svg = await renderWavedrom(src, { scheme: 'dark' });
  const m = /width="(\d+)" height="(\d+)"/.exec(svg);
  writeFileSync(`/tmp/${n}.png`, await svgToPng(svg, 'dark'));
  console.log(n, m && m.slice(1).join('x'), /d="[^"]*"/.exec(svg.slice(-800))?.[0]);
}
