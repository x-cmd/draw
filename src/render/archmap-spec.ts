// 架构图的「数据契约」:JSON 表达 + 覆盖(patch)。
//
// 两件事:
//   ① JSON 表达 —— 架构图的规格可以用一份 JSON 写(节点/边/边界/场景),
//      跟 <metadata> 里回读的那份**同构** ⇒ 存下来的规格能原样再画一次。
//      紧凑写法:节点/边/边界也可以直接写 URL 那套「分号字段」字符串
//      ("api;be;API Gateway;auth;r1c0w2")⇒ 链接短、好手写。
//   ② 覆盖 —— 底稿在文件里(?src=),链接里再给几处改动 ⇒ 链接里的赢。
//      节点按 id 认、边按 from->to 认、边界按名字认;只写要改的那几项。
//
// 为什么覆盖要「按 id 认」而不是「整份替换」:底稿是活的(它在仓里,天天改),
// 链接是活的引用(每次贴出去只想改一处)。整份替换 ⇒ 底稿一改,链接全废。
import { ApiError } from '../specs/index.js';
import { parseScene, type Scene } from './scene.js';

export const TYPES = ['ext', 'fe', 'be', 'db', 'cloud', 'sec', 'bus', 'svc'] as const;
export type NodeType = (typeof TYPES)[number];
/** 语义类型 → 系列色序号(ext 无色,走中性虚线框) */
export const TYPE_COLOR: Partial<Record<NodeType, number>> = {
  fe: 0, be: 1, db: 2, cloud: 3, sec: 4, bus: 5, svc: 6,
};
export type EdgeVariant = 'plain' | 'main' | 'dash';

export const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_.-]*$/;
export const GRID_POS_RE = /^r(\d+)c(\d+)(?:w([1-3]))?(?:h([1-3]))?$/;
// 负数要能写:像素位置可以是负的(球面图里的经度就是负的)
export const PX_POS_RE = /^p(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:,(\d+)x(\d+))?$/;

/**
 * 图标字段:<分类>:<概念>(aws:ec2 / infra:server / twemoji:1st-place-medal)
 *
 * 分类不限 —— 库里 49 个分类(自绘的、云厂商的、品牌标识、emoji、图标包)。
 * 只认形状、认不出就当没有 —— 图标键解析不了,顶多是那块空着。
 */
