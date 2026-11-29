// 预览:图例那批例子的图,肉眼验收用(#186)。
// 用法: npx tsx scripts/preview-legend.mjs
import { draw, svgToPng } from '../src/lib.ts';
import { renderGanttFromUrl } from '../src/render/gantt.ts';
import { renderGantt2FromUrl } from '../src/render/gantt2.ts';
import { writeFileSync } from 'node:fs';

const CASES = {
  'hbar-rank': {
    type: 'hbar', t: 'rank',
    d: JSON.stringify({
      labels: ['GPT-6 (Astra)', 'GPT-5.6 Sol', 'DeepSeek V4.1 Flash', 'Muse Spark 1.3', 'Claude Fable 5.1'],
      series: [
        { name: '基础得分', values: [35, 31.4, 20.3, 31, 31.9] },
        { name: '搜索增益', values: [35.3, 35.3, 45, 34.3, 29.1] },
      ],
    }),
  },
  'hbar-issue': {
    type: 'hbar', t: 'xcmd-issue',
    d: JSON.stringify({
      labels: ['0-30d', '30-60d', '60-90d', '90-180d'],
      series: [
        { name: '新建', values: [2, 1, 12, 5] },
        { name: '关闭', values: [2, 1, 9, 4] },
      ],
    }),
  },
  'ladder': {
    type: 'ladder', title: '显卡指数(GTX 1080 Ti = 1000)',
    labels: 'RTX 5090,RTX 4090,RTX 4080 SUPER,RTX 5080,RTX 4080',
    values: '3264,2851,2203,2195,2143',
    tiers: 'S,S,A,A,A', w: 900, h: 300,
  },
  'butterfly-ladder': {
    type: 'butterfly-ladder', title: 'NVIDIA vs AMD/Intel',
    left: 'NVIDIA:3264,2851,2203',
    right: 'AMD/Intel:2095,1875,1663',
    llabels: 'GeForce RTX 5090,GeForce RTX 4090,GeForce RTX 4080',
    rlabels: 'Radeon RX 7900 XTX,Radeon RX 7900 XT,Radeon RX 7900 GRE',
    ltiers: 'S,S,A', rtiers: 'S,A,A', w: 1100, h: 620,
  },
  'gantt2': {
    title: '上线计划',
    m: 'gantt\ntitle 上线计划\nsection 设计\n设计:done, 2026-01-02, 2026-01-16\nsection 开发\n开发:active, 2026-01-10, 2026-02-20\nsection 上线\n上线:crit, 2026-02-23, 2026-03-06',
  },
  'gantt': {
    title: '里程碑',
    m: 'gantt\ntitle 里程碑\nsection 立项\n立项:done, 2026-01-02, 2026-01-10\nsection 开发\n开发:active, 2026-01-10, 2026-02-20\nsection 验收\n验收:crit, 2026-02-23, 2026-03-06',
  },
  // ↓ 家族对照:图例该坐哪儿(#186)
  'fam-bar-topright': 'type=bar&t=evil&title=%E5%88%86%E7%BB%84%E6%9F%B1&labels=Jan,Feb,Mar,Apr,May&series=Revenue:42,58,41,62,54&series=Cost:22,38,21,42,24',
  'fam-line-topleft': 'type=line&t=shadcn&title=%E6%8A%98%E7%BA%BF&labels=Mon,Tue,Wed,Thu,Fri&series=Draw:12,18,16,29,22&series=QC:8,11,9,14,12',
  'fam-line-topright': 'type=line&t=evil&title=%E6%8A%98%E7%BA%BF&labels=Mon,Tue,Wed,Thu,Fri&series=Draw:12,18,16,29,22&series=QC:8,11,9,14,12',
  'fam-pie-bottom': {
    type: 'pie', t: 'evil', title: 'Browser market',
    labels: 'Chrome,Safari,Firefox,Edge,Other', values: '275,200,187,173,90',
  },
  'fam-pie-right': {
    type: 'pie', t: 'revenue', title: 'Revenue', unit: 'orders',
    labels: 'Direct,Marketplace,Wholesale,Affiliate', values: '52400,38900,24150,16300',
  },
  'fam-sankey': {
    type: 'sankey', title: '营销漏斗',
    labels: '访问,试用,付费',
    links: '访问>试用:60;试用>付费:20',
  },
};

for (const [name, opt] of Object.entries(CASES)) {
  const q = typeof opt === 'string' ? opt : new URLSearchParams(opt).toString();
  try {
    let svg;
    if (name === 'gantt') svg = renderGanttFromUrl(new URL('http://x/draw/gantt?' + q)).svg;
    else if (name === 'gantt2') svg = renderGantt2FromUrl(new URL('http://x/draw/gantt2?' + q)).svg;
    else svg = draw(q).svg;
    writeFileSync(`/tmp/lg-${name}.svg`, svg);
    // 这些图种是「plain 画布」(没有卡片底)⇒ PNG 透明 ⇒ 垫一张白底再看
    const flat = svg.replace(/(<svg[^>]*>)/, '$1<rect width="100%" height="100%" fill="#ffffff"/>');
    writeFileSync(`/tmp/lg-${name}.png`, await svgToPng(flat, 'light'));
    console.log(`/tmp/lg-${name}.png`);
  } catch (e) {
    console.log(`${name}: 渲染失败 — ${e.message}`);
  }
}
