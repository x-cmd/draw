// /draw/echarts 覆盖层(x-cmd-hub/draw#12 工作项 1):echarts 官方 SSR 路线 —
// init(null, null, { ssr: true }) + renderToSVGString,option 明文走 ?d=(URL 即语义,
// AI 直读),补齐核心手写渲染器未覆盖的长尾图种(agent 母语 = 原生 echarts option)。
//
// 风格接入不做 theme 二次开发:把皮肤变量(var(--d-s1)/var(--d-grid)…)当作颜色
// 默认值注入 option —— echarts 会把颜色字符串原样写进 fill/stroke,明暗切换由
// 内嵌 <style> 的 vars + media query 承接,单次渲染即得 auto/dark/light 三态,
// 与核心手写渲染器同一机制(skinStyle 同源)。所有默认值仅在用户未写处落值。
import { ApiError, clip } from '../specs/index.js';
import { resolveVersion } from '../version.js';
import { resolveSkin, bgParam } from '../styles/index.js';
import type { Skin } from '../styles/index.js';
import { FONT } from '../theme.js';
import { esc, metaTag, skinStyle, editTag } from './svg.js';
import { assertSvgSize, clampInt, schemeParam, type DrawResult } from './query.js';
import { guardSvg } from './svg-guard.js';
import { mapAspect, mapNamesOf, registerMaps, worldWrapLayout } from './maps.js';
import { guardExternalImages } from './image-guard.js';
import { applyPayload } from './echart-payload.js';
import { resolveEchartTemplate } from './echart-templates.js';
import type { EChartsOption } from 'echarts';

// ?d= 上限:再大就撞各端 URL 长度红线(Workers/代理 ~16KB);超限直接拒绝,
// 而不是静默截断(数据在 URL 上是产品第一性原则,不可悄悄丢)
const D_MAX = 16000;

/**
 * **竖版(手机优先)** —— `m=1`
 *
 * 手机上第一眼要看得清 ⇒ 画布竖着(900×1020 ✓)、字整体放大 ✓
 * 同一份数据、同一套样式,只是"排版给手机看" ✓
 */
export const PORTRAIT = { w: 900, h: 1020, fontScale: 1.6 } as const;

/** 文字宽度(以 em 计):中文/全角算 1,ASCII 算 0.55 ✓ */
function textEm(s: string): number {
  let w = 0;
  for (const ch of s) {
    // 中日韩、全角标点、假名、韩文 ⇒ 宽字符 ✓
    w += /[⺀-〿぀-ヿ㐀-䶿一-鿿豈-﫿＀-｠￠-￦]/.test(ch) ? 1 : 0.55;
  }
  return w;
}

/**
 * 按宽度折行 —— 中文按字断、西文按空格断 ✓
 *
 * 竖版里字放大了 ⇒ 一行放不下 ⇒ **折行**(别让它跑出画布 ✗)
 */
function wrapText(s: string, maxEm: number): string {
  if (maxEm <= 2 || textEm(s) <= maxEm) return s;
  const lines: string[] = [];
  let cur = '';
  let curEm = 0;
  const flush = (): void => {
    if (cur) { lines.push(cur.trimEnd()); cur = ''; curEm = 0; }
  };
  for (const seg of s.split('\n')) {
    // 中文按字、西文按词、空格单独 ✓
    const words = seg.match(/[⺀-〿぀-ヿ㐀-䶿一-鿿豈-﫿＀-｠￠-￦]|[^\s⺀-〿぀-ヿ㐀-䶿一-鿿豈-﫿＀-｠￠-￦]+|\s+/g) ?? [seg];
    for (const w of words) {
      const em = textEm(w);
      if (curEm + em > maxEm && cur) {
        flush();
        if (/^\s+$/.test(w)) continue; // 行首不留空格 ✓
      }
      cur += w;
      curEm += em;
    }
    flush();
  }
  return lines.join('\n');
}

/**
 * 竖版(手机优先)的**排版** ✓
 *
 * 只是把画布拉长是不够的 ✗ —— 那些按像素写死的位置(grid 的 height、图例的 bottom)
 * 会留在原处 ⇒ 底下空一大片、图例压在轴标签上 ✗
 *
 * ⇒ 竖版下:
 * - **绘图区吃满**(去掉写死的 height/width ✓)
 * - **图例挪到底部**(在源注上面 ✓)—— 底下留出一条给它 ✓
 * - 字号放大 ✓(在 echartsOption 里做 ✓)
 * - **装不下的字折行**(标题、图注 ✓)—— 跑出画布就是一片乱码 ✗
 * - **标注整体缩放**(框缩了字也跟着缩 ✓)—— 否则字溢出框 ✗
 * - **底下留够位置**(轴标签 + 图注 ✓)—— 否则两者叠在一起 ✗
 */