export const ICON_FIELD_RE = /^[a-z][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/;

export interface Box { x: number; y: number; w: number; h: number }
export interface ArchNode {
  id: string;
  type: NodeType;
  label: string;
  sub?: string;
  /** 图标(diagrams 图标库的名字,如 aws:ec2)—— 画在角标的位置 */
  icon?: string;
  /**
   * 图标解析结果(data URI 或 SVG 片段)。渲染前填一次:内置图标库命中就用它,
   * 调用方注入的图标优先(见 ArchOpts.icons)。公开仓自己不带第三方素材 ——
   * 公司/机构图标那族(org:)在私有仓里,由调用方注入;查不到就画组图标。
   */
  iconData?: string;
  /** mermaid 源形状:方/菱(判定)/圆柱(存储)/圆角胶囊;缺省 rect */
  shape?: 'rect' | 'diamond' | 'cylinder' | 'round';
  grid?: { row: number; col: number; w: number; h: number };
  px?: { x: number; y: number; w?: number; h?: number };
}
export interface ArchEdge { from: string; to: string; label?: string; variant: EdgeVariant }
export interface ArchBoundary {
  label: string;
  ids: string[];
  /** 可选的色板编号(1–10):b=名称;id id…;9 —— v2 用它给边界上色,v1 不用 */
  color?: number;
}

/** 一份架构图的规格(JSON 的形状 = <metadata> 回读的形状)。 */
export interface ArchSpec {
  type: 'archmap';
  title?: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
  boundaries: ArchBoundary[];
  /** 分步讲解(场景);给了 ⇒ 这张图会自己动 */
  story?: Scene;
}

const N_EXAMPLE = 'n=api;be;API Gateway;auth;r1c0w2';

export function bad(detail: string): never {
  throw new ApiError(400, `${detail} Example: ${N_EXAMPLE}`);
}

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function reqStr(v: unknown, where: string): string {
  if (typeof v !== 'string' || !v.trim()) bad(`${where} must be a non-empty string`);
  return v.trim();
}

/**
 * 切节点字段:末尾的空段丢掉(至少留 id;type;label 三段)。
 * 这样 `n=id;type;label;;` 和 `n=id;type;label` 一样,不用作者数分号。
 */
export function splitFields(v: string): string[] {
  const f = v.split(';');
  while (f.length > 3 && f[f.length - 1].trim() === '') f.pop();
  return f;
}

/** 位置串 → grid / px。 */
function posOf(pos: string, where: string): { grid?: ArchNode['grid']; px?: ArchNode['px'] } {
  const g = GRID_POS_RE.exec(pos);
  if (g) return { grid: { row: +g[1], col: +g[2], w: g[3] ? +g[3] : 1, h: g[4] ? +g[4] : 1 } };
  const p = PX_POS_RE.exec(pos);
  if (p) return { px: { x: +p[1], y: +p[2], ...(p[3] ? { w: +p[3], h: +p[4] } : {}) } };
  bad(`${where}: pos must look like r0c1[w2][h2] or p40,80[,120x48]`);
}

/**
 * 一个节点的紧凑写法:「id;type;label[;sublabel][;pos][;icon]」。
 * 图标按形状认(最后一段像图标就是图标);位置按形状认(像格位/像素就是位置)。
 */
export function parseNodeString(v: string, where: string): ArchNode {
  const f = splitFields(v);
  if (f.length < 3 || f.length > 6) bad(`${where}: expected id;type;label[;sublabel][;pos][;icon] fields`);
  const [id, type, label] = f;
  if (!ID_RE.test(id)) bad(`${where}: id must be alnum/dot/dash/underscore, not starting with a digit-punct`);
  if (!(TYPES as readonly string[]).includes(type)) bad(`${where}: unknown type "${type}" (one of ${TYPES.join('/')})`);
  if (!label.trim()) bad(`${where}: label is required`);
  const tail = f[f.length - 1] ?? '';
  const icon = ICON_FIELD_RE.test(tail) ? tail : f.slice(3, -1).find((seg) => ICON_FIELD_RE.test(seg));
  const rest = f.slice(3).filter((seg) => seg !== icon);
  let sub: string | undefined;
  let pos: string | undefined;
  if (rest.length === 1) {
    if (GRID_POS_RE.test(rest[0]) || PX_POS_RE.test(rest[0])) pos = rest[0];
    else sub = rest[0];
  } else if (rest.length >= 2) {
    sub = rest[0];
    pos = rest[1];
  }
  const node: ArchNode = { id, type: type as NodeType, label: label.trim() };
  if (sub?.trim()) node.sub = sub.trim();
  if (icon) node.icon = icon;
  if (pos) Object.assign(node, posOf(pos, where));
  return node;
}

/** 一条边的紧凑写法:「from;to[;label][;variant]」。 */
export function parseEdgeString(v: string, where: string, ids?: Set<string>): ArchEdge {
  const f = v.split(';');
  if (f.length < 2 || f.length > 4) bad(`${where}: expected from;to[;label][;variant] fields`);
  const [from, to, label, variant] = f;
  if (ids) {
    if (!ids.has(from)) bad(`${where}: unknown node "${from}"`);
    if (!ids.has(to)) bad(`${where}: unknown node "${to}"`);
  }
  let va: EdgeVariant = 'plain';
  if (variant !== undefined && variant !== '') {
    if (variant !== 'main' && variant !== 'dash') bad(`${where}: unknown variant "${variant}" (main|dash)`);
    va = variant;
  }
  return { from, to, ...(label?.trim() ? { label: label.trim() } : {}), variant: va };
}

/** 一个边界的紧凑写法:「名称;id id …[;色号]」。 */
export function parseBoundaryString(v: string, where: string, ids?: Set<string>): ArchBoundary {
  const sep = v.indexOf(';');
  if (sep < 1) bad(`${where}: expected <label>;<id> <id> ...`);
  const label = v.slice(0, sep).trim();
  let rest = v.slice(sep + 1).trim();
  let color: number | undefined;
  const csep = rest.lastIndexOf(';');
  if (csep > 0) {
    const tail = rest.slice(csep + 1).trim();
    if (/^\d{1,2}$/.test(tail)) {
      const n = Number(tail);
      if (n < 1 || n > 10) bad(`${where}: colour must be a palette number 1-10, got "${tail}"`);
      color = n;
      rest = rest.slice(0, csep).trim();
    }
  }
  const members = rest.split(/\s+/).filter(Boolean);
  if (!label || !members.length) bad(`${where}: label and at least one member id required`);
  if (ids) for (const m of members) if (!ids.has(m)) bad(`${where}: unknown node "${m}"`);
  return { label, ids: members, ...(color ? { color } : {}) };
}

/**
 * 解析一份架构图规格(JSON 文本)。
 *
 * 节点/边/边界两种写法都行:
 *   "nodes": ["api;be;API Gateway;auth;r1c0w2"]        ← 紧凑(同 URL 语法)
 *   "nodes": [{"id":"api","type":"be","label":"API"}]  ← 展开
 */
export function parseArchmapSpec(text: string): ArchSpec {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (e) {
    throw new ApiError(400, `"d" is not valid JSON: ${e instanceof Error ? e.message : 'parse error'}`);
  }
  if (!isObj(raw)) bad('the archmap spec must be a JSON object');
  const type = raw.type;
  if (type !== undefined && type !== 'archmap') bad(`unsupported spec type "${String(type)}" (expected "archmap")`);
  const rawNodes = raw.nodes;
  if (!Array.isArray(rawNodes) || !rawNodes.length) bad('"nodes" must be a non-empty array');
  const nodes: ArchNode[] = rawNodes.map((n, i) => {
    const where = `"nodes[${i}]"`;
    if (typeof n === 'string') return parseNodeString(n, where);
    if (!isObj(n)) bad(`${where} must be a string or an object`);
    const id = reqStr(n.id, `${where}.id`);
    if (!ID_RE.test(id)) bad(`${where}.id must be alnum/dot/dash/underscore, not starting with a digit-punct`);
    const type = reqStr(n.type, `${where}.type`);
    if (!(TYPES as readonly string[]).includes(type)) bad(`${where}.type unknown "${type}" (one of ${TYPES.join('/')})`);
    const node: ArchNode = { id, type: type as NodeType, label: reqStr(n.label, `${where}.label`) };
    if (n.sub !== undefined) node.sub = reqStr(n.sub, `${where}.sub`);
    if (n.icon !== undefined) {
      const icon = reqStr(n.icon, `${where}.icon`);
      if (!ICON_FIELD_RE.test(icon)) bad(`${where}.icon must look like <category>:<concept>, got "${icon}"`);
      node.icon = icon;
    }
    if (n.shape !== undefined) {
      const shape = reqStr(n.shape, `${where}.shape`);
      if (!['rect', 'diamond', 'cylinder', 'round'].includes(shape)) {
        bad(`${where}.shape unknown "${shape}" (rect|diamond|cylinder|round)`);
      }
      node.shape = shape as ArchNode['shape'];
    }
    if (n.pos !== undefined) {
      const pos = reqStr(n.pos, `${where}.pos`);
      Object.assign(node, posOf(pos, where));
    } else if (isObj(n.grid)) {
      node.grid = {
        row: Number(n.grid.row) || 0,
        col: Number(n.grid.col) || 0,
        w: Number(n.grid.w) || 1,
        h: Number(n.grid.h) || 1,
      };
    } else if (isObj(n.px)) {
      node.px = {
        x: Number(n.px.x) || 0,
        y: Number(n.px.y) || 0,
        ...(n.px.w !== undefined ? { w: Number(n.px.w) } : {}),
        ...(n.px.h !== undefined ? { h: Number(n.px.h) } : {}),
      };
    }
    return node;
  });
  const seen = new Set<string>();
  for (const n of nodes) {
    if (seen.has(n.id)) bad(`duplicate node id "${n.id}"`);
    seen.add(n.id);
  }
  const rawEdges = raw.edges ?? [];
  if (!Array.isArray(rawEdges)) bad('"edges" must be an array');
  const edges: ArchEdge[] = rawEdges.map((e, i) => {
    const where = `"edges[${i}]"`;
    if (typeof e === 'string') return parseEdgeString(e, where, seen);
    if (!isObj(e)) bad(`${where} must be a string or an object`);
    const from = reqStr(e.from, `${where}.from`);
    const to = reqStr(e.to, `${where}.to`);
    if (!seen.has(from)) bad(`${where}: unknown node "${from}"`);
    if (!seen.has(to)) bad(`${where}: unknown node "${to}"`);
    let variant: EdgeVariant = 'plain';
    if (e.variant !== undefined) {
      const v = reqStr(e.variant, `${where}.variant`);
      if (v !== 'main' && v !== 'dash' && v !== 'plain') bad(`${where}.variant unknown "${v}" (plain|main|dash)`);
      variant = v;
    }
    return { from, to, ...(e.label !== undefined ? { label: reqStr(e.label, `${where}.label`) } : {}), variant };
  });
  const rawBounds = raw.boundaries ?? [];
  if (!Array.isArray(rawBounds)) bad('"boundaries" must be an array');
  const boundaries: ArchBoundary[] = rawBounds.map((b, i) => {
    const where = `"boundaries[${i}]"`;
    if (typeof b === 'string') return parseBoundaryString(b, where, seen);
    if (!isObj(b)) bad(`${where} must be a string or an object`);
    const label = reqStr(b.label, `${where}.label`);
    const ids = Array.isArray(b.ids) ? b.ids.map((x, j) => reqStr(x, `${where}.ids[${j}]`)) : [];
    if (!ids.length) bad(`${where}.ids must list at least one node id`);
    for (const m of ids) if (!seen.has(m)) bad(`${where}: unknown node "${m}"`);
    let color: number | undefined;
    if (b.color !== undefined) {
      const c = Number(b.color);
      if (!Number.isInteger(c) || c < 1 || c > 10) bad(`${where}.colour must be a palette number 1-10`);
      color = c;
    }
    return { label, ids, ...(color ? { color } : {}) };
  });
  const spec: ArchSpec = { type: 'archmap', nodes, edges, boundaries };
  if (raw.title !== undefined) spec.title = reqStr(raw.title, '"title"');
  if (raw.story !== undefined) {
    const scene = parseScene(raw.story);
    if (scene) spec.story = scene;
  }
  return spec;
}

// ---- 覆盖(patch):链接里的改动赢底稿 ----

/** 一处节点改动:只写要改的那几项;`-` = 清掉那一项。 */
interface NodePatch {
  id: string;
  type?: string;
  label?: string;
  sub?: string | null;
  pos?: string | null;
  icon?: string | null;
}

/**
 * 节点改动的写法,跟节点本身同序:id;type;label[;sub][;pos][;icon]。
 * 图标按形状认(最后一段像图标就是图标,`-` = 清掉);位置按形状认。
 */
function parseNodePatch(raw: string, where: string): NodePatch {
  const f = raw.split(';');
  if (f.length < 3 || f.length > 6) bad(`${where}: expected id;type;label[;sub][;pos][;icon] fields`);
  const id = f[0].trim();
  if (!ID_RE.test(id)) bad(`${where}: id must be alnum/dot/dash/underscore, not starting with a digit-punct`);
  const type = f[1].trim();
  if (!(TYPES as readonly string[]).includes(type)) bad(`${where}: unknown type "${type}" (one of ${TYPES.join('/')})`);
  const label = f[2].trim();
  if (!label) bad(`${where}: label is required`);
  const patch: NodePatch = { id, type, label };
  const tail = f.slice(3);
  const last = tail.length ? tail[tail.length - 1].trim() : '';
  if (last && (ICON_FIELD_RE.test(last) || last === '-')) {
    patch.icon = last === '-' ? null : last;
    tail.pop();
  }
  if (tail.length === 1) {
    const s = tail[0].trim();
    if (GRID_POS_RE.test(s) || PX_POS_RE.test(s)) patch.pos = s;
    else patch.sub = s === '-' ? null : s;
  } else if (tail.length >= 2) {
    patch.sub = tail[0].trim() === '-' ? null : tail[0].trim();
    patch.pos = tail[1].trim() === '-' ? null : tail[1].trim();
  }
  return patch;
}

/**
 * 把链接里的参数盖到底稿上。
 *
 *   n=<id>;type;label[;sub][;pos][;icon]   按 id 认节点
 *   e=<from>;<to>[;label][;variant]        按 from->to 认边
 *   b=<名称>;<id id …>[;<色号>]              按名称认边界
 *   title=<文案>                            盖标题
 *
 * 底稿里没有的 id ⇒ 400(不悄悄加一个节点:那会让图多出作者没写的东西)。
 */
export function applyArchmapPatch(spec: ArchSpec, params: URLSearchParams): ArchSpec {
  const nodes = spec.nodes.map((n) => ({ ...n }));
  const edges = spec.edges.map((e) => ({ ...e }));
  const boundaries = spec.boundaries.map((b) => ({ ...b, ids: [...b.ids] }));
  const title = params.get('title')?.trim() || spec.title;

  for (const raw of params.getAll('n')) {
    const p = parseNodePatch(raw, `"n=${raw}"`);
    const target = nodes.find((n) => n.id === p.id);
    if (!target) {
      bad(`patch references unknown node "${p.id}" (the base spec has: ${nodes.map((n) => n.id).join(', ')})`);
    }
    target.type = p.type as NodeType;
    target.label = p.label as string;
    if (p.sub !== undefined) {
      if (p.sub === null) delete target.sub;
      else target.sub = p.sub;
    }
    if (p.pos !== undefined) {
      delete target.grid;
      delete target.px;
      if (p.pos !== null) Object.assign(target, posOf(p.pos, `"n=${raw}"`));
    }
    if (p.icon !== undefined) {
      if (p.icon === null) delete target.icon;
      else target.icon = p.icon;
    }
  }

  for (const raw of params.getAll('e')) {
    const p = parseEdgeString(raw, `"e=${raw}"`);
    const target = edges.find((e) => e.from === p.from && e.to === p.to);
    if (!target) {
      bad(`patch references unknown edge "${p.from}->${p.to}" (the base spec has: ${edges.map((e) => `${e.from}->${e.to}`).join(', ') || 'none'})`);
    }
    if (p.label !== undefined) target.label = p.label;
    target.variant = p.variant;
  }

  for (const raw of params.getAll('b')) {
    const p = parseBoundaryString(raw, `"b=${raw}"`);
    const target = boundaries.find((b) => b.label === p.label);
    if (!target) {
      bad(`patch references unknown boundary "${p.label}" (the base spec has: ${boundaries.map((b) => b.label).join(', ') || 'none'})`);
    }
    target.ids = [...p.ids];
    if (p.color !== undefined) target.color = p.color;
  }

  const out: ArchSpec = { type: 'archmap', nodes, edges, boundaries };
  if (title) out.title = title;
  if (spec.story) out.story = spec.story;
  return out;
}
