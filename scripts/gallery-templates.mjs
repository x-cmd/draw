// ECharts 模板的**两份产物** —— 一处生成,两处用:
//
//   1. src/render/vendor/echart-templates.ts   ← 打进库里(渲染不依赖网络 ✓)
//   2. .x-cmd/clawhub/gallery/index.tsv        ← 给 skill 读(找图用 ✓)
//
// 源在 .x-cmd/clawhub/gallery/echart/:
//   <name>.echart.json                  基础模板(完整 echarts option + $tpl 元信息)
//   <name>.<style>.style.echart.json    样式层(路径 → 值,叠在基础模板上)
//   <name>.README.md                    说明(front matter 与示例段是**生成的** ✓ 手写部分不动)
//
//   node scripts/gallery-templates.mjs           生成两份产物
//   node scripts/gallery-templates.mjs --check   对比现有产物,不一致就退出 1(CI 用)
//
// front matter 与示例段为什么是生成的:它们**本来就是派生数据**
// (元信息在 $tpl 里、示例参数就是模板自己那份数据)⇒ 手抄必然漂移 ⇒ 不如生成 ✓
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const GALLERY = join(ROOT, '.x-cmd', 'clawhub', 'gallery');
const ECHART_DIR = join(GALLERY, 'echart');
const VENDOR = join(ROOT, 'src', 'render', 'vendor', 'echart-templates.ts');
const INDEX = join(GALLERY, 'index.tsv');

const CHECK = process.argv.includes('--check');

/** 模板文件名的两种形态 */
const BASE_RE = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.echart\.json$/;
/**
 * **竖版那一稿** ✓(手机版的排版要重新设计 ✓)
 *   <name>.portrait.echart.json            默认那一稿 ✓
 *   <name>.<变体>.portrait.echart.json     另一个方案 ✓(倒 L / 竖排 ……)
 */
const PORTRAIT_RE = /^([a-z0-9]+(?:-[a-z0-9]+)*)(?:\.([a-z0-9]+(?:-[a-z0-9]+)*))?\.portrait\.echart\.json$/;
const STYLE_RE = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.([a-z0-9]+(?:-[a-z0-9]+)*)\.style\.echart\.json$/;

const isObj = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

/* ── 路径(跟库里那套一样) ──────────────────────────────────────────────── */

function parsePath(path) {
  const out = [];
  let buf = '';
  let i = 0;
  while (i < path.length) {
    const c = path[i];
    if (c === '.') {
      if (buf) out.push(buf);
      buf = '';
      i += 1;
      continue;
    }
    if (c === '[') {
      if (buf) out.push(buf);
      buf = '';
      const close = path.indexOf(']', i);
      if (close < 0) throw new Error(`路径 "${path}" 缺 "]`);
      out.push(Number(path.slice(i + 1, close)));
      i = close + 1;
      continue;
    }
    buf += c;
    i += 1;
  }
  if (buf) out.push(buf);
  return out;
}

function getPath(root, path) {
  let cur = root;
  for (const seg of parsePath(path)) {
    if (cur === null || cur === undefined) return undefined;
    if (Array.isArray(cur)) {
      if (typeof seg !== 'number') return undefined;
      cur = cur[seg];
    } else if (isObj(cur)) cur = cur[String(seg)];
    else return undefined;
  }
  return cur;
}

/* ── 读模板 ────────────────────────────────────────────────────────────── */

function readTemplates() {
  const bases = new Map();
  const styles = new Map();
  const portraits = new Map();
  for (const f of readdirSync(ECHART_DIR).sort()) {
    if (!f.endsWith('.echart.json')) continue; // README 那些不是模板
    const p = join(ECHART_DIR, f);
    let raw;
    try {
      raw = JSON.parse(readFileSync(p, 'utf8'));
    } catch (e) {
      throw new Error(`${f}: JSON 坏了 —— ${e.message}`);
    }
    const portrait = PORTRAIT_RE.exec(f);
    if (portrait) {
      // 竖版那一稿:整份 option(不是样式层 ✓ —— 排版整个换掉 ✓)
      const { $tpl, ...option } = raw;
      // 变体名(没有就是默认 ✓)⇒ 键 <名字> 或 <名字>.<变体> ✓
      // **$tpl 一起存** ✓ —— 竖版稿的 `content` 是**它自己**那些路径 ✓
      //   (渲染竖版时,参数只贴它声明的那些 ⇒ PC 的路径不会串进来 ✓)
      portraits.set(portrait[2] ? `${portrait[1]}.${portrait[2]}` : portrait[1], { option, meta: $tpl ?? {} });
      continue;
    }
    const style = STYLE_RE.exec(f);
    if (style) {
      // 样式层:路径 → 值(同参数那一套 ✓)
      styles.set(`${style[1]}.${style[2]}`, raw);
      continue;
    }
    const base = BASE_RE.exec(f);
    if (!base) throw new Error(`${f}: 文件名不对 —— 基础模板 <name>.echart.json,样式层 <name>.<style>.style.echart.json`);
    const { $tpl, ...option } = raw;
    if (!isObj($tpl)) throw new Error(`${f}: 少了 $tpl 元信息`);
    if (!Array.isArray($tpl.content) || !$tpl.content.length) throw new Error(`${f}: $tpl.content 得列出内容都在哪些路径上`);
    bases.set(base[1], { id: base[1], option, meta: $tpl });
  }
  if (!bases.size) throw new Error(`${ECHART_DIR}: 一个模板都没有`);
  return { bases, styles, portraits };
}

/* ── 示例参数:模板自己那份内容 ─────────────────────────────────────────── */

