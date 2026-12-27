// SVG 生成通用工具:转义、数字格式化、好看刻度、metadata 嵌入、文档包装与公共图元。
import { FONT, TAB } from '../theme.js';
import { ticks as d3Ticks, tickStep } from 'd3-array';
import { ApiError, type Mark } from '../specs/base.js';
import { BASELINE } from '../styles/baseline.js';
import { INTER_FACE_CSS, textW } from '../styles/inter.js';
import { animateLayers, animExplicit, animMode, flowCss, flowMarksOn } from './anim.js';
// 字宽的度量住在字体那份(styles/inter.ts)—— 这里转出去,别处照旧 import ✓
export { textW };
import { isSlot, type Skin, type Duo } from '../styles/types.js';

export function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const trim1 = (x: number): string => {
  const s = x.toFixed(1);
  return s.endsWith('.0') ? s.slice(0, -2) : s;
};

// 紧凑格式:1234 -> "1.2k", 1500000 -> "1.5M"
export function fmtNum(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1e9) return trim1(n / 1e9) + 'B';
  if (abs >= 1e6) return trim1(n / 1e6) + 'M';
  if (abs >= 1e3) return trim1(n / 1e3) + 'k';
  if (abs > 0 && abs < 0.01) return n.toPrecision(2); // 微值不用固定 2 位小数(会抹成 0)
  return String(Math.round(n * 100) / 100);
}

// 完整格式:4821 -> "4,821"
export function fmtFull(n: number): string {
  const r = Math.round(n * 100) / 100;
  return r.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function trunc(s: string, n: number): string {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

export const r2 = (n: number): number | string => Math.round(n * 100) / 100;

// "好看"步长:d3 的 1/2/5×10ⁿ 阶梯
export function niceStep(raw: number): number {
  if (!(raw > 0)) return 1;
  return tickStep(0, raw, 1);
}

// 按步长量级取精度再取整(固定 2 位小数会把 0.0001 之类的微值刻度抹成 0 → NaN)
export function snap(v: number, step: number): number {
  const decimals = Math.max(0, -Math.floor(Math.log10(step)) + 2);
  const p = Math.pow(10, decimals);
  return Math.round(v * p) / p;
}

// 0..max 的刻度:0 起步、顶格向上取整(数据不超轴顶),刻度数 count±2(d3 惯例)
export function niceTicks(max: number, count = 4): number[] {
  if (!(max > 0)) return [0, 1];
  const t = d3Ticks(0, max, count);
  if (t.length >= 2 && t[t.length - 1] >= max - 1e-9) return t;
  const step = niceStep(max / count);
  const n = Math.ceil(max / step - 1e-9);
  const out: number[] = [];
  for (let i = 0; i <= n; i++) out.push(snap(i * step, step));
  return out;
}

// 任意区间 [min,max] 的"好看"刻度(散点图等不从 0 开始的轴)
export function rangeTicks(min: number, max: number, count = 4): number[] {
  if (!(max > min)) return [min];
  const step = niceStep((max - min) / count);
  const out: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) {
    out.push(snap(v, step));
  }
  return out.length > 0 ? out : [min, max];
}

// 内嵌结构化 metadata:数据 + 模板 + 版本,AI 可直接读取(echarts 覆盖层亦复用)
export function metaTag(template: string, version: number, spec: unknown): string {
  const json = JSON.stringify({ generator: 'draw', template, version, spec });
  return `<metadata>${esc(json)}</metadata>`;
}

/**
 * 交互用的比例尺元数据:像素 ↔ 值的线性映射 + 数据值列表。
 *
 * 编辑器要把拖动的参考线吸附到最近的数据值,得先把像素换算回值 ——
 * 这块信息只能由渲染器给(它是唯一知道坐标映射的)。跟 gantt 的 gtasks 岛同款做法。
 *
 * @param v0/p0 值 v0 对应的像素;v1/p1 值 v1 对应的像素(两点之间线性)
 * @param values 图上画出来的数据值(编辑器拿它做吸附候选)
 */
export function scaleMeta(
  v0: number, p0: number, v1: number, p1: number, values: number[],
): string {
  const json = JSON.stringify({ y: { v0, p0, v1, p1 }, values });
  return `<metadata id="dscale">${esc(json)}</metadata>`;
}

/**
 * 图例坐哪一行(#186 house 规矩):**标题基线的下一行**,一律**左缘**起排。
 * 没有标题 ⇒ 坐画布上边距那一行(标题本该坐的位置)。
 *
 * 规矩的由来:图例独占一条带(顶部居中一条 / 底部一条)⇒ 标题与图例离得老远,
 * 读者得来回找;贴上标题 ⇒ 一眼看完「这张图讲什么 + 那几色是什么」。
 *
 * @param titleBaseline 标题基线 y;没有标题传 undefined
 */
export function legendRowY(titleBaseline: number | undefined, pad = 24): number {
  // 标题加大后,图例行往下让一让(#240:标题与图之间要「拼开距离」)
  return titleBaseline === undefined ? pad + 14 : titleBaseline + 30;
}

// 顶部图例:anchor='left' 从左往右(shadcn 圆点) | 'right' 从右往左(Evil 方块)
// item.index is only passed by interactive embedders: the legend item gets a
// data-legend attribute plus an invisible hit rect (for click-to-toggle series).
export function topLegend(
  items: readonly { name: string; color: string; index?: number }[],
  x: number,
  y: number,
  anchor: 'left' | 'right' = 'right',
  shape: 'circle' | 'square' = 'circle',
): string {
  const parts: string[] = [];
  const lg = (index: number | undefined): string => (index === undefined ? '' : ` data-legend="${index}"`);
  const swatch = (sx: number, color: string, index?: number): string =>
    shape === 'square'
      ? `<rect x="${r2(sx - 5)}" y="${r2(y - 9)}" width="11" height="11" rx="3" fill="${color}"${lg(index)}/>`
      : `<circle cx="${r2(sx)}" cy="${r2(y - 4)}" r="5" fill="${color}"${lg(index)}/>`;
  const hit = (bx: number, bw: number, index?: number): string =>
    index === undefined
      ? ''
      : `<rect x="${r2(bx)}" y="${r2(y - 16)}" width="${r2(bw)}" height="20" fill="none" pointer-events="all" role="button" tabindex="0"${lg(index)}/>`;
  const gap = shape === 'square' ? 18 : 13;
  if (anchor === 'left') {
    let cx = x;
    for (const it of items) {
      const w = textW(it.name, 12);
      parts.push(swatch(cx, it.color, it.index));
      parts.push(`<text x="${r2(cx + gap)}" y="${r2(y)}" font-size="${BASELINE.legend}" font-weight="500" fill="var(--d-text)"${lg(it.index)}>${esc(it.name)}</text>`);
      parts.push(hit(cx - 10, gap + w + 16, it.index));
      cx += gap + w + 26;
    }
  } else {
    let cx = x - TAG_RESERVE; // 右对齐图例向左让出标签宽度(#27)
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      const w = textW(it.name, 12);
      const swatchX = cx - w - (shape === 'square' ? 18 : 10);
      parts.push(`<text x="${r2(cx)}" y="${r2(y)}" text-anchor="end" font-size="${BASELINE.legend}" font-weight="500" fill="var(--d-text)"${lg(it.index)}>${esc(it.name)}</text>`);
      parts.push(swatch(swatchX, it.color, it.index));
      parts.push(hit(swatchX - 8, w + (shape === 'square' ? 18 : 10) + 14, it.index));
      cx -= w + 28 + (shape === 'square' ? 8 : 0);
    }
  }
  return parts.join('');
}

