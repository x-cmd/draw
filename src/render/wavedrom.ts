// WaveDrom —— 时序波形图(数字电路那种)。
//
// wavedrom 的渲染是「先算几何,再吐一棵 onml 树」—— 不碰 DOM,
// 所以服务端画得动:renderAny() 给树,onml.s() 把它序列化成 SVG。
//
// 波形图的颜色是**数据**(信号 0/1 的填充色、时钟的蓝)—— 不动。
// 动的是结构色:笔画(#000)、文字、波形块的底色(#fff)。
// 暗色下:笔画与文字变浅,波形块的底变深 —— 于是「高电平」是亮的,跟正视图一样。
//
// 库是**动态载入**的:只有真来 /draw/wavedrom 才付这份下载(≈800KB)。

import { ApiError, clip } from '../specs/base.js';
import {
  THEMES, withBackground, withFont, canvasOf, setSize, inlineCss,
  ensureSvgNs, ensureViewBox,
  type Scheme,
} from './source-theme.js';

interface WavedromNS {
  renderAny: (index: number, source: unknown, skins: unknown, a?: boolean, b?: boolean) => unknown;
}

interface OnmlNS {
  s: (tree: unknown) => string;
}

export interface SourceOpts {
  scheme?: Scheme;
  width?: number;
  height?: number;
  /** 皮肤:default / narrow / narrower / narrowerer / lowkey / dark */
  skin?: string;
  /** 一个周期占几格(位宽) */
  hscale?: number;
  /** 要不要刻度线 */
  marks?: boolean;
}