function portraitLayout(option: Obj, width: number, height: number, base?: [number, number], fontScale = 1, mode: 'stretch' | 'scale' | 'hand' = 'stretch'): void {
  // **竖版那一稿**:排版整个换过了 ⇒ **别再动它** ✓
  //   (它就是照着竖版画布(900×1020 ✓)画的 ✓ ⇒ 再缩一遍就错位了 ✗)
  if (mode === 'hand') return;
  const grid = firstObj(option.grid);
  // **等比缩放**那一套(纯示意图 ✓):整张图按一个比例缩、垂直居中 ✓
  //   —— 比例不变 ⇒ 谁都不挤 ✓(各按各的规矩缩 ✓)
  if (mode === 'scale' && base && base[0] > 0 && base[1] > 0) {
    const k = width / base[0];               // 统一的比例 ✓
    const dy = Math.max(0, (height - base[1] * k) / 2);   // 垂直居中 ✓
    if (grid) {
      // 绘图区 = 缩过的那块 ✓(示意图里那套坐标(0~100)正好落进去 ✓)
      grid.left = 0;
      grid.right = 0;
      grid.top = Math.round(dy);
      grid.bottom = 0;
      grid.width = width;
      grid.height = Math.round(base[1] * k);
    }
    const graphic = Array.isArray(option.graphic) ? option.graphic : option.graphic ? [option.graphic] : [];
    for (const g of graphic) {
      if (!isObj(g)) continue;
      const style = isObj(g.style) ? g.style : undefined;
      const shape = isObj(g.shape) ? g.shape : undefined;
      if (style) {
        if (typeof style.x === 'number') style.x = Math.round(style.x * k);
        if (typeof style.y === 'number') style.y = Math.round(style.y * k + dy);
      }
      if (shape) {
        for (const key of ['x', 'y', 'cx', 'cy', 'r', 'width', 'height'] as const) {
          const v = (shape as Record<string, unknown>)[key];
          if (typeof v === 'number') (shape as Record<string, unknown>)[key] = Math.round(v * k + (key === 'y' || key === 'cy' ? dy : 0));
        }
      }
      for (const key of ['left', 'top', 'right', 'bottom'] as const) {
        const v = (g as Record<string, unknown>)[key];
        if (typeof v === 'number') (g as Record<string, unknown>)[key] = Math.round(v * k + (key === 'top' || key === 'bottom' ? dy : 0));
      }
    }
    // 字号:图注那些**跟着缩**(不跟手机那套放大 ✓ —— 放大就撞了 ✗)
    if (fontScale !== 1) {
      for (const g of graphic) {
        const style = isObj(g) && isObj(g.style) ? g.style : undefined;
        if (style && typeof style.fontSize === 'number') {
          style.fontSize = Math.max(8, Math.round((style.fontSize / fontScale) * k));
        }
      }
    }
    return;
  }
  if (grid) {
    // 写死的宽高 ⇒ 竖版下就成了一块小豆腐 ⇒ 去掉,让它吃满 ✓
    delete grid.height;
    delete grid.width;
  }
  // **x 轴的名字在"末端"** ⇒ echarts 会给它预留一条**横向**空间(字有多宽就多宽 ✓)
  //   ⇒ 竖版字大 ⇒ 那条更宽 ⇒ **右边空一大片** ✗(绘图区没吃满 ✗)
  // ⇒ 竖版下挪到**中间**(照样是轴名 ✓)⇒ 整幅宽都归绘图区 ✓
  const xa0 = firstObj(option.xAxis);
  if (xa0 && xa0.nameLocation === 'end') xa0.nameLocation = 'middle';
  let legend = firstObj(option.legend);
  // **没写图例的**(echarts 会自动生成一个 ✗ —— 它落在画布中间,压着图 ✗)
  // ⇒ 竖版下给它安个位置:底部,源注上面 ✓
  const named = (Array.isArray(option.series) ? option.series : []).some(
    (one) => isObj(one) && typeof one.name === 'string' && one.name !== '',
  );
  if (!legend && named) {
    legend = { orient: 'horizontal', left: 'center', bottom: 60, itemWidth: 14, itemHeight: 9, textStyle: { fontSize: 15 } };
    option.legend = legend;
  }
  const graphic = Array.isArray(option.graphic) ? option.graphic : option.graphic ? [option.graphic] : [];

  // **标注**(绝对定位的那些)按画布比例缩放 ✓
  // —— 不缩的话它们留在原地 ⇒ 压在图上(乱成一团 ✗)
  if (base && base[0] > 0 && base[1] > 0) {
    const kx = width / base[0];
    const ky = height / base[1];
    for (const g of graphic) {
      if (!isObj(g)) continue;
      const style = isObj(g.style) ? g.style : undefined;
      if (style) {
        if (typeof style.x === 'number') style.x = Math.round(style.x * kx);
        if (typeof style.y === 'number') style.y = Math.round(style.y * ky);
      }
      const shape = isObj(g.shape) ? g.shape : undefined;
      if (shape) {
        if (typeof shape.x === 'number') shape.x = Math.round(shape.x * kx);
        if (typeof shape.y === 'number') shape.y = Math.round(shape.y * ky);
        if (typeof shape.width === 'number') shape.width = Math.round(shape.width * kx);
        if (typeof shape.height === 'number') shape.height = Math.round(shape.height * ky);
      }
      for (const key of ['left', 'top', 'right', 'bottom'] as const) {
        const v = (g as Record<string, unknown>)[key];
        if (typeof v === 'number') (g as Record<string, unknown>)[key] = Math.round(v * (key === 'left' || key === 'right' ? kx : ky));
      }
      // **标注里的字:跟着画布缩**(不跟手机那套放大 ✓)
      //   —— 它们是**作者那份布局的一部分** ⇒ 跟着画布缩才不撞在一起 ✗
      //   (框窄了字还是那么大 ⇒ 溢出框、压住别的标注 ⇒ 一团糊 ✗)
      if (isObj(style) && typeof style.fontSize === 'number' && fontScale !== 1) {
        style.fontSize = Math.max(9, Math.round((style.fontSize / fontScale) * kx));
      }
    }
  }

  // **标题**:右边有"Edit @X-CMD"那个牌子 ⇒ 别撞上 ✓
  //   先试着**缩到一行**(缩到不低于 PC 那份的字号 ✓ —— 手机上不比电脑小 ✓)
  //   还是装不下 ⇒ 折行 ✓(跑出画布就是乱码 ✗)
  const title = firstObj(option.title);
  if (title && typeof title.text === 'string' && title.text.trim() !== '') {
    const style = isObj(title.textStyle) ? title.textStyle : undefined;
    const fs = Number(style?.fontSize) || 18;
    const em = textEm(title.text);
    // 右边给牌子留一条(它在右上角 ✓)
    const avail = width - 28 - 150;
    if (em * fs > avail && !title.text.includes('\n')) {
      const floor = Math.max(12, Math.round(fs / fontScale)); // 不比 PC 那份小 ✓
      const smaller = Math.floor(avail / em);
      if (smaller < fs && smaller >= floor) {
        if (!style) title.textStyle = { fontSize: smaller };
        else style.fontSize = smaller;
      }
    }
    const fs2 = Number(isObj(title.textStyle) ? title.textStyle.fontSize : undefined) || fs;
    const wrapped = wrapText(title.text, (width - 28) / fs2);
    if (wrapped !== title.text) {
      title.text = wrapped;
      // 标题高了 ⇒ 绘图区让开 ✓(headLayout 也会算一遍 ✓)
      if (grid) grid.top = (typeof grid.top === 'number' ? grid.top : 60) + (wrapped.split('\n').length - 1) * fs2 * 1.35;
    }
    // **居中的长标题会撞上右上角那个"Edit @X-CMD"牌子** ⇒ 改靠左 ✓
    // (手机那边牌子还在 ⇒ 标题得给它让出右边那条 ✓)
    if (title.left === 'center' && textEm(String(title.text)) * fs2 > width - 28 - 120) {
      title.left = 'left';
    }
  }

  // **数据标签**(系列的 label ✓):**按画布比例缩**,不跟手机那套放大 ✓
  //   —— 标签的位置是数据定的(点挤在一起 ⇒ 标签也挤 ✓)
  //   —— 再把字放大 ⇒ 必然压成一团 ✗(43 个职业那种 ✓)
  //   ⇒ 按画布比例缩 ⇒ 疏密跟作者设计的一样 ✓
  if (base && base[0] > 0 && fontScale !== 1) {
    const kx = width / base[0];
    const series = Array.isArray(option.series) ? option.series : option.series ? [option.series] : [];
    const fixLabel = (label: unknown): void => {
      if (!isObj(label)) return;
      if (typeof label.fontSize === 'number') {
        label.fontSize = Math.max(9, Math.round((label.fontSize / fontScale) * kx));
      }
    };
    for (const one of series) {
      if (!isObj(one)) continue;
      fixLabel(one.label);
      const data = Array.isArray(one.data) ? one.data : [];
      for (const d of data) if (isObj(d)) fixLabel(d.label);
    }
  }

  // **图注那些字**:装不下就折行、别跑出画布 ✓
  for (const g of graphic) {
    if (!isObj(g)) continue;
    const style = isObj(g.style) ? g.style : undefined;
    if (!style || typeof style.text !== 'string' || style.text === '') continue;
    const text = style.text as string;
    const fs = Number(style.fontSize) || 12;
    const shape = isObj(g.shape) ? g.shape : undefined;
    const boxW = shape && typeof shape.width === 'number' ? shape.width : width;
    const wrapped = wrapText(text, Math.max(4, (boxW - 16) / fs));
    if (wrapped !== text) style.text = wrapped;
    // 右边别跑出去 ✓
    const tw = textEm(wrapped) * fs;
    if (typeof style.x === 'number' && style.x + tw > width - 6) style.x = Math.max(6, Math.round(width - 6 - tw));
    if (typeof g.left === 'number' && g.left + tw > width - 6) (g as Record<string, unknown>).left = Math.max(6, Math.round(width - 6 - tw));
  }

  const atBottom = !!legend && legend.bottom !== undefined && legend.top === undefined;
  if (atBottom && legend) {
    legend.bottom = 60; // 源注在最底下(6)上面 ✓
    if (grid) grid.bottom = 120; // 图例那条带 ⇒ 绘图区让开 ✓
  } else if (grid) {
    // 底下要留够:**轴标签** + **压着底边的图注** ⇒ 两样都得有位置(不是二选一 ✓)
    let axisH = 0;
    const xa = firstObj(option.xAxis);
    if (xa) {
      const lab = firstObj(xa.axisLabel);
      const fs = Number(lab?.fontSize) || 12;
      const data = Array.isArray(xa.data) ? xa.data : [];
      const lines = data.length ? Math.max(...data.map((d) => String(d).split('\n').length)) : 1;
      axisH = lines * fs * 1.4 + 12;
    }
    // 图注占掉画布底部多少 ⇒ 轴标签得排在它上面 ✓
    let noteH = 0;
    for (const g of graphic) {
      if (!isObj(g)) continue;
      const style = isObj(g.style) ? g.style : undefined;
      if (!style || typeof style.text !== 'string') continue;
      const fs = Number(style.fontSize) || 12;
      const h = style.text.split('\n').length * fs * 1.4;
      const bottom = typeof g.bottom === 'number' ? g.bottom : undefined;
      const y = typeof style.y === 'number' ? style.y : undefined;
      if (bottom !== undefined) noteH = Math.max(noteH, bottom + h + 10);
      else if (y !== undefined && y > height - 140) noteH = Math.max(noteH, height - y + h + 10);
    }
    grid.bottom = Math.max(typeof grid.bottom === 'number' ? grid.bottom : 48, axisH + noteH);
  }
  // **x 轴有名字** ⇒ 名字画在轴标签下面 ⇒ 底下还得给它留一条 ✓
  //   (不然它压在图例上 ✗ —— 这条得排在上面那段**之后** ✓ 不然被覆盖 ✗)
  const xaName = firstObj(option.xAxis);
  if (grid && xaName && typeof xaName.name === 'string' && xaName.name !== '') {
    grid.bottom = (typeof grid.bottom === 'number' ? grid.bottom : 48) + 34;
  }
}

/** 把 option 里的字号整体放大(只动 fontSize ✓ 数据与配色不碰 ✓) */
function scaleFonts(node: unknown, k: number): void {
  if (Array.isArray(node)) {
    for (const x of node) scaleFonts(x, k);
    return;
  }
  if (!isObj(node)) return;
  for (const [key, val] of Object.entries(node)) {
    if (key === 'fontSize' && typeof val === 'number') node[key] = Math.round(val * k);
    else scaleFonts(val, k);
  }
}

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

// 深度补缺省:只在用户未写的键上落值(用户值恒优先);true 视作 {} 下钻
// (axisLine: true 与 axisLine: {} 语义等价,展开后才能注入颜色)
function fillDefaults(target: Obj, defaults: Obj): void {
  for (const [k, d] of Object.entries(defaults)) {
    const t = target[k];
    if (t === undefined || t === true) {
      target[k] = structuredClone(d);
    } else if (isObj(t) && isObj(d)) {
      fillDefaults(t, d);
    }
  }
}

// 中性色令牌 → echarts 组件默认值(均为"缺省才补",不覆盖用户指定色)
const AXIS_NEUTRALS: Obj = {
  axisLabel: { color: 'var(--d-muted)' },
  axisLine: { lineStyle: { color: 'var(--d-baseline)' } },
  axisTick: { lineStyle: { color: 'var(--d-baseline)' } },
  splitLine: { lineStyle: { color: 'var(--d-grid)' } },
};
const AXES = ['xAxis', 'yAxis', 'radiusAxis', 'angleAxis', 'singleAxis'] as const;

