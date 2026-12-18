// 给 x-cmd/gallery#19 的每个图**下面再加一个手机版的** ✓
//
//   手机优先:竖着排(900×1020 ✓)、字整体放大 ✓(`m=1` ✓)
//   同一份数据、同一套样式 —— 只是"排版给手机看" ✓
//
//   node scripts/gallery-add-mobile.mjs            真加
//   node scripts/gallery-add-mobile.mjs --dry      只看会改成什么样
//
// 图的链接**编码**(抓图是服务端去抓的 ✗ 原始中文它不收 ✓)
// 跳转的链接**也编码**(枢纽 #239 ✓ —— 一律 percent-encode ⇒ 任何客户端都开得了 ✓)
// 「可读的那一份」只留给编辑器里给人看 ⇒ 外发的不再是它 ✓
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { qEncode } = await import(join(ROOT, 'dist/render/echart-payload.js'));

const REPO = 'x-cmd/gallery';
const NUMBER = 19;
const DRY = process.argv.includes('--dry');
/** 链接长度上限(x-cmd/draw 的 lint 就查这个 ✓) */
const LIMIT = 3000;
const MARK = '<!-- mobile -->';

const comments = JSON.parse(
  execFileSync('gh', ['api', `repos/${REPO}/issues/${NUMBER}/comments`, '--paginate'], {
    encoding: 'utf8',
    maxBuffer: 1 << 26,
  }),
);

/** 评论里那些链接(第一个 ')' 就是结尾 —— 括号在链接里都是编码的 ✓) */
function urlsOf(body) {
  const out = [];
  const re = /https:\/\/(?:www\.)?x-cmd\.com\/draw\/(?:explore\/)?echarts\?/g;
  let m;
  while ((m = re.exec(body))) {
    let k = m.index + m[0].length;
    while (k < body.length && body[k] !== ')' && body[k] !== '\n') k += 1;
    out.push(body.slice(m.index, k));
    re.lastIndex = k;
  }
  return [...new Set(out)];
}

let changed = 0;
for (const c of comments) {
  const body = c.body;
  if (!body.includes('/draw/echarts')) continue;
  if (body.includes(MARK)) continue; // 加过了 ⇒ 幂等 ✓
  const urls = urlsOf(body);
  const img = urls.find((u) => u.includes('/draw/echarts?') && !u.includes('/explore/'));
  const jump = urls.find((u) => u.includes('/explore/echarts?'));
  if (!img || !jump) continue;

  // 图:只要模板名 ✓(模板里就是这份数据 ✓ 抓图才拉得动 ✓) + m=1 ⇒ 竖版 ✓
  // 跳转:同样 3K 上限 ✓ 带得下就带内容 ✓
  const strip = (u) => u.replace(/&w=\d+/, '').replace(/&h=\d+/, '');
  const imgMobile = strip(img).replace(/([?&])d=[^&]*/, '$1m=1');
  const jumpRaw = strip(jump);
  const jumpMobile = jumpRaw.length <= LIMIT ? jumpRaw + '&m=1' : jumpRaw.replace(/([?&])d=[^&]*/, '$1m=1');
  const add = `\n\n${MARK}\n手机版(竖排、字大):\n\n[![phone](${imgMobile})](${jumpMobile})\n`;

  const next = body.trimEnd() + add;
  changed += 1;
  if (DRY) {
    console.log(`${c.id} ${String(c.user.login).padEnd(10)} +${add.length} 字符`);
    continue;
  }
  execFileSync('gh', ['api', '-X', 'PATCH', `repos/${REPO}/issues/comments/${c.id}`, '--input', '-'], {
    encoding: 'utf8',
    input: JSON.stringify({ body: next }),
  });
}
console.log(`${DRY ? '[dry] ' : ''}加了 ${changed} 条手机版`);
