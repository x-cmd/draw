import { readFileSync } from 'node:fs';
import { textBoxesOf } from '../src/render/anno.ts';
const svg = readFileSync(process.argv[2], 'utf8');
const boxes = textBoxesOf(svg);
console.log('boxes:', boxes.length);
for (const b of boxes.slice(0, 12)) console.log(JSON.stringify(b));