// 系列色 / 系列上文字色的 var 引用(渲染器一律使用)
// Edit @X-CMD 角标宽度预留(#27):右对齐图例向左让出此宽度,标签独占右上角
export const TAG_RESERVE = 150;
// explore 的 ?d= 直收 spec JSON 的图种(角标链接目标,qr 的 d= 是纯文本另算)
const EXPLORE_D_KINDS = new Set(['pie', 'bar', 'hbar', 'line', 'area', 'radar', 'gauge', 'scatter', 'combo', 'sankey', 'butterfly']);

export const EDIT_TAG_TEXT = 'Edit @X-CMD';
/** 会动的图:角标换成「Play」—— 点它去网页里一步步看 */
export const PLAY_TAG_TEXT = 'Play @X-CMD';
/** 剥离角标的正则源(onepage/explore 内联/gantt 前端换图共用;rect 段可选兼容旧纯文本形) */
export const EDIT_TAG_STRIP_SRC = '<a [^>]*>(?:<rect[^>]*>(?:</rect>)?)?<text[^>]*>Edit @X-CMD<\\/text><\\/a>';

/** Edit @X-CMD 角标:蓝色链接胶囊(描边+淡底+同色文字),一眼可点;色值走 --d-link 明暗自适应。
 *  baselineY 为文字基线(与标题同基线),胶囊以其光学中心对齐 */
export function editTag(href: string, width: number, baselineY: number, fs: number, text = EDIT_TAG_TEXT): string {
  const tw = textW(text, fs);
  const padX = Math.max(6, Math.round(fs * 0.55));
  const h = Math.round(fs * 1.85);
  const w = Math.round(tw + padX * 2 + 2);
  const x = width - 8 - w;
  const cy = baselineY - Math.round(fs * 0.32);
  return `<a href="${esc(href)}" target="_blank" rel="noopener"><rect x="${r2(x)}" y="${r2(cy - h / 2)}" width="${w}" height="${h}" rx="${r2(h / 2)}" fill="var(--d-link)" fill-opacity="0.09" stroke="var(--d-link)" stroke-opacity="0.5"/><text x="${r2(x + w / 2)}" y="${baselineY}" text-anchor="middle" font-size="${fs}" font-weight="500" letter-spacing="0.2" fill="var(--d-link)">${esc(text)}</text></a>`;
}

// ---- 标注层(marker layer,10-30 会议"杀手锏")----
// mark=<锚x>;<锚y>;<文字>:类目轴图锚x=标签、锚y=数值;散点双数值;可重复。
// 标注独立成 <g id="marks"> 顶层图层:圈+文字,难免压数据 → explore 页用 markhide=1 整层不画。
/** 像素锚点已换算好的标注层;文字带底色描边保证压线可读,右缘放不下翻到圈左侧 */
export function marksLayer(pts: readonly { x: number; y: number; text: string }[], width: number): string {
  const parts: string[] = ['<g id="marks">'];
  for (const p of pts) {
    parts.push(`<circle cx="${r2(p.x)}" cy="${r2(p.y)}" r="11" fill="none" stroke="var(--d-mark)" stroke-width="2.5"/>`);
    const rightFits = p.x + 15 + textW(p.text, 13) <= width - 8;
    parts.push(
      rightFits
        ? `<text x="${r2(p.x + 15)}" y="${r2(p.y - 9)}" font-size="13" font-weight="600" fill="var(--d-mark)">${esc(p.text)}</text>`
        : `<text x="${r2(p.x - 15)}" y="${r2(p.y - 9)}" text-anchor="end" font-size="13" font-weight="600" fill="var(--d-mark)">${esc(p.text)}</text>`,
    );
  }
  parts.push('</g>');
  return parts.join('');
}
export const sVar = (i: number): string => `var(--d-s${i + 1})`;
export const onVar = (i: number): string => `var(--d-on-s${i + 1})`;

// ── 槽位取色(colors= 的语义层)──────────────────────────────────────
// colors= 的每一项三种写法:槽位名(danger/s3)、hex 原样、无效静默忽略(既有契约)。
// 槽位解析成 CSS 变量引用 —— 明暗由 skinStyle 的两套变量自动翻,渲染器零感知。
// 槽位语法定义在 styles/types.ts(单处真相,specs 层也用它做收纳校验)
/** 数据项的取色:槽位 → CSS 变量;hex → 原样;其余(含 undefined)→ 位置缺省色 */
export function colorRef(color: string | undefined, fallback: string): string {
  if (!color) return fallback;
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  if (isSlot(color)) return `var(--d-${color})`;
  return fallback;
}
// highlight= 的压灰阶梯:非点名项落家族自己的灰(neutral 三档循环),不是全局灰
export const grayVar = (i: number): string => ['var(--d-muted)', 'var(--d-faint)', 'var(--d-border)'][i % 3];
// 标注层用色(强调红,明暗各一):圈+文字同色,固定色不参与皮肤轮换
const MARK_COLOR: Duo = { light: '#D92D20', dark: '#FF7A6B' };
// 链接色(Edit @X-CMD 角标等可点元素,明暗各一):blue-600/blue-400
const LINK_COLOR: Duo = { light: '#2563EB', dark: '#60A5FA' };

/** 类目轴图标注锚点 → 像素:ax 按 labels 找列(找不到抛 400),y 数值映射并夹在绘图区内 */
export function markPoints(
  marks: readonly Mark[] | undefined,
  labels: readonly string[],
  xOf: (i: number) => number,
  yOf: (v: number) => number,
  clamp: readonly [number, number],
): { x: number; y: number; text: string }[] {
  const out: { x: number; y: number; text: string }[] = [];
  if (!marks || marks.length === 0) return out;
  for (const m of marks) {
    const idx = labels.indexOf(String(m.ax));
    if (idx < 0) throw new ApiError(400, `"mark" anchor ${JSON.stringify(String(m.ax))} is not one of the labels`);
    out.push({ x: xOf(idx), y: Math.min(Math.max(yOf(m.ay), clamp[0]), clamp[1]), text: m.text });
  }
  return out;
}

const lumaHex = (hex: string): number => {
  const h = hex.replace('#', '');
  return 0.299 * parseInt(h.slice(0, 2), 16) + 0.587 * parseInt(h.slice(2, 4), 16) + 0.114 * parseInt(h.slice(4, 6), 16);
};
const onDuo = (d: Duo): Duo => ({
  light: lumaHex(d.light) > 150 ? '#18181b' : '#ffffff',
  dark: lumaHex(d.dark) > 150 ? '#18181b' : '#ffffff',
});

