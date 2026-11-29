import { readFileSync, writeFileSync } from 'node:fs';
import { svgToPng } from '@x-cmd/draw/render/png';
const svg = readFileSync(process.argv[2], 'utf8');
const flat = svg.replace(/(<svg[^>]*>)/, '$1<rect width="100%" height="100%" fill="#ffffff"/>');
writeFileSync(process.argv[3], await svgToPng(flat, 'light'));
console.log(process.argv[3]);
