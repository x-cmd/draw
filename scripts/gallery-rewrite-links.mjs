// 把 x-cmd/gallery#19 里那些**超长的链接**换成模板版的短链接 ✓
//
//   旧:https://www.x-cmd.com/draw/echarts?d=<整份 option(几 KB~几十 KB)>
//   新:https://www.x-cmd.com/draw/echarts?tpl=<模板>&d=<只有内容>
//
// 渲染出来**一模一样**(逐张比对过 ✓)—— 只是链接短了 ⇒ 贴得出去、显示得出来 ✓
//
//   node scripts/gallery-rewrite-links.mjs            真改(逐条评论 PATCH)
//   node scripts/gallery-rewrite-links.mjs --dry      只看会改成什么样
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// 参数(payload)那一套是**纯函数** —— 直接用库里那份(先 npm run build ✓)
// (浏览器端、服务端、脚本三处同一套 ⇒ 不会走偏 ✓)
const { buildPayload, qEncode } = await import(join(ROOT, 'dist/render/echart-payload.js'));

const REPO = 'x-cmd/gallery';
const NUMBER = 19;
const MAP = '/tmp/gallery19-map.json';
const DRY = process.argv.includes('--dry');
/** 链接长度上限(x-cmd/draw 的 lint 就查这个 ✓) */
const LIMIT = 3000;

if (!existsSync(MAP)) throw new Error(`先跑 scripts/gallery-templates-from-issue.mjs --map ${MAP}`);

const map = JSON.parse(readFileSync(MAP, 'utf8'));
/** 模板名 → 新参数 */
const byName = new Map(map.map((m) => [m.name, m]));

/**
 * 评论 id → 模板名。
 *
 * 模板文件里的 `$tpl.source` 记着它来自哪条评论 ✓ ⇒ 名字认评论 ✓
 * (评论已经被改过一轮 ⇒ 旧链接不在评论里了 ✗ ⇒ 只能从模板那边认 ✓)
 */
const NAME_BY_COMMENT = new Map();
/** 模板名 → 模板本身(算参数要用 ✓) */
const TEMPLATES = new Map();
{
  const dir = join(ROOT, '.x-cmd', 'clawhub', 'gallery', 'echart');
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.echart.json')) continue;
    const raw = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    const name = f.replace('.echart.json', '');
    const { $tpl, ...option } = raw;
    TEMPLATES.set(name, { option, meta: $tpl ?? {} });
    const m = /comment (\d+)/.exec(raw?.$tpl?.source ?? '');
    if (m) NAME_BY_COMMENT.set(m[1], name);
  }
}
/** 解码后的 d= 值 → 名字(两边都得解码过才能比 ✓) */
const byPayload = new Map();
for (const m of map) {
  const q = m.oldUrl.split('?', 2)[1] ?? '';
  const raw = new URLSearchParams(q).get('d');
  if (raw) byPayload.set(raw, m.name);
}

const comments = JSON.parse(
  execFileSync('gh', ['api', `repos/${REPO}/issues/${NUMBER}/comments`, '--paginate'], { encoding: 'utf8', maxBuffer: 1 << 26 }),
);

/** 从一条 URL 里认出它是哪个例子(按旧的 d= 参数对一下 ✓) */
function nameOf(url, commentId) {
  const q = url.split('?', 2)[1] ?? '';
  const params = new URLSearchParams(q);
  const tpl = params.get('tpl');
  if (tpl) return tpl;                       // 已经是模板版了 ✓
  const raw = params.get('d');
  if (!raw) return null;
  return byPayload.get(raw) ?? NAME_BY_COMMENT.get(String(commentId)) ?? null;
}

