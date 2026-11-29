// 图上的标注层:在图上圈一个椭圆、写一句话、标一块区域、写一条评论。
//
// 用途:AI(或人)拿到一张图,想在上面指出点东西 —— 「那次抖动是发布引起的」。
// 于是 URL 后面可以再挂几个参数(都能写多次):
//
//   &_oval=70,25,12,8           圈一个椭圆(中心 70,25;半径 12,8)
//   &_oval=70,25,12,8,#22d3ee   同上,换个颜色
//   &_text=70,12;发布抖动       写一句话
//   &_text=70,12,#22d3ee;发布抖动
//   &_text=70,12,40,30;发布抖动   两个节点:指示点(70,12)+ 文字的位置(40,30)
//                                   ⇒ 中间拉一条引线,指示点也能单独挪
//   &_hl=20,30,40,25            高亮一块区域(左上角 x,y;宽 w;高 h)
//   &_hl=20,30,40,25,#fbbf24    同上,换个颜色
//   &_note=62,44;这个尖峰是发布引起的   一条评论(从 62,44 拉一条线过去)
//   &_note=62,44,#60a5fa;…      同上,换个颜色
//   &_arrow=20,60,60,20          一支箭头(起点 20,60;终点 60,20)
//   &_arrow=20,60,60,20,#60a5fa  同上,换个颜色
//   &_path=12,30,20,25,31,28,…  手绘的一笔(折线,坐标连着写)
//   &_path=12,30,20,25,#F87171   同上,换个颜色
//
// 坐标是**百分比**(0-100),相对整张画布 —— 换尺寸、换图种,标注都还在原来的地方。
// 颜色只收 6 位 hex(# 要 URL 编码成 %23)。
//
// 通用扩展一律用 `_` 开头:这样不会跟各图种自己的参数(smiles= d= theme= …)打架
// —— 见 x-cmd/draw#33。
//
// 老名字(`oval=` / `text=`,没有下划线)**继续能用**(兼容旧链接 ✓),但正式名是
// `_oval=` / `_text=` ✓;用了老名字会在日志里留一句(便于以后统计、什么时候下掉)✓。
//
// 这层是画在图**上面**的一层(g.anno),不改动图本身 —— 图还是那张图,只是上面多了几笔。

// 只依赖 base.ts(不引整个 specs 桶)—— 站里的客户端要单独引这一块
// (`@x-cmd/draw/anno`),把渲染库整个打进浏览器包不合适 ✓。
import { ApiError } from '../specs/base.js';

/** 一个矩形(标注避让用) */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Anno {
  kind: 'oval' | 'text' | 'hl' | 'note' | 'arrow' | 'path';
  /** 椭圆:中心;文字:标签中心;高亮:左上角;评论:引线的落点;箭头:起点;折线:第一点(都是百分比) */
  x: number;
  y: number;
  /** 椭圆的半径(百分比) */
  rx?: number;
  ry?: number;
  /** 高亮的宽高(百分比) */
  w?: number;
  h?: number;
  /** 箭头的终点 */
  x2?: number;
  y2?: number;
  /** 文字框的位置(评论的框;缺省 = 自己挑地方 ✓) */
  tx?: number;
  ty?: number;
  /** 手绘的折线(百分比坐标) */
  pts?: [number, number][];
  text?: string;
  color?: string;
  /** 类别(训练数据用 ✓):词表在 `_cls=`,归属在 `_c=` ✓ */
  cls?: string;
}

const HEX_RE = /^#?[0-9a-fA-F]{6}$/;
const DEFAULT_COLOR = '#F87171';
/** 高亮默认取荧光黄的底色(像荧光笔) */
const HL_COLOR = '#FBBF24';
/** 评论默认取站上的强调色(蓝) */
const NOTE_COLOR = '#60A5FA';
/** 箭头也用强调色(蓝)—— 跟评论一族 */
const ARROW_COLOR = '#60A5FA';

const r2 = (v: number): number => Math.round(v * 100) / 100;

function colorOf(raw: string | undefined, name: string): string | undefined {
  if (raw === undefined || raw === '') return undefined;
  if (!HEX_RE.test(raw)) {
    throw new ApiError(400, `"${name}" color must be a 6-digit hex like %23F87171 — got ${JSON.stringify(raw)}`);
  }
  return '#' + raw.replace('#', '').toLowerCase();
}

/** 百分比坐标 → 画布坐标 */
function pct(v: number, name: string, raw: string): number {
  if (!Number.isFinite(v) || v < -50 || v > 150) {
    throw new ApiError(400, `"${name}" coordinates are percent of the canvas (0-100), got ${JSON.stringify(raw)}`);
  }
  return v;
}

/** 头尾拆开:「;」之前是坐标,之后是文字 */
function head_of(raw: string): string {
  const i = raw.indexOf(';');
  return i < 0 ? raw : raw.slice(0, i);
}

function splitHead(raw: string): { head: string; body: string } {
  const i = raw.indexOf(';');
  return { head: i < 0 ? raw : raw.slice(0, i), body: i < 0 ? '' : raw.slice(i + 1) };
}

/**
 * 「字」和「评」共用的头部解析。
 *
 *   x,y     = 指示点(指着哪儿 ✓)
 *   tx,ty   = 文字的位置(**可省**;给了就是第二个自由度 —— 引线拉多远就是多远 ✓)
 *   #color  = 颜色(可省)
 *
 * 给两个节点时,画出来是「指示点 + 引线 + 文字」;只给一个节点时,
 * 文字就落在那个点上(老样子 ✓)。
 */