// 皮肤 → 内嵌样式块(auto=双套+media query,dark/light=单套);含 Inter 子集 @font-face。
// echarts 覆盖层(echarts-ssr.ts)复用:option 里的 var(--d-*) 颜色由此解析
export function skinStyle(skin: Skin): string {
  const n = skin.neutrals;
  const varsOf = (side: 'light' | 'dark'): string => {
    const items: string[] = [];
    skin.series.forEach((d, i) => items.push(`--d-s${i + 1}:${d[side]}`, `--d-on-s${i + 1}:${onDuo(d)[side]}`));
    items.push(
      `--d-ramp-a:${skin.ramp[0][side]}`, `--d-ramp-b:${skin.ramp[1][side]}`,
      `--d-ink:${n.ink[side]}`, `--d-text:${n.text[side]}`, `--d-muted:${n.muted[side]}`, `--d-faint:${n.faint[side]}`,
      `--d-grid:${n.grid[side]}`, `--d-baseline:${n.baseline[side]}`, `--d-border:${n.border[side]}`,
      `--d-card:${n.card[side]}`, `--d-halo:${n.halo[side]}`,
      `--d-mark:${MARK_COLOR[side]}`,
      `--d-link:${LINK_COLOR[side]}`,
    );
    // 语义角色(--d-danger 等):colors=danger 经 colorRef 引到这里;两套变量自动明暗
    if (skin.roles) {
      for (const [role, d] of Object.entries(skin.roles)) {
        if (d) items.push(`--d-${role}:${d[side]}`);
      }
    }
    return `:root{color-scheme:${side};${items.join(';')}}`;
  };
  if (skin.scheme === 'auto') {
    return `<style>${varsOf('light')}@media (prefers-color-scheme: dark){${varsOf('dark')}}</style>`;
  }
  return `<style>${varsOf(skin.scheme)}</style>`;
}

// 统一 SVG 文档包装:外壳 + 皮肤变量 + metadata(渲染器不再各自拼 <svg>)
// tagQuery(#44):原始 URL 查询串 —— archmap/mindmap/mermaid/gantt 等路径式图种
// 的角标直链到 /draw/explore/<template>?<原参数>(w/h/scheme/format 剥掉),不再是泛链首页
/**
 * 画布高度**贴紧内容**。
 *
 * 渲染器给的画布常是「按格子数/行数估的」,内容只占上面一块 ⇒
 * 图缩在画布一角,下面拖一条空白(天梯/旅程/流程/序列那一族都是这样)。
 * 这里扫一遍图元的坐标,找出内容的下边界,把画布收到那儿(留一点边距)。
 *
 * **只收高度,不动宽度** —— 宽度收窄容易切到横向溢出的图元,高度这一头最安全。
 * 只在「明显有余」时才收:内容比画布矮一截才动 ⇒ 宁可留点空白,也别切到图。
 */
/**
 * 图里内容的包围盒(扫字符串;Worker 里没有排版引擎,getBBox 不可用)。
 * 只认**绝对坐标**:文字基线、矩形/圆/线、分组原点、全绝对指令的 path。
 * 相对指令算不准就不算 ⇒ 少收一点(画布留大一点)总比切到图好。
 */
function contentBox(children: string): { x0: number; y0: number; x1: number; y1: number } | null {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const num = (v: string): number => Number(v);
  const put = (x: number, y: number): void => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (x < x0) x0 = x;
    if (y < y0) y0 = y;
    if (x > x1) x1 = x;
    if (y > y1) y1 = y;
  };
  // 文字:按**内容与字号**量出它的宽(用 textW 的字宽表)——
  // 估窄了会把字切掉 ⇒ 这一项决定能不能裁宽度
  for (const m of children.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)) {
    const attrs = m[1]; const txt = m[2];
    const xm = /\bx="(-?[\d.]+)"/.exec(attrs);
    const ym = /\by="(-?[\d.]+)"/.exec(attrs);
    const fm = /font-size="([\d.]+)"/.exec(attrs);
    if (!xm || !ym) continue;
    const x = num(xm[1]); const y = num(ym[1]);
    const fs = fm ? num(fm[1]) : 12;
    const w = textW(txt, fs);
    const anchor = /text-anchor="middle"/.test(attrs) ? 'middle' : /text-anchor="end"/.test(attrs) ? 'end' : 'start';
    const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    put(x0 - 3, y - fs * 1.05); put(x0 + w + 3, y + fs * 0.3);
  }
  // 矩形/圆/椭圆/线
  for (const m of children.matchAll(/<rect[^>]*\bx="(-?[\d.]+)"[^>]*\by="(-?[\d.]+)"[^>]*\bwidth="(-?[\d.]+)"[^>]*\bheight="(-?[\d.]+)"/g)) {
    put(num(m[1]), num(m[2])); put(num(m[1]) + num(m[3]), num(m[2]) + num(m[4]));
  }
  for (const m of children.matchAll(/<circle[^>]*\bcx="(-?[\d.]+)"[^>]*\bcy="(-?[\d.]+)"[^>]*\br="(-?[\d.]+)"/g)) {
    const cx = num(m[1]); const cy = num(m[2]); const r = num(m[3]);
    put(cx - r, cy - r); put(cx + r, cy + r);
  }
  for (const m of children.matchAll(/<line[^>]*\bx1="(-?[\d.]+)"[^>]*\by1="(-?[\d.]+)"[^>]*\bx2="(-?[\d.]+)"[^>]*\by2="(-?[\d.]+)"/g)) {
    put(num(m[1]), num(m[2])); put(num(m[3]), num(m[4]));
  }
  // 分组的原点(保守:算作内容的一部分)
  for (const m of children.matchAll(/translate\(\s*(-?[\d.]+)\s*[ ,]\s*(-?[\d.]+)\s*\)/g)) put(num(m[1]), num(m[2]));
  // 路径:只认**全绝对指令**的 path
  for (const m of children.matchAll(/\sd="([^"]+)"/g)) {
    const d = m[1];
    if (/[mlca]/.test(d) && !/[MLCA]/.test(d)) continue;
    const nums = (d.match(/-?[\d.]+/g) ?? []).map(Number);
    for (let k = 0; k + 1 < nums.length; k += 2) put(nums[k], nums[k + 1]);
  }
  if (!Number.isFinite(x0) || !Number.isFinite(y0) || x1 <= x0 || y1 <= y0) return null;
  return { x0, y0, x1, y1 };
}

/**
 * **给页面用**:把一张图收到内容的大小(展示层的事,不是 API 契约的事)。
 *
 * 渲染器给的画布常是「按格子数/行数估的」,内容只占上面一块(天梯/旅程/流程/序列
 * 那一族)⇒ 图缩在画布一角,四周一大片空白 —— 预览区的一半是空的。
 *
 * 注意:**不改变 /draw 端点的输出尺寸**(w=/h= 是契约)—— 这个函数由站上的落地页调用,
 * 只影响页面上那张图怎么摆。
 *
 * 规矩:只在「明显有余」时才收(空出来的那截 ≥ 画布的 12%),且留边距 ⇒ 宁可留点空白,别切到图。
 */
