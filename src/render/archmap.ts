// /draw/archmap(x-cmd-hub/draw#17/#20):网格拓扑图 — 自研网格引擎保底版。
// 分工:人或 AI 写①分层②排序(粗格 r0c1 或像素逃生舱,明文进 URL,读者零算术读拓扑),
// 引擎做③打包(auto 轨道:列宽=成员自然宽最大值,跨格补差均摊)④路由(L/Z 正交 +
// 端口面扩散 + 穿盒外推绕行)。输出静态 SVG,<metadata> 全量回程。
// 参数语法(n/e/b 字段分隔 ";",查询串原字符合法,label 可含逗号):
//   n=<id>;<type>;<label>[;<sublabel>][;<pos>]
//   e=<from>;<to>[;<label>[;<variant>]]        variant: main(强调)|dash(虚线)|缺省常规
//   b=<label>;<id> <id> ...                    边界包裹(ids 空格分隔)
// pos: r<row>c<col>[w<span>][h<span>](跨度≤3)| p<x>,<y>[,<w>x<h>](像素逃生舱)
// 类型枚举 → 语义色:fe/be/db/cloud/sec/bus/svc 映射系列色板,ext 中性虚线框。
// 渲染管线:路由先算 → 边界标签四角择优(远离走线) → 边标签多候选避让(节点盒∪边界标签区)。
import { ApiError } from '../specs/index.js';
import { resolveVersion, type VersionInfo } from '../version.js';
import { resolveSkin, type Skin } from '../styles/index.js';
import { card } from '../theme.js';
import { TAG_RESERVE, esc, r2, roundedPath, sVar, segRectIntersect, svgDoc, textW } from './svg.js';
import { routeEdges, type RoutingCtx, type RoutingEngine } from './route.js';
import { clampInt, schemeParam, type DrawResult } from './query.js';
import {
  GRID_POS_RE, ICON_FIELD_RE, ID_RE, PX_POS_RE, TYPE_COLOR, TYPES,
  applyArchmapPatch, bad, parseArchmapSpec, parseBoundaryString, parseEdgeString, parseNodeString,
  splitFields,
  type ArchBoundary, type ArchEdge, type ArchNode, type ArchSpec, type Box, type EdgeVariant, type NodeType,
} from './archmap-spec.js';
import { defaultResolver, type Scene, type SceneResolver } from './scene.js';
import {
  REDUCED_MOTION_CSS, arrivalRing, captionLayer, emphasisAnimation, opacityAnimation, polyLength, pulseLayer,
} from './smil.js';
import { animMode, hasFlow, hasStart, parseAnimMode, withAnim, withoutFlowMarks } from './anim.js';

// 契约(类型/常量/JSON 解析/覆盖)在 archmap-spec.ts;这里再导出一次,
// 让别处(seq/uc/kinds/arch3d/…)原来的 import 不用改。
export {
  GRID_POS_RE, ICON_FIELD_RE, ID_RE, PX_POS_RE, TYPE_COLOR, TYPES, splitFields,
  type ArchBoundary, type ArchEdge, type ArchNode, type ArchSpec, type Box, type EdgeVariant, type NodeType,
} from './archmap-spec.js';

const GAP_X = 30;
const GAP_Y = 34;
const PAD = 26;
const MIN_CELL_W = 96;
const MIN_CELL_H = 40;

/** 字幕带高度(图下方那一行解说) */
const CAP_H = 34;

/** 标题按像素宽度截断(撞上角标就少几个字,加省略号)。 */
function fitTitle(title: string, maxW: number, fs: number): string {
  if (maxW <= 0) return '';
  if (textW(title, fs) <= maxW) return title;
  let out = title;
  while (out.length > 1 && textW(`${out}…`, fs) > maxW) out = out.slice(0, -1);
  return `${out}…`;
}

/** 没有场景时的空场景(给不需要动画的路径用) */
const EMPTY_SCENE: Scene = { steps: [], stepDur: 1, duration: 1, windows: [] };

/**
 * 架构图的「出现时刻」口径:
 *   节点 —— reveal 里直接点名;
 *   边   —— 没点名就跟着它的两个端点走(两端都在了,线才画得出来);
 *   边界框 —— 跟着它**最后一个**成员走(框早于成员出现是空的,晚于成员出现是悬空的);
 *   成员里有一个永远不出现 ⇒ 框也不出现。
 */
function archmapResolver(scene: Scene, boundaries: ArchBoundary[]): SceneResolver {
  const d = defaultResolver(scene);
  return {
    revealStep(id: string): number {
      const base = d.revealStep(id);
      if (base !== -2) return base;
      if (id.includes('->')) {
        const [from, to] = id.split('->');
        const sf = d.revealStep(from);
        const st = d.revealStep(to);
        if (sf === -2 || st === -2) return -2;
        return Math.max(sf, st);
      }
      const bd = boundaries.find((b) => b.label === id);
      if (!bd) return -2;
      let last = -1;
      for (const m of bd.ids) {
        const s = d.revealStep(m);
        if (s === -2) return -2;
        if (s > last) last = s;
      }
      return last;
    },
    focusAt(i: number): string[] {
      return scene.steps[i].focus ?? [];
    },
  };
}

/**
 * 场景里点名的 id 必须真的存在 —— 写错就 400。
 * (静默忽略 = 图少了一块,读者看不出来是哪儿错了)
 */
function validateScene(scene: Scene, nodes: ArchNode[], edges: ArchEdge[], boundaries: ArchBoundary[]): void {
  const nodeIds = new Set(nodes.map((n) => n.id));
  const edgeIds = new Set(edges.map(edgeId));
  const bdIds = new Set(boundaries.map((b) => b.label));
  const known = (id: string): boolean => nodeIds.has(id) || edgeIds.has(id) || bdIds.has(id);
  scene.steps.forEach((s, i) => {
    for (const id of s.reveal ?? []) {
      if (!known(id)) {
        bad(`story.steps[${i}].reveal references unknown element "${id}" (nodes: ${[...nodeIds].join(', ')}; edges: ${[...edgeIds].join(', ') || 'none'})`);
      }
    }
    for (const id of s.focus ?? []) {
      if (!known(id)) {
        bad(`story.steps[${i}].focus references unknown element "${id}"`);
      }
    }
    for (const p of s.pulse ?? []) {
      if (!edgeIds.has(p.edge)) {
        bad(`story.steps[${i}].pulse references unknown edge "${p.edge}" (edges: ${[...edgeIds].join(', ') || 'none'})`);
      }
    }
  });
}

/** 边的元素 id:`from->to`(场景里点名边就用这个写法)。 */
export function edgeId(e: { from: string; to: string }): string {
  return `${e.from}->${e.to}`;
}