function parseHead(kind: string, raw: string, head: string): {
  x: number; y: number; tx?: number; ty?: number; colorRaw?: string;
} {
  const nums = head.split(',').map((v) => v.trim());
  if (nums.length < 2 || nums.slice(0, 2).some((n) => !Number.isFinite(Number(n)))) {
    const extra = kind === '_note' ? 'a ,tx,ty and ,#color may follow' : 'a ,tx,ty and ,#color may follow';
    throw new ApiError(400, `"${kind}" expects x,y in percent of the canvas (${extra}), then the text after ";", e.g. ${kind}=70,12;the spike — got ${JSON.stringify(raw)}`);
  }
  let tx: number | undefined;
  let ty: number | undefined;
  let colorRaw: string | undefined;
  for (const f of nums.slice(2)) {
    if (!f) continue;
    if (f.startsWith('#')) { colorRaw = f; continue; }
    if (tx === undefined) tx = Number(f);
    else if (ty === undefined) ty = Number(f);
  }
  if ((tx === undefined) !== (ty === undefined)) {
    throw new ApiError(400, `"${kind}" needs both tx and ty for the text position, e.g. ${kind}=70,12,40,30;the spike — got ${JSON.stringify(raw)}`);
  }
  return {
    x: pct(Number(nums[0]), kind, raw),
    y: pct(Number(nums[1]), kind, raw),
    tx: tx === undefined ? undefined : pct(tx, kind, raw),
    ty: ty === undefined ? undefined : pct(ty, kind, raw),
    colorRaw,
  };
}

/**
 * 解析标注参数(都能写多次)。
 * 约定:第一个字段是逗号分隔的数,后面用分号分隔别的字段。
 */