// 需要笛卡尔坐标系的系列:这些系列的裸 option 在 SSR 下不会自动建轴(见 withDrawDefaults)
const CARTESIAN = new Set(['bar', 'line', 'scatter', 'effectScatter', 'boxplot', 'candlestick', 'heatmap', 'pictorialBar', 'custom']);

// 地图系列的布局缺省:
//   aspectScale=1 —— echarts 默认 0.75(给经纬度 GeoJSON 用的经验值),会把投影过的
//     地图横向压扁 25%;地图数据本身已是等距投影的平面坐标,纵横比按数据来(aspect=1)
//   尺寸按画布算 —— 顶部留一条标题带(有标题才留)、图例横排(orient=horizontal)时
//     底部留一条、竖排(orient=vertical,靠左)则左侧留一条且地图右移,不跟图例叠在一起;
//     四周再留一点余量给州名标签(边缘的标签会溢出地图框)
//   layoutSize 是 min(画布宽高) 的百分比:地图比画布宽时它给宽,比画布高时它给高
//     (echarts 按地图自身纵横比决定),所以两条分支都要算。
//
// **带子的宽窄是有讲究的**:留得越多,地图能占的地方越少 ⇒ 地图在自己的画布里
// 显得越小(中国那张在 960×540 里只占 36% 的宽 ✗)。所以带子只按「真的有东西」
// 来留(没标题不留顶带、图例竖排就不留底带),数字也按实际字号收窄。
export const MAP_BANDS = {
  /** 顶部标题带:24(顶)+18(字)+余量 */
  title: 52,
  /** 底部图例带(横排时):色标 14 + 文字 + 余量 */
  legendBottom: 26,
  /** 左侧图例带(竖排时):色标 12 + 文字 + 余量 */
  legendSide: 44,
  /** 地图四周的余量(给边缘的标签) */
  margin: 10,
} as const;

/**
 * 地图布局缺省(服务端与浏览器端同一套规则 —— 浏览器端跑的是本函数的源码,
 * 由 explore 页注入 ⇒ 两边不会走偏)。
 *
 * **自包含**:只依赖 MAP_BANDS(单独注入)与传进来的 aspect —— 不引用模块外的任何东西。
 */
export function mapLayout(o: {
  /** 底图的纵横比(宽/高)—— 投影平面上外接框的比 */
  aspect: number;
  width: number;
  height: number;
  /** 图例是否横排在底部(横排才占底部那条带) */
  legendAtBottom: boolean;
  /** 画布上有没有标题(没有就不留顶带) */
  hasTitle?: boolean;
}): Obj {
  const B = MAP_BANDS;
  const aspect = o.aspect > 0 ? o.aspect : 1.7;
  const top = o.hasTitle === false ? 0 : B.title;
  const left = o.legendAtBottom ? 0 : B.legendSide;
  const bottom = o.legendAtBottom ? B.legendBottom : 0;
  const availW = Math.max(40, o.width - left - B.margin * 2);
  const availH = Math.max(40, o.height - top - bottom - B.margin * 2);
  // echarts:layoutSize 给的是「短边」那个方向的尺寸 —— 地图比画布宽时给宽,否则给高
  const size = aspect >= 1
    ? Math.min(availW, availH * aspect)
    : Math.min(availH, availW / aspect);
  const unit = Math.min(o.width, o.height);
  const centerX = left + B.margin + availW / 2;
  const centerY = top + B.margin + availH / 2;
  return {
    aspectScale: 1,
    layoutSize: `${((size / unit) * 100).toFixed(2)}%`,
    layoutCenter: [
      `${((centerX / o.width) * 100).toFixed(2)}%`,
      `${((centerY / o.height) * 100).toFixed(2)}%`,
    ],
  };
}

/**
 * 地图的画布该多高(调用方只给了宽、没给高时):**按底图的形状给** ⇒ 地图填满宽度,
 * 画布里不留空带(不给形状的话,竖长的地图在 16:9 的画布里只占三成宽 ✗)。
 *
 * 算的是「地图能占的那块」:宽度 = 画布宽 - 图例侧带 - 四周余量,
 * 高度 = 宽度 / 底图纵横比;画布高 = 标题带 + 图例带 + 四周余量 + 地图高。
 */
export function mapCanvasHeight(o: {
  /** 底图的纵横比(宽/高) */
  aspect: number;
  width: number;
  /** 图例是否横排在底部 */
  legendAtBottom: boolean;
  /** 画布上有没有标题 */
  hasTitle?: boolean;
}): number {
  const B = MAP_BANDS;
  const aspect = o.aspect > 0 ? o.aspect : 1.7;
  const top = o.hasTitle === false ? 0 : B.title;
  const left = o.legendAtBottom ? 0 : B.legendSide;
  const bottom = o.legendAtBottom ? B.legendBottom : 0;
  const availW = Math.max(40, o.width - left - B.margin * 2);
  return Math.round(top + bottom + B.margin * 2 + availW / aspect);
}

// 标题带 / 图例 / 绘图区 的排布(仓库硬规则:文字不得重叠)。
//
// echarts 6 的图例缺省在**底部**(bottom:15),但常见写法是放顶部(legend.top)。
// 那时若标题也在,两者天然叠着:标题缺省 top=15、标题高 28(15..43);
// 图例写 top=30 时那一行在 32..52 —— 与标题重叠 11px(用户常见手感:「贴太近」)。
//
// 这里按「标题带 → 图例 → 绘图区」往下排一层,只往下推、绝不往上提:
//   图例顶   = max(用户写的, 标题带底 + titleGap)
//   绘图区顶 = max(用户写的, 图例底 + legendGap / 标题带底 + legendGap)
// 浏览器端(explore 页重画)用同一套数 —— 见 HEAD_RULES。
export const HEAD_RULES = {
  titleTop: 24,   // echarts 标题缺省 top(与核心层同一条基线)
  titleLeft: 19,  // echarts 标题缺省 left(减去 padding,文字左边与核心层对齐)
  titleFont: 18,  // 标题缺省字号
  titlePad: 5,    // 标题缺省 padding(上下各 5)
  subFont: 12,    // 副标题缺省字号
  subGap: 10,     // 标题与副标题之间的 itemGap
  titleGap: 8,    // 标题带底 → 图例顶
  legendRow: 20,  // 一行图例的可见高度(12px 文字 + 标记 + 余量)
  legendGap: 8,   // 图例底 / 标题带底 → 绘图区顶
  gridTop: 60,    // echarts 绘图区缺省 top
} as const;

/** title/legend/grid 都可能是对象也可能是数组,取第一个 */
function firstObj(v: unknown): Obj | undefined {
  const a = Array.isArray(v) ? v[0] : v;
  return isObj(a) ? a : undefined;
}

/**
 * 把标题带、图例、绘图区排开:图例在顶部且会压到标题时往下推,
 * 绘图区被压到时也往下推。只往下推 —— 用户给的空间永远算数。
 * 就地改 option(调用方先拷好 title/legend/grid)。
 *
 * **自包含**:这个函数不引用模块外的任何东西(HEAD_RULES 除外,那个由调用方
 * 注入)—— 浏览器端(explore 页重画)直接跑同一份源码,两边不会走偏。
 * hub 那边用 `headLayout.toString()` 把源码塞进页面脚本。
 */