export function parseNodes(raw: string[]): ArchNode[] {
  return raw.map((v, i) => parseNodeString(v, `"n=${v}" (#${i + 1})`));
}

export function parseEdges(raw: string[], ids: Set<string>): ArchEdge[] {
  return raw.map((v, i) => parseEdgeString(v, `"e=${v}" (#${i + 1})`, ids));
}

export function parseBoundaries(raw: string[], ids: Set<string>): ArchBoundary[] {
  return raw.map((v, i) => parseBoundaryString(v, `"b=${v}" (#${i + 1})`, ids));
}

// 自然尺寸:label 13px 加左右内边距;副标 11px;盒高 40(带副标 56)
export function naturalSize(n: ArchNode, scale = 1): { w: number; h: number } {
  const w = Math.max(MIN_CELL_W * scale, textW(n.label, 13 * scale) + 34 * scale, n.sub ? textW(n.sub, 11 * scale) + 34 * scale : 0);
  const h = (n.sub ? 56 : 40) * scale;
  return { w: Math.min(w, 360), h };
}

export interface Placed extends ArchNode { box: Box; color: number } // color: -1 = 中性(ext)

// auto 轨道打包:单格成员先定轨道宽高,跨格节点不足则补差均摊到跨越轨道。
// 返回 placed(含最终盒)与轨道联合画布尺寸;纯像素图无轨道,W/H 由调用侧从盒推。
export interface GridOpts {
  /** 轨道间距(默认 GAP_X / GAP_Y) */
  gapX?: number;
  gapY?: number;
  /** 画布留白(默认 PAD) */
  pad?: number;
  /** 节点尺寸的量尺(默认 naturalSize) */
  sizeOf?: (n: ArchNode) => { w: number; h: number };
  /** 某一列之后的额外间距(下标=列号):给太宽的边标签腾地方;没给的列用 gapX */
  gapAfter?: number[];
  /** 连线:没写位置的节点会尽量落在邻居旁边(用得上就用) */
  edges?: ArchEdge[];
}

export function packGrid(nodes: ArchNode[], gridCols: number, opts: GridOpts = {}): { placed: Placed[]; W: number; H: number } {
  const gapX = opts.gapX ?? GAP_X;
  const gapY = opts.gapY ?? GAP_Y;
  const pad = opts.pad ?? PAD;
  const sizeOf = opts.sizeOf ?? ((n: ArchNode) => naturalSize(n));
  // 格子占用(显式先标,冲突即报);无 pos 节点自动落入首个空格(行优先,确定性,回程记录落位)
  const cell = new Map<string, string>();
  const mark = (n: ArchNode & { grid: NonNullable<ArchNode['grid']> }): void => {
    for (let r = n.grid.row; r < n.grid.row + n.grid.h; r++)
      for (let c = n.grid.col; c < n.grid.col + n.grid.w; c++) {
        const k = `${r},${c}`;
        const prev = cell.get(k);
        if (prev) bad(`nodes "${prev}" and "${n.id}" share grid cell r${r}c${c}`);
        cell.set(k, n.id);
      }
  };
  for (const n of nodes) if (n.grid) mark(n as ArchNode & { grid: NonNullable<ArchNode['grid']> });
  // 没写位置的节点:落在邻居旁边(离邻居最近的空格);没邻居就按给的顺序排。
  // grid= 给了列数 → 每行几格就按几格换行(文档里「强制分成 N 列」是这个意思)。
  const wrap = gridCols > 0 ? gridCols : 12;
  const cellOf = new Map<string, { row: number; col: number }>();
  for (const n of nodes) if (n.grid) cellOf.set(n.id, { row: n.grid.row, col: n.grid.col });
  const freeCell = (want: { row: number; col: number } | null): { row: number; col: number } => {
    let best: { row: number; col: number } | null = null;
    let bestD = Infinity;
    for (let r = 0; r < 64; r++) {
      for (let c = 0; c < wrap; c++) {
        if (cell.has(`${r},${c}`)) continue;
        // 目标格子附近的最优;没有目标就取最靠前的空格(行优先)
        const d = want ? Math.abs(r - want.row) + Math.abs(c - want.col) : 0;
        const key = d * 100000 + r * 100 + c;
        if (key < bestD) {
          bestD = key;
          best = { row: r, col: c };
        }
      }
    }
    return best ?? { row: 0, col: 0 };
  };
  for (const n of nodes) {
    if (n.grid || n.px) continue;
    // 邻居(已经定下位置的)格子的中位数 —— 没写位置的节点往那儿靠
    const nb = (opts.edges ?? [])
      .filter((e) => e.from === n.id || e.to === n.id)
      .map((e) => cellOf.get(e.from === n.id ? e.to : e.from))
      .filter((g): g is { row: number; col: number } => !!g);
    const want = nb.length
      ? {
          row: Math.round(nb.reduce((a, g) => a + g.row, 0) / nb.length),
          col: Math.round(nb.reduce((a, g) => a + g.col, 0) / nb.length),
        }
      : null;
    const g = freeCell(want);
    n.grid = { row: g.row, col: g.col, w: 1, h: 1 };
    cell.set(`${g.row},${g.col}`, n.id);
    cellOf.set(n.id, g);
  }
  const gridNodes = nodes.filter(n => n.grid) as (ArchNode & { grid: NonNullable<ArchNode['grid']> })[];
  const rows = Math.max(0, ...gridNodes.map(n => n.grid.row + n.grid.h));
  const cols = Math.max(gridCols, ...gridNodes.map(n => n.grid.col + n.grid.w));
  let trackX: number[] = [];
  let trackY: number[] = [];
  let colW: number[] = [];
  let rowH: number[] = [];
  if (cols > 0 && rows > 0) {
    colW = new Array<number>(cols).fill(sizeOf({ id: '', type: 'be', label: '' }).w);
    rowH = new Array<number>(rows).fill(sizeOf({ id: '', type: 'be', label: '' }).h);
    const spans: typeof gridNodes = [];
    for (const n of gridNodes) {
      const sz = sizeOf(n);
      if (n.grid.w === 1) colW[n.grid.col] = Math.max(colW[n.grid.col], sz.w);
      if (n.grid.h === 1) rowH[n.grid.row] = Math.max(rowH[n.grid.row], sz.h);
      if (n.grid.w > 1 || n.grid.h > 1) spans.push(n);
    }
    for (const n of spans) {
      const sz = sizeOf(n);
      const { col, row, w, h } = n.grid;
      const needW = sz.w - (colW.slice(col, col + w).reduce((a, b) => a + b, 0) + gapX * (w - 1));
      if (needW > 0) for (let c = col; c < col + w; c++) colW[c] += needW / w;
      const needH = sz.h - (rowH.slice(row, row + h).reduce((a, b) => a + b, 0) + gapY * (h - 1));
      if (needH > 0) for (let r = row; r < row + h; r++) rowH[r] += needH / h;
    }
    trackX = new Array<number>(cols);
    trackY = new Array<number>(rows);
    let x = pad;
    for (let c = 0; c < cols; c++) { trackX[c] = x; x += colW[c] + (opts.gapAfter?.[c] ?? gapX); }
    let y = pad;
    for (let r = 0; r < rows; r++) { trackY[r] = y; y += rowH[r] + gapY; }
  }
  const W = cols > 0 && rows > 0 ? trackX[cols - 1] + colW[cols - 1] + pad : 0;
  const H = cols > 0 && rows > 0 ? trackY[rows - 1] + rowH[rows - 1] + pad : 0;
  const placed: Placed[] = nodes.map(n => {
    if (n.grid) {
      const { row, col, w, h } = n.grid;
      const box = {
        x: trackX[col], y: trackY[row],
        w: trackX[col + w - 1] + colW[col + w - 1] - trackX[col],
        h: trackY[row + h - 1] + rowH[row + h - 1] - trackY[row],
      };
      return { ...n, box, color: TYPE_COLOR[n.type] ?? -1 };
    }
    const sz = sizeOf(n);
    return { ...n, box: { x: n.px!.x, y: n.px!.y, w: n.px!.w ?? sz.w, h: n.px!.h ?? sz.h }, color: TYPE_COLOR[n.type] ?? -1 };
  });
  return { placed, W, H };
}