export function parseAnnos(params: URLSearchParams): Anno[] | undefined {
  // 标注层总开关(explore 页那个按钮):画布标注与数据点标注一起藏 ✓
  if (params.get('markhide') === '1') return undefined;
  // 新名(_oval/_text)是正式名;老名(oval/text)继续收 —— 旧链接不能断 ✓
  const legacyOvals = params.getAll('oval');
  const legacyTexts = params.getAll('text');
  if (legacyOvals.length || legacyTexts.length) {
    console.warn('[draw] 标注层用了老名字(oval=/text=);正式名是 _oval=/_text= —— 见 x-cmd/draw#33');
  }
  const ovals = [...params.getAll('_oval'), ...legacyOvals];
  const texts = [...params.getAll('_text'), ...legacyTexts];
  const hls = params.getAll('_hl');
  const notes = params.getAll('_note');
  const arrows = params.getAll('_arrow');
  const paths = params.getAll('_path');
  if (!ovals.length && !texts.length && !hls.length && !notes.length && !arrows.length && !paths.length) {
    return undefined;
  }
  // 藏起来的:`_hide=0,2`(序号 = 解析出来的顺序,跨种类;explore 页的标注面板写这个参数)
  const hidden = new Set(
    (params.get('_hide') ?? '').split(',').filter(Boolean).map((n) => Number(n)).filter((n) => Number.isFinite(n)),
  );
  // 类别(训练数据 ✓):`_cls=异常,趋势`(词表 ✓)+ `_c=0:异常,2:趋势`(第几条属于哪类 ✓)
  //  ⇒ 序号跟 `_hide=` 同一套 ✓(解析顺序 ✓)
  const classes = new Map<number, string>();
  for (const pair of (params.get('_c') ?? '').split(',').filter(Boolean)) {
    const i = pair.indexOf(':');
    if (i < 0) continue;
    const n = Number(pair.slice(0, i));
    const name = pair.slice(i + 1).trim();
    if (Number.isFinite(n) && name) classes.set(n, name);
  }
  const out: Anno[] = [];
  // 序号按「本来会有几条」算(跳过的也算进去)—— 否则藏掉一条,后面的序号全错位
  let seq = 0;
  /** 这一条的序号(藏起来的也算进去 ✓ —— 跟 `_hide=` 同一套 ✓) */
  const idx = (): number => seq;
  const skip = (): boolean => hidden.has(seq++);

  for (const raw of ovals) {
    const parts = raw.split(';');
    const nums = parts[0].split(',');
    if (nums.length < 4 || nums.length > 5 || nums.slice(0, 4).some((n) => !Number.isFinite(Number(n)))) {
      throw new ApiError(400, `"_oval" expects cx,cy,rx,ry in percent of the canvas (a ,#color may follow), e.g. _oval=70,25,12,8 — got ${JSON.stringify(raw)}`);
    }
    const ai = idx();
    if (skip()) continue;
    out.push({
      kind: 'oval',
      cls: classes.get(ai),
      x: pct(Number(nums[0]), '_oval', raw),
      y: pct(Number(nums[1]), '_oval', raw),
      rx: Math.abs(Number(nums[2])),
      ry: Math.abs(Number(nums[3])),
      color: colorOf(nums[4] ?? parts[1], '_oval'),
    });
  }

  // 「字」和「评」的头部一样:x,y 是指示点,tx,ty 是文字的位置(可省),
  // 后面可以跟一个颜色。两节点那个形式是给「引线拉多远就是多远」用的。
  for (const raw of texts) {
    const { body } = splitHead(raw);
    const h = parseHead('_text', raw, head_of(raw));
    const text = body.slice(0, 80);
    if (!text.trim()) {
      throw new ApiError(400, `"_text" needs some text after ";", e.g. _text=70,12;the spike — got ${JSON.stringify(raw)}`);
    }
    const ai = idx();
    if (skip()) continue;
    out.push({
      kind: 'text',
      cls: classes.get(ai),
      x: h.x,
      y: h.y,
      tx: h.tx,
      ty: h.ty,
      text,
      color: colorOf(h.colorRaw, '_text'),
    });
  }

  // 高亮一块区域:_hl=x,y,w,h(左上角 + 宽高,都是百分比)
  for (const raw of hls) {
    const parts = raw.split(';');
    const nums = parts[0].split(',');
    if (nums.length < 4 || nums.length > 5 || nums.slice(0, 4).some((n) => !Number.isFinite(Number(n)))) {
      throw new ApiError(400, `"_hl" expects x,y,w,h in percent of the canvas (a ,#color may follow), e.g. _hl=20,30,40,25 — got ${JSON.stringify(raw)}`);
    }
    const w = Number(nums[2]);
    const h = Number(nums[3]);
    if (w <= 0 || h <= 0) {
      throw new ApiError(400, `"_hl" width and height must be positive, e.g. _hl=20,30,40,25 — got ${JSON.stringify(raw)}`);
    }
    const ai = idx();
    if (skip()) continue;
    out.push({
      kind: 'hl',
      cls: classes.get(ai),
      x: pct(Number(nums[0]), '_hl', raw),
      y: pct(Number(nums[1]), '_hl', raw),
      w,
      h,
      color: colorOf(nums[4] ?? parts[1], '_hl'),
    });
  }

  // 一条评论:_note=x,y[,tx,ty][,#color];评论正文
  //   x,y   = 指示点(指着哪儿 ✓)
  //   tx,ty = 文字框的**左上角**(可省 ⇒ 自己挑 ✓;给了 ⇒ 引线拉多远就是多远 ✓)
  for (const raw of notes) {
    const i = raw.indexOf(';');
    const head = i < 0 ? raw : raw.slice(0, i);
    const body = i < 0 ? '' : raw.slice(i + 1);
    const h = parseHead('_note', raw, head);
    const text = body.slice(0, 200);
    if (!text.trim()) {
      throw new ApiError(400, `"_note" needs some text after ";", e.g. _note=62,44;this spike came from the release — got ${JSON.stringify(raw)}`);
    }
    const ai = idx();
    if (skip()) continue;
    out.push({
      kind: 'note',
      cls: classes.get(ai),
      x: h.x,
      y: h.y,
      tx: h.tx,
      ty: h.ty,
      text,
      color: colorOf(h.colorRaw, '_note'),
    });
  }

  // 一支箭头:_arrow=x1,y1,x2,y2(起点、终点;# 之后可带颜色)
  for (const raw of arrows) {
    const parts = raw.split(';');
    const nums = parts[0].split(',');
    if (nums.length < 4 || nums.length > 5 || nums.slice(0, 4).some((n) => !Number.isFinite(Number(n)))) {
      throw new ApiError(400, `"_arrow" expects x1,y1,x2,y2 in percent of the canvas (a ,#color may follow), e.g. _arrow=20,60,60,20 — got ${JSON.stringify(raw)}`);
    }
    const ai = idx();
    if (skip()) continue;
    out.push({
      kind: 'arrow',
      cls: classes.get(ai),
      x: pct(Number(nums[0]), '_arrow', raw),
      y: pct(Number(nums[1]), '_arrow', raw),
      x2: pct(Number(nums[2]), '_arrow', raw),
      y2: pct(Number(nums[3]), '_arrow', raw),
      color: colorOf(nums[4] ?? parts[1], '_arrow'),
    });
  }

  // 手绘的一笔:_path=x1,y1,x2,y2,…(折线;末尾若带 # 就是颜色)
  for (const raw of paths) {
    const parts = raw.split(';');
    const nums = parts[0].split(',');
    // 末尾那一段若带 # ⇒ 是颜色,摘出来
    let colorRaw: string | undefined;
    if (nums.length > 3 && nums[nums.length - 1].trim().startsWith('#')) {
      colorRaw = nums.pop();
    }
    if (nums.length < 4 || nums.length % 2 !== 0 || nums.some((n) => !Number.isFinite(Number(n)))) {
      throw new ApiError(400, `"_path" expects a polyline x1,y1,x2,y2,… in percent of the canvas (a ,#color may follow), e.g. _path=12,30,20,25,31,28 — got ${JSON.stringify(raw)}`);
    }
    const pts: [number, number][] = [];
    for (let i = 0; i + 1 < nums.length; i += 2) {
      pts.push([pct(Number(nums[i]), '_path', raw), pct(Number(nums[i + 1]), '_path', raw)]);
    }
    const ai = idx();
    if (skip()) continue;
    out.push({
      kind: 'path',
      cls: classes.get(ai),
      x: pts[0][0],
      y: pts[0][1],
      pts,
      color: colorOf(colorRaw ?? parts[1], '_path'),
    });
  }
  return out;
}

/** 一个字符占几个字宽(CJK 一个字宽,拉丁半个左右) */
function charUnits(ch: string): number {
  const c = ch.codePointAt(0) ?? 0;
  const wide = c >= 0x1100 && (c <= 0x115f || (c >= 0x2e80 && c <= 0xa4cf && c !== 0x303f)
    || (c >= 0xac00 && c <= 0xd7a3) || (c >= 0xf900 && c <= 0xfaff)
    || (c >= 0xfe30 && c <= 0xfe6f) || (c >= 0xff00 && c <= 0xff60));
  return wide ? 1 : 0.55;
}

/** 一段文字占几个字宽 */
function unitsOf(text: string): number {
  let w = 0;
  for (const ch of text) w += charUnits(ch);
  return w;
}

/** 文本宽度估算(CJK 一个字宽,拉丁半个左右) */
function textWidth(text: string, fontSize: number): number {
  return unitsOf(text) * fontSize;
}

/**
 * 折行:中文随处断,西文按空格断(找不到空格就硬断)。
 * maxEm 是「多少字宽」一行 —— 不是多少个字符。
 */