export function trimSvgToContent(svg: string, pad = 16): string {
  const wm = /\swidth="(-?[\d.]+)"/.exec(svg);
  const hm = /\sheight="(-?[\d.]+)"/.exec(svg);
  const w = wm ? Number(wm[1]) : 0;
  const h = hm ? Number(hm[1]) : 0;
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return svg;
  const open = svg.indexOf('>', svg.indexOf('<svg'));
  const close = svg.lastIndexOf('</svg>');
  if (open < 0 || close < 0) return svg;
  const body = svg.slice(open + 1, close);
  const box = contentBox(body);
  if (!box) return svg;
  const bx0 = Math.max(0, box.x0 - pad);
  const by0 = Math.max(0, box.y0 - pad);
  const bx1 = Math.min(w, box.x1 + pad);
  const by1 = Math.min(h, box.y1 + pad);
  const nw = bx1 - bx0;
  const nh = by1 - by0;
  // 明显有余才收;收完仍要留下大半,否则多半是扫漏了
  if (nw < w * 0.35 || nh < h * 0.5) return svg;
  const out = svg
    .replace(/\swidth="(-?[\d.]+)"/, ` width="${Math.round(nw)}"`)
    .replace(/\sheight="(-?[\d.]+)"/, ` height="${Math.round(nh)}"`)
    .replace(/viewBox="[^"]*"/, `viewBox="${Math.round(bx0)} ${Math.round(by0)} ${Math.round(nw)} ${Math.round(nh)}"`);
  return out;
}

export function svgDoc(
  width: number,
  height: number,
  template: string,
  version: number,
  aria: string,
  spec: unknown,
  skin: Skin,
  children: string,
  tagQuery?: string,
  tagKind?: string, // 角标 explore 路径段(缺省=template;mermaid 流程图复用 archmap 引擎时覆盖为 'mermaid')
  tagPlay?: string, // 会动的图:角标指向播放器(而不是编辑器)
): string {
  // Edit @X-CMD 角标(#27):右上角,与标题同一基线(y=38/54,普通 baseline),蓝色链接胶囊
  // 可点击(#13 水印=广告):链到对应 explore 页;图表家族带 ?d= 全量数据,点击即得可编辑副本
  const tagFs = Math.max(10, Math.min(18, Math.round(width / 55)));
  const tagY = skin.rules.title === 'editorial' ? 54 : 42; // 跟标题基线齐(pad+18)
  let tagHref = 'https://x-cmd.com/draw';
  if (EXPLORE_D_KINDS.has(template)) {
    tagHref = `https://x-cmd.com/draw/explore?type=${template}&d=${encodeURIComponent(JSON.stringify(spec))}`;
  } else if (template === 'qr') {
    tagHref = `https://x-cmd.com/draw/explore?type=qr&d=${encodeURIComponent(String((spec as { text?: string })?.text ?? ''))}`;
  } else if (template === 'table') {
    // 表格的入口直接是 /table —— 那个 app 才是能改表格的地方,
    // draw 底下没有 table 的 explore 页,也不需要有一个。
    tagHref = `https://x-cmd.com/table?d=${encodeURIComponent(JSON.stringify(spec))}`;
  } else if (tagQuery) {
    const q = new URLSearchParams(tagQuery.replace(/^\?/, ''));
    for (const k of ['w', 'h', 'scheme', 'format']) q.delete(k); // 尺寸/渲染控制参数不带进落地页
    // type= 是「走 ?type= 透传」的标记;路径已经说明了是什么图,别再带进落地页
    // (否则 ?type=archmap 透传出来的角标,和 /draw/archmap 直出的角标不是一条链接)
    if (q.get('type') === (tagKind ?? template)) q.delete('type');
    const qs = q.toString();
    if (qs) tagHref = `https://x-cmd.com/draw/explore/${tagKind ?? template}?${qs}`;
  }
  // 会动的图:角标指向播放器(点它去网页里一步步看),不是编辑器
  const tag = tagPlay
    ? editTag(tagPlay, width, tagY, tagFs, PLAY_TAG_TEXT)
    : editTag(tagHref, width, tagY, tagFs);
  // 动画的两条通道(start 入场 / flow 呼吸)—— 统一在这儿包
  const body = animateLayers(animMode(), children, width, height);
  // flow 通道:呼吸的是**数据本身**(背景不动 ⇒ 不抢注意力)
  // 链接里显式写了 animation= ⇒ 那是明确要看动效 ⇒ 不被「减少动态效果」按停
  const flowMode = animMode() === 'only-flow' || animMode() === 'both';
  const flow = flowMode && flowMarksOn() ? flowCss(animExplicit()) : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" ` +
    `font-family="${FONT}" role="img" aria-label="${esc(aria)}">` +
    skinStyle(skin) + flow + metaTag(template, version, spec) + body + tag + `</svg>`
  );
}

