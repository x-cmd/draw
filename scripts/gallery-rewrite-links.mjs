// 把 x-cmd/gallery#19 里那些**超长的链接**换成模板版的短链接 ✓
//
//   旧:https://www.x-cmd.com/draw/echarts?d=<整份 option(几 KB~几十 KB)>
//   新:https://www.x-cmd.com/draw/echarts?tpl=<模板>&d=<只有内容>
//
// 渲染出来**一模一样**(逐张比对过 ✓)—— 只是链接短了 ⇒ 贴得出去、显示得出来 ✓
//
//   node scripts/gallery-rewrite-links.mjs            真改(逐条评论 PATCH)
//   node scripts/gallery-rewrite-links.mjs --dry      只看会改成什么样
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const REPO = 'x-cmd/gallery';
const NUMBER = 19;
const MAP = '/tmp/gallery19-map.json';
const DRY = process.argv.includes('--dry');

if (!existsSync(MAP)) throw new Error(`先跑 scripts/gallery-templates-from-issue.mjs --map ${MAP}`);

const map = JSON.parse(readFileSync(MAP, 'utf8'));
/** 模板名 → 新参数 */
const byName = new Map(map.map((m) => [m.name, m]));

const comments = JSON.parse(
  execFileSync('gh', ['api', `repos/${REPO}/issues/${NUMBER}/comments`, '--paginate'], { encoding: 'utf8', maxBuffer: 1 << 26 }),
);

/** 从一条 URL 里认出它是哪个例子(按旧的 d= 参数对一下 ✓) */
function nameOf(url) {
  const m = /[?&]d=([^&]*)/.exec(url);
  if (!m) return null;
  const raw = m[1];
  for (const x of map) {
    if (x.oldUrl.includes(raw) || raw === decodeURIComponent(raw)) return x.name;
  }
  return null;
}

/** 旧 URL → 新 URL(同路径、同 w/h/scheme,只把 d= 换成 tpl= + 参数 ✓) */
function rewrite(url, name) {
  const x = byName.get(name);
  if (!x) return null;
  const u = new URL(url);
  const keep = [];
  for (const k of ['w', 'h', 'scheme']) {
    const v = u.searchParams.get(k);
    if (v !== null) keep.push(`${k}=${v}`);
  }
  const payload = encodeURIComponent(JSON.stringify(x.payload));
  const host = u.host; // 主机照旧(www. 与裸的各有几条 ✗ 别顺手改掉 ✓)
  return `https://${host}${u.pathname}?tpl=${name}&d=${payload}${keep.length ? '&' + keep.join('&') : ''}`;
}


/** 评论里的那些 URL —— **括号配平**(option 里有裸的 '(' ')' ⇒ 不能按空白截 ✗) */
function urlsOf(body) {
  const out = [];
  const re = /https:\/\/(?:www\.)?x-cmd\.com\/draw\/(?:explore\/)?echarts\?d=/g;
  let m;
  while ((m = re.exec(body))) {
    let k = m.index + m[0].length;
    let depth = 0;
    while (k < body.length) {
      const c = body[k];
      if (c === '(') depth += 1;
      else if (c === ')') {
        if (depth === 0) break;
        depth -= 1;
      } else if (c === ' ' || c === '\n') break;
      k += 1;
    }
    out.push(body.slice(m.index, k));
    re.lastIndex = k;
  }
  return [...new Set(out)];
}

let changed = 0;
let skipped = 0;
for (const c of comments) {
  const body = c.body;
  if (!body.includes('/draw/echarts?d=') && !body.includes('/draw/explore/echarts?d=')) continue;
  let next = body;
  for (const u of urlsOf(body)) {
    const name = nameOf(u);
    if (!name) { skipped += 1; console.log(`   跳过一条认不出的:${u.slice(0, 120)}…`); continue; }
    const nu = rewrite(u, name);
    if (nu) next = next.split(u).join(nu);
  }
  if (next === body) { skipped += 1; console.log(`   没改动的评论 ${c.id}(${c.user.login})`); continue; }
  changed += 1;
  const before = body.length;
  const after = next.length;
  console.log(`${c.id} ${String(c.user.login).padEnd(10)} ${String(before).padStart(6)} → ${String(after).padStart(6)} 字符`);
  if (DRY) continue;
  execFileSync('gh', ['api', `--method PATCH`, `repos/${REPO}/issues/comments/${c.id}`, '-f', `body=${next}`], { encoding: 'utf8' });
}

console.log(`\n改了 ${changed} 条评论${DRY ? '(dry —— 没真改)' : ''}${skipped ? ` · 跳过 ${skipped}` : ''}`);