function wrapText(text: string, maxEm: number): string[] {
  const lines: string[] = [];
  // 显式换行先切开,每段各自折行
  for (const para of text.replace(/\r/g, '').split('\n')) {
    let rest = para;
    while (rest.length) {
      if (unitsOf(rest) <= maxEm) {
        lines.push(rest);
        break;
      }
      // 断点:宽度之内最后一个空格
      let cut = -1;
      let w = 0;
      for (let i = 0; i < rest.length; i++) {
        w += charUnits(rest[i]);
        if (w > maxEm) break;
        if (rest[i] === ' ') cut = i;
      }
      if (cut > 0) {
        lines.push(rest.slice(0, cut).trimEnd());
        rest = rest.slice(cut + 1).trimStart();
        continue;
      }
      // 没有空格:按宽度硬断
      let i = 0;
      w = 0;
      while (i < rest.length && w + charUnits(rest[i]) <= maxEm) {
        w += charUnits(rest[i]);
        i++;
      }
      if (i === 0) i = 1;
      lines.push(rest.slice(0, i));
      rest = rest.slice(i);
    }
  }
  return lines.filter((l) => l.length);
}

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * 引线 + 指示点 —— 「字」和「评」共用这一份实现。
 *
 * 两个节点:指示点(ax,ay)与文字框(x,y,w,h)。引线连到框上离落点最近的那一点,
 * 落点上点一个小圆点 —— 那是「指着哪儿」的记号。
 */
function leaderAndDot(
  ax: number, ay: number, x: number, y: number, w: number, h: number,
  color: string, k: number, dataI = -1,
): string[] {
  const px = Math.min(Math.max(ax, x), x + w);
  const py = Math.min(Math.max(ay, y), y + h);
  const tag = dataI >= 0 ? ` data-i="${dataI}"` : '';
  return [
    `<line${tag} x1="${r2(ax)}" y1="${r2(ay)}" x2="${r2(px)}" y2="${r2(py)}" stroke="${color}" stroke-width="${r2(1.4 * k)}" stroke-opacity="0.85"/>`,
    `<circle${tag} cx="${r2(ax)}" cy="${r2(ay)}" r="${r2(3.2 * k)}" fill="${color}"/>`,
  ];
}


/**
 * 类别牌(训练数据 ✓):一小块深色牌,写着这一条属于哪一类 ✓。
 * 锚点给的是牌的**左下角**(牌画在它上面 ✓)—— 不压着标注本身 ✓。
 */
function clsTag(text: string, x: number, y: number, color: string, k: number, dataI = -1): string {
  const fs = 10 * k;
  const padX = 5 * k;
  const padY = 3 * k;
  const bw = textWidth(text, fs) + padX * 2;
  const bh = fs + padY * 2;
  const by = y - bh;
  const tag = dataI >= 0 ? ` data-i="${dataI}"` : '';
  return `<rect${tag} x="${r2(x)}" y="${r2(by)}" width="${r2(bw)}" height="${r2(bh)}" rx="${r2(bh / 2)}" fill="#0b0c0f" fill-opacity="0.86" stroke="${color}" stroke-opacity="0.6" stroke-width="${r2(k)}"/>`
    + `<text${tag} x="${r2(x + bw / 2)}" y="${r2(by + bh / 2 + fs * 0.35)}" text-anchor="middle" font-size="${r2(fs)}" fill="${color}">${esc(text)}</text>`;
}

/**
 * 标注层 → SVG(画在画布坐标上)。
 * frame 是画布在 viewBox 里的位置与大小(标注的百分比按它换算)。
 *
 * 画的时候按kind分批:高亮(区域)在最底下,圈、笔、箭头居中,文字与评论(带引线)最上。
 *
 * k 是「一个用户单位 = 多少像素」的倒数 —— 画布的 viewBox 跟它的像素尺寸
 * 不一定一样(化学结构那张:viewBox 只有 119 个单位,画布 560 像素),
 * 不按它折算,标注会跟着图一起被放大四倍(字变得比分子还大)。
 */
/** dscale(值 ↔ 像素的映射)—— 图有它,标注的 y 就用**数据值** ✓ */
export interface Dscale {
  y: { v0: number; p0: number; v1: number; p1: number };
}

/** 从 SVG 里读 dscale ✓(没有 ⇒ 这张图没有值映射 ⇒ 标注走几何 ✓) */
export function dscaleOf(svg: string): Dscale | null {
  const m = /<metadata id="dscale">([^<]*)<\/metadata>/.exec(svg);
  if (!m) return null;
  try {
    const j = JSON.parse(m[1]) as Dscale;
    const { v0, p0, v1, p1 } = j.y ?? ({} as Dscale['y']);
    if (![v0, p0, v1, p1].every((v) => Number.isFinite(v))) return null;
    if (v1 === v0) return null;
    return j;
  } catch {
    return null;
  }
}

/**
 * 标注的 y:值 ⇒ 绘图区的百分比 ✓(图有值映射时 ✓)
 *
 * 按图种定锚(用户定的 ✓):**有值映射的图,y 用数据值** —— 数据改了、轴量程变了,
 * 标注还指着同一段数据 ✓;**没有值映射的图**走几何 ✓。
 * x 一律用绘图区的百分比 ✓(横向跟着柱子走 ✓)。
 */
/** 值 → 绘图区的百分比(从顶算 ✓:v0 ↔ 底部 100%、v1 ↔ 顶部 0%) ✓ */
export function yValueToPct(v: number, d: Dscale): number {
  const { v0, v1 } = d.y;
  if (v1 === v0) return 0;
  return 100 - (100 * (v - v0)) / (v1 - v0);
}