export type Side = 'left' | 'right' | 'top' | 'bottom';
const boxCx = (b: Box) => b.x + b.w / 2;
const boxCy = (b: Box) => b.y + b.h / 2;

// 端口:同面多边均匀扩散(第 i/n 条落在面长 (i+1)/(n+1) 处)
export function port(b: Box, side: Side, i: number, n: number): [number, number] {
  const len = side === 'left' || side === 'right' ? b.h : b.w;
  const off = ((i + 1) / (n + 1) - 0.5) * len;
  switch (side) {
    case 'left': return [b.x, boxCy(b) + off];
    case 'right': return [b.x + b.w, boxCy(b) + off];
    case 'top': return [boxCx(b) + off, b.y];
    case 'bottom': return [boxCx(b) + off, b.y + b.h];
  }
}

export function step(p: [number, number], side: Side, d: number): [number, number] {
  switch (side) {
    case 'left': return [p[0] - d, p[1]];
    case 'right': return [p[0] + d, p[1]];
    case 'top': return [p[0], p[1] - d];
    case 'bottom': return [p[0], p[1] + d];
  }
}

// 中线穿盒外推:撞到的盒子往来源方向同侧让出 16px(单次外推,网格布局下足够)
function nudgeMid(kind: 'v' | 'h', mid: number, p1: [number, number], p3: [number, number], a: Box, b: Box, others: Box[]): number {
  for (const o of others) {
    if (o === a || o === b) continue;
    if (kind === 'v') {
      const hit = mid >= o.x - 1 && mid <= o.x + o.w + 1
        && Math.min(p1[1], p3[1]) <= o.y + o.h && Math.max(p1[1], p3[1]) >= o.y;
      if (hit) mid = boxCx(a) < boxCx(o) ? o.x - 16 : o.x + o.w + 16;
    } else {
      const hit = mid >= o.y - 1 && mid <= o.y + o.h + 1
        && Math.min(p1[0], p3[0]) <= o.x + o.w && Math.max(p1[0], p3[0]) >= o.x;
      if (hit) mid = boxCy(a) < boxCy(o) ? o.y - 16 : o.y + o.h + 16;
    }
  }
  return mid;
}

// 折线按弧长取点(边标签锚点);t 为弧长比例
function polyAt(pts: [number, number][], t: number): { p: [number, number]; horiz: boolean } {
  const lens: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]);
    lens.push(l); total += l;
  }
  let acc = 0;
  for (let i = 0; i < lens.length; i++) {
    if (acc + lens[i] >= total * t && lens[i] > 0) {
      const f = (total * t - acc) / lens[i];
      const [x1, y1] = pts[i]; const [x2, y2] = pts[i + 1];
      return { p: [x1 + (x2 - x1) * f, y1 + (y2 - y1) * f], horiz: y1 === y2 };
    }
    acc += lens[i];
  }
  return { p: pts[pts.length - 1], horiz: true };
}

const rectsOverlap = (a: Box, b: Box): boolean =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

export interface Routed {
  e: ArchEdge;
  pts: [number, number][];
  stroke: string;
  width: number;
  dash: string;
  marker: string;
}

// 出/入面由中心差主轴决定(网格布局下单调,天然不回折);同面多边按出现序扩散

// 直角肘形路由(mermaid 语法糖):直线优先——同层对齐即纯直线;有落差在
// 中点垂直折一次(水平→垂直→水平);反向边从下方 U 形直角绕回。
// 线只为节点与方向折,永不因文字折(标签就近放置,不影响线形)。
function straightRoutes(placed: Placed[], edges: ArchEdge[], dir: 'TB' | 'LR'): Routed[] {
  const byId = new Map(placed.map(p => [p.id, p]));
  const lr = dir === 'LR';
  return edges.map(e => {
    const a = byId.get(e.from)!.box;
    const b = byId.get(e.to)!.box;
    let pts: [number, number][];
    const back = lr ? boxCx(b) < boxCx(a) : boxCy(b) < boxCy(a);
    if (back) {
      // 反向边:出底/右缘,外圈 U 形直角绕回
      if (lr) {
        const loopY = Math.max(a.y + a.h, b.y + b.h) + 36;
        pts = [[boxCx(a), a.y + a.h], [boxCx(a), loopY], [boxCx(b), loopY], [boxCx(b), b.y + b.h]];
      } else {
        const loopX = Math.max(a.x + a.w, b.x + b.w) + 36;
        pts = [[a.x + a.w, boxCy(a)], [loopX, boxCy(a)], [loopX, boxCy(b)], [b.x + b.w, boxCy(b)]];
      }
    } else if (lr) {
      const x0 = a.x + a.w, y0 = boxCy(a), x1 = b.x, y1 = boxCy(b);
      pts = Math.abs(y0 - y1) <= 14
        ? [[x0, y0], [x1, y1]]
        : [[x0, y0], [Math.round((x0 + x1) / 2), y0], [Math.round((x0 + x1) / 2), y1], [x1, y1]];
    } else {
      const x0 = boxCx(a), y0 = a.y + a.h, x1 = boxCx(b), y1 = b.y;
      pts = Math.abs(x0 - x1) <= 14
        ? [[x0, y0], [x1, y1]]
        : [[x0, y0], [x0, Math.round((y0 + y1) / 2)], [x1, Math.round((y0 + y1) / 2)], [x1, y1]];
    }
    return {
      e,
      pts,
      stroke: 'var(--d-muted)',
      width: 1.8,
      dash: e.variant === 'dash' ? ' stroke-dasharray="5 4"' : '',
      marker: 'am-p',
    };
  });
}