// 标题块:plain = 18px/500(Evil 系);editorial = 30px/600 自然语言大标题(OpenData 系)
// editorial 超宽换行至多 2 行(Latin 按词、CJK 逐字),装不下省略号截断
export function editorialTitle(title: string, width: number, pad: number): { svg: string; height: number } {
  const maxW = width - pad * 2;
  // 切分原子:Latin 词(含尾部空格)与单个 CJK 字符
  const atoms = title.match(/[A-Za-z0-9'’\-]+\s*|[^\s]/g) ?? [...title];
  const lines: string[] = [];
  let cur = '';
  let truncated = false;
  for (const atom of atoms) {
    if (textW(cur + atom, 16) <= maxW) {
      cur += atom;
      continue;
    }
    if (cur.trim()) lines.push(cur.trimEnd());
    cur = atom.trimStart();
    if (lines.length === 3) {
      truncated = true;
      cur = '';
      break;
    }
  }
  if (cur.trim() && lines.length < 3) lines.push(cur.trimEnd());
  if (truncated && lines.length) {
    let last = lines[lines.length - 1];
    while (last.length > 1 && textW(last + '…', 16) > maxW) last = last.slice(0, -1);
    lines[lines.length - 1] = last + '…';
  }
  const svg = lines
    .map((l, i) => `<text x="${pad}" y="${pad + 30 + i * 34.5}" font-size="30" font-weight="600" letter-spacing="-0.02em" fill="var(--d-ink)">${esc(l)}</text>`)
    .join('');
  return { svg, height: lines.length * 34.5 + 10 };
}

// 主标题几何 —— 一处说了算(#240):字号 24 / 基线 pad+18 / 标题块占高 34。
// 渲染器排版一律用 TITLE_BLOCK_H,别再各自写死 24/32(散了就得逐个改)。
export const TITLE_FS = 24;
export const TITLE_BLOCK_H = 34;

/** 主标题一行 —— 字号/字重/基线统一走这里(别处别再手写 font-size="18") */
export function titleText(title: string, x: number, y: number): string {
  return `<text x="${r2(x)}" y="${r2(y)}" font-size="${TITLE_FS}" font-weight="600" letter-spacing="-0.02em" fill="var(--d-ink)">${esc(title)}</text>`;
}

export function titleBlock(title: string | undefined, pad = 24): string {
  if (!title) return '';
  return titleText(title, pad, pad + 18);
}

/** 副标题:标题下面那一行(小字、弱色)—— 跟标题共用左侧基线 ✓ */
export function subtitleBlock(subtitle: string | undefined, pad = 24, hasTitle = true): string {
  if (!subtitle) return '';
  const y = pad + (hasTitle ? 38 : 14);
  return `<text x="${pad}" y="${y}" font-size="13" fill="var(--d-muted)">${esc(subtitle)}</text>`;
}

// Y 轴三件套:网格线 + 刻度文字 + 基线;inline = 刻度悬在网格线上方(OpenData 风)
export function yAxisGrid(
  parts: string[],
  ticks: number[],
  y: (v: number) => number,
  left: number,
  right: number,
  bottom: number,
  grid: 'solid' | 'dashed' | 'none' = 'solid',
  gridDash = '3 8',
  inline = false,
  baseline: 'line' | 'dots' | 'none' = 'line',
  xDots: number[] = [],
  tickFs = 12,
  tickGap = 8,
): void {
  for (const t of ticks) {
    const gy = r2(y(t));
    // 无基线模式(规范 area-1)0 刻度也画网格线,充当底边
    if ((t > 0 || baseline === 'none') && grid !== 'none') {
      const dash = grid === 'dashed' ? ` stroke-dasharray="${gridDash}"` : '';
      parts.push(`<line x1="${left}" y1="${gy}" x2="${right}" y2="${gy}" stroke="var(--d-grid)" stroke-width="1"${dash}/>`);
    }
    if (inline) {
      parts.push(`<text x="${left}" y="${r2(y(t) - 6)}" text-anchor="start" font-size="${tickFs}" fill="var(--d-muted)" style="${TAB}">${fmtNum(t)}</text>`);
    } else {
      parts.push(`<text x="${r2(left - tickGap)}" y="${r2(y(t) + 4)}" text-anchor="end" font-size="${tickFs}" fill="var(--d-muted)" style="${TAB}">${fmtNum(t)}</text>`);
    }
  }
  if (baseline === 'line') {
    parts.push(`<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="var(--d-baseline)" stroke-width="1"/>`);
  } else if (baseline === 'dots') {
    for (const dx of xDots) {
      parts.push(`<circle cx="${r2(dx)}" cy="${r2(bottom + 12)}" r="3" fill="var(--d-baseline)" fill-opacity="0.8"/>`);
    }
  }
}


// ---- 参考线图层(?ref= 可重复)----
// 参考线画在数据之下:它是"参照",不是"数据"。文案落在绘图区之外,绝不压住数据。
// 越界的值(不在值域内)直接跳过 —— 参照线画到画布外没有意义。
/** 参考线图层:所有图种共用一份画法 */
export interface RefLineLayer {
  /** 参考线列表 */
  refs: RefLine[];
  /** 值 → 值轴像素(纵轴图= y,横轴图= x) */
  toPixel: (value: number) => number;
  /** 值轴像素区间(用于判定参考线是否越界) */
  plot: { start: number; end: number };
  /** 参考线横跨的像素区间(与值轴垂直):横线=绘图区左右缘,竖线=上下缘 */
  span: { from: number; to: number };
  /** 参考线方向:'h'=横线(值在纵轴上),'v'=竖线(值在横轴上) */
  orient: 'h' | 'v';
  /** 画布宽(判断文案在右侧放不放得下) */
  width: number;
  /** 画布高(判断文案在下侧放不放得下) */
  height: number;
}

/**
 * 画参考线:线 + 文案。画在数据之前(调用方负责顺序)。
 *
 * 文案落在绘图区之外 —— 右侧没位子就翻到左侧,绝不盖住数据。
 * 两条参考线挨得太近(12px 内)时,文案上下错开,线本身仍在真实值上。
 */
export function refLineLayer(parts: string[], o: RefLineLayer): void {
  const { refs, toPixel, plot, span, orient } = o;
  if (!refs.length) return;
  const lo = Math.min(plot.start, plot.end);
  const hi = Math.max(plot.start, plot.end);
  const items: { r: RefLine; p: number }[] = [];
  for (const r of refs) {
    const p = toPixel(r.value);
    if (!Number.isFinite(p)) continue;
    // 越界(值不在值域内)→ 不画这条,但不能因此炸掉整张图
    if (p < lo - 0.5 || p > hi + 0.5) continue;
    items.push({ r, p });
  }
  if (!items.length) return;
  // 文案:没写文案时线自己报出它的值
  const texts = items.map((it) => trunc(it.r.label ?? fmtNum(it.r.value), 24));
  // 文案统一放一侧:右缘放得下就都放右边,否则都翻到左边 —— 半边一半看着不像一套
  const widest = Math.max(...texts.map((t) => textW(t, 11)));
  const atEnd = orient === 'h'
    ? span.to + 6 + widest <= o.width - 4
    : span.to + 16 <= o.height;
  // 同侧文案挤在一起 → 沿值轴错开(线本身不动)
  const order = items.map((it, i) => ({ i, p: it.p })).sort((a, b) => a.p - b.p);
  const shift = new Map<number, number>();
  let prev = -Infinity;
  for (const o2 of order) {
    const p = o2.p < prev + 12 ? prev + 12 : o2.p;
    shift.set(o2.i, p);
    prev = p;
  }
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const stroke = it.r.color
      ? (isSlot(it.r.color) ? `var(--d-${it.r.color})` : it.r.color)
      : 'var(--d-faint)';
    const dash = ' stroke-dasharray="5 4"';
    if (orient === 'h') {
      parts.push(`<line x1="${r2(span.from)}" y1="${r2(it.p)}" x2="${r2(span.to)}" y2="${r2(it.p)}" stroke="${stroke}" stroke-width="1"${dash}/>`);
    } else {
      parts.push(`<line x1="${r2(it.p)}" y1="${r2(span.from)}" x2="${r2(it.p)}" y2="${r2(span.to)}" stroke="${stroke}" stroke-width="1"${dash}/>`);
    }
    const t = texts[i];
    const pos = shift.get(i)!;
    if (orient === 'h') {
      // 横线:文案在绘图区右缘之外;右边放不下就翻到左缘之外(永远不压数据)。
      // 翻到左边时抬高一格 —— 那一侧是纵轴刻度列,平齐会跟刻度数字叠字。
      const x = atEnd ? span.to + 6 : span.from - 6;
      const ty = atEnd ? pos + 4 : pos - 8;
      parts.push(`<text x="${r2(x)}" y="${r2(ty)}" text-anchor="${atEnd ? 'start' : 'end'}" font-size="11" fill="${stroke}">${esc(t)}</text>`);
    } else {
      // 竖线:文案在绘图区下缘之外;下缘放不下就翻到上缘之外
      const y = atEnd ? span.to + 14 : span.from - 8;
      parts.push(`<text x="${r2(it.p)}" y="${r2(y)}" text-anchor="middle" font-size="11" fill="${stroke}">${esc(t)}</text>`);
    }
  }
}

// 旋转 Y 轴标题(取 unit;OpenData 风)
export function axisTitleY(unit: string | undefined, midY: number, x = 32): string {
  if (!unit) return '';
  return `<text x="${x}" y="${r2(midY)}" text-anchor="middle" font-size="15" font-weight="500" fill="var(--d-ink)" transform="rotate(-90, ${x}, ${r2(midY)})">${esc(unit)}</text>`;
}

// 多系列全局峰值(系列号, 点号),num=peak 与加粗用
export function findPeak(series: readonly { values: readonly number[] }[]): [number, number] {
  let ps = 0;
  let pp = 0;
  series.forEach((s, si) =>
    s.values.forEach((v, pi) => {
      if (v > series[ps].values[pp]) { ps = si; pp = pi; }
    }),
  );
  return [ps, pp];
}

/**
 * 一条参考线:值 + 可选文案 + 可选颜色。
 * `?ref=<值>[;<文案>][,#色]` —— 语义槽位名与 #rrggbb 皆可。
 */
export interface RefLine {
  value: number;
  label?: string;
  color?: string;
}

/**
 * 取本次要画的参考线:新语法(?ref= 可重复)在 refLines 里;
 * 旧写法(单条 ?ref= 数值 + ?reflabel=)走 refLine/refLabel —— 合成一条。
 */
export function refLinesOf(o: RenderOpts): RefLine[] {
  if (o.refLines?.length) return o.refLines;
  if (o.refLine !== undefined) return [{ value: o.refLine, ...(o.refLabel ? { label: o.refLabel } : {}) }];
  return [];
}

/**
 * 参考线文案要的右侧留白:文案画在绘图区之外,得先给它腾出位置。
 * 不腾的话文案只能翻到左边 —— 那一侧是纵轴刻度列,叠字。
 */
export function refLabelReserve(refs: RefLine[]): number {
  if (!refs.length) return 0;
  let w = 0;
  for (const r of refs) w = Math.max(w, textW(trunc(r.label ?? fmtNum(r.value), 24), 11));
  return w + 10;
}

// 渲染公共选项(所有渲染器共用)
/**
 * Options shared by every renderer: canvas, version, skin, and feature flags.
 */
export interface RenderOpts {
  width: number;
  height: number;
  version: number;
  skin: Skin;
  /** 数值标注:all=全部(默认) peak=仅最高 none=不标 */
  valueLabels?: 'all' | 'peak' | 'none';
  /** 用户未显式指定 ?h=:允许渲染器按需自动调整高度(如堆叠柱量级差过大时拉高) */
  autoHeight?: boolean;
  /** 用户未显式指定 ?w=:允许渲染器按需自动加宽(如分组柱太密放不下时) */
  autoWidth?: boolean;
  /** 环形图形态:true=环形(默认) false=实心饼 */
  donut?: boolean;
  /** 参考线数值(hbar opendata:?ref=4.5) */
  refLine?: number;
  /** 参考线文案(?reflabel=WCAG AA) */
  refLabel?: string;
  /** 参考线(?ref= 可重复:值;文案,#色)—— 全部图种共用 */
  refLines?: RefLine[];
  /** Interactive embedders (/explore): emit data-tip on data shapes for client tooltips */
  interactive?: boolean;
  /** 标注层(?mark=锚;值;文字,可重复);undefined=无标注;[] 也不会画任何东西 */
  marks?: Mark[];
  /** ?highlight=点名的标签/系列:被点名的保色,其余落家族灰阶(单点信号) */
  highlight?: Set<string>;
}

// 文字宽度:与内嵌 Inter 子集同源的 advance 表,宽度 = fs × Σ(advance/em)。
// 中文/全角 1em;子集外字符保守 1em(宁宽勿窄)


// Catmull-Rom 平滑曲线转三次贝塞尔(t≈0.2),折线类共用
export function smoothPath(pts: [number, number][]): string {
  if (pts.length < 3) return `M${pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join('L')}`;
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const t = 0.2;
    const c1x = p1[0] + (p2[0] - p0[0]) * t;
    const c1y = p1[1] + (p2[1] - p0[1]) * t;
    const c2x = p2[0] - (p3[0] - p1[0]) * t;
    const c2y = p2[1] - (p3[1] - p1[1]) * t;
    d += `C${r2(c1x)} ${r2(c1y)} ${r2(c2x)} ${r2(c2y)} ${r2(p2[0])} ${r2(p2[1])}`;
  }
  return d;
}