/** 绘图区的百分比 → 值 ✓ */
export function yPctToValue(p: number, d: Dscale): number {
  const { v0, v1 } = d.y;
  if (v1 === v0) return v0;
  return v0 + ((100 - p) / 100) * (v1 - v0);
}

/** 值的跨度 → 百分比的跨度 ✓ */
export function yValueSpanToPct(s: number, d: Dscale): number {
  const { v0, v1 } = d.y;
  if (v1 === v0) return 0;
  return (Math.abs(s) * 100) / Math.abs(v1 - v0);
}

/** 百分比的跨度 → 值的跨度 ✓ */
export function yPctSpanToValue(s: number, d: Dscale): number {
  const { v0, v1 } = d.y;
  if (v1 === v0) return 0;
  return (s / 100) * Math.abs(v1 - v0) * Math.sign(v1 - v0 || 1);
}

export function annoValuesToPct(annos: Anno[], d: Dscale | null): Anno[] {
  if (!d) return annos;
  const pct = (v: number): number => yValueToPct(v, d);
  const pctSpan = (s: number): number => yValueSpanToPct(s, d);
  const n = (v: unknown): number => Number(v) || 0;
  return annos.map((a) => {
    switch (a.kind) {
      case 'oval':
        return { ...a, y: pct(a.y), ry: pctSpan(a.ry ?? 0) };
      case 'hl':
        return { ...a, y: pct(a.y), h: pctSpan(a.h ?? 0) };
      case 'arrow':
        // 终点存的是**偏移** ⇒ y 的偏移是**值的跨度** ✓
        return { ...a, y2: pctSpan(a.y2 ?? 0) };
      case 'path': {
        // 第一个点是锚(位置 ✓),其余是偏移 ✓
        const pts = a.pts ?? [];
        if (pts.length < 2) return a;
        const out: [number, number][] = [[pts[0][0], pct(pts[0][1])]];
        for (let i = 1; i < pts.length; i++) out.push([pts[i][0], pctSpan(pts[i][1])]);
        return { ...a, pts: out };
      }
      case 'text':
      case 'note':
        return { ...a, ty: a.ty === undefined ? a.ty : pct(a.ty) };
      default:
        return a;
    }
  });
}

