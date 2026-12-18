// 把 x-cmd/gallery#19 每条评论里的链接**重建成"人能读"的形态** ✓
//
//   之前那两版的问题(都是"链接编码"的毛病 ✓):
//     · 图链接带着整份数据 ⇒ 抓图的代理拉不动 ✗
//     · 跳转链接是**可读**的那一份 —— 但 readableUrl 解完又把空格/括号编码回去
//       ⇒ 满屏 %20 %5B %22 ⇒ **看着就是乱码** ✗
//     · 裸的 " 与空格 ⇒ 出了浏览器就不成立(curl / 别的 markdown 渲染器 ✗)
//     · 有一张图链接指向的是**网页**(explore)⇒ camo 拒收 ⇒ 图裂了 ✗
//     · 文档链接还是旧名字 ⇒ 404 ✗
//     · 值里留着**双重编码**的痕迹("%230E141B"、"%3F")⇒ 颜色没了、文字里冒出乱码 ✗
//
//   这一版:
//     · 图链接 = **只要模板名**(数据在模板里 ✓ 抓图拉得动 ✓ 短 ✓)
//     · 跳转链接 = 模板名 + **内容**(光读链接就知道画的是什么 ✓)
//       —— **一律 percent-encode**(枢纽 #239 ✓):非 ASCII 全编码 ✓
//       (裸中文:边缘直接 400 ✗;裸的 '<' '(' ')':markdown 会把链接吃掉 ✗)
//       ⇒ 「可读的那一份」只留给**编辑器里给人看** ⇒ 外发的不再是它 ✓
//     · 3K 的上限照旧(x-cmd/draw 的 lint 就查这个 ✓)
//     · 手机版(竖排)另开一块 ✓
//
//   node scripts/gallery-fix-links.mjs            真改(逐条评论 PATCH)
//   node scripts/gallery-fix-links.mjs --dry      只看会改成什么样
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// 参数(payload)那一套是**纯函数** —— 直接用库里那份(先 npm run build ✓)
const { buildPayload, qEncode } = await import(join(ROOT, 'dist/render/echart-payload.js'));

const REPO = 'x-cmd/gallery';
const NUMBER = 19;
const DRY = process.argv.includes('--dry');
/** 链接长度上限(x-cmd/draw 的 lint 就查这个 ✓) */
const LIMIT = 3000;
const MARK = '<!-- mobile -->';

/* ── 模板(认例子用 ✓) ────────────────────────────────────────────────── */

/** 模板名 → { option, meta } */
const TEMPLATES = new Map();
{
  const dir = join(ROOT, '.x-cmd', 'clawhub', 'gallery', 'echart');
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.echart.json')) continue;
    const raw = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    const name = f.replace('.echart.json', '');
    const { $tpl, ...option } = raw;
    TEMPLATES.set(name, { option, meta: $tpl ?? {} });
  }
}

/** 这张图**没有竖版**吗(示意图那种 ✓)⇒ 手机版那块就不给了 ✓ */
function hasPortrait(name) {
  const t = TEMPLATES.get(name);
  return !(t && t.meta.portrait === false);
}

/* ── 评论里的链接 ─────────────────────────────────────────────────────── */

/**
 * markdown 的链接目标 —— **两种写法都认** ✓
 *   `](https://…)`      普通
 *   `](<https://…>)`    尖括号(带空格的那种 ✓)
 *
 * 返回 [{ start, end, url }] —— start/end 是**目标本身**的区间(不含 `](` 与 `)` ✓)
 */