export function headLayout(option: Obj): void {
  const R = HEAD_RULES;
  const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
  const firstObj = (v: unknown): Obj | undefined => {
    const a = Array.isArray(v) ? v[0] : v;
    return isObj(a) ? a : undefined;
  };
  const title = firstObj(option.title);
  const legend = firstObj(option.legend);
  const grid = firstObj(option.grid);
  // 有笛卡尔系列(=用 grid 定位)吗?饼/雷达/仪表没有 grid,推不动
  const isCartesian = (): boolean => {
    const CARTESIAN = new Set(['bar', 'line', 'scatter', 'effectScatter', 'boxplot', 'candlestick', 'heatmap', 'pictorialBar', 'custom']);
    const series = Array.isArray(option.series) ? option.series : isObj(option.series) ? [option.series] : [];
    if (series.some((s) => isObj(s) && typeof s.type === 'string' && CARTESIAN.has(s.type))) return true;
    // 没写 series 类型但写了 xAxis/yAxis —— 也按笛卡尔算
    return option.xAxis !== undefined || option.yAxis !== undefined;
  };

  // 颜色被**双重编码**过("%23FAF8F4" ⇒ 本该是 "#FAF8F4")——
  // 手写/AI 写的 option 常犯这个 ⇒ echarts 认不出来(当非法颜色丢掉)⇒
  // 底色没了、字色没了 ⇒ 整张图看着像坏掉了 ✗
  // 颜色不可能本来就以 "%23" 开头 ⇒ 认得出就还原 ✓
  //
  // ⚠️ 这个函数是**注入到浏览器端**跑的(源码注入 ✓)⇒ 必须**自包含**:
  // 不能引用模块外的东西 ✓(否则浏览器端 ReferenceError ⇒ 整页图不画 ✗)
  (function fixEncodedColors(o: unknown): void {
    if (Array.isArray(o)) { o.forEach(fixEncodedColors); return; }
    if (!o || typeof o !== 'object') return;
    for (const k of Object.keys(o as Record<string, unknown>)) {
      const v = (o as Record<string, unknown>)[k];
      if (typeof v === 'string') {
        const m = /^%23([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.exec(v);
        if (m) (o as Record<string, unknown>)[k] = '#' + m[1];
      } else {
        fixEncodedColors(v);
      }
    }
  })(option);
  // 副标题的行高:空串/非正数 ⇒ **拿掉**。
  // echarts 拿这个值算副标题的位置 ⇒ 空值会让副标题**叠在标题上**(两行字糊成一团 ✗)。
  // (用户手写的 option 里常见 `lineHeight: ""` 这种半成品值 ✓)
  if (title && isObj(title.subtextStyle) && title.subtextStyle.lineHeight !== undefined) {
    const lh = Number(title.subtextStyle.lineHeight);
    if (!Number.isFinite(lh) || lh <= 0) delete title.subtextStyle.lineHeight;
  }
  // 标题带:标题在底部(bottom)时不占顶部
  const titleText = title && typeof title.text === 'string' ? title.text.trim() : '';
  const titleAtBottom = title !== undefined && typeof title.bottom === 'number';
  const titleTop = title && typeof title.top === 'number' ? title.top : R.titleTop;
  const fontSize = Number((title?.textStyle as Obj | undefined)?.fontSize ?? R.titleFont);
  const pad = Number(title?.padding ?? R.titlePad);
  const subH = title && typeof title.subtext === 'string' && title.subtext.trim() !== ''
    ? R.subFont + R.subGap : 0;
  // 标题带高度按 max(实际字号, 18) 算:浏览器端(explore 页重画)的标题字号与
  // 服务端可能不同(16 vs 18),取下限才能让两端算出同一个图例位置。
  // **标题折成几行**(竖版里字大 ⇒ 常会折 ✓)⇒ 每多一行带子就高一行 ✓
  // (不然图例/绘图区会压在标题的第二行上 ✗)
  const titleLines = titleText ? titleText.split('\n').length : 1;
  const bandH = (titleLines - 1) * fontSize * 1.35 + Math.max(fontSize, R.titleFont) + pad * 2;
  // 标题靠左上角:和核心层(以及其余所有图种)一个位置 —— echarts 缺省是居中,
  // 居中的话标题会压在图上(饼图尤其明显)。用户自己写了 left/top 就不动。
  if (titleText && !titleAtBottom && title) {
    if (title.left === undefined) title.left = R.titleLeft;
    if (title.top === undefined) title.top = R.titleTop;
  }
  const titleBottom = titleText && !titleAtBottom ? titleTop + bandH + subH : 0;

  // 图例:只在**顶部**时参与这一层(缺省在底部,不与标题冲突)
  let legendBottom = 0;
  if (legend && legend.show !== false) {
    const dataItems = Array.isArray(legend.data) ? legend.data.length : -1;
    const seriesItems = (Array.isArray(option.series) ? option.series : isObj(option.series) ? [option.series] : [])
      .filter((s) => isObj(s) && typeof s.name === 'string' && s.name !== '').length;
    const items = dataItems >= 0 ? dataItems : seriesItems;
    const topRaw = typeof legend.top === 'number' ? legend.top : legend.top === 'top' ? 0 : undefined;
    if (items > 0 && topRaw !== undefined) {
      const top = titleBottom ? Math.max(topRaw, titleBottom + R.titleGap) : topRaw;
      if (top !== legend.top) legend.top = top;
      // 竖排图例一列多行,高度按条目数算
      legendBottom = top + (legend.orient === 'vertical' ? items * R.legendRow : R.legendRow);
    }
  }

  // y 轴的名字画在轴的**上端**(grid.top 上面那一条)—— 标题带没给它留位置,
  // 它就压在标题上(「政府收入与增长」和「平均实际增速 %/年」叠成一团)。
  const yAxisNameH = (() => {
    const ya = firstObj(option.yAxis);
    if (!ya || ya.show === false) return 0;
    if (typeof ya.name !== 'string' || ya.name.trim() === '') return 0;
    const loc = ya.nameLocation;
    if (loc === 'middle' || loc === 'center') return 0;   // 侧着写,不占顶部
    return 20;                                            // 名字那一条(12px 字 + 留白)
  })();

  // 绘图区:不许被标题带/图例压住
  const band = Math.max(
    titleBottom ? titleBottom + R.legendGap : 0,
    legendBottom ? legendBottom + R.legendGap : 0,
  );
  // 顶部有带子时,再给 y 轴的名字让出它那一条
  const need = band + (band ? yAxisNameH : 0);
  if (need > 0) {
    if (grid) {
      const gridTop = typeof grid.top === 'number' ? grid.top : R.gridTop;
      if (gridTop < need) grid.top = need;
    } else if (isCartesian()) {
      // 用户没写 grid 时 echarts 用缺省 top(60)—— 标题带没被让开,
      // 副标题就压在 y 轴刻度上(「2026」和「400」叠成「2026400」)。
      // 补一个只带 top 的 grid,其余仍走 echarts 缺省。
      option.grid = { top: need };
    }
  }
}


/** 把用户的 option 补齐缺省(皮肤色板/字体/轴/标题/图例)—— **浏览器端也用这一份** */
export function echartsOption(user: Obj, skin: Skin, width: number, height: number, fontScale = 1, baseSize?: [number, number], portraitMode: 'stretch' | 'scale' | 'hand' = 'stretch', blockedOut?: string[]): EChartsOption {
  // 色板给**具体的色**,不给 var(--d-sN):
  //   echarts 有些地方要**算**颜色(桑基的渐变、透明度、漏斗的深浅…)=> 它得 parse
  //   ⇒ var() 它不认 ⇒ 那一块渲成黑的 ✗(桑基的节点就是黑的 ✗)
  //   而直接写进 fill 的(var() 那种)echarts 原样透传 ✓
  // ⇒ 渲染时给具体色,**出图后再换回 var(--d-sN)**(decorate 里那道工序 ✓)
  //   ⇒ 主题切换(明暗、auto 的 media query)照样生效 ✓
  const side = skin.scheme === 'dark' ? 'dark' : 'light';
  // **闸③**:用户给的 option 里的**外链图片**不许带 ⇒
  //   浏览器会自动去取 ⇒ ⇒ 打开一条链接 = 替攻击者跑一次腿(访客的 IP/UA 漏出去 ✓)
  // ⇒ 只放行 `data:` 与根路径 ⇒ ⇒ 被拦的记下来 ⇒ 站点可以明确告诉用户 ✓
  const guarded = guardExternalImages(user);
  if (blockedOut) blockedOut.push(...guarded.blocked);
  const option: Obj = {
    animation: false, // 静态 SVG:开动画只会输出第 0 帧
    color: skin.series.map((d) => d[side]), // 皮肤系列色板(padSeries 已补足 10 色)
    ...guarded.option,
  };
  // 标题/图例/绘图区的位置后面要算,先拷一份 —— 补缺省不该改到用户的对象
  for (const key of ['title', 'legend', 'grid']) {
    if (isObj(option[key])) option[key] = { ...option[key] };
  }
  // spread 会整体覆盖子对象,用户的半成品 textStyle 也要补齐字体/文字色缺省
  if (isObj(option.textStyle)) fillDefaults(option.textStyle, { fontFamily: FONT, color: 'var(--d-text)' });
  if (isObj(option.title)) fillDefaults(option.title, { textStyle: { color: 'var(--d-ink)', fontWeight: 500 }, subtextStyle: { color: 'var(--d-muted)' } });
  if (isObj(option.legend)) fillDefaults(option.legend, { textStyle: { color: 'var(--d-muted)' } });
  // 字号放大(竖版模式 ✓)—— 放在补缺省之后 ⇒ 缺省的字号也跟着放大 ✓
  // ⚠️ **竖版那一稿不用放大** ✓ —— 它自己的字号就是照竖版画布定的 ✓
  if (fontScale !== 1 && portraitMode !== 'hand') {
    scaleFonts(option, fontScale);
    portraitLayout(option, width, height, baseSize, fontScale, portraitMode);
  }
  // 标题带/图例/绘图区排开:图例在顶部时不能压住标题(仓库硬规则:文字不得重叠)
  headLayout(option);
  // 块里面的字按那一块的底色取色(漏斗那块深蓝上的字原先是深色 ⇒ 看不见 ✗)
  applyInsideLabelInk(option, skin);
  // SSR 补轴:echarts SSR 不像浏览器那样为笛卡尔系列自动建坐标系,裸 option 会抛
  // 'xAxis "0" not found'。按浏览器对等行为补空轴对象({} = 缺省 x=category/y=value),
  // 仅在用户完全没写该轴时落;写了一根(多轴场景)也不动
  const seriesArr = Array.isArray(option.series) ? option.series : isObj(option.series) ? [option.series] : [];
  // 只给**真正挂在笛卡尔坐标系上**的系列补轴:系列写明 coordinateSystem:'polar'
  // (或别的非笛卡尔)时,补出来的 xAxis/yAxis 会被 echarts 画成一对没人要的 L 形轴线
  const onCartesian = (s: Obj): boolean => {
    if (typeof s.type !== 'string' || !CARTESIAN.has(s.type)) return false;
    const cs = s.coordinateSystem;
    return cs === undefined || cs === 'cartesian2d';
  };
  if (seriesArr.some((s) => isObj(s) && onCartesian(s))) {
    if (option.xAxis === undefined) option.xAxis = {};
    if (option.yAxis === undefined) option.yAxis = {};
  }
  for (const key of AXES) {
    const v = option[key];
    if (v === undefined) continue; // 没有该轴就不补
    for (const axis of Array.isArray(v) ? v : [v]) {
      if (isObj(axis)) fillDefaults(axis, AXIS_NEUTRALS);
    }
  }
  // ECharts 6 label 内置默认 = 2px 白描边 + #333 字色(为白底设计):
  // 暗色皮肤上黑字黑底且描边违反"无描边文字"约定 → 系列级缺省一次拨正,
  // 数据项级 label 继承系列级,天然覆盖(用户显式写的不动)
  const hasTitle = (() => {
    const t = firstObj(option.title);
    return !!t && typeof t.text === 'string' && t.text.trim() !== '';
  })();
  for (const s of seriesArr) {
    if (isObj(s)) fillDefaults(s, { label: { textBorderWidth: 0, color: 'var(--d-text)' } });
    // 地图系列:布局缺省(纵横比按数据 + 尺寸按画布,见 mapLayout)
    if (isObj(s) && s.type === 'map' && typeof s.map === 'string') {
      const vm = user.visualMap as { orient?: string } | undefined;
      const legendAtBottom = vm !== undefined && vm.orient !== 'vertical';
      fillDefaults(s, mapLayout({
        aspect: mapAspect(s.map) ?? 1.7,
        width, height, legendAtBottom, hasTitle,
      }));
    }
  }
  // 力导向图:起点得是**确定的**(见 applyForceStart)
  applyForceStart(option, width, height);
  // 关系图:名字离点远一点(echarts 的缺省是**压在点边上**的 ⇒ 大点的名字盖住点 ✗)
  applyGraphLabelGap(option);
  return option as EChartsOption;
}

/**
 * 关系图(graph)的标签:离点留一点空隙。
 *
 * echarts 的缺省是**贴着点的边缘**(还往里压了几像素)⇒
 * 那个大的中心点(半径大)⇒ 它的名字有一半压在自己身上 ✗(#188)。
 *
 * ⇒ 缺省给 8px 的间距(用户自己写了 distance ⇒ 不动 ✓)。
 */
export function applyGraphLabelGap(option: Obj): void {
  const series = Array.isArray(option.series) ? option.series : isObj(option.series) ? [option.series] : [];
  for (const s of series) {
    // 关系图(graph)与树(tree)一个毛病:标签压在节点圆点上 ✗
    if (!isObj(s) || (s.type !== 'graph' && s.type !== 'tree')) continue;
    const label = isObj(s.label) ? s.label : undefined;
    if (!label || label.show === false) continue;
    if (label.distance !== undefined) continue;         // 用户写了 ⇒ 不动
    const pos = typeof label.position === 'string' ? label.position : 'left';
    if (pos !== 'left' && pos !== 'right' && pos !== 'top' && pos !== 'bottom') continue;
    s.label = { ...label, distance: 8 };
    // 树的叶子另有一份标签(leaves.label)⇒ 同样给间距
    if (s.type === 'tree' && isObj(s.leaves) && isObj(s.leaves.label) && s.leaves.label.distance === undefined) {
      const lp = typeof s.leaves.label.position === 'string' ? s.leaves.label.position : 'left';
      if (lp === 'left' || lp === 'right' || lp === 'top' || lp === 'bottom') {
        s.leaves = { ...s.leaves, label: { ...s.leaves.label, distance: 8 } };
      }
    }
  }
}

/**
 * 力导向图:起点得是**确定的**。
 *
 * echarts 给力导向图的初始位置是**随机**的(内部 Math.random ✗)
 * ⇒ 同一条 URL 每次画出来都不一样 ⇒「URL 即图」这条命断了 ✗
 * (缓存也白存:每次回源都是新的一版)
 *
 * ⇒ 给它一个确定的起点:节点按数据顺序摆一条**螺线**(黄金角)
 *   —— 摊得开、不叠着,力导再从这儿松出来 ✓
 *
 * 用户自己写了坐标(x/y)或 force.initLayout ⇒ **不动** ✓
 */
export function applyForceStart(option: Obj, width: number, height: number): void {
  const series = Array.isArray(option.series) ? option.series : isObj(option.series) ? [option.series] : [];
  for (const s of series) {
    if (!isObj(s) || s.type !== 'graph') continue;
    const layout = s.layout;
    const isForce = layout === 'force' || (isObj(layout) && layout.type === 'force');
    if (!isForce) continue;
    if (!Array.isArray(s.data) || s.data.length < 2) continue;
    if (isObj(s.force) && s.force.initLayout !== undefined) continue;   // 用户定了起点 ⇒ 不动
    const data = s.data as Obj[];
    if (data.some((it) => isObj(it) && (typeof it.x === 'number' || typeof it.y === 'number'))) continue;
    const cx = width / 2;
    const cy = height / 2;
    // 摊开的方向跟画布一个样(宽的画布摊成扁的椭圆 ⇒ 不会挤成一团 ✓)
    const rx = width * 0.42;
    const ry = height * 0.42;
    const n = data.length;
    data.forEach((it, i) => {
      if (!isObj(it)) return;
      const a = i * 2.399963229728653;         // 黄金角
      const r = Math.sqrt((i + 0.5) / n);      // 半径按序号开方 ⇒ 均匀摊开
      it.x = Math.round(cx + rx * r * Math.cos(a));
      it.y = Math.round(cy + ry * r * Math.sin(a));
    });
  }
}

/**
 * 扇区/块**里面**的字:颜色跟**那一块的底色**走。
 *
 * 浅块用深字、深块用白字 —— 漏斗最下面那块深蓝上的字用深色就看不见了 ✗(#188)。
 * 规则跟地图那一处一样(inkOf),只是这边算的是**色板**上的颜色。
 *
 * 只在用户没写颜色时落值(用户值恒优先)✓;
 * 服务端与浏览器端**共用这一份** ⇒ 两端同图 ✓。
 */
export function applyInsideLabelInk(option: Obj, skin: Skin): void {
  const series = Array.isArray(option.series) ? option.series : isObj(option.series) ? [option.series] : [];
  for (const s of series) {
    if (!isObj(s) || s.type !== 'funnel') continue;
    // 标签在块**里面**才需要跟着底色走(在外面的字压在页面上 ⇒ 用墨色 ✓)
    if (!isObj(s.label) || s.label.position !== 'inside') continue;
    if (!Array.isArray(s.data)) continue;
    (s.data as Obj[]).forEach((it, i) => {
      if (!isObj(it)) return;
      const duo = skin.series[i];
      const hex = pickHex(it, duo, skin.scheme);
      if (!hex) return;
      const label = isObj(it.label) ? { ...it.label } : {};
      if (label.color === undefined) label.color = inkOn(hex);
      it.label = label;
    });
  }
}

/** 这一块的颜色:显式写的 ?? 色板上的第 i 号(按当前明暗取那一档) */
function pickHex(item: Obj, duo: { light: string; dark: string } | undefined, scheme: string): string | undefined {
  const own = isObj(item.itemStyle) && typeof item.itemStyle.color === 'string' ? item.itemStyle.color : undefined;
  if (own) return own;
  if (typeof item.color === 'string') return item.color;
  return duo ? duo[scheme === 'dark' ? 'dark' : 'light'] : undefined;
}

/** 一块底色上的字该是什么色:底色亮 ⇒ 墨字,底色暗 ⇒ 白字 */
export function inkOn(hex: string): string {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim());
  if (!m) return 'var(--d-text)';
  const [r, g, b] = [m[1], m[2], m[3]].map((h) => parseInt(h, 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140 ? '#ffffff' : '#0f172a';
}

// 无障碍标签:取 title.text(与核心层 aria=标题 的约定一致)
function ariaOf(option: Obj): string {
  const t = option.title;
  const first = Array.isArray(t) ? t[0] : t;
  const text = isObj(first) && typeof first.text === 'string' ? first.text : '';
  return clip(text, 80) || 'echarts chart';
}

// ECharts 6 的 label 内置 2px 白描边(textBorder),与"清晰无描边文字"约定冲突;
// 主题覆盖按图型细分太碎,直接从输出里剥掉 text 上的描边属性最可靠
function stripTextStrokes(svg: string): string {
  return svg.replace(/<text\b[^>]*>/g, (tag) =>
    tag.replace(/ (stroke|stroke-width|stroke-opacity|stroke-linejoin|stroke-dasharray|stroke-miterlimit|paint-order)="[^"]*"/g, ''));
}

// 路径的包围盒(绝对坐标)—— 只为「裁掉画布外的图形」服务。
// 只认 echarts SSR 实际用到的指令(M/L/l/H/V/C/Q/S/T/A/Z);认不出的就返回 undefined
// (调用方保守起见不裁)。
function pathBBox(d: string): { x0: number; x1: number; y0: number; y1: number } | undefined {
  const tokens = d.match(/[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g);
  if (!tokens) return undefined;
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  let cx = 0, cy = 0, sx = 0, sy = 0;
  const put = (x: number, y: number): void => {
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  };
  let i = 0;
  let cmd = '';
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i])) cmd = tokens[i++];
    if (!cmd) break;
    const rel = cmd === cmd.toLowerCase();
    const num = (): number | undefined => {
      if (i >= tokens.length) return undefined;
      const v = Number(tokens[i++]);
      return Number.isFinite(v) ? v : undefined;
    };
    const pair = (): [number, number] | undefined => {
      const a = num();
      const b = num();
      if (a === undefined || b === undefined) return undefined;
      return [rel ? cx + a : a, rel ? cy + b : b];
    };
    switch (cmd.toUpperCase()) {
      case 'M': {
        const p = pair();
        if (!p) return undefined;
        [cx, cy] = p;
        sx = cx; sy = cy;
        put(cx, cy);
        cmd = rel ? 'l' : 'L'; // 后续的坐标对是隐式 lineto
        break;
      }
      case 'L': {
        const p = pair();
        if (!p) return undefined;
        [cx, cy] = p;
        put(cx, cy);
        break;
      }
      case 'H': {
        const a = num();
        if (a === undefined) return undefined;
        cx = rel ? cx + a : a;
        put(cx, cy);
        break;
      }
      case 'V': {
        const a = num();
        if (a === undefined) return undefined;
        cy = rel ? cy + a : a;
        put(cx, cy);
        break;
      }
      case 'C': {
        const a = num(), b = num();
        const p = pair();
        if (a === undefined || b === undefined || !p) return undefined;
        put(p[0], p[1]);
        [cx, cy] = p;
        put(cx, cy);
        break;
      }
      case 'Q': case 'S': case 'T': {
        const a = num();
        const p = pair();
        if (a === undefined || !p) return undefined;
        [cx, cy] = p;
        put(cx, cy);
        break;
      }
      case 'A': {
        const r1 = num(), r2 = num(), rot = num(), big = num(), sweep = num();
        const p = pair();
        if (r1 === undefined || r2 === undefined || rot === undefined || big === undefined || sweep === undefined || !p) return undefined;
        [cx, cy] = p;
        put(cx, cy);
        break;
      }
      case 'Z': {
        cx = sx; cy = sy;
        break;
      }
      default:
        return undefined; // 不认识的指令 → 不裁
    }
  }
  if (!Number.isFinite(x0)) return undefined;
  return { x0, x1, y0, y1 };
}

/**
 * 画布外的图形裁掉 —— 世界地图「绕一圈」时,画布外还挂着两份世界(路径数据全在里面),
 * SVG 因此大一大截(explore 页把整份内联进 HTML)。只裁**整块**在画布外的路径,
 * 半个在画布内的留下;带圆弧的路径不裁(弧可能鼓出端点之外,算不准)。
 */
function cullOutsideCanvas(svg: string, w: number, h: number): string {
  return svg.replace(/<path\b[^>]*>(?:<\/path>)?/g, (tag) => {
    const d = /\sd="([^"]*)"/.exec(tag)?.[1];
    const tr = /transform="translate\(([-\d.eE+]+)[ ,]+([-\d.eE+]+)\)"/.exec(tag);
    if (!d || !tr) return tag;
    if (/[Aa]/.test(d)) return tag; // 圆弧:算不准,不裁
    const bb = pathBBox(d);
    if (!bb) return tag;
    const dx = Number(tr[1]);
    const dy = Number(tr[2]);
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return tag;
    const x0 = bb.x0 + dx, x1 = bb.x1 + dx, y0 = bb.y0 + dy, y1 = bb.y1 + dy;
    if (x1 < 0 || x0 > w || y1 < 0 || y0 > h) return '';
    return tag;
  });
}