/**
 * 走线:几何交给布线内核(见 render/route.ts),这里只管样式。
 *
 * 内核那套规矩:不同源的边不共用一段、不首尾相接;端口进出一组排、间距 ≥ 9px。
 * (旧写法进出端口分开数 → 落同一个点;竖通道只避让盒子、不看别的线 →
 *  两条边选了同一个通道,接成一根线。见 x-cmd-hub/draw#92。)
 */
export function computeRoutes(
  placed: Placed[], edges: ArchEdge[], bounds: Box[] = [],
  routing?: RoutingEngine, dir: 'LR' | 'TB' = 'TB',
): Routed[] {
  const byId = new Map(placed.map(p => [p.id, p]));
  const ctx: RoutingCtx = {
    nodes: placed,
    boxes: new Map(placed.map(p => [p.id, p.box])),
    edges,
    bounds,
    dir,
    portBox: (id) => byId.get(id)!.box,
  };
  const paths = (routing ?? routeEdges)(ctx);
  return edges.map((e, i) => {
    const style = e.variant === 'main'
      ? { stroke: 'var(--d-ink)', width: 1.8, marker: 'am-m', dash: '' }
      : e.variant === 'dash'
        ? { stroke: 'var(--d-faint)', width: 1.4, marker: 'am-d', dash: ' stroke-dasharray="5 4"' }
        : { stroke: 'var(--d-muted)', width: 1.4, marker: 'am-p', dash: '' };
    return { e, pts: paths[i] ?? [], ...style };
  });
}

function drawRoutes(
  routed: Routed[], interactive = false, style: ArchStyle = 'base', byId?: Map<string, Placed>,
  scene?: Scene, resolver?: SceneResolver,
): string {
  let flowIdx = 0; // flow 那束光的错开起跑(别所有边一齐动)
  return routed.map(rt => {
    const d = roundedPath(rt.pts, 10);
    const ia = interactive ? ` data-from="${esc(rt.e.from)}" data-to="${esc(rt.e.to)}"` : '';
    let stroke = rt.stroke;
    let width = rt.width;
    if (style === 'soft') {
      const src = byId?.get(rt.e.from);
      stroke = src && src.color >= 0 ? sVar(src.color) : rt.stroke;
      width = Math.max(rt.width, 1.6);
    } else if (style === 'mono') {
      stroke = 'var(--d-muted)';
    }
    // 边:**一直都在**,只是「还没轮到」的那些暗着(用户判词:暗的,不要隐藏)。
    // ⇒ 不用 dashoffset 把它藏起来(那样静态渲染/PNG 里这条边就没了 ✗)。
    let anim = '';
    let marks = '';
    let flow = '';
    const len = polyLength(rt.pts);
    if (scene && resolver) {
      const id = edgeId(rt.e);
      anim = opacityAnimation(scene, id, resolver);
      marks = ' data-anim="1"';
    }
    // flow 通道:**一粒**小点沿着边慢慢走(数据一直在流)——
    // 各条边错开起跑,不一齐动;暗一点、小一点 ⇒ 是活感,不是干扰。
    // 手法照 Storyink 的「pulse」(点沿着路线飞 + 到站有个环)。
    if (hasFlow(animMode()) && len > 12) {
      const at = `-${r2((flowIdx % 6) * 1.15)}s`;
      flow =
        `<circle r="2.6" fill="var(--d-ink)" opacity="0">` +
        `<animate attributeName="opacity" values="0;0.55;0.55;0" keyTimes="0;0.1;0.72;1" dur="7s" begin="${at}" repeatCount="indefinite"/>` +
        `<animateMotion dur="7s" begin="${at}" repeatCount="indefinite" calcMode="linear" path="${d}"/>` +
        `</circle>`;
    }
    flowIdx++;
    return flow + `<path d="${d}"${ia}${marks} fill="none" stroke="${stroke}" stroke-width="${width}"${rt.dash} marker-end="url(#${rt.marker})">${anim}</path>`;
  }).join('');
}