export function annoLayer(
  annos: Anno[],
  frame: { x: number; y: number; w: number; h: number },
  k = 1,
  opts?: { uniform?: boolean; avoid?: Box[] },
): string {
  if (!annos.length) return '';
  const parts: string[] = [];
  // 一把**统一**的尺:√(宽 × 高)—— 与长宽比无关 ✓
  //
  // 位置用画布的宽、高各算各的(位置要跟着数据区走 ✓);
  // **尺寸**用它:画布的长宽比一变(改窗口、改侧栏宽度),宽按宽缩、高按高缩
  // ⇒ 一个圆就变成了椭圆 ✗。统一尺 ⇒ 圆得一直是圆 ✓
  // (站上那层实时画板用同一把尺 ⇒ 编辑器里与导出的图一模一样 ✓)
  // 统一尺:y 用值时**不要**再统一缩放(y 已经是「数据形状」了 ✓)⇒ 传 uniform:false ✓
  // ⇒ 有值映射时:x 尺寸按绘图区宽、y 尺寸按绘图区高 ⇒ 形状跟着**数据的长宽比**走 ✓
  const uu = Math.sqrt(Math.max(1, frame.w * frame.h));
  const mx = opts?.uniform === false ? frame.w : uu;   // x 尺寸的尺
  const my = opts?.uniform === false ? frame.h : uu;   // y 尺寸的尺
  // of():连**序号**一起给 ✓ —— 画出来的每一笔都带 data-i ✓
  // (客户端靠它知道「点中的是第几条」✓ —— 悬停、拖动、双击编辑都靠它 ✓)
  const of = (kind: Anno['kind']): { a: Anno; i: number }[] =>
    annos.map((a, i) => ({ a, i })).filter((x) => x.a.kind === kind);

  // 一、高亮:一块区域(荧光笔那一笔)
  for (const { a, i } of of('hl')) {
    const color = a.color ?? HL_COLOR;
    const x = frame.x + (a.x / 100) * frame.w;
    const y = frame.y + (a.y / 100) * frame.h;
    const w = ((a.w ?? 0) / 100) * mx;
    const h = ((a.h ?? 0) / 100) * my;
    parts.push(
      `<rect data-i="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${r2(10 * k)}" fill="${color}" fill-opacity="0.13" stroke="${color}" stroke-opacity="0.85" stroke-width="${r2(1.5 * k)}"/>`,
    );
    if (a.cls) parts.push(clsTag(a.cls, x, y - 4 * k, color, k, i));
  }

  // 二、圈一个点
  for (const { a, i } of of('oval')) {
    const color = a.color ?? DEFAULT_COLOR;
    const cx = frame.x + (a.x / 100) * frame.w;
    const cy = frame.y + (a.y / 100) * frame.h;
    const rx = ((a.rx ?? 0) / 100) * mx;
    const ry = ((a.ry ?? 0) / 100) * my;
    parts.push(
      `<ellipse data-i="${i}" cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="${color}" fill-opacity="0.08" stroke="${color}" stroke-width="${r2(2.5 * k)}" stroke-opacity="0.95"/>`,
    );
    if (a.cls) parts.push(clsTag(a.cls, cx - rx, cy - ry - 4 * k, color, k, i));
  }

  // 三、手绘的一笔:_path= 折线(笔触)
  for (const { a, i } of of('path')) {
    const color = a.color ?? DEFAULT_COLOR;
    const pts = a.pts ?? [];
    if (pts.length < 2) continue;
    // 第一个点是**锚**(位置照旧 ✓);其余点存的是**统一尺上的偏移** ⇒ 笔迹形状不随长宽比变 ✓
    const [ax0, ay0] = pts[0];
    const d = pts
      .map(([px, py], i) => (i
        ? `L${r2(frame.x + (ax0 / 100) * frame.w + (px / 100) * mx)},${r2(frame.y + (ay0 / 100) * frame.h + (py / 100) * my)}`
        : `M${r2(frame.x + (ax0 / 100) * frame.w)},${r2(frame.y + (ay0 / 100) * frame.h)}`))
      .join(' ');
    parts.push(
      `<path data-i="${i}" d="${d}" fill="none" stroke="${color}" stroke-width="${r2(2.2 * k)}" stroke-opacity="0.95" stroke-linecap="round" stroke-linejoin="round"/>`,
    );
    if (a.cls) {
      const fx = frame.x + (pts[0][0] / 100) * frame.w;
      const fy = frame.y + (pts[0][1] / 100) * frame.h;
      parts.push(clsTag(a.cls, fx + 4 * k, fy - 4 * k, color, k, i));
    }
  }

  // 四、一支箭头:_arrow= 起点、终点(末端一个箭头)
  for (const { a, i } of of('arrow')) {
    const color = a.color ?? ARROW_COLOR;
    const x1 = frame.x + (a.x / 100) * frame.w;
    const y1 = frame.y + (a.y / 100) * frame.h;
    // 终点存的是**统一尺上的偏移**(起点是锚 ✓)⇒ 箭头的角度不随长宽比变 ✓
    const x2 = x1 + ((a.x2 ?? 0) / 100) * mx;
    const y2 = y1 + ((a.y2 ?? 0) / 100) * my;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1e-6) {
      parts.push(`<circle cx="${r2(x2)}" cy="${r2(y2)}" r="${r2(3 * k)}" fill="${color}"/>`);
      continue;
    }
    const ux = dx / len;
    const uy = dy / len;
    const head = Math.min(12 * k, len * 0.7);       // 箭头别比线还长
    const bx = x2 - ux * head;
    const by = y2 - uy * head;
    const half = head * 0.42;                       // 张开的角度
    parts.push(
      `<line data-i="${i}" x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${color}" stroke-width="${r2(2 * k)}" stroke-opacity="0.95" stroke-linecap="round"/>`,
      `<path data-i="${i}" d="M${r2(x2)},${r2(y2)}L${r2(bx - uy * half)},${r2(by + ux * half)}L${r2(bx + uy * half)},${r2(by - ux * half)}" fill="none" stroke="${color}" stroke-width="${r2(2 * k)}" stroke-opacity="0.95" stroke-linecap="round" stroke-linejoin="round"/>`,
    );
    if (a.cls) parts.push(clsTag(a.cls, x1, y1 - 4 * k, color, k, i));
  }

  // 五、一句话:一颗胶囊(底下垫一块半透明的底,压在什么颜色上都读得出)
  //
  // 给了 tx,ty 就是**两个节点**:指示点(a.x,a.y)+ 文字的位置(a.tx,a.ty),
  // 中间拉一条引线 —— 引线拉多远就是多远,指示点也能单独挪。
  // 没给就还是老样子:胶囊落在给定的点上(老链接继续能用 ✓)。
  for (const { a, i } of of('text')) {
    const color = a.color ?? DEFAULT_COLOR;
    const fs = 13 * k;
    const text = a.text ?? '';
    const tw = textWidth(text, fs);
    const padX = 8 * k;
    const padY = 5 * k;
    const bw = tw + padX * 2;
    const bh = fs + padY * 2;
    const ax = frame.x + (a.x / 100) * frame.w;
    const ay = frame.y + (a.y / 100) * frame.h;
    const two = a.tx !== undefined && a.ty !== undefined;
    // 文字的位置:两个节点时是左上角给定的,一个节点时是胶囊中心落在给定点上
    const x = two ? frame.x + (a.tx! / 100) * frame.w : ax - bw / 2;
    const y = two ? frame.y + (a.ty! / 100) * frame.h : ay - bh / 2;
    parts.push(
      `<rect data-i="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(bw)}" height="${r2(bh)}" rx="${r2(bh / 2)}" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-opacity="0.5" stroke-width="${r2(k)}"/>`,
    );
    parts.push(
      `<text data-i="${i}" x="${r2(x + bw / 2)}" y="${r2(y + bh / 2 + fs * 0.35)}" text-anchor="middle" font-size="${r2(fs)}" font-weight="500" fill="${color}">${esc(text)}</text>`,
    );
    if (two) {
      // 引线 + 指示点(跟「评」共用这一份实现 ✓)
      parts.push(...leaderAndDot(ax, ay, x, y, bw, bh, color, k, i));
    }
    if (a.cls) parts.push(clsTag(a.cls, x, y - 4 * k, color, k, i));
  }

  // 六、一条评论:一条引线 + 一个多行的框(框自己挑位置:右边放不下就放左边)
  for (const { a, i } of of('note')) {
    const color = a.color ?? NOTE_COLOR;
    const fs = 13 * k;
    const text = a.text ?? '';
    const lines = wrapText(text, 20).slice(0, 4);
    if (!lines.length) continue;
    const lh = fs * 1.35;
    const padX = 10 * k;
    const padY = 8 * k;
    const bw = Math.max(...lines.map((l) => unitsOf(l) * fs)) + padX * 2;
    const bh = lines.length * lh + padY * 2;
    const ax = frame.x + (a.x / 100) * frame.w;
    const ay = frame.y + (a.y / 100) * frame.h;
    const gap = 16 * k;
    let bx: number;
    let by: number;
    if (a.tx !== undefined && a.ty !== undefined) {
      // 文字框的**左上角**是给定的 ⇒ 引线拉多远就是多远 ✓
      bx = frame.x + (a.tx / 100) * frame.w;
      by = frame.y + (a.ty / 100) * frame.h;
    } else {
      // 缺省:框自己挑位置 —— **躲开图里的字**(标注压住字 = 读者读不到)。
      // 候选位置:引线四周的一圈(右/左/上/下 × 几档远近)⇒ 挑压字最少、离锚点最近的那个。
      const xs: number[] = [ax + gap, ax + gap * 2.5, ax + gap * 4, ax - bw / 2, ax - gap - bw, ax - gap * 2.5 - bw, ax - gap * 4 - bw];
      const ys: number[] = [ay - gap - bh, ay - bh / 2, ay + gap, ay + gap + bh / 2];
      const hits = (x: number, y: number): number => {
        let n = 0;
        for (const b of opts?.avoid ?? []) {
          if (x < b.x + b.w && x + bw > b.x && y < b.y + b.h && y + bh > b.y) n++;
        }
        // 框不能盖住**锚点** —— 锚点就是「指着哪儿」的那个记号,盖住了等于没说
        if (x < ax + 8 && x + bw > ax - 8 && y < ay + 8 && y + bh > ay - 8) n += 3;
        return n;
      };
      let best: [number, number] = [xs[0]!, ys[0]!];
      let bestScore = Infinity;
      let bestDist = Infinity;
      for (const cy0 of ys) {
        for (const cx0 of xs) {
          const x0 = Math.min(Math.max(cx0, frame.x), Math.max(frame.x, frame.x + frame.w - bw));
          const y0 = Math.min(Math.max(cy0, frame.y), Math.max(frame.y, frame.y + frame.h - bh));
          const score = hits(x0, y0);
          const dist = Math.hypot(x0 + bw / 2 - ax, y0 + bh / 2 - ay);
          // 压字少的优先;一样多 ⇒ 离锚点近的优先(引线短 ⇒ 好读)
          if (score < bestScore || (score === bestScore && dist < bestDist)) {
            bestScore = score;
            bestDist = dist;
            best = [x0, y0];
          }
        }
      }
      bx = best[0];
      by = best[1];
    }
    // 夹回画布(太小放不下时宁可压边,也不能跑出去)
    bx = Math.min(Math.max(bx, frame.x), Math.max(frame.x, frame.x + frame.w - bw));
    by = Math.min(Math.max(by, frame.y), Math.max(frame.y, frame.y + frame.h - bh));
    parts.push(
      // 引线 + 指示点(跟「字」共用这一份实现 ✓)
      ...leaderAndDot(ax, ay, bx, by, bw, bh, color, k, i),
      // 垫色:底下垫一块近黑的底 —— 压在什么颜色的图上都读得出(亮底上是深色小牌,暗底上融进背景)
      `<rect data-i="${i}" x="${r2(bx)}" y="${r2(by)}" width="${r2(bw)}" height="${r2(bh)}" rx="${r2(10 * k)}" fill="#0b0c0f" fill-opacity="0.86" stroke="${color}" stroke-opacity="0.6" stroke-width="${r2(k)}"/>`,
    );
    lines.forEach((l, ln) => {
      parts.push(
        `<text data-i="${i}" x="${r2(bx + padX)}" y="${r2(by + padY + lh * ln + fs * 0.82)}" font-size="${r2(fs)}" fill="${color}">${esc(l)}</text>`,
      );
    });
    if (a.cls) parts.push(clsTag(a.cls, bx, by - 4 * k, color, k, i));
  }

  return `<g class="anno" data-anno="1">${parts.join('')}</g>`;
}

