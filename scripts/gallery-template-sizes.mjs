// 给每个模板记下**它原本的画布**(w/h)✓
//
// 竖版(m=1)要按画布比例把那些**绝对定位的标注**一起缩放 ✓
// ⇒ 得知道它原本是多大 ⇒ 记在 $tpl.size 里 ✓
//
// 画布从评论里那条图链接上拿(改写时 w/h 留着 ✓)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, '.x-cmd', 'clawhub', 'gallery', 'echart');
const comments = JSON.parse(
  execFileSync('gh', ['api', 'repos/x-cmd/gallery/issues/19/comments', '--paginate'], {
    encoding: 'utf8',
    maxBuffer: 1 << 26,
  }),
);

/** 评论 id → 那条图链接上的 w/h */
const sizeOf = new Map();
for (const c of comments) {
  const m = /https:\/\/(?:www\.)?x-cmd\.com\/draw\/echarts\?tpl=([a-z0-9-]+)([^)\s]*)/.exec(c.body);
  if (!m) continue;
  const [, tpl, rest] = m;
  const w = /[?&]w=(\d+)/.exec(rest);
  const h = /[?&]h=(\d+)/.exec(rest);
  if (w && h) sizeOf.set(tpl, [Number(w[1]), Number(h[1])]);
}

let n = 0;
for (const f of readdirSync(DIR)) {
  if (!f.endsWith('.echart.json')) continue;
  const name = f.replace('.echart.json', '');
  const size = sizeOf.get(name);
  if (!size) continue;
  const file = join(DIR, f);
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  if (JSON.stringify(raw.$tpl?.size) === JSON.stringify(size)) continue;
  raw.$tpl = { ...raw.$tpl, size };
  writeFileSync(file, JSON.stringify(raw, null, 2) + '\n');
  n += 1;
}
console.log(`记下画布的模板 ${n} 个`);