/** 旧 URL → 新 URL(同路径、同 w/h/scheme,只把 d= 换成 tpl= + 参数 ✓) */
function rewrite(url, name) {
  const u = new URL(url);
  const keep = [];
  for (const k of ['w', 'h', 'scheme', 't', 'v']) {
    const v = u.searchParams.get(k);
    if (v !== null) keep.push(`${k}=${v}`);
  }
  const host = u.host; // 主机照旧(www. 与裸的各有几条 ✗ 别顺手改掉 ✓)
  // 链接 = 模板 + **内容(文字与数值)** ✓ 样式那些不进链接 ✓
  const tpl = TEMPLATES.get(name);
  const content = tpl ? buildPayload(tpl.option, tpl.option, tpl.meta?.content ?? []) : {};
  const d = Object.keys(content).length ? '&d=' + qEncode(JSON.stringify(content)) : '';
  // **链接有 3K 的上限** ✓(x-cmd/draw 的 lint 就查这个 ✓)
  // ⇒ 带得下就带上内容(光读链接就知道这张图画的是什么 ✓)
  // ⇒ 带不下就只留模板名 —— 数据在模板里(仓里 ✓ 索引里 ✓)照样在 ✓
  const tail = keep.length ? '&' + keep.join('&') : '';
  const withData = `https://${host}${u.pathname}?tpl=${name}${d}${tail}`;
  const link = withData.length <= LIMIT ? withData : `https://${host}${u.pathname}?tpl=${name}${tail}`;
  // **一律 percent-encode**(枢纽 #239 ✓)—— 非 ASCII 全编码 ⇒ 任何客户端都开得了 ✓
  //   (裸中文:边缘直接 400 ✗;markdown 里的裸 '<' '(' ')':链接会被吃掉 ✗)
  // ⇒ 「可读的那一份」只留给编辑器里给人看 ⇒ 外发的不再是它 ✓
  return link;
}


/** 评论里的那些 URL —— **括号配平**(option 里有裸的 '(' ')' ⇒ 不能按空白截 ✗) */
function urlsOf(body) {
  const out = [];
  const re = /https:\/\/(?:www\.)?x-cmd\.com\/draw\/(?:explore\/)?echarts\?/g;
  let m;
  while ((m = re.exec(body))) {
    let k = m.index + m[0].length;
    // 链接里的括号是**编码**的(%28 %29 ✓)⇒ 第一个 ')' 就是链接的结束 ✓
    // (数括号会把 "MB/s (faster" 这种链接一直吞到行尾 ✗ ⇒ 整条评论报废 ✗)
    while (k < body.length && body[k] !== ')' && body[k] !== '\n') k += 1;
    out.push(body.slice(m.index, k));
    re.lastIndex = k;
  }
  return [...new Set(out)];
}

let changed = 0;
let skipped = 0;
for (const c of comments) {
  const body = c.body;
  if (!body.includes('/draw/echarts?') && !body.includes('/draw/explore/echarts?')) continue;
  let next = body;
  for (const u of urlsOf(body)) {
    const name = nameOf(u, c.id);
    if (!name) { skipped += 1; console.log(`   跳过一条认不出的:${u.slice(0, 120)}…`); continue; }
    const nu = rewrite(u, name);
    if (nu) next = next.split(u).join(nu);
  }
  if (next === body) { skipped += 1; console.log(`   没改动的评论 ${c.id}(${c.user.login})`); continue; }
  changed += 1;
  // 第一条改动的评论上留一句说明(别人也会看到这个改动 ⇒ 说清楚 ✓)
  if (changed === 1) {
    next += `\n\n> 这些链接换成了**模板版**:骨架(配色/网格/轴/系列结构)在服务端,链接里只留内容\n` +
      `> —— 渲染出来一模一样,只是短了(这条从 ${body.length.toLocaleString('en-US')} 变成 ${next.length.toLocaleString('en-US')} 字符 ✓)。\n` +
      `> 模板与参数怎么写: <https://www.x-cmd.com/draw/docs/datalink-templates/>`;
  }
  const before = body.length;
  const after = next.length;
  console.log(`${c.id} ${String(c.user.login).padEnd(10)} ${String(before).padStart(6)} → ${String(after).padStart(6)} 字符`);
  if (DRY) continue;
  // 评论正文很长 ⇒ 走 stdin(不是命令行参数 ✓)
  execFileSync('gh', ['api', '-X', 'PATCH', `repos/${REPO}/issues/comments/${c.id}`, '--input', '-'], {
    encoding: 'utf8',
    input: JSON.stringify({ body: next }),
  });
}

console.log(`\n改了 ${changed} 条评论${DRY ? '(dry —— 没真改)' : ''}${skipped ? ` · 跳过 ${skipped}` : ''}`);