/**
 * 折线的角点改成圆角(x-cmd-hub/draw#116)。
 *
 * 尖角在数据图上很扎眼:一段折线的每个拐角都是一个小小的尖刺。
 * 做法:每个拐角切掉一小段,拿二次贝塞尔补过去 —— 半径 r,
 * 相邻两段短于 2r 就自动收小(免得弧画到线外面去)。
 */
export function roundedPath(pts: readonly [number, number][], r = 8): string {
  if (pts.length < 3) return `M${pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join('L')}`;
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    const [nx, ny] = pts[i + 1];
    const d1 = Math.hypot(cx - px, cy - py);
    const d2 = Math.hypot(nx - cx, ny - cy);
    if (d1 < 0.01 || d2 < 0.01) continue;
    // 直着走(没拐弯)就别切角了 —— 免得路径里塞一堆没用的弧
    const cross = (cx - px) * (ny - cy) - (cy - py) * (nx - cx);
    const dot = (cx - px) * (nx - cx) + (cy - py) * (ny - cy);
    if (Math.abs(cross) < 1e-9 && dot > 0) {
      d += `L${r2(cx)} ${r2(cy)}`;
      continue;
    }
    const rr = Math.min(r, d1 / 2, d2 / 2);
    const ax = cx - ((cx - px) / d1) * rr;
    const ay = cy - ((cy - py) / d1) * rr;
    const bx = cx + ((nx - cx) / d2) * rr;
    const by = cy + ((ny - cy) / d2) * rr;
    d += `L${r2(ax)} ${r2(ay)}Q${r2(cx)} ${r2(cy)} ${r2(bx)} ${r2(by)}`;
  }
  const last = pts[pts.length - 1];
  d += `L${r2(last[0])} ${r2(last[1])}`;
  return d;
}

/**
 * 圆角只落在**指定的那一边**的矩形路径(x-cmd-hub/draw#130)。
 *
 * 条形图的规矩:**只有条的结束端才圆角** ✓ —— 起点贴着轴,圆了像悬空 ✗;
 * 堆叠的中段接缝圆了像断成两截 ✗。`<rect rx>` 四角一起圆,说不清这个话,
 * 所以按边给圆角,其余角是直角。
 *
 * @param edge 条往哪个方向长(圆角给那一头):'right' = 往右长,'left' = 往左长 …
 */
