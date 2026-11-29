// 预览:wavedrom 那两张(模拟波折线/位域图)—— #188。
// 用法: npx tsx scripts/preview-wavedrom.mjs
import { renderWavedrom } from '../src/render/wavedrom.ts';
import { svgToPng } from '../src/render/png.ts';
import { writeFileSync } from 'node:fs';

const CASES = {
  'wd-analog': '{"signal":[{"name":"analog","wave":["pw",{"d":["m",0,0,"l",2,2,"l",4,0]}]}]}',
  'wd-reg': '{"reg":[{"bits":7,"name":55,"attr":["OPIVI"]},{"bits":5,"name":"vd","type":2},{"bits":3,"name":3},{"bits":5,"name":"simm5","type":5},{"bits":5,"name":"vs2","type":2},{"bits":1,"name":"vm"},{"bits":6,"name":"funct6"}]}',
  'wd-basic': '{"signal":[{"name":"clk","wave":"p...."},{"name":"Data","wave":"x345x","data":["head","body","tail"]},{"name":"Request","wave":"01..0"}]}',
};

for (const [name, src] of Object.entries(CASES)) {
  try {
    const svg = await renderWavedrom(src, { scheme: 'dark' });
    writeFileSync(`/tmp/${name}.svg`, svg);
    writeFileSync(`/tmp/${name}.png`, await svgToPng(svg, 'dark'));
    console.log(`/tmp/${name}.png`);
  } catch (e) {
    console.log(`${name}: 渲染失败 — ${e.message}`);
  }
}
