import { readFileSync } from 'node:fs';
import { parseAnnos, textBoxesOf, annoLayer } from '../src/render/anno.ts';
const svg = readFileSync('/tmp/arch-base.svg', 'utf8');
const boxes = textBoxesOf(svg);
console.log('boxes', boxes.length);
const annos = parseAnnos(new URLSearchParams('_note=48,49;authorised here'));
console.log('annos', JSON.stringify(annos));
const layer = annoLayer(annos, { x: 0, y: 0, w: 560, h: 286 }, 1, { avoid: boxes });
console.log(/<rect data-i="0"[^>]*>/.exec(layer)?.[0]);
