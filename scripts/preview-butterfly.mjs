import { draw, svgToPng } from '../src/lib.ts';
import { writeFileSync } from 'node:fs';
const CASES = {
  'bf-basic': 'type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6',
  'bf-track': 'type=butterfly&t=track&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6',
  'bf-line': 'type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&line=Rate:12,18,9,22,15,11',
};
for (const [name, q] of Object.entries(CASES)) {
  const { svg } = draw(q);
  writeFileSync(`/tmp/${name}.svg`, svg);
  const flat = svg.replace(/(<svg[^>]*>)/, '$1<rect width="100%" height="100%" fill="#ffffff"/>');
  writeFileSync(`/tmp/${name}.png`, await svgToPng(flat, 'light'));
  console.log(`/tmp/${name}.png`);
}