function linkTargets(body) {
  const out = [];
  const re = /\]\(/g;
  let m;
  while ((m = re.exec(body))) {
    const open = m.index + m[0].length;
    // **图**还是**跳转** —— 看这个 `](` 是不是**图**的那个 ✓
    //   `![说明](图)` ⇒ 前面最近的那个 `![` 到这里之间没有 ']' ⇒ 是图 ✓
    //   `[![说明](图)](跳转)` ⇒ 外层那个 `](` 前面是 ')' ⇒ 是跳转 ✓
    //   (有的例子里**图**链接写的是 /draw/explore/echarts ⇒ 那是网页 ⇒
    //    camo 拒收 ⇒ 图裂了 ✗ ⇒ 只能靠位置认 ⇒ 图一律重建成 /draw/echarts ✓)
    const before = body.slice(0, m.index);
    const bang = before.lastIndexOf('!');
    const isImg = bang >= 0 && !before.slice(bang).includes(']');
    if (body[open] === '<') {
      const close = body.indexOf('>', open);
      if (close < 0) continue;
      out.push({ start: open, end: close + 1, url: body.slice(open + 1, close), isImg, prefix: '<', suffix: '>' });
      re.lastIndex = close + 1;
      continue;
    }
    // 普通写法:**括号配平** ✓ —— 链接里可能有裸的 '(' ')'(内容里的 ✓)
    //   "数据来源(git / 内置)" 这种 ⇒ 按第一个 ')' 截 ⇒ 链接只剩一半 ✗
    //   ⇒ 括号配着数 ✓ 目标到**不成对的 ')'**或空白为止 ✓
    let k = open;
    let depth = 0;
    while (k < body.length) {
      const ch = body[k];
      if (ch === '(') depth += 1;
      else if (ch === ')') {
        if (depth === 0) break;
        depth -= 1;
      } else if (/\s/.test(ch)) break;
      k += 1;
    }
    const end = k;
    // **整段**(到收尾的 ')' 为止 ✓)—— 截断的那半截尾巴也在这儿 ⇒ 一起换掉 ✓
    // (不换掉的话它就留在评论里当字面文本 ⇒ **满屏乱码** ✗)
    let full = k;
    if (body[k] === ')') {
      let d = 0;
      while (full < body.length) {
        const ch = body[full];
        if (ch === '(') d += 1;
        else if (ch === ')') {
          if (d === 0) break;
          d -= 1;
        }
        full += 1;
      }
      full += 1; // 把那个 ')' 也算进去 ✓
    }
    out.push({ start: open, end: full, url: body.slice(open, end), isImg, prefix: '', suffix: ')' });
    re.lastIndex = full;
  }
  return out;
}

/** 这条链接是不是我们的图/跳转页 ✓ */
function isDraw(u) {
  return /^https:\/\/(?:www\.)?x-cmd\.com\/draw\/(?:explore\/)?echarts\?/.test(u);
}

/** 链接里的模板名 ✓(认不出的返回 null ✓) */
function tplOf(u) {
  const q = u.split('?', 2)[1] ?? '';
  return new URLSearchParams(q).get('tpl');
}

/** 画布/明暗那些参数 —— 原样带着走 ✓ */
function tailOf(u, mobile) {
  const q = u.split('?', 2)[1] ?? '';
  const parts = [];
  for (const k of ['w', 'h', 'scheme', 't', 'v']) {
    // **竖版不带着 w/h** —— 竖版画布是定的(900×1020 ✓)
    //   w/h 一给就把画布顶回横版 ⇒ 竖排的排版全乱 ✗
    if (mobile && (k === 'w' || k === 'h')) continue;
    const v = new URLSearchParams(q).get(k);
    if (v !== null) parts.push(`${k}=${v}`);
  }
  return parts.length ? '&' + parts.join('&') : '';
}

/* ── 重建成什么样子 ──────────────────────────────────────────────────── */

/**
 * 一条链接 → 重建成什么样 ✓
 *
 * @param u     原来的链接
 * @param name  模板名
 * @param mobile 手机版?(竖排 ✓)
 */
function rebuild(u, name, mobile) {
  const host = new URL(u).host;
  const base = tailOf(u, mobile);
  const tail = mobile ? (base ? `${base}&m=1` : '&m=1') : base;
  const tpl = TEMPLATES.get(name);
  // **图**:只要模板名 —— 抓图是服务端去抓的 ⇒ 越短越稳 ✓
  //   (数据在模板里 ✓ 渲染出来一模一样 ✓)
  const img = `https://${host}/draw/echarts?tpl=${encodeURIComponent(name)}${tail}`;
  // **跳转**:带上内容 ⇒ 光读链接就知道画的是什么 ✓
  //   带不下(3K ✓)就只留模板名 —— 数据在模板里(仓里 ✓ 索引里 ✓)照样在 ✓
  let jump = `https://${host}/draw/explore/echarts?tpl=${encodeURIComponent(name)}`;
  if (tpl) {
    const content = buildPayload(tpl.option, tpl.option, tpl.meta?.content ?? []);
    if (Object.keys(content).length) {
      const withData = `${jump}&d=${qEncode(JSON.stringify(content))}${tail}`;
      // **encode 那一份**(枢纽 #239 ✓)—— 非 ASCII 全编码 ⇒ 任何客户端都开得了 ✓
      //   (裸中文边缘直接 400 ✗;markdown 里的裸 '<' '(' ')' 还会把链接吃掉 ✗)
      // ⇒ 「可读的那一份」只留给编辑器里给人看 ⇒ 外发的不再是它 ✓
      if (withData.length <= LIMIT) jump = withData;
    }
  }
  if (jump === `https://${host}/draw/explore/echarts?tpl=${encodeURIComponent(name)}`) jump += tail;
  return { img, jump };
}

