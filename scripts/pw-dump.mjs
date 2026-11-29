import { renderWavedrom } from '../src/render/wavedrom.ts';
const svg = await renderWavedrom(process.argv[2], { scheme: 'dark' });
console.log(svg.replace(/<defs>[\s\S]*?<\/defs>/, '<defs…/>'));