function examplePayload(tpl) {
  const out = {};
  for (const p of tpl.meta.content) {
    const v = getPath(tpl.option, p);
    if (v === undefined) throw new Error(`${tpl.id}: content 里的 "${p}" 在 option 里没有那个位置`);
    out[p] = v;
  }
  return out;
}

/* ── README:front matter 与示例段是生成的 ─────────────────────────────── */

const FM_RE = /^---\r?\n[\s\S]*?\r?\n---\r?\n/;

function renderReadme(tpl) {
  const file = join(ECHART_DIR, `${tpl.id}.README.md`);
  if (!existsSync(file)) throw new Error(`${tpl.id}: 少了 README(${tpl.id}.README.md)`);
  const body = readFileSync(file, 'utf8');
  const meta = tpl.meta;
  const fm = [
    '---',
    `name: ${tpl.id}`,
    `title: ${meta.title ?? tpl.id}`,
    `cat: ${meta.cat ?? 'other'}`,
    `keywords: ${(meta.keywords ?? []).join(', ')}`,
    `styles: ${(meta.styles ?? []).join(', ')}`,
    '---',
  ].join('\n');
  const example = JSON.stringify(examplePayload(tpl), null, 2);
  const block = ['<!-- example:start -->', '```json', example, '```', '<!-- example:end -->'].join('\n');
  let out = FM_RE.test(body) ? body.replace(FM_RE, `${fm}\n`) : `${fm}\n${body}`;
  const re = /<!-- example:start -->[\s\S]*?<!-- example:end -->/;
  if (!re.test(out)) throw new Error(`${tpl.id}.README.md: 少了示例段(<!-- example:start --> … <!-- example:end -->)`);
  out = out.replace(re, block);
  return { file, content: out };
}

/* ── 产物 ──────────────────────────────────────────────────────────────── */

function vendorSource(bases, styles, portraits) {
  const lines = [
    '/* eslint-disable */',
    '/**',
    ' * ECharts 模板 —— 源在 .x-cmd/clawhub/gallery/echart/ ✓',
    ' * 生成: scripts/gallery-templates.mjs ✓(别手改 ✓)',
    ' *',
    ' * 模板 = option 的骨架(配色/网格/轴/系列结构);',
    ' * 参数(URL 里的 d=)只放内容 ⇒ URL 短,且光读 URL 就知道图画的是什么 ✓',
    ' */',
    'export const ECHART_TEMPLATES = ' + JSON.stringify(Object.fromEntries([...bases].map(([k, t]) => [k, { option: t.option, meta: t.meta }])), null, 1) + ';',
    '',
    '/** 样式层:链 id("trend-line.compact")→ 路径→值 ✓ 叠在基础模板上 ✓ */',
    'export const ECHART_TEMPLATE_STYLES = ' + JSON.stringify(Object.fromEntries(styles), null, 1) + ';',
    '',
    '/**',
    ' * 竖版那一稿 —— <name>.portrait.echart.json ✓',
    ' * (手机版的排版要**重新设计** ✓ —— 缩放解决不了 ✓)',
    ' * 每份带自己的 `$tpl` ⇒ 竖版稿认哪些路径,那份稿自己说了算 ✓',
    ' */',
    'export const ECHART_TEMPLATE_PORTRAITS = ' + JSON.stringify(Object.fromEntries(portraits), null, 1) + ';',
    '',
  ];
  return lines.join('\n');
}

function indexTsv(bases) {
  const head = ['id', 'title', 'cat', 'keywords', 'styles', 'content', 'desc', 'example'];
  const rows = [...bases.values()].map((t) => [
    t.id,
    t.meta.title ?? t.id,
    t.meta.cat ?? 'other',
    (t.meta.keywords ?? []).join(','),
    (t.meta.styles ?? []).join(','),
    (t.meta.content ?? []).join(','),
    t.meta.desc ?? '',
    JSON.stringify(examplePayload(t)),
  ].join('\t'));
  return [head.join('\t'), ...rows].join('\n') + '\n';
}

/* ── 走起 ──────────────────────────────────────────────────────────────── */

const { bases, styles, portraits } = readTemplates();

// 样式层得指着真模板
for (const chain of styles.keys()) {
  const base = chain.split('.')[0];
  if (!bases.has(base)) throw new Error(`样式层 "${chain}" 没有对应的基础模板 "${base}"`);
}
for (const t of bases.values()) {
  for (const s of t.meta.styles ?? []) {
    if (!styles.has(`${t.id}.${s}`)) throw new Error(`${t.id}: styles 里说了 "${s}",但没有 ${t.id}.${s}.style.echart.json`);
  }
}

const outputs = [
  { file: VENDOR, content: vendorSource(bases, styles, portraits) },
  { file: INDEX, content: indexTsv(bases) },
  ...[...bases.values()].map((t) => renderReadme(t)),
];

let bad = 0;
for (const o of outputs) {
  const cur = existsSync(o.file) ? readFileSync(o.file, 'utf8') : null;
  if (cur === o.content) continue;
  if (CHECK) {
    console.error(`对不上: ${o.file.replace(ROOT + '/', '')}`);
    bad += 1;
    continue;
  }
  mkdirSync(dirname(o.file), { recursive: true });
  writeFileSync(o.file, o.content);
  console.log(`写了 ${o.file.replace(ROOT + '/', '')}`);
}

if (CHECK) {
  if (bad) {
    console.error(`\n${bad} 处对不上 —— 跑 node scripts/gallery-templates.mjs 重新生成`);
    process.exit(1);
  }
  console.log(`模板产物都是最新的(${bases.size} 个模板,${styles.size} 个样式层)`);
} else {
  console.log(`模板: ${bases.size} 个,样式层: ${styles.size} 个`);
}