/** #2F7DF6 ⇒ rgb(47,125,246) —— echarts 有时写 rgb() 形式 ⇒ 两种都得换 ✓ */
function rgbForm(hex: string): string | null {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim());
  if (!m) return null;
  const [r, g, b] = [m[1], m[2], m[3]].map((h) => parseInt(h, 16));
  return `rgb(${r},${g},${b})`;
}

/**
 * 把色板那几色换回 var(--d-sN) ✓
 *
 * 为什么:色板在 option 里是**具体的色**(echarts 要算颜色 ⇒ var() 它不认 ✗),
 * 但出图后那几处应当跟其它颜色一样跟着主题走 ⇒ 换回变量 ✓
 * (SVG 里那段 <style> 定义着这些变量 ✓ 换回去就等于"这条 SVG 自己会变色" ✓)
 */
function retheme(svg: string, skin: Skin): string {
  const side = skin.scheme === 'dark' ? 'dark' : 'light';
  let out = svg;
  skin.series.forEach((d, i) => {
    const hex = d[side];
    if (!hex) return;
    const v = `var(--d-s${i + 1})`;
    out = out.split(hex).join(v);
    const rgb = rgbForm(hex);
    if (rgb) out = out.split(rgb).join(v);
  });
  return out;
}

// 后处理:根 svg 补 role/aria/font-family,内嵌皮肤变量(含 Inter 子集)+ metadata;
// 注入 Edit @X-CMD 角标(#27,svgDoc 覆盖核心层,此处覆盖 echarts)
//
// **走模板的时候**(extras 有模板)⇒ 两处都换成"短"的那一份:
//   - metadata 里写 {template, payload} 而不是整份 option(整份可能十几 KB ✗)
//   - 角标链到模板 URL(点进去还是模板 + 参数,不是几万字的 d= ✓)
function decorate(svg: string, skin: Skin, version: number, option: unknown, extras?: EchartExtras): string {
  const m = /^<svg\b[^>]*>/.exec(svg);
  if (!m) return svg; // echarts 输出恒为 <svg ...> 开头,防御而已
  // **viewBox 一定要有** ⇒ 这张图才能被 CSS **等比缩放** ✓
  // (渲染尺寸 = 布局算出来的那个;展示尺寸 = 页面给的地方 ⇒ 两个分开 ✓
  //  没有 viewBox ⇒ 缩放不了 ⇒ 只能按展示尺寸重排 ⇒ 一窄就挤在一起 ✗)
  let svgTag = m[0];
  if (!/\bviewBox=/.test(svgTag)) {
    const w = /\swidth="([\d.]+)"/.exec(svgTag)?.[1];
    const h = /\sheight="([\d.]+)"/.exec(svgTag)?.[1];
    if (w && h) svgTag = svgTag.replace(/\s*>$/, ` viewBox="0 0 ${w} ${h}">`);
  }
  const root = svgTag.replace('<svg', `<svg role="img" aria-label="${esc(ariaOf(option as Obj))}" font-family="${FONT}"`);
  const wMatch = /width="(\d+)"/.exec(root);
  const w = wMatch ? +wMatch[1] : 560;
  const tagFs = Math.max(10, Math.min(18, Math.round(w / 55)));
  const hMatch = /height="(\d+)"/.exec(root);
  const h = hMatch ? +hMatch[1] : 320;
  const opt = option as Obj | undefined;
  // 可点击(#13):链到 echarts explore,?d= 携带完整 option,点击即得可编辑副本
  // (走模板时链到模板 URL —— 那个短 ✓ 而且改完还是模板 ✓)
  const tagHref = extras?.template
    ? `https://x-cmd.com/draw/explore/echarts?tpl=${encodeURIComponent(extras.template)}&d=${encodeURIComponent(JSON.stringify(extras.payload ?? {}))}`
    : `https://x-cmd.com/draw/explore/echarts?d=${encodeURIComponent(JSON.stringify(option))}`;
  const tag = editTag(tagHref, w, 54, tagFs);
  // metadata:走模板时写"模板 + 参数"(整份 option 可能十几 KB ⇒ metadata 撑爆 SVG ✗)
  const metaSpec = extras?.template ? { template: extras.template, payload: extras.payload ?? {} } : option;
  // 标签必须在 </svg> 之前(之后的 XML 非法,img 严格解析失败)
  const body = cullOutsideCanvas(stripTextStrokes(svg.slice(m[0].length)), w, h).replace(/<\/svg>\s*$/, '');
  // 色板那几色换回 var(--d-sN) ⇒ 这张 SVG 自己会跟主题走 ✓
  return root + skinStyle(skin) + metaTag('echarts', version, metaSpec) + retheme(body, skin) + tag + '</svg>';
}