/**
 * 图里的**绘图区**(数据区)✓ —— 标注的百分比要按它换算,不是按整个画布 ✓
 *
 * 为什么:画布的左边距是**固定的像素**(轴标签那一条 ✓),画布一变宽,
 * 「画布的百分之多少」跟「数据的百分之多少」就对不上了 ⇒ 锚在画布上的标注
 * 会相对数据漂走(实测:988 宽时 Apple 在 22%,568 宽时 25.9% ⇒ 差 4% ✗)。
 * 锚在绘图区上,画布怎么变,标注都指着同一根柱子 ✓
 *
 * 找法:横跨绘图区的**网格线**(含基线)的左右端 = 绘图区的左右 ✓;
 * 上下用 dscale 的映射(精确 ✓)。找不到就退回整个画布 ✓。
 */
export function plotAreaOf(svg: string): { x: number; y: number; w: number; h: number } | null {
  let left = Infinity;
  let right = -Infinity;
  let top = Infinity;
  let bottom = -Infinity;
  const line = /<line[^>]*x1="(-?[\d.]+)"[^>]*y1="(-?[\d.]+)"[^>]*x2="(-?[\d.]+)"[^>]*y2="(-?[\d.]+)"[^>]*stroke="var\(--d-grid\)"[^>]*\/?>/g;
  for (let m = line.exec(svg); m; m = line.exec(svg)) {
    const x1 = Number(m[1]);
    const x2 = Number(m[3]);
    const y1 = Number(m[2]);
    const y2 = Number(m[4]);
    if (!Number.isFinite(x1) || !Number.isFinite(x2)) continue;
    if (x1 < left) left = x1;
    if (x2 > right) right = x2;
    if (Math.min(y1, y2) < top) top = Math.min(y1, y2);
    if (Math.max(y1, y2) > bottom) bottom = Math.max(y1, y2);
  }
  if (!Number.isFinite(left) || right <= left) return null;
  // 上下:dscale 的映射(精确 ✓ —— 网格线只到刻度,不到绘图区顶 ✓)
  const ds = /<metadata id="dscale">([^<]*)<\/metadata>/.exec(svg);
  if (ds) {
    try {
      const j = JSON.parse(ds[1]) as { y?: { p0?: number; p1?: number } };
      const p0 = Number(j.y?.p0);
      const p1 = Number(j.y?.p1);
      if (Number.isFinite(p0) && Number.isFinite(p1) && p0 > p1) {
        top = p1;
        bottom = p0;
      }
    } catch {
      /* 解析不了就用网格线的范围 ✓ */
    }
  }
  if (!Number.isFinite(top) || !Number.isFinite(bottom) || bottom <= top) {
    top = 0;
    bottom = Number.NaN;
  }
  const h = Number.isFinite(bottom) ? bottom - top : 0;
  return h > 0 ? { x: left, y: top, w: right - left, h } : null;
}

