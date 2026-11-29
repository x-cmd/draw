import { svgToPng } from '../src/render/png.ts';
import { readFileSync, writeFileSync } from 'node:fs';
const f = process.argv[2]; const out = process.argv[3];
const svg = readFileSync(f, 'utf8');
writeFileSync(out, await svgToPng(svg, 'dark'));
console.log(out);