export function roundEdgeRect(
  x: number, y: number, w: number, h: number, r: number, edge: 'left' | 'right' | 'top' | 'bottom',
): string {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  const tl = edge === 'left' || edge === 'top' ? rr : 0;
  const tr = edge === 'right' || edge === 'top' ? rr : 0;
  const br = edge === 'right' || edge === 'bottom' ? rr : 0;
  const bl = edge === 'left' || edge === 'bottom' ? rr : 0;
  // 半径为 0 的角不画弧(相邻的直线本来就在角点上相遇 ✓ —— 零半径的弧是废笔画)
  const arc = (rad: number, px: number, py: number): string =>
    rad > 0.01 ? `A${r2(rad)} ${r2(rad)} 0 0 1 ${r2(px)} ${r2(py)}` : '';
  return `M${r2(x + tl)} ${r2(y)}` +
    `L${r2(x + w - tr)} ${r2(y)}` + arc(tr, x + w, y + tr) +
    `L${r2(x + w)} ${r2(y + h - br)}` + arc(br, x + w - br, y + h) +
    `L${r2(x + bl)} ${r2(y + h)}` + arc(bl, x, y + h - bl) +
    `L${r2(x)} ${r2(y + tl)}` + arc(tl, x + tl, y) +
    'Z';
}

// 按底色亮度选字色:亮底→墨色,深底→白色
export function onColor(hex: string): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#18181b' : '#ffffff';
}

// 标签白描边属性(压在任意底色上都可读;仅 pushLineLabel 内部使用)
const HALO = ''; // 描边已按 2026-11-03 决定移除

// 标签碰撞检测:重叠即舍弃,保证任何情况下数字不重叠
export class LabelPlacer {
  private boxes: [number, number, number, number][] = [];
  fits(x: number, y: number, w: number, h: number): boolean {
    for (const [bx, by, bw, bh] of this.boxes) {
      if (x < bx + bw && x + w > bx && y < by + bh && y + h > by) return false;
    }
    this.boxes.push([x, y, w, h]);
    return true;
  }
  /** 无条件占位:柱内标签等"位置已定"的文字,让后续标签(如线标签)避让 */
  reserve(x: number, y: number, w: number, h: number): void {
    this.boxes.push([x, y, w, h]);
  }
}

// 预留固定文字区(图例/刻度带/X 标签带):数值标签不得压上,避不开则整层不标
export function reserveBands(
  placer: LabelPlacer,
  left: number,
  right: number,
  contentTop: number,
  bottom: number,
  xLabelY: number | null,
  legendItems: readonly { name: string }[],
  legendX: number,
  legendY: number,
): void {
  placer.reserve(0, contentTop - 10, Math.max(left - 8, 1), bottom - contentTop + 20); // Y 刻度带
  if (xLabelY !== null) placer.reserve(left - 40, xLabelY - 12, right - left + 80, 18); // X 标签带
  if (legendItems.length) {
    const w = legendItems.reduce((s, it) => s + 15 + textW(it.name, 12) + 26, -26);
    placer.reserve(legendX - w - 8, legendY - 14, w + 16, 22);
  }
}

// X 轴标签抽稀步长:按最宽标签与槽宽决定隔几个显示一个(不重叠)
export function labelStride(labels: readonly string[], slot: number, fs = 12): number {
  if (slot <= 0) return 1;
  const maxW = Math.max(...labels.map((l) => textW(trunc(l, 12), fs)));
  return Math.max(1, Math.ceil((maxW + 4) / slot));
}

// 预留画布四边边带:标签候选位越出画布即不可放(LabelPlacer 不感知画布尺寸)
export function reserveEdges(placer: LabelPlacer, width: number, height: number): void {
  placer.reserve(-2, -2, width + 4, 2); // 上
  placer.reserve(-2, height, width + 4, 2); // 下
  placer.reserve(-2, -2, 2, height + 4); // 左
  placer.reserve(width, -2, 2, height + 4); // 右
}

// 数据点(hollow=空心描边 / filled=实心+白描边),折线/面积系列共用。
// tips 提供时逐点挂 data-tip(explore 页悬停高亮+数值的载体);
// points:'none' 的皮肤输出隐形命中圆(fill=transparent+pointer-events=all),
// 保证无点皮肤同样逐点可悬停
export function pushPoints(
  parts: string[],
  pts: readonly (readonly [number, number])[],
  color: string,
  rules: { points: 'filled' | 'hollow' | 'none'; pointR: number },
  tips?: readonly string[],
  series?: number,
): void {
  const ds = series === undefined ? '' : ` data-series="${series}"`;
  if (rules.points === 'none') {
    if (!tips) return;
    for (let i = 0; i < pts.length; i++) {
      const [px, py] = pts[i];
      parts.push(`<circle cx="${r2(px)}" cy="${r2(py)}" r="8" fill="transparent" pointer-events="all" data-tip="${esc(tips[i])}"${ds}/>`);
    }
    return;
  }
  for (let i = 0; i < pts.length; i++) {
    const [px, py] = pts[i];
    const attrs = rules.points === 'hollow'
      ? `fill="var(--d-halo)" stroke="${color}" stroke-width="2.5"`
      : `fill="${color}" stroke="var(--d-halo)" stroke-width="3"`;
    const tip = tips?.[i];
    parts.push(`<circle cx="${r2(px)}" cy="${r2(py)}" r="${rules.pointR}" ${attrs}${tip !== undefined ? ` data-tip="${esc(tip)}"` : ''}${ds}/>`);
  }
}

