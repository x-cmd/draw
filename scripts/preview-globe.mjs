// 球(气泡球 / 正射地球):从 URL 渲一张 SVG 出来(自己看图用)
// 用法:node scripts/preview-globe.mjs <sphere|earth> <url 的 query> <out.svg>
import { writeFileSync } from 'node:fs';
import { globeFromUrl, renderGlobe, GLOBE_R } from '../dist/source.js';
import { earthSceneFromUrl, renderEarthGlobe } from '../dist/source.js';

const DEMO =
  'n=sf;ext;San Francisco;p37.77,-122.42' +
  '&n=la;ext;Los Angeles;p34.05,-118.24' +
  '&n=sea;ext;Seattle;p47.61,-122.33' +
  '&n=nyc;ext;New York;p40.71,-74.01' +
  '&n=chi;ext;Chicago;p41.88,-87.63' +
  '&n=tor;ext;Toronto;p43.65,-79.38' +
  '&n=mex;ext;Mexico City;p19.43,-99.13' +
  '&n=sao;ext;São Paulo;p-23.55,-46.63' +
  '&n=bue;ext;Buenos Aires;p-34.6,-58.38' +
  '&n=lon;ext;London;p51.51,-0.13' +
  '&n=par;ext;Paris;p48.86,2.35' +
  '&n=ber;ext;Berlin;p52.52,13.4' +
  '&n=mad;ext;Madrid;p40.42,-3.7' +
  '&n=rom;ext;Rome;p41.9,12.5' +
  '&n=mos;ext;Moscow;p55.76,37.62' +
  '&n=dxb;ext;Dubai;p25.2,55.27' +
  '&n=mum;ext;Mumbai;p19.08,72.88' +
  '&n=sin;ext;Singapore;p1.35,103.82' +
  '&n=tok;ext;Tokyo;p35.68,139.69' +
  '&n=sha;ext;Shanghai;p31.23,121.47' +
  '&n=sel;ext;Seoul;p37.57,126.98' +
  '&n=syd;ext;Sydney;p-33.87,151.21' +
  '&n=akl;ext;Auckland;p-36.85,174.76' +
  '&e=sf;nyc&e=sf;tok&e=nyc;lon&e=lon;ber&e=lon;par&e=par;dxb' +
  '&e=dxb;sin&e=sin;tok&e=tok;syd&e=syd;akl&e=sao;bue&e=mex;nyc' +
  '&e=sf;sea&e=ber;mos&e=mum;sin&e=sha;tok&e=sel;tok&e=chi;nyc' +
  '&e=la;sf&e=tor;nyc&e=mad;lon&e=rom;par&e=mum;dxb&e=sha;sin';

const mode = process.argv[2] ?? 'sphere';
const qs = !process.argv[3] || process.argv[3] === 'demo' ? DEMO : process.argv[3];
const out = process.argv[4] ?? '/tmp/globe.svg';
const url = new URL(`https://x/draw/${mode}?${qs}`);
const svg = mode === 'earth'
  ? renderEarthGlobe(earthSceneFromUrl(url))
  : renderGlobe(await globeFromUrl(url, GLOBE_R, 42, 'sphere'));
writeFileSync(out, svg);
console.log('wrote', out, svg.length, 'bytes');