const EXAMPLE_D = encodeURIComponent(
  JSON.stringify({ xAxis: { type: 'category', data: ['A', 'B'] }, yAxis: { type: 'value' }, series: [{ type: 'bar', data: [1, 2] }] }),
);

/**
 * 走模板时多带的两样东西:模板 id 与那份参数。
 *
 * 有了它们,metadata 与角标都不用整份 option 了(那份可能十几 KB)✓
 */
export interface EchartExtras {
  /** 模板 id(如 "trend-line.compact") */
  template?: string;
  /** 参数(路径 → 值) */
  payload?: unknown;
  /** 模板那份 option 原本的画布 —— 竖版按它算比例,标注才跟着走 ✓ */
  baseSize?: [number, number];
  /**
   * 竖版的排版法 ✓
   * - `stretch` 拉伸:按数据排的那些铺满画布 ✓(默认 ✓)
   * - `scale`   等比:整张图按一个比例缩、垂直居中 ✓(纯示意图 ✓)
   */
  portraitMode?: 'stretch' | 'scale' | 'hand';
}

/**
 * Render a parsed ECharts option object to a skinned SVG — shared by the HTTP
 * layer (`?d=` urlencoded JSON) and the CLI (inline JSON / file / stdin, where
 * no URL-length cap applies). `params` carries the shared `w`/`h`/`t`/`scheme`/
 * `v` knobs; style defaults are injected only where the option leaves them unset.
 *
 * @throws ApiError(400) if echarts rejects the option
 */