// 边标签多候选避让:弧长 7 档 × 线两侧(横线上/下,竖线右/左),首个不撞胜出
function drawEdgeLabels(
  routed: Routed[], avoid: Box[], interactive = false,
  scene?: Scene, resolver?: SceneResolver, nodeBoxes: Box[] = [],
): string {
  const out: string[] = [];
  for (const rt of routed) {
    const text = rt.e.label;
    if (!text) continue;
    const ia = interactive ? ` data-edge-label="${esc(rt.e.from)} ${esc(rt.e.to)}"` : '';
    const w = textW(text, 11) + 10;
    const rectOf = (p: [number, number], horiz: boolean, mirror: boolean): Box =>
      horiz
        ? { x: p[0] - w / 2, y: mirror ? p[1] + 2 : p[1] - 17, w, h: 16 }
        : { x: mirror ? p[0] - w - 4 : p[0] + 4, y: p[1] - 8, w, h: 16 };
    // 候选位:沿线 7 个点 × 线两侧;先挑一个不撞的(节点、别的标签、标题),
    // 都撞 ⇒ 挑重叠最少的那个(退一步,别叠在一起)。
    type Spot = { p: [number, number]; horiz: boolean; mirror: boolean };
    // 重叠按**面积**算(按个数算:压一个框与压三个框都算 1 分 ⇒ 挑不出更干净的那个)
    const overlapOf = (c: Spot): number => {
      const b = rectOf(c.p, c.horiz, c.mirror);
      return avoid.reduce((sum, r) => {
        const w = Math.min(b.x + b.w, r.x + r.w) - Math.max(b.x, r.x);
        const h = Math.min(b.y + b.h, r.y + r.h) - Math.max(b.y, r.y);
        return sum + (w > 0 && h > 0 ? w * h : 0);
      }, 0);
    };
    const spots: Spot[] = [];
    for (const t of [0.5, 0.38, 0.62, 0.3, 0.7, 0.2, 0.8]) {
      const at = polyAt(rt.pts, t);
      spots.push({ ...at, mirror: false }, { ...at, mirror: true });
    }
    let place = spots.find((c) => overlapOf(c) === 0);
    if (!place) {
      // 线太短、标签太宽 ⇒ 放到那排框的上方/下方(压着节点比压着空白更糟)
      const at = polyAt(rt.pts, 0.5);
      // 抬到哪里:只看**节点盒**(标题那种整行的东西不算 —— 把它算进来,
      // 标签会被抬到标题上面去,更糟)
      const hit = nodeBoxes.filter((r) => rectsOverlap(rectOf(at.p, at.horiz, false), r));
      if (hit.length && at.horiz) {
        const top = Math.min(...hit.map((r) => r.y));
        const bottom = Math.max(...hit.map((r) => r.y + r.h));
        const lifts: Spot[] = [top - 2, bottom + 14]
          .sort((a, b) => Math.abs(a - at.p[1]) - Math.abs(b - at.p[1]))
          .map((y) => ({ ...at, p: [at.p[0], y] as [number, number], mirror: false }));
        place = lifts.find((c) => overlapOf(c) === 0)
          ?? lifts.slice().sort((a, b) => overlapOf(a) - overlapOf(b))[0];
      } else {
        place = spots.slice().sort((a, b) => overlapOf(a) - overlapOf(b))[0];
      }
    }
    const attrs = place.horiz
      ? `x="${r2(place.p[0])}" y="${r2(place.p[1] + (place.mirror ? 14 : -6))}" text-anchor="middle"`
      : `x="${r2(place.p[0] + (place.mirror ? -6 : 6))}" y="${r2(place.p[1] + 3.5)}" text-anchor="${place.mirror ? 'end' : 'start'}"`;
    // 底衬:标签比两个节点之间的空档还宽时会压到节点上,给个画布色的胶囊,
    // 线从底下过、字浮在上面 —— 和 v2 的边标签一个样。
    const tx = place.horiz ? place.p[0] : place.p[0] + (place.mirror ? -6 : 6);
    const ty = place.horiz ? place.p[1] + (place.mirror ? 14 : -6) : place.p[1] + 3.5;
    const chipX = place.horiz ? tx - w / 2 : place.mirror ? tx - w : tx;
    const chipY = place.horiz ? ty - 12 : ty - 11;
    // 标签跟着边一起出场(线是暗的,标签飘在空处会看不懂是哪条线)
    const anim = scene && resolver ? opacityAnimation(scene, edgeId(rt.e), resolver) : '';
    // **放好的标签也算「要避开的地方」** —— 否则两个标签会叠在一起
    // (之前只避开节点,标签之间互相不看 ⇒ 「验证通过」压在「带令牌」上 ✗)
    const chipX2 = place.horiz ? tx - w / 2 : place.mirror ? tx - w : tx;
    const chipY2 = place.horiz ? ty - 12 : ty - 11;
    avoid.push({ x: chipX2 - 2, y: chipY2 - 2, w: w + 4, h: 19 });
    out.push(
      `<g${scene ? ' data-anim="1"' : ''}>` +
      `<rect x="${r2(chipX)}" y="${r2(chipY)}" width="${r2(w)}" height="15" rx="4" fill="var(--d-card)" stroke="var(--d-border)" stroke-width="1"/>` +
      `<text${ia} ${attrs} font-size="13" fill="var(--d-text)">${esc(text)}</text>` +
      anim +
      `</g>`,
    );
  }
  return out.join('');
}

// 风格变体(?t=):base=卡片+角色色条(默认);mono=文档线框(墨色直角,无色);
// soft=柔和填色(圆角胶囊,按节点角色淡填充+同色描边,连线随源节点着色)
export type ArchStyle = 'base' | 'mono' | 'soft';
export const ARCH_STYLES: ArchStyle[] = ['base', 'mono', 'soft'];