/** 波形图源码(JSON / JSON5)→ SVG */
export async function renderWavedrom(src: string, opts: SourceOpts = {}): Promise<string> {
  const s = src.trim();
  if (!s) {
    throw new ApiError(400, '"d" is required: the WaveDrom source, e.g. d=' + encodeURIComponent('{"signal":[{"name":"clk","wave":"p......"}]}'));
  }

  // JSON5:波形图的源码常带注释,写 JSON 太费劲
  let source: unknown;
  try {
    const json5 = (await import('json5')).default as { parse: (t: string) => unknown };
    source = json5.parse(s);
  } catch (e) {
    throw new ApiError(400, `"d" is not valid WaveDrom source (JSON): ${clip(e instanceof Error ? e.message : String(e), 200)}`);
  }
  if (typeof source !== 'object' || source === null || Array.isArray(source)) {
    throw new ApiError(400, '"d" must be a WaveDrom object (with a "signal", "assign" or "reg" field)');
  }

  const scheme = opts.scheme ?? 'dark';
  const theme = THEMES[scheme];

  const [wd, onml, def, narrow, narrower, narrowerer, lowkey, dark] = await Promise.all([
    import('wavedrom'),
    import('onml'),
    import('wavedrom/skins/default.js'),
    import('wavedrom/skins/narrow.js'),
    import('wavedrom/skins/narrower.js'),
    import('wavedrom/skins/narrowerer.js'),
    import('wavedrom/skins/lowkey.js'),
    import('wavedrom/skins/dark.js'),
  ]);
  const wavedrom = (wd.default ?? wd) as unknown as WavedromNS;
  const onmlS = ((onml.default ?? onml) as unknown as OnmlNS).s;
  // 皮肤文件是「var WaveSkin = …; module.exports = WaveSkin」,各自导出一个名字
  const skinFiles: unknown[] = [def, narrow, narrower, narrowerer, lowkey, dark];
  const skins: Record<string, unknown> = {};
  for (const mod of skinFiles) {
    Object.assign(skins, (mod as { default?: unknown }).default ?? mod);
  }
  // 用哪套皮肤:指定了就用它;没指定 —— 暗色用官方的 dark,亮色用 default
  const skinName = opts.skin && skins[opts.skin] ? opts.skin : (scheme === 'dark' ? 'dark' : 'default');
  // 位宽/刻度:盖掉源码里的 config
  const cfg = (source as { config?: Record<string, unknown> }).config ?? {};
  cfg.skin = skinName;                       // 皮肤是源码里的 config.skin 决定的
  if (opts.hscale && opts.hscale !== 1) cfg.hscale = opts.hscale;
  if (opts.marks === false) cfg.marks = false;
  (source as { config: Record<string, unknown> }).config = cfg;

  let svg: string;
  try {
    const tree = wavedrom.renderAny(0, source, skins);
    svg = onmlS(tree);
  } catch (e) {
    throw new ApiError(400, `wavedrom could not render this source: ${clip(e instanceof Error ? e.message : String(e), 200)}`);
  }
  if (!svg || !svg.includes('<svg')) {
    throw new ApiError(400, 'wavedrom produced no drawing for this source');
  }

  const size = canvasOf(svg, { w: opts.width ?? 900, h: opts.height ?? 200 });

  let out = svg;
  // 结构色换掉(波形的数据色不动):#000 是笔画/文字,#fff 是波形块的底
  out = out.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g, (_m, attrs: string, css: string) => {
    let themed = css
      .replace(/stroke:\s*#000\b/g, `stroke:${theme.ink}`)
      .replace(/color:\s*#000\b/g, `color:${theme.ink}`)
      .replace(/fill:\s*#000\b/g, `fill:${theme.ink}`)
      .replace(/fill:\s*#fff;/g, `fill:${theme.panel};`);
    // 文字没写 fill(默认黑)—— 给一条
    themed = themed.replace(/text\{/, `text{fill:${theme.ink};`);
    // 皮肤那个深蓝(信号名用它)在暗色底上太沉 —— 换成站上的强调色
    if (scheme === 'dark') themed = themed.replace(/#0041c4/g, theme.accent);
    return `<style${attrs}>${themed}</style>`;
  });
  // wavedrom 的画法全写在 CSS 类里(.s1/.s2/…)—— 样式块会被出图那道工序剥掉,
  // 所以先内联到元素上:图就自足了(没有 CSS),浏览器和 PNG 一个样。
  out = inlineCss(out);
  // 库还有一批评色**不写在样式表里**,是写死在属性/内联样式里的(#188):
  //   - 分段模拟波的折线:style="fill:none;stroke:#000;…"(render-piece-wise.js 里写死)
  //   - 位域图的格线:<g stroke="black" …>
  //   这些是**结构色**,得跟主题走 —— 不然暗底上是纯黑,等于没画。
  out = out
    .replace(/stroke:\s*#000\b/gi, `stroke:${theme.ink}`)
    .replace(/\bstroke="black"/gi, `stroke="${theme.line}"`)
    .replace(/\bfill="black"/gi, `fill="${theme.ink}"`)
    .replace(/\bcolor="black"/gi, `color="${theme.ink}"`);
  // 没写填色的文字(位域图的位号/字段名):库靠样式表里的 text{} 填黑 ——
  // 服务端没有那张样式表(样式表是浏览器那边注入的)⇒ 字是 SVG 默认的黑 ⇒ 暗底上等于没有。
  out = out.replace(/<text\b([^>]*)>/g, (m, attrs: string) =>
    /\bfill\s*[:=]/.test(attrs) ? m : `<text${attrs} fill="${theme.ink}">`);
  // 数据块(head/body/tail)的颜色:皮肤的一个颜色类会**同时**用在
  // 「波形的 0 块」和「数据块」上(.s7 是白底)—— 波形 0 块在暗色底上要换成卡片色,
  // 但数据块得留住自己的颜色(官方演示里 head/body/tail 是彩色的)。
  // 两者只能靠形状 id 分开:数据块的 id 带 v,波形块的不带。
  // 数据块的底色:块里的字是白的 ⇒ 底色不能太浅(浅底上白字读不出来 ✗)
  const DATA_FILLS = ['#b8860b', '#c2703a', '#3b6fb5', '#2f8f8f', '#3f8f4f', '#8f4f9e', '#a34a4a'];
  out = out.replace(/(<g id="([^"]+)">\s*<path[^>]*?style="[^"]*?)fill:#[0-9a-fA-F]{3,8}/gi, (m, head, id) => {
    if (!id.includes('v')) return m;
    const idx = Number(/-(\d+)"?$/.exec(id)?.[1] ?? 0);
    return `${head}fill:${DATA_FILLS[idx % DATA_FILLS.length]}`;
  });
  // wavedrom 自己垫了一张**白底**的画布(在最后,盖住所有东西)—— 换成我们的底色
  out = out.replace(/fill:white/g, `fill:${theme.bg}`);
  if (scheme === 'dark') out = out.replace(/#0041c4/g, theme.accent);
  out = withFont(out);
  // 分段模拟波(pw):画布要撑到能装下整条路径 —— 见 fitPieceWise()
  const fitted = fitPieceWise(out, size);
  out = fitted.svg;
  out = withBackground(out, theme, fitted.w, fitted.h);
  out = setSize(out, fitted.w, fitted.h);
  out = ensureSvgNs(out);
  out = ensureViewBox(out);
  // viewBox 跟着画布走(内容整体往下挪了 dy ⇒ 画布要长出那一截)
  out = out.replace(/viewBox="[^"]*"/, `viewBox="0 0 ${fitted.w} ${fitted.h}"`);
  if (fitted.dy) out = shiftContent(out, fitted.dy);
  return out;
}

/** 每条路径命令吃几个数 */
const CMD_ARGS: Record<string, number> = { m: 2, l: 2, t: 2, h: 1, v: 1, q: 4, c: 6, s: 4, a: 7 };

/**
 * 路径的坐标范围(相对它的父组)。
 *
 * 只求「画到哪里」,不求画得长什么样 ⇒ 曲线拿控制点当极值(略大,宁多勿少)。
 */
function pathExtent(d: string): { x0: number; y0: number; x1: number; y1: number } | null {
  const toks = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? [];
  let x = 0;
  let y = 0;
  let x0 = 0;
  let y0 = 0;
  let x1 = 0;
  let y1 = 0;
  let seen = false;
  const grow = (px: number, py: number): void => {
    if (!seen) { x0 = x1 = px; y0 = y1 = py; seen = true; return; }
    x0 = Math.min(x0, px); x1 = Math.max(x1, px);
    y0 = Math.min(y0, py); y1 = Math.max(y1, py);
  };
  let cmd = '';
  let i = 0;
  while (i < toks.length) {
    if (/[a-zA-Z]/.test(toks[i])) { cmd = toks[i].toLowerCase(); i++; }
    const n = CMD_ARGS[cmd];
    if (n === undefined) break;
    const args = toks.slice(i, i + n).map(Number);
    if (args.length < n || args.some(Number.isNaN)) break;
    i += n;
    if (cmd === 'm') { x = args[0]; y = args[1]; grow(x, y); }
    else if (cmd === 'l' || cmd === 't') { x += args[0]; y += args[1]; grow(x, y); }
    else if (cmd === 'h') { x += args[0]; grow(x, y); }
    else if (cmd === 'v') { y += args[0]; grow(x, y); }
    else if (cmd === 'q' || cmd === 's') {
      grow(x + args[0], y + args[1]);
      x += args[2]; y += args[3]; grow(x, y);
    } else if (cmd === 'c') {
      grow(x + args[0], y + args[1]);
      grow(x + args[2], y + args[3]);
      x += args[4]; y += args[5]; grow(x, y);
    } else if (cmd === 'a') {
      x += args[5]; y += args[6]; grow(x, y);
    }
  }
  return seen ? { x0, y0, x1, y1 } : null;
}

/**
 * 分段模拟波(pw):把画布撑到能装下整条路径。
 *
 * 库把 d 路径按「两格宽、一格高」缩放后画在 lane 的起点,但 lane 的宽度是按
 * wave 的**字符个数**算的 —— pw 没有字符 ⇒ lane 只有一格宽 ⇒ 路径大半落在
 * 画布外(库自己的短处:render-piece-wise.js 只管画,不管留位)。
 *
 * 我们不改库的算法,只把画布撑开:路径画到哪,画布就到哪。
 */
function fitPieceWise(svg: string, size: { w: number; h: number }): { svg: string; w: number; h: number; dy: number } {
  // pw 的路径长这样:<g transform="translate(0,Y)"><path style="fill:none;stroke:…;stroke-width:1px;" d="…"/>
  const m = /<g transform="translate\(0,(-?[\d.]+)\)">\s*<path[^>]*?stroke-width:1px[^>]*?d="([^"]+)"/.exec(svg);
  if (!m) return { svg, w: size.w, h: size.h, dy: 0 };
  const ext = pathExtent(m[2]);
  if (!ext) return { svg, w: size.w, h: size.h, dy: 0 };
  // lane 组自己的位移(标签列占多宽,全看它)
  const lane = /<g transform="translate\((-?[\d.]+),(-?[\d.]+)\)" id="lanes/.exec(svg);
  const lx = lane ? Number(lane[1]) : 0;
  const ly = lane ? Number(lane[2]) : 0;
  const gy = Number(m[1]);
  const ax1 = lx + ext.x1;
  const ay0 = ly + gy + ext.y0;
  const ay1 = ly + gy + ext.y1;
  // 路径可能跑到 y=0 之上 ⇒ 内容整体往下挪 dy,画布跟着长出那一截
  const dy = Math.max(0, -ay0);
  const w = Math.max(size.w, Math.ceil(ax1 + 6));
  const h = Math.max(size.h, Math.ceil(ay1 + 4 + dy));
  return { svg, w, h, dy };
}

/** 画布往上挪了 dy ⇒ 内容整体往下挪,不然上面那截看不见 */
function shiftContent(svg: string, dy: number): string {
  return svg
    .replace(/<g id="(waves_[^"]*)">/, `<g transform="translate(0,${dy})" id="$1">`)
    .replace(/<g id="(groups_[^"]*)">/, `<g transform="translate(0,${dy})" id="$1">`);
}