export async function renderEchartsOption(user: Obj, params: URLSearchParams, extras?: EchartExtras): Promise<DrawResult> {
  const v = resolveVersion(params.get('v'));
  const skin = resolveSkin('line', params.get('t'), schemeParam(params), bgParam(params)); // echarts 无专属变体,借用 line 的家族注册表
  // 竖版(手机优先):画布竖着、字整体放大 ✓
  const portrait = params.get('m') === '1';
  const fontScale = portrait ? PORTRAIT.fontScale : 1;
  // 缺省画布:**按内容算的那个**(类目多 ⇒ 宽一点 ✓)—— 不是所有图都该 16:9 ✓
  // (「显卡天梯」那种行数多的图,固定尺寸根本放不下 ✓)
  // —— 但**模板自带画布**时用它自己的那个(下面几行 ✓ ⇒ 预览与导出同图 ✓)
  const sug = suggestCanvasSize(user);
  // **画布定了没有?** —— 定了就按它来,没定才「按内容算」✓
  //   · URL 给了 w/h ⇒ 定了 ✓
  //   · 竖版(m=1)⇒ 定了(竖版自己那套 ✓)
  //   · **模板自带画布**(extras.baseSize ✓)⇒ 定了 ✓
  //     —— 模板的画布就是它自己的那个 ✓(图片端点那条路**已经**这么做了 ✓ ⇒ 两端一致 ✓)
  //     (之前这里**没算**它 ⇒ explore 页退回「按内容算」⇒ 18/51 个模板的首屏画布
  //      跟导出那张对不上 ✗ ⇒ 三个甚至被夹到 200×140 ⇒ **字巨大且被裁** ✗
  //      ⇒ 预览 ≠ 导出 ⇒ 用户在编辑器里看到的跟拿走的那张是两张图 ✗)
  const tplSize = extras?.baseSize;
  const base = tplSize ?? [sug.w, sug.h];
  // 竖版不用模板那套画布(竖版自己那套 ✓ —— 库里的模板路径也是这么分的 ✓)
  const canvasFromTemplate = tplSize !== undefined && !portrait;
  const canvasDecided = params.has('w') || params.has('h') || portrait || canvasFromTemplate;
  let width = clampInt(params, 'w', portrait ? PORTRAIT.w : base[0], 200, 1600);
  let height = clampInt(params, 'h', portrait ? PORTRAIT.h : base[1], 140, 1200);
  // **画布按 option 里那套坐标给**(调用方没给 w/h 时)
  // 两个轴都藏着、而且给了明确的 min/max ⇒ 那不是数据坐标,是**像素坐标**
  // (手写的「流程图/示意图」多半这么写:点直接摆在该在的位置上)
  // ⇒ 画布不跟过来的话,整张图缩在左边一小块、或者糊成一团 ✗
  // 像素坐标那套(轴藏着 + 给了 min/max ⇒ 那是画布坐标 ✓)只在**画布没定**时才算
  // —— 竖版模式(m=1)与模板自带的 size 都是**画布定了** ✓ ⇒ 别拿坐标范围去顶 ✗
  if (!canvasDecided) {
    const xr = pixelRange(user, 'xAxis');
    const yr = pixelRange(user, 'yAxis');
    if (xr && yr) {
      width = Math.min(1600, Math.max(200, Math.round(xr.max - xr.min)));
      height = Math.min(1200, Math.max(140, Math.round(yr.max - yr.min)));
    }
  }
  // 动态加载:核心 /draw 路径(含 Worker 冷启动)不为 echarts 付 ~1MB 的加载成本
  const echarts = await import('echarts');
  // 地图数据(US 各州 GeoJSON)同样按需载入:option 没用 map/geo 就不碰它;
  // 先注册再补缺省 —— 布局要按地图的真实纵横比算
  await registerMaps(echarts, user);
  // **地图的画布按底图的形状给**(调用方只给了宽、没给高时)⇒ 地图填满宽度,
  // 画布里不留空带。不给形状的话,竖长的地图(中国/德国/日本)在 16:9 的画布里
  // 只占三成宽 —— 看着像「图小了一圈」✗
  if (!params.has('h') && !canvasFromTemplate) {
    const mapName = mapNamesOf(user)[0];
    const aspect = mapName ? mapAspect(mapName) : undefined;
    if (aspect) {
      const vm = (user as Obj).visualMap as { orient?: string } | undefined;
      const t = firstObj((user as Obj).title);
      const hasTitle = !!t && typeof t.text === 'string' && t.text.trim() !== '';
      const h = mapCanvasHeight({
        aspect,
        width,
        legendAtBottom: vm !== undefined && vm.orient !== 'vertical',
        hasTitle,
      });
      height = Math.min(1200, Math.max(140, h));
    }
  }
  // 标注缩放的比例:模板原本的画布 ✓(上面那个 base ✓ —— 没记就用"按内容算"那个 ✓)
  const blocked: string[] = [];
  // **闸③**:先过一遍 ⇒ ⇒ 后面用的**全是闸过的那份** ✓
  //   (decorate 里的 metadata 与「Edit @X-CMD」链接也用它 ✓
  //    ⇒ 不然点一下 Edit,外链图片又回来了 ✗ ⇒ ⇒ 那条链接是**我们发出去的** ⇒ 得干净 ✓)
  const firstGuard = guardExternalImages(user);
  const guardedUser = firstGuard.option;
  blocked.push(...firstGuard.blocked);
  const option = echartsOption(guardedUser, skin, width, height, fontScale, base, extras?.portraitMode ?? 'stretch', blocked);
  // 世界地图挪到某个经度时:底图绕一圈(registerMaps 已注册绕圈后的数据),
  // 布局按份数放大 —— 两步都在 maps.ts,浏览器端跑同一份源码
  worldWrapLayout(option);
  const chart = echarts.init(null, null, { renderer: 'svg', ssr: true, width, height });
  // echarts 对 var() 调色板会打 "illegal color" 警告(派生色 parseColor 不认 CSS 变量),
  // 但直写路径(fill/stroke)原样透传、输出正确——渲染成功时这些警告纯属噪音,吞掉;
  // 失败时并入错误消息辅助排障。setOption/render 同步执行,swap 期间无并发交错。
  const warned: string[] = [];
  const origWarn = console.warn;
  console.warn = (...a: unknown[]) => { warned.push(a.map(String).join(' ')); };
  try {
    chart.setOption(option);
    const svg = chart.renderToSVGString();
    // **闸①**:出图前洗一遍 ✓ ⇒ **闸④**:输出太大 ⇒ 拒 ✓
    const out: DrawResult = { svg: guardSvg(decorate(svg, skin, v.version, guardedUser, extras)), version: v.version, cacheControl: v.cacheControl, ...(blocked.length ? { blockedImages: blocked } : {}) };
    assertSvgSize(out.svg);
    return out;
  } catch (e) {
    const extra = warned.length > 0 ? `; echarts warnings: ${clip(warned.slice(0, 3).join(' | '), 300)}` : '';
    throw new ApiError(400, `echarts could not render this option: ${clip(e instanceof Error ? e.message : String(e), 200)}${extra}`);
  } finally {
    console.warn = origWarn;
    chart.dispose();
  }
}

/**
 * echarts 的**缺省画布** —— 一处说了算 ✓
 *
 * 服务器(explore 页的 SSR ✓)、浏览器端(本地重画 ✓)、导出/PNG ✓ 都按它
 * (浏览���端的缺省只是兜底 ✓ 实际尺寸从 SSR 那张图上读 ✓)
 */
export const ECHARTS_CANVAS = { w: 960, h: 540 } as const;

/**
 * 这份 option **建议**多大画布 —— 依据是**内容**,不是拍脑袋:
 *
 * - 坐标是**像素**的那种(手写示意图)⇒ 就按它自己那个范围来 ✓
 * - 横轴的类目多 ⇒ 宽一点(标签挤不下就重叠 ✗)
 * - 系列多(图例一行放不下)⇒ 高一点
 * - 有标题 ⇒ 上面留一条
 *
 * ⇒ 「显卡天梯」那种行数很多的图,建议出来的尺寸自然就高 ✓
 * (不是所有图都该是 16:9 ✓)
 */