// 形状帧:rect(默认)/diamond(判定)/cylinder(存储)/round(胶囊)。
// soft 用同色淡填充;mono 墨线;base 用中性卡+角色色条(菱形/圆柱不吃色条)
function nodeFrame(b: Box, shape: NonNullable<ArchNode['shape']>, style: ArchStyle, color: number, dash: string, tint: string | null): string {
  const stroke = tint ?? (style === 'mono' ? 'var(--d-ink)' : 'var(--d-border)');
  const fill = tint ? `${tint}" fill-opacity="0.13` : 'var(--d-card)';
  const sw = style === 'mono' || tint ? 1.2 : 1;
  if (shape === 'diamond') {
    const pts = `${r2(boxCx(b))},${r2(b.y + 3)} ${r2(b.x + b.w - 3)},${r2(boxCy(b))} ${r2(boxCx(b))},${r2(b.y + b.h - 3)} ${r2(b.x + 3)},${r2(boxCy(b))}`;
    return `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash}/>`;
  }
  if (shape === 'cylinder') {
    const ry = 7;
    return `<path d="M${r2(b.x)} ${r2(b.y + ry)}A${r2(b.w / 2)} ${ry} 0 0 1 ${r2(b.x + b.w)} ${r2(b.y + ry)}V${r2(b.y + b.h - ry)}A${r2(b.w / 2)} ${ry} 0 0 1 ${r2(b.x)} ${r2(b.y + b.h - ry)}Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash}/>` +
      `<ellipse cx="${r2(boxCx(b))}" cy="${r2(b.y + ry)}" rx="${r2(b.w / 2)}" ry="${ry}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
  }
  const rx = shape === 'round' ? r2(b.h / 2) : style === 'mono' ? 2 : style === 'soft' ? 14 : 8;
  return `<rect x="${r2(b.x)}" y="${r2(b.y)}" width="${r2(b.w)}" height="${r2(b.h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash}/>`;
}

function drawNode(
  n: Placed, interactive = false, degree = 0, style: ArchStyle = 'base',
  scene?: Scene, resolver?: SceneResolver,
): string {
  const { box: b, color } = n;
  const dash = n.type === 'ext' ? ' stroke-dasharray="5 3"' : '';
  const tint = style === 'soft' && color >= 0 ? sVar(color) : null;
  const frame = nodeFrame(b, n.shape ?? 'rect', style, color, dash, tint);
  const accent = style === 'base' && color >= 0 && n.type !== 'ext' && !(n.shape === 'diamond' || n.shape === 'cylinder')
    ? `<rect x="${r2(b.x)}" y="${r2(b.y)}" width="3.5" height="${r2(b.h)}" rx="1.5" fill="${sVar(color)}"/>`
    : '';
  const labelY = n.sub ? boxCy(b) - 3 : boxCy(b) + 4.5;
  const sub = n.sub
    ? `<text x="${r2(boxCx(b))}" y="${r2(boxCy(b) + 15)}" text-anchor="middle" font-size="13" fill="var(--d-muted)">${esc(n.sub)}</text>`
    : '';
  // interactive(explore 落地页):data-tip 悬停说明 + data-node 供点击高亮连通关系
  const ia = interactive
    ? ` data-node="${esc(n.id)}" data-tip="${esc(`${n.label} · ${n.type}${n.sub ? ` · ${n.sub}` : ''}${degree ? ` · ${degree} link${degree > 1 ? 's' : ''}` : ''}`)}" tabindex="0"`
    : '';
  // 动画(有场景时):透明度 + 「这一处刚被点到」的一圈光晕。
  // ⚠ 不再藏、不再淡到看不见 —— **图从头到尾都在**(见 scene.ts 的教训);
  //   故事靠这圈光与脉冲讲,不是靠"它冒出来"。
  // ⚠ 一个元素上只能挂一个同名动画(后一个赢)—— 强调的那条**只**给光晕,
  //   挂到组上会把节点的透明度动画顶掉(节点就整个不见了 ✗ 踩过)
  const anim = scene && resolver ? opacityAnimation(scene, n.id, resolver) : '';
  // 降级 CSS 靠这两个标记挑人(减少动态效果时按终态显示)
  const marks = scene ? ' data-anim="1"' : '';
  // 光晕:围着节点的一圈线,闪一下收掉
  const ring = scene && resolver
    ? `<rect x="${r2(b.x - 5)}" y="${r2(b.y - 5)}" width="${r2(b.w + 10)}" height="${r2(b.h + 10)}" rx="12" fill="none" stroke="var(--d-ink)" stroke-width="1.6" opacity="0">${emphasisAnimation(scene, n.id, resolver)}</rect>`
    : '';
  return (
    `<g${ia}${marks}>` +
    ring +
    frame +
    accent +
    `<text x="${r2(boxCx(b))}" y="${r2(labelY)}" text-anchor="middle" font-size="13" font-weight="500" fill="var(--d-ink)">${esc(n.label)}</text>` +
    sub +
    anim +
    `</g>`
  );
}

export function boundaryBox(byId: Map<string, Placed>, bd: ArchBoundary): Box {
  const boxes = bd.ids.map(id => byId.get(id)!.box);
  const x = Math.min(...boxes.map(o => o.x)) - 14;
  const y = Math.min(...boxes.map(o => o.y)) - 14;
  return {
    x, y,
    w: Math.max(...boxes.map(o => o.x + o.w)) + 14 - x,
    h: Math.max(...boxes.map(o => o.y + o.h)) + 14 - y,
  };
}

interface Corner { x: number; y: number; anchor: 'start' | 'end' }

// 边界标签四角择优:远离边走线(权重高)与节点盒;平手偏好左上(视觉惯例)
function boundaryLabelCorner(box: Box, label: string, routed: Routed[], boxes: Box[]): Corner {
  const w = textW(label, 10) + label.length * 1.2;
  const cands: Corner[] = [
    { x: box.x + 12, y: box.y + 3.5, anchor: 'start' },               // TL
    { x: box.x + box.w - 12, y: box.y + 3.5, anchor: 'end' },         // TR
    { x: box.x + box.w - 12, y: box.y + box.h - 3.5, anchor: 'end' }, // BR
    { x: box.x + 12, y: box.y + box.h - 3.5, anchor: 'start' },       // BL
  ];
  const rectOf = (c: Corner): Box => ({
    x: c.anchor === 'start' ? c.x - 6 : c.x - w - 6,
    y: c.y - 13,
    w: w + 12,
    h: 26,
  });
  let best = cands[0];
  let bestScore = Infinity;
  cands.forEach((c, idx) => {
    const r = rectOf(c);
    let score = idx * 0.01; // 平手序 TL < TR < BR < BL
    for (const rt of routed) {
      for (let i = 1; i < rt.pts.length; i++) {
        if (segRectIntersect(rt.pts[i - 1][0], rt.pts[i - 1][1], rt.pts[i][0], rt.pts[i][1], r.x, r.y, r.w, r.h)) {
          score += 10;
          break;
        }
      }
    }
    for (const b of boxes) if (rectsOverlap(r, b)) score += 5;
    if (score < bestScore) { bestScore = score; best = c; }
  });
  return best;
}

function drawBoundaries(
  placed: Placed[], boundaries: ArchBoundary[], corners: Corner[], interactive = false,
  scene?: Scene, resolver?: SceneResolver,
): string {
  const byId = new Map(placed.map(p => [p.id, p]));
  return boundaries.map((bd, i) => {
    const box = boundaryBox(byId, bd);
    const c = corners[i];
    // interactive:带成员 id 清单,选中态下客户端据此判断边界是否相关(相关=含 .on 节点)
    // data-boundary = 成员 id 清单(客户端据此判断边界是否相关);
    // data-blabel = 边界自己的名字(场景里 focus 点名边界时用)
    const ia = interactive ? ` data-boundary="${esc(bd.ids.join(' '))}" data-blabel="${esc(bd.label)}"` : '';
    // 动画:边界框跟着最后一个成员出现 ⇒ 用它的名字当元素 id
    const anim = scene && resolver ? opacityAnimation(scene, bd.label, resolver) : '';
    return (
      `<g${ia}${scene ? ' data-anim="1"' : ''}>` +
      `<rect x="${r2(box.x)}" y="${r2(box.y)}" width="${r2(box.w)}" height="${r2(box.h)}" rx="10" fill="none" stroke="var(--d-border)" stroke-width="1.2"/>` +
      `<text x="${r2(c.x)}" y="${r2(c.y)}" text-anchor="${c.anchor}" dominant-baseline="middle" font-size="10" font-weight="600" letter-spacing="1.2" fill="var(--d-faint)">${esc(bd.label.toUpperCase())}</text>` +
      anim +
      `</g>`
    );
  }).join('');
}

const DEFS =
  `<defs>` +
  `<marker id="am-p" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--d-muted)"/></marker>` +
  `<marker id="am-m" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--d-ink)"/></marker>` +
  `<marker id="am-d" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--d-faint)"/></marker>` +
  `</defs>`;

/**
 * Render an architecture map from a URL's query params (`/draw/archmap`).
 *
 * Two ways to give it the diagram:
 *   · flat params — `n=` / `e=` / `b=` (short links, hand-written);
 *   · `?d=<json>` — a full spec (nodes/edges/boundaries/**story**), which is
 *     what `?src=<file>` resolves to. The JSON shape is the same as the
 *     `<metadata>` block we emit, so a spec round-trips.
 *
 * When a JSON spec is the base, the flat params become **patches** on top of
 * it (`n=api;be;New Label` renames a node, `title=` retitles the map) — the
 * base stays editable in its file while the link carries only the delta.
 *
 * Nodes carry their grid cell (`r0c1`, optional `w`/`h` spans up to 3) or a
 * pixel escape hatch (`p40,80`); the engine auto-sizes tracks, routes
 * orthogonal edges and rejects cell double-booking. Throws ApiError(400)
 * with a corrective example on malformed params.
 */
export function renderArchmapFromUrl(url: URL, interactive = false): DrawResult {
  const params = url.searchParams;
  // ?animation=never|only-start|only-flow —— 两条通道(入场 / 呼吸)选哪几条
  const animRaw = params.get('animation');
  const mode = parseAnimMode(animRaw);
  const dRaw = params.get('d');
  let nodes: ArchNode[];
  let edges: ArchEdge[];
  let boundaries: ArchBoundary[];
  let title: string | undefined;
  let scene: Scene | undefined;
  if (dRaw !== null && dRaw !== '') {
    const spec = parseArchmapSpec(dRaw);
    const patched = applyArchmapPatch(spec, params);
    nodes = patched.nodes;
    edges = patched.edges;
    boundaries = patched.boundaries;
    title = patched.title;
    scene = patched.story;
  } else {
    const nRaw = params.getAll('n');
    if (!nRaw.length) bad('at least one node is required (n=id;type;label) — or give a JSON spec with ?d=');
    nodes = parseNodes(nRaw);
    const seen = new Set<string>();
    for (const n of nodes) {
      if (seen.has(n.id)) bad(`duplicate node id "${n.id}"`);
      seen.add(n.id);
    }
    edges = parseEdges(params.getAll('e'), seen);
    boundaries = parseBoundaries(params.getAll('b'), seen);
    title = params.get('title')?.trim() || undefined;
  }
  const gridCols = clampInt(params, 'grid', 0, 1, 12);
  // anim=0 ⇒ 不要动画(画廊缩略图要静图;要静图的人也可以直接要一张)
  if (params.get('anim') === '0') scene = undefined;
  const v = resolveVersion(params.get('v'));
  // t= 为架构图自有风格(base/mono/soft);其余值透传 sankey 皮肤(调色板复用)
  const tParam = params.get('t');
  const style: ArchStyle = tParam === 'mono' || tParam === 'soft' ? tParam : 'base';
  const skin = resolveSkin('sankey', style === 'base' ? tParam : null, schemeParam(params));

  return withAnim(mode, () => renderArchmapCore({ nodes, edges, boundaries, title, style, interactive, gridCols, v, skin,
    ...(scene ? { scene } : {}),
    minW: clampInt(params, 'w', 0, 200, 2000), minH: clampInt(params, 'h', 0, 140, 2000),
    tagQuery: url.search }), animRaw !== null && animRaw !== '');
}

// spec 级入口:节点/边/边界 + 版本与皮肤由调用方备好(mermaid 语法糖复用此层)
export interface ArchmapCoreOpts {
  nodes: ArchNode[];
  edges: ArchEdge[];
  boundaries: ArchBoundary[];
  title?: string;
  style: ArchStyle;
  interactive: boolean;
  gridCols: number;
  minW?: number;
  minH?: number;
  v: VersionInfo;
  skin: Skin;
  aria?: string;
  /** 分步讲解(场景)—— 给了 ⇒ 这张图带 SMIL 动画,自己会动 */
  scene?: Scene;
  /** 正交折线(默认,格位架构图)或直连线(mermaid 流程图:迎面边直连,零弯折) */
  edgeMode?: 'ortho' | 'straight';
  /** 布线引擎(线怎么走)—— 不给就用库里那个基础版;调用方的事,不是 URL 参数 */
  routing?: RoutingEngine;
  straightDir?: 'TB' | 'LR';
  /** 原始 URL 查询串:角标直链 explore 落地页用(#44) */
  tagQuery?: string;
  /** 角标 explore 路径段(mermaid 复用本引擎时为 'mermaid') */
  tagKind?: string;
}
export function renderArchmapCore(o: ArchmapCoreOpts): DrawResult {
  const { placed, W, H } = packGrid(o.nodes, o.gridCols);
  // 无标题也留 30px 角标带(#44):Edit 胶囊占右上 y≈25–45,不留带会压住首行节点
  // 有场景时多留一条:第一行上边要放得下边标签(抬上去会撞标题 ⇒ 给它留位置)
  const titleH = o.title ? (o.scene ? 54 : 40) : 30;
  let width = Math.max(W, 320);
  let bodyH = H;
  for (const p of placed) { // 像素节点可能超出轨道画布
    width = Math.max(width, p.box.x + p.box.w + PAD);
    bodyH = Math.max(bodyH, p.box.y + p.box.h + PAD);
  }
  // 分组框先算好:走线要避开它(绕行时别跑出这个框)
  const byIdEarly = new Map(placed.map(p => [p.id, p]));
  const bboxes = o.boundaries.map(bd => boundaryBox(byIdEarly, bd));
  // 管线:路由 → 边界标签选角(避开走线) → 边标签避让(节点盒 ∪ 边界标签区)
  const routed = o.edgeMode === 'straight'
    ? straightRoutes(placed, o.edges, o.straightDir ?? 'TB')
    : computeRoutes(placed, o.edges, bboxes, o.routing);
  // 画布要盖住走线:反向边绕到节点外面(U 形),边标签又贴在走线上 ——
  // 只按节点盒算尺寸,那一段会被裁掉(字看不全)。
  for (const rt of routed) {
    for (const p of rt.pts) {
      width = Math.max(width, p[0] + PAD);
      bodyH = Math.max(bodyH, p[1] + PAD);
    }
  }
  width = Math.max(width, o.minW ?? 0);
  const scene = o.scene;
  if (scene) validateScene(scene, o.nodes, o.edges, o.boundaries);
  // start 通道关掉 ⇒ 故事不演(静态图:邮件、打印、PNG)—— 但规格里还留着它
  const story = hasStart(animMode()) ? scene : undefined;
  const resolver: SceneResolver = scene ? archmapResolver(scene, o.boundaries) : defaultResolver(EMPTY_SCENE);
  // 有场景才有字幕带(图下方那一行解说)
  const hasCaption = !!story && story.steps.some((s) => !!s.caption);
  const capH = hasCaption ? CAP_H : 0;
  // 画布**贴着内容**:标题带 + 内容 + 字幕带 —— 不留大片空白
  // (之前字幕钉在画布最底下,内容一短,中间就空一大块 ✗)
  const height = Math.max(titleH + bodyH + capH + 10, o.minH ?? 0);
  const byId = new Map(placed.map(p => [p.id, p]));
  const boxes = placed.map(p => p.box);
  const corners = o.boundaries.map(bd => boundaryLabelCorner(boundaryBox(byId, bd), bd.label.toUpperCase(), routed, boxes));
  const cornerRect = (bd: ArchBoundary, c: Corner): Box => {
    const w = textW(bd.label.toUpperCase(), 10) + bd.label.length * 1.2;
    return { x: c.anchor === 'start' ? c.x - 6 : c.x - w - 6, y: c.y - 13, w: w + 12, h: 26 };
  };
  const avoid: Box[] = [
    ...boxes.map(b => ({ x: b.x - 2, y: b.y - 2, w: b.w + 4, h: b.h + 4 })),
    ...o.boundaries.map((bd, i) => cornerRect(bd, corners[i])),
  ];
  // 标题别撞上右上角的角标(Play / Edit 胶囊)⇒ 宽度不够就截断加省略号
  const titleSvg = o.title
    ? `<text x="${PAD}" y="${PAD + 18}" font-size="24" font-weight="600" letter-spacing="-0.02em" fill="var(--d-ink)">${esc(fitTitle(o.title, width - PAD * 2 - TAG_RESERVE, 24))}</text>`
    : '';
  // interactive 悬停强调 + 点击高亮(1-hop 连通)样式;客户端脚本在 explore 落地页。
  // Figma/Miro 式:悬停 = 提亮,选中 = 提亮 + 未选中淡化;无描边/无换色/无 transform
  // (transform 会被入场动画 draw-rise 的 fill-both 终态锁死,勿用)
  const iStyle = o.interactive
    ? `<style>#am g[data-node]{cursor:pointer;transition:filter .12s ease,opacity .15s ease}` +
      `#am g[data-node]:focus{outline:none}` +
      `#am g[data-node]:hover,#am g[data-node]:focus-visible{filter:brightness(1.3)}` +
      `#am g[data-node].on{filter:brightness(1.3)}` +
      `#am.hl g[data-node]{opacity:.45}#am.hl g[data-node].on{opacity:1}` +
      `#am.hl g[data-boundary]{opacity:.4}#am.hl g[data-boundary].on{opacity:1}` +
      `#am.hl path[data-from]{opacity:.25}#am.hl path[data-from].on{opacity:1}` +
      `#am.hl text[data-edge-label]{opacity:.3}#am.hl text[data-edge-label].on{opacity:1}</style>`
    : '';
  const degree = new Map<string, number>();
  if (o.interactive) for (const e of o.edges) {
    degree.set(e.from, (degree.get(e.from) ?? 0) + 1);
    degree.set(e.to, (degree.get(e.to) ?? 0) + 1);
  }
  // ---- 场景(有 story ⇒ 这张图会自己动) ----
  // 元素的「出现时刻」由渲染器回答:节点/边按 id;边界框跟着它最后一个成员走
  // (框先于成员出现是空的,晚于成员出现是悬空的)。
  // 标题占位下移 + h 垫高的剩余空间上下均分(内容垂直居中,标题仍在顶部)
  // 内容比留给它的空间还高时 ⇒ 贴着标题带放,不许压到标题上
  const dy = Math.max(titleH, titleH + (height - titleH - capH - bodyH) / 2);
  // 标题那块地方也算「要避开的」—— 边标签抬到第一行上面时会撞上它
  if (o.title) {
    avoid.push({ x: PAD - 4, y: PAD + 18 - 20 - dy, w: textW(o.title, 24) + 8, h: 30 });
  }
  const body = iStyle + (scene ? REDUCED_MOTION_CSS : '') + DEFS
    + drawBoundaries(placed, o.boundaries, corners, o.interactive, story, resolver)
    + drawRoutes(routed, o.interactive, o.style, byId, story, resolver)
    + placed.map(p => drawNode(p, o.interactive, degree.get(p.id) ?? 0, o.style, story, resolver)).join('')
    // 边标签画在节点之上:标签比空档宽时会伸进节点里,压在节点下面就看不见了
    + drawEdgeLabels(routed, avoid, o.interactive, story, resolver, boxes)
    // 脉冲点画在最上层(它要压在线和节点上面才看得见)
    + (story ? story.steps.map((s, i) => (s.pulse ?? []).map((p) => {
      const [from, to] = p.edge.split('->');
      const route = routed.find((rt) => rt.e.from === from && rt.e.to === to);
      if (!route) return '';
      // 脉冲贴着线走 ⇒ 用边自己那条路径(同样的拐角、同样的圆角)
      const len = polyLength(route.pts);
      // 跟着跑的那行字落在折线中点、线的一侧(横线在上、竖线在右)
      const pts = route.pts;
      const mid: [number, number] = pts[Math.floor(pts.length / 2)];
      const horiz = Math.abs((pts[pts.length - 1][0] ?? 0) - (pts[0][0] ?? 0)) >= Math.abs((pts[pts.length - 1][1] ?? 0) - (pts[0][1] ?? 0));
      // 边自己已经写了标签 ⇒ 脉冲不再重复一遍(两个一样的字挤在一处最难看)
      const pulse = route.e.label ? { ...p, label: undefined } : p;
      // 到达环:信号到了,目的地节点上扩开一圈
      const destId = p.reverse ? route.e.from : route.e.to;
      const destBox = byId.get(destId)?.box;
      const ring = destBox
        ? arrivalRing(story!, i, destBox.x + destBox.w / 2, destBox.y + destBox.h / 2)
        : '';
      return pulseLayer(story!, i, pulse, roundedPath(route.pts, 10), len, mid, horiz) + ring;
    }).join('')).join('') : '');
  // 字幕**紧跟在内容下面**(不是画布最底下)—— 两者之间不该有一段空白
  const captionSvg = story && hasCaption ? captionLayer(story, width, dy + bodyH + 18) : '';
  const children = titleSvg
    + `<g id="am" transform="translate(0 ${r2(dy)})">` + body + `</g>`
    + captionSvg;
  const spec: ArchSpec = {
    type: 'archmap',
    ...(o.title ? { title: o.title } : {}),
    nodes: o.nodes,
    edges: o.edges,
    boundaries: o.boundaries,
    ...(scene ? { story: scene } : {}),
  };
  // 会动的图:角标指向播放器(点它去网页里一步步看),不是编辑器。
  // 播放器的地址跟图的地址同参(只是换了路径)⇒ 底稿改了,链接还是那一条。
  const tagPlay = scene && o.tagQuery
    ? `https://x-cmd.com/draw/play?${new URLSearchParams(o.tagQuery.replace(/^\?/, '')).toString()}`
    : undefined;
  // 结构图族:flow 通道里用「光沿着边走」代替扫过(免得两道动效叠在一起)
  const svg = withoutFlowMarks(() => svgDoc(width, height, 'archmap', o.v.version, o.aria ?? o.title ?? `architecture map, ${o.nodes.length} nodes`, spec, o.skin, card(width, height, o.skin.rules.canvas === 'plain') + children, o.tagQuery, o.tagKind, tagPlay));
  return { svg, version: o.v.version, cacheControl: o.v.cacheControl };
}