/* ── 逐条改 ──────────────────────────────────────────────────────────── */

const comments = JSON.parse(
  execFileSync('gh', ['api', `repos/${REPO}/issues/${NUMBER}/comments`, '--paginate'], {
    encoding: 'utf8',
    maxBuffer: 1 << 26,
  }),
);

/** 手机版那一块(整块重写 ⇒ 幂等 ✓) */
function mobileBlock(title, img, jump) {
  return `${MARK}\n手机版(竖排、字大):\n\n[![phone](${img})](${jump})\n`;
}

let changed = 0;
for (const c of comments) {
  const body = c.body;
  // ⚠️ 别拿 `/draw/echarts` 当门槛 —— 有的例子里图链接写的是 `/draw/explore/echarts`
  //   ⇒ 那种评论会被整个跳过 ⇒ **图裂了还修不掉** ✗ ⇒ 认链接就行 ✓
  if (!body.includes('/draw/')) continue;
  const targets = linkTargets(body).filter((t) => isDraw(t.url));
  if (!targets.length) continue;

  // 先把每条链接认出来(模板名 ✓)
  const plan = targets.map((t) => {
    const name = tplOf(t.url);
    return { t, name, isImg: t.isImg };
  });
  if (plan.some((p) => !p.name)) {
    console.log(`   跳过 ${c.id}:有认不出的链接`);
    continue;
  }

  // 从后往前替换 ⇒ 区间不会错位 ✓
  let next = body;
  const edits = [];
  for (const p of plan) {
    const isMobile = p.t.url.includes('m=1');
    const r = rebuild(p.t.url, p.name, isMobile);
    const text = p.isImg ? r.img : r.jump;
    // 整段换掉(含收尾的 ')' / '>' ✓)—— 截断的那半截尾巴也一起没 ✗
    edits.push({ start: p.t.start, end: p.t.end, text: p.t.prefix + text + p.t.suffix });
  }
  for (const e of edits.sort((a, b) => b.start - a.start)) {
    next = next.slice(0, e.start) + e.text + next.slice(e.end);
  }

  // 手机版那块:整块重写 ✓
  const at = next.indexOf(MARK);
  if (at >= 0) {
    const before = next.slice(0, at);
    const pc = plan.find((p) => p.isImg && !p.t.url.includes('m=1'));
    const pcJump = plan.find((p) => !p.isImg && !p.t.url.includes('m=1'));
    // **这张图没有竖版**(示意图那种 ✓)⇒ 手机版那块**撤掉** ✓
    //   (给一个横着的图挂上"手机版" ⇒ 骗人 ✗)
    if (pc && pcJump && hasPortrait(pc.name)) {
      const r = rebuild(pc.t.url, pc.name, true);
      next = before + mobileBlock('', r.img, r.jump);
    } else {
      next = before.replace(/\n+$/, '\n');
    }
  }

  // 文档链接:旧名字已经 404 了 ⇒ 换成现在那个 ✓
  next = next.replace(/https:\/\/(?:www\.)?x-cmd\.com\/draw\/docs\/datalink-templates\//g, 'https://www.x-cmd.com/draw/docs/chart-templates/');

  // **链接后面挂着的尾巴** —— 截断留下的那截 URL ✗
  //   (它留在评论里就是字面文本 ⇒ **满屏乱码** ✓)
  //   结构:`[![说明](图)尾巴]` ⇒ 尾巴到 ']' 为止 ✓
  next = next.replace(/(\]\([^)\n]*\))([^\]\n]+)/g, (m, link, tail) => (
    /%[0-9A-Fa-f]{2}/.test(tail) ? link : m
  ));

  if (next === body) continue;
  changed += 1;
  console.log(`${c.id} ${String(c.user.login).padEnd(10)} ${String(body.length).padStart(6)} → ${String(next.length).padStart(6)} 字符`);
  if (DRY) {
    writeFileSync(`/tmp/g19-new-${c.id}.md`, next);
    continue;
  }
  execFileSync('gh', ['api', '-X', 'PATCH', `repos/${REPO}/issues/comments/${c.id}`, '--input', '-'], {
    encoding: 'utf8',
    input: JSON.stringify({ body: next }),
  });
}
console.log(`${DRY ? '[dry] ' : ''}改了 ${changed} 条评论`);