export function suggestCanvasSize(option: unknown): { w: number; h: number } {
  const o = option as Obj | undefined;
  const xr = pixelRange(o, 'xAxis');
  const yr = pixelRange(o, 'yAxis');
  if (xr && yr) {
    // 像素坐标:画布就是它要的那个大小 ✓
    return {
      w: clampSize(Math.round(xr.max - xr.min), 200, 1600),
      h: clampSize(Math.round(yr.max - yr.min), 140, 1200),
    };
  }
  const series = Array.isArray(o?.series) ? (o?.series as Obj[]) : (isObj(o?.series) ? [o?.series as Obj] : []);
  const cats = categoryCount(o);
  const legendRows = legendRowCount(o, series);
  const hasTitle = !!(firstObj(o?.title) && typeof (firstObj(o?.title) as Obj | undefined)?.text === 'string');
  // 横轴:每个类目至少留 42px(标签才排得开 ✓);不够就从缺省宽度往上加
  const w = clampSize(Math.max(ECHARTS_CANVAS.w, cats * 42), 560, 1600);
  // 高:图例多出来的那几行 + 标题带
  const h = clampSize(Math.round(ECHARTS_CANVAS.h + Math.max(0, legendRows - 1) * 26 + (hasTitle ? 24 : 0)), 320, 1200);
  return { w, h };
}

function clampSize(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

/** 横轴有几个类目 ✓ */
function categoryCount(o: Obj | undefined): number {
  const ax = firstObj(o?.xAxis);
  if (!ax) return 0;
  if (Array.isArray(ax.data)) return ax.data.length;
  const s = (ax as { series?: { data?: unknown[] } }).series;
  if (Array.isArray(s?.data)) return s.data.length;
  return 0;
}

/** 图例要占几行 ✓(横排按项数估,竖排按项数估 ✓) */
function legendRowCount(o: Obj | undefined, series: Obj[]): number {
  const lg = firstObj(o?.legend);
  if (lg && lg.show === false) return 0;
  const items = Array.isArray(lg?.data) ? (lg?.data as unknown[]).length : series.length;
  if (!items) return 0;
  if (lg?.orient === 'vertical') return Math.min(items, 8);
  // 横排:一行放不下的就折行(每项约 150px ✓)
  return Math.max(1, Math.ceil(items / Math.max(1, Math.floor(960 / 150))));
}

/**
 * option 里的坐标是不是**像素坐标**?
 *
 * 判据:两个轴都**藏着**(`show:false`)、类型是 value、而且给了明确的 min/max
 * ⇒ 数据是直接摆在该在的位置上的(流程图/示意图那类手写 option ✓)
 * ⇒ 画布得按那个范围给,否则图缩成一小块 ✗
 */
function pixelRange(option: unknown, key: 'xAxis' | 'yAxis'): { min: number; max: number } | undefined {
  const o = option as Obj | undefined;
  if (!o) return undefined;
  const ax = firstObj(o[key]);
  if (!ax || ax.show !== false || ax.type !== 'value') return undefined;
  const min = Number(ax.min);
  const max = Number(ax.max);
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return undefined;
  return { min, max };
}

/**
 * Render an ECharts option (`?d=` urlencoded JSON) to a skinned SVG — the
 * `GET /draw/echarts` semantics: `d` required, plus the shared `w`/`h`/`t`/
 * `scheme`/`v` params. Style defaults (palette, fonts, neutral axis colors)
 * are injected only where the option leaves them unset.
 *
 * **带 `tpl=` 的时候**`d=` 不再是整份 option,而是**参数**(路径 → 值):
 *   /draw/echarts?tpl=trend-line&d={"title.text":"…","series[0].data":[…]}
 * ⇒ 骨架(配色/网格/轴/系列结构)走模板,URL 里只留内容 ⇒ 链接短 ✓
 *   (没有 tpl= 时,d= 还是老规矩:整份 option ✓ 向后兼容 ✓)
 *
 * @throws ApiError(400) with a corrective example on bad input
 */
/**
 * 参数只贴**竖版稿自己声明的那些路径** ✓
 *
 * 竖版稿是**另一套结构**(排版整个重画了 ✓)⇒ 基础模板那些路径贴上去
 * **意思对不上** ⇒ 串味 ✗
 *   (例:基础模板的 `graphic[5].style.text` 是「可标准化」;
 *    竖版稿的 `graphic[5]` 可能是别的东西 ⇒ 贴上去就乱了 ✗)
 * ⇒ 竖版稿的 `$tpl.content` 是**它自己的**路径表 ⇒ 按它过滤 ✓
 *   (没声明的老稿子 ⇒ 原样贴 ✓ 不破坏已有的 ✓)
 */
function filterPayload(payload: unknown, content?: string[]): unknown {
  if (!content || !content.length) return payload;
  if (!isObj(payload)) return payload;
  const keep = new Set(content);
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(payload)) if (keep.has(k)) out[k] = v;
  return out;
}

export async function renderEchartsFromUrl(url: URL): Promise<DrawResult> {
  const raw = url.searchParams.get('d');
  const tplId = url.searchParams.get('tpl');
  if (tplId) {
    // 模板 + 参数 ⇒ 合成整份 option
    // pv=<变体> ⇒ 换一份竖版的稿 ✓(例如倒 L 形 / 竖排线状 两个方案摆着看 ✓)
    const tpl = resolveEchartTemplate(tplId, url.searchParams.get('pv') ?? undefined);
    let payload: unknown = {};
    if (raw !== null && raw !== '') {
      if (raw.length > D_MAX) {
        throw new ApiError(400, `"d" is too long for URL rendering (max ${D_MAX} chars); trim the parameters`);
      }
      try {
        payload = JSON.parse(raw);
      } catch (e) {
        throw new ApiError(400, `"d" is not valid JSON (${e instanceof Error ? e.message : 'parse error'}); with tpl= it holds the template parameters, e.g. d={"title.text":"…"}`);
      }
    }
    const params = new URLSearchParams(url.searchParams);
    let portrait = params.get('m') === '1';
    let user = applyPayload(tpl.option, payload);
    // **竖版的专用排版** —— 有些图天生是横的(时间线那种 ✓)
    //   拉成竖的 ⇒ 那些标注挤成一团 ✗
    // ⇒ 模板可以自己给一份竖版的改法(`$tpl.portrait` ✓ —— 路径 → 值 ✓)
    let portraitMode: 'stretch' | 'scale' | 'hand' = 'stretch';
    // m=1&pscale=1 ⇒ **不用竖版那一稿**,改用"等比缩" ✓(两个版本摆着看 ✓)
    const wantScale = params.get('pscale') === '1';
    if (portrait && tpl.portraitOption && !wantScale) {
      // **竖版那一稿** ⇒ 手机上的排版**重新设计**过 ✓
      // (缩放救不了 —— 四栏并排的图,手机上就是竖着一列 ✓)
      // ⇒ 参数**只贴竖版稿自己声明的那些路径** ✓(见 filterPayload ✓)
      user = applyPayload(tpl.portraitOption, filterPayload(payload, tpl.portraitMeta?.content));
      portraitMode = 'hand';
    } else if (portrait && isObj(tpl.meta.portrait)) {
      user = applyPayload(user, tpl.meta.portrait);
    } else if (portrait && tpl.meta.portrait === 'scale') {
      // **纯示意图**:整张图等比缩到宽度、垂直居中 ✓
      //   —— 比例不变 ⇒ 谁都不挤 ✓(横竖都看得清 ✓)
      portraitMode = 'scale';
    }
    // **这张图没有竖版**(示意图那种 ✓)⇒ 竖版就别硬拉 ⇒
    //   按它自己的画布画(横的 ✓)—— 宁可横着,也不要挤成一团 ✗
    if (portrait && tpl.meta.portrait === false) {
      portrait = false;
      params.delete('m');
    }
    // 模板可以给个建议画布(时间线那种天生扁的图 ✓)—— URL 没给 w/h 才用
    const size = tpl.meta.size;
    if (size && !portrait) {
      if (!params.has('w')) params.set('w', String(size[0]));
      if (!params.has('h')) params.set('h', String(size[1]));
    }
    // ⚠️ **模板原本的画布要传下去** ✓ —— 竖版按它算比例 ✓
    //   不传的话会退回"按内容算"那个 ⇒ 示意图那套像素坐标(0~100 ✓)
    //   算出来是 200×140 ⇒ 比例成了 4.5 倍 ⇒ **满屏放大、挤成一团** ✗
    return renderEchartsOption(user, params, { template: tplId, payload, baseSize: size, portraitMode });
  }
  if (raw === null || raw === '') {
    throw new ApiError(400, `"d" is required: the urlencoded ECharts option JSON, e.g. /draw/echarts?d=${EXAMPLE_D}`);
  }
  if (raw.length > D_MAX) {
    throw new ApiError(400, `"d" is too long for URL rendering (max ${D_MAX} chars); trim the option`);
  }
  let user: unknown;
  try {
    user = JSON.parse(raw);
  } catch (e) {
    throw new ApiError(400, `"d" is not valid JSON (${e instanceof Error ? e.message : 'parse error'}); pass the urlencoded ECharts option object, e.g. d=${EXAMPLE_D}`);
  }
  if (!isObj(user)) {
    throw new ApiError(400, `"d" must be a JSON object (the ECharts option), got ${Array.isArray(user) ? 'an array' : typeof user}`);
  }
  return renderEchartsOption(user, url.searchParams);
}