// 全有或全无的柱内数值标注:入柱(字号可缩到 7px)→ 回退柱顶/柱右侧 → 整层不标
export function pushBarLabelsAllOrNothing(
  parts: string[],
  items: readonly { x: number; yt: number; w: number; hAvail: number; text: string; fs: number; peak: boolean; fill: string; center?: boolean; side?: boolean; fallFill?: string; row?: number; fx?: number; fyt?: number; haloColor?: string; insideOnly?: boolean; series?: number }[],
  sharedPlacer?: LabelPlacer,
  segments: readonly LineSeg[] = [],
): boolean {
  const out: string[] = [];
  const ds = (s?: number): string => (s === undefined ? '' : ` data-series="${s}"`);
  const placer = sharedPlacer ?? new LabelPlacer();
  for (const l of items) {
    // 优先入柱:宽度/高度不够先自动缩字号(下限 7px)
    let fs = l.fs;
    let tw = textW(l.text, fs);
    while (fs > 7 && (l.w < tw + 4 || l.hAvail < fs + 4)) {
      fs -= 0.5;
      tw = textW(l.text, fs);
    }
    if (l.w >= tw + 4 && l.hAvail >= fs + 4) {
      // 柱内 3×3 挪位避开穿过的折线(线保持连续)
      const tyTop = l.yt + 1 + fs;
      const tyMax = Math.max(tyTop, l.yt + (l.center ? l.hAvail - 1 : l.hAvail - 2));
      const xs3 = [0.5, 0.26, 0.74];
      // 纵向自柱顶逐级下移
      const ys: number[] = [];
      for (let ty = tyTop; ty <= tyMax && ys.length < 3; ty += fs + 3) ys.push(ty);
      if (ys.length === 0) ys.push(tyTop);
      let placed = false;
      for (const ty of ys) {
        for (const xf of xs3) {
          const cx = l.x + l.w * xf;
          const bx = cx - tw / 2 - 1;
          if (segments.some(([sx1, sy1, sx2, sy2]) => segRectIntersect(sx1, sy1, sx2, sy2, bx - 1, ty - fs - 1, tw + 2, fs + 2))) continue;
          if (!placer.fits(bx, ty - fs, tw + 2, fs + 2)) continue;
          // 柱内标签可能被折线穿过:用「柱子同色」的一小块垫在字下面把线遮掉
          // (不描边 —— 11-03 起全局不再给文字描边;垫色是背景,不是字形描边)
          const mask = l.haloColor
            ? `<rect x="${r2(bx)}" y="${r2(ty - fs)}" width="${r2(tw + 2)}" height="${r2(fs + 2)}" fill="${l.haloColor}"/>`
            : '';
          out.push(
            mask +
            `<text x="${r2(cx)}" y="${r2(ty)}" text-anchor="middle" font-size="${r2(fs)}" ${l.peak ? 'font-weight="600" ' : ''}fill="${l.fill}"${l.haloColor ? ' data-mask="1"' : ''} style="${TAB}"${ds(l.series)}>${l.text}</text>`,
          );
          placer.reserve(bx, ty - fs, tw + 2, fs + 2); // 占位:后面的线标签要避开它(#240)
          placed = true;
          break;
        }
        if (placed) break;
      }
      if (placed) continue;
      // 柱内挪不开 → 交给下面的回退
    }
    // "只准柱内"(分组柱):放不下整层不标,避免柱顶堆出一列数字
    if (l.insideOnly) return false;
    // 回退位按原字号渲染,宽度须按原字号重算
    const fTw = textW(l.text, l.fs);
    if (l.side) {
      // 柱右侧回退:纵向多档尝试,避折线与其他标签
      const baseTy = l.yt + Math.max(l.hAvail / 2, l.fs * 0.36);
      const bx = l.x + l.w + 4;
      const step = l.fs + 3;
      let ok = false;
      for (const ty of [baseTy, baseTy - step, baseTy + step, baseTy - 2 * step, baseTy + 2 * step]) {
        if (segments.some(([sx1, sy1, sx2, sy2]) => segRectIntersect(sx1, sy1, sx2, sy2, bx - 1, ty - l.fs - 1, fTw + 2, l.fs + 2))) continue;
        if (!placer.fits(bx, ty - l.fs, fTw + 2, l.fs + 2)) continue;
        out.push(
          `<text x="${r2(bx)}" y="${r2(ty)}" text-anchor="start" font-size="${l.fs}" ${l.peak ? 'font-weight="600" ' : ''}fill="${l.fallFill ?? 'var(--d-ink)'}" ${HALO} style="${TAB}"${ds(l.series)}>${l.text}</text>`,
        );
        ok = true;
        break;
      }
      if (!ok) return false;
    } else {
      // 矮柱/窄柱回退:收拢到组中线(fx)上方按 row 堆叠
      const cx = l.fx ?? l.x + l.w / 2;
      const ty = (l.fyt ?? l.yt) - 6 - (l.row ?? 0) * (l.fs + 4);
      const bx = cx - fTw / 2 - 1;
      if (!placer.fits(bx, ty - l.fs, fTw + 2, l.fs + 2)) return false;
      out.push(
        `<text x="${r2(cx)}" y="${r2(ty)}" text-anchor="middle" font-size="${l.fs}" ${l.peak ? 'font-weight="600" ' : ''}fill="var(--d-ink)" style="${TAB}"${ds(l.series)}>${l.text}</text>`,
      );
    }
  }
  parts.push(...out);
  return true;
}

// 全有或全无的线点标签:两位置尝试,任一失败整层放弃
export function pushLineLabelsAllOrNothing(
  parts: string[],
  placer: LabelPlacer,
  items: readonly { px: number; py: number; text: string; isPeak: boolean; series?: number }[],
  segments: readonly LineSeg[] = [],
): boolean {
  const out: string[] = [];
  for (const l of items) {
    const probe: string[] = [];
    pushLineLabel(probe, placer, l.px, l.py, l.text, l.isPeak, segments, l.series);
    if (probe.length === 0) return false;
    out.push(...probe);
  }
  parts.push(...out);
  return true;
}

// 线段与矩形是否相交(Liang-Barsky 参数裁剪)
export function segRectIntersect(x1: number, y1: number, x2: number, y2: number, rx: number, ry: number, rw: number, rh: number): boolean {
  let t0 = 0;
  let t1 = 1;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const p = [-dx, dx, -dy, dy];
  const q = [x1 - rx, rx + rw - x1, y1 - ry, ry + rh - y1];
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return false;
    } else {
      const r = q[i] / p[i];
      if (p[i] < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }
  return true;
}

/** 折线障碍段:文字不得压线(线横穿数字会看不清) */
export type LineSeg = readonly [number, number, number, number];

/** 由点序列构造折线障碍段 */
export function toSegments(pts: readonly (readonly [number, number])[]): LineSeg[] {
  const out: LineSeg[] = [];
  for (let i = 1; i < pts.length; i++) out.push([pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]] as const);
  return out;
}

// 线点数值标签:近位(上下左右)→ 远位,共 8 个候选;还需避开折线本身
export function pushLineLabel(
  parts: string[],
  placer: LabelPlacer,
  px: number,
  py: number,
  text: string,
  isPeak: boolean,
  segments: readonly LineSeg[] = [],
  series?: number,
): void {
  const fs = isPeak ? 13 : 11;
  const w = textW(text, fs);
  const candidates: { x: number; y: number; anchor: 'middle' | 'start' | 'end' }[] = [
    { x: px, y: py - 12, anchor: 'middle' },
    { x: px, y: py + 16, anchor: 'middle' },
    { x: px + 10, y: py + 4, anchor: 'start' },
    { x: px - 10, y: py + 4, anchor: 'end' },
    { x: px, y: py - 30, anchor: 'middle' },
    { x: px, y: py + 34, anchor: 'middle' },
    { x: px + 26, y: py + 4, anchor: 'start' },
    { x: px - 26, y: py + 4, anchor: 'end' },
  ];
  // 排除与该点相连的线段(必然贴边)
  const relevant = segments.filter(
    ([x1, y1, x2, y2]) => Math.hypot(x1 - px, y1 - py) > 0.6 && Math.hypot(x2 - px, y2 - py) > 0.6,
  );
  for (const c of candidates) {
    const bx = c.anchor === 'middle' ? c.x - w / 2 : c.anchor === 'start' ? c.x : c.x - w;
    const by = c.y - fs;
    // 折线横穿标签框 → 换位置
    if (relevant.some(([sx1, sy1, sx2, sy2]) => segRectIntersect(sx1, sy1, sx2, sy2, bx - 1, by - 1, w + 2, fs + 2))) continue;
    if (placer.fits(bx, by, w, fs)) {
      parts.push(
        `<text x="${r2(c.x)}" y="${r2(c.y)}" text-anchor="${c.anchor}" font-size="${fs}" ${isPeak ? 'font-weight="600" ' : ''}fill="${isPeak ? 'var(--d-ink)' : 'var(--d-text)'}" ${HALO} style="${TAB}"${series === undefined ? '' : ` data-series="${series}"`}>${text}</text>`,
      );
      placer.reserve(bx, by, w, fs); // 占位:后面的标签要避开它(#240)
      return;
    }
  }
}