/**
 * 把标注层塞进一张已经画好的 SVG(盖在最后面 = 最上面)。
 * 坐标按**绘图区**换算 —— 画布尺寸变了,百分比的位置不变 ✓。
 */
/**
 * 图里已有的**文字块** —— 标注要躲开它们。
 *
 * 为什么:标注(评论气泡)是自己挑位置的 ⇒ 可能正好落在某个标签上
 * (架构图那个「auth」副标题、导图那个「Agents」)⇒ 读者两样都读不到。
 *
 * 做法:把图里的 `<text>` 扫一遍,按字号与锚点推出每段字的盒子。
 * 组上的 translate 也要算进去(有些渲染器把东西放在平移过的组里)。
 */
export function textBoxesOf(svg: string): Box[] {
  const out: Box[] = [];
  const stack: [number, number][] = [[0, 0]];
  const tagRe = /<g\b([^>]*?)\/>|<g\b([^>]*?)>|<\/g>|<text\b([^>]*?)>([\s\S]*?)<\/text>/g;
  for (let m = tagRe.exec(svg); m; m = tagRe.exec(svg)) {
    if (m[1] !== undefined) continue;                       // 自闭合的 <g/>
    if (m[2] !== undefined) {
      const tr = /translate\((-?[\d.]+)[ ,]+(-?[\d.]+)\)/.exec(m[2]);
      const [ox, oy] = stack[stack.length - 1]!;
      stack.push(tr ? [ox + Number(tr[1]), oy + Number(tr[2])] : [ox, oy]);
      continue;
    }
    if (m[0].startsWith('</g')) { if (stack.length > 1) stack.pop(); continue; }
    const attrs = m[3] ?? '';
    const content = (m[4] ?? '').replace(/<[^>]*>/g, '').trim();
    if (!content) continue;
    const x = Number(/\bx="(-?[\d.]+)"/.exec(attrs)?.[1] ?? NaN);
    const y = Number(/\by="(-?[\d.]+)"/.exec(attrs)?.[1] ?? NaN);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    const fs = Number(/font-size="([\d.]+)"/.exec(attrs)?.[1] ?? 13);
    const anchor = /text-anchor="(\w+)"/.exec(attrs)?.[1] ?? 'start';
    const tw = textWidth(content, fs);
    const [ox, oy] = stack[stack.length - 1]!;
    const x0 = anchor === 'end' ? x - tw : anchor === 'middle' ? x - tw / 2 : x;
    out.push({ x: x0 + ox, y: y + oy - fs * 0.8, w: tw, h: fs * 1.05 });
  }
  return out;
}

export function injectAnnos(svg: string, annos: Anno[] | undefined): string {
  if (!annos?.length) return svg;
  if (svg.includes('data-anno="1"')) return svg;      // 已经注过(别叠两层)
  const tag = /<svg\b[^>]*>/.exec(svg);
  if (!tag) return svg;
  const attrs = tag[0];
  const vb = /viewBox="([^"]+)"/.exec(attrs);
  let x0 = 0;
  let y0 = 0;
  let vw = 0;
  let vh = 0;
  if (vb) {
    const n = vb[1].split(/[\s,]+/).map(Number);
    if (n.length === 4 && n.every((v) => Number.isFinite(v))) {
      [x0, y0, vw, vh] = n;
    }
  }
  if (!vw || !vh) {
    const w = /width="([\d.]+)"/.exec(attrs);
    const h = /height="([\d.]+)"/.exec(attrs);
    vw = w ? Number(w[1]) : 0;
    vh = h ? Number(h[1]) : 0;
  }
  if (!vw || !vh) return svg;
  // 画布的像素尺寸跟 viewBox 不一定一样(化学结构那张:viewBox 119 个单位、
  // 画布 560 像素 —— 图被放大了四倍多)。标注的字号、线宽得按同一个比例折算,
  // 否则标注会跟着图一起被放大(字比分子还大)。
  const px = /width="([\d.]+)"/.exec(attrs);
  const scale = px && vw > 0 ? Number(px[1]) / vw : 1;
  const k = scale > 0 ? 1 / scale : 1;
  // 百分比按 viewBox 换算(viewBox 原点不一定在 0,0)
  // 锚在**绘图区**(数据区 ✓)—— 不是整个画布 ✓(画布的固定边距会让它相对数据漂 ✗)
  const plot = plotAreaOf(svg);
  // 图有值映射 ⇒ 标注的 y 是**数据值** ⇒ 先换算成绘图区的百分比 ✓
  const d = dscaleOf(svg);
  const layer = annoLayer(
    d ? annoValuesToPct(annos, d) : annos,
    plot ?? { x: x0, y: y0, w: vw, h: vh },
    k,
    { uniform: !d, avoid: textBoxesOf(svg) },
  );
  const at = svg.lastIndexOf('</svg>');
  if (at < 0) return svg;
  return svg.slice(0, at) + layer + svg.slice(at);
}
