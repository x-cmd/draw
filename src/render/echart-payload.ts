// ECharts **参数(payload)** —— 路径 → 值 的那套机制
//
// 这一份是**纯函数**(不 import 任何东西 ✓)⇒ 浏览器端也能直接用 ✓
// (编辑器要现算参数:改一个数,地址栏里那份参数跟着变 ✓ 而不必回后台)
//
// 参数是什么:一小份 JSON,键是 **option 里的路径**,值是那个位置该有的东西
//   {"title.text":"2024 营收","xAxis.data":["Q1","Q2"],
//    "series[0].name":"营收","series[0].type":"line","series[0].data":[120,180]}
// - 路径用的是 **echarts 的词汇** ⇒ AI 不用学新语法 ✓ 人也能直接改 ✓
// - 路径 → 值 ⇒ **任何 json 属性都能改**(不是只开放两三个字段 ✓)
// - 模板声明 **content**(内容都在哪些路径上)⇒ 那几路**不管改没改都带上**
//   ⇒ 链接自带全部图文信息,读到链接的人不用回头翻模板 ✓
//
// 骨架(配色/网格/轴/系列结构)在模板里 ⇒ URL 里只剩内容 ⇒ 链接短 ✓

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

/* ── 路径 ──────────────────────────────────────────────────────────────── */

/** `series[0].data` ⇒ ['series', 0, 'data'] */
export function parsePath(path: string): (string | number)[] {
  const out: (string | number)[] = [];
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
      if (close < 0) throw new Error(`bad path "${path}": missing "]"`);
      const idx = path.slice(i + 1, close);
      if (!/^\d+$/.test(idx)) throw new Error(`bad path "${path}": index must be a number, got "${idx}"`);
      out.push(Number(idx));
      i = close + 1;
      continue;
    }
    buf += c;
    i += 1;
  }
  if (buf) out.push(buf);
  return out;
}

/** 读某个路径上的值;走不通就是 undefined(不是错 ✓) */
export function getPath(root: unknown, path: string): unknown {
  let cur: unknown = root;
  for (const seg of parsePath(path)) {
    if (cur === null || cur === undefined) return undefined;
    if (Array.isArray(cur)) {
      if (typeof seg !== 'number') return undefined;
      cur = cur[seg];
    } else if (isObj(cur)) {
      cur = cur[String(seg)];
    } else return undefined;
  }
  return cur;
}

/** 往某个路径上写值(中间缺了就补出来 ✓) */
export function setPath(root: Obj, path: string, value: unknown): void {
  const segs = parsePath(path);
  if (!segs.length) throw new Error('empty path');
  let cur: unknown = root;
  for (let i = 0; i < segs.length - 1; i += 1) {
    const seg = segs[i];
    const next = segs[i + 1];
    const wantArray = typeof next === 'number';
    if (Array.isArray(cur)) {
      const idx = typeof seg === 'number' ? seg : Number(seg);
      if (!Number.isInteger(idx) || idx < 0) throw new Error(`bad path "${path}": array index must be a number`);
      while (cur.length <= idx) cur.push(undefined);
      const t = cur[idx];
      if (t === null || t === undefined || typeof t !== 'object') cur[idx] = wantArray ? [] : {};
      cur = cur[idx];
    } else if (isObj(cur)) {
      const key = String(seg);
      const t = cur[key];
      if (t === null || t === undefined || typeof t !== 'object') cur[key] = wantArray ? [] : {};
      cur = cur[key];
    } else {
      throw new Error(`bad path "${path}": "${segs.slice(0, i).join('.')}" is not an object`);
    }
  }
  const last = segs[segs.length - 1];
  if (Array.isArray(cur)) {
    const idx = typeof last === 'number' ? last : Number(last);
    if (!Number.isInteger(idx) || idx < 0) throw new Error(`bad path "${path}": array index must be a number`);
    while (cur.length <= idx) cur.push(undefined);
    cur[idx] = mergeItems(cur[idx], value);
  } else if (isObj(cur)) {
    cur[String(last)] = value;
  } else {
    throw new Error(`bad path "${path}": the parent is not an object`);
  }
}


/**
 * query 里的一段怎么编码。
 *
 * **中文留着原样** ✓ —— URL 本来就容得下非 ASCII(WHATWG 的 query 编码集里没有它们 ✓),
 * 浏览器会按 UTF-8 发出去 ✓ 服务端解回来还是那个字 ✓
 * ⇒ 链接**读得懂** ✓(「季度营收」比 %E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6 好读太多了 ✓)
 *
 * 只编码"必须编码"的那些:引号、空格、#、&、=、+、%、<、> ✓
 * (那几个不编码就**坏事了**:& 会把参数切开 ✓ + 会被解成空格 ✓)
 */
export function qEncode(s: string): string {
  let out = '';
  for (const ch of s) {
    // 按码点遍历 ⇒ 一个汉字是一个字符 ✓(不是三个字节 ✗)
    out += ch.codePointAt(0)! > 0x7f ? ch : encodeURIComponent(ch);
  }
  return out;
}


/**
 * 一个值里的**文字与数值** —— 样式那些(itemStyle / label 的配色 / markLine /
 * tooltip / visualMap …)留在模板里 ✓
 *
 * 链接是给人看内容、给 agent 读数的 ⇒ 样式跟着链接走没有意义,只会把它撑长 ✗
 * 判据:**值是字符串/数字/一串原子 ⇒ 文字与数值,带上 ✓;值是对象 ⇒ 样式,丢掉 ✓**
 */
export function contentOnly(v: unknown): unknown {
  if (Array.isArray(v)) {
    // 一串原子(数字/字符串)⇒ 数值本身,整份带上 ✓
    if (v.every((x) => x === null || typeof x !== 'object')) return v;
    // 一串对象 ⇒ 逐项挑 ✓
    return v.map((x) => (x && typeof x === 'object' && !Array.isArray(x) ? contentOnly(x) : x));
  }
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      if (x && typeof x === 'object' && !Array.isArray(x)) continue; // 对象 = 样式 ⇒ 不进链接 ✓
      out[k] = contentOnly(x);
    }
    return out;
  }
  return v; // 字符串 / 数字 ⇒ 文字与数值 ✓
}

/* ── 参数 ──────────────────────────────────────────────────────────────── */

/**
 * 把参数贴到 option 上 ⇒ 新 option。
 *
 * 参数是**路径 → 值**的映射 ⇒ 落到哪儿就是哪儿,别的键一个都不碰 ✓
 */
export function applyPayload(base: Obj, payload: unknown): Obj {
  const out = structuredClone(base);
  if (payload === null || payload === undefined) return out;
  if (!isObj(payload)) throw new Error('the template payload must be a JSON object of "path": value pairs');
  for (const [k, v] of Object.entries(payload)) {
    setPath(out, k, v);
  }
  return out;
}

/**
 * 一串对象贴在模板那串上 ⇒ **逐项合并**(模板里的样式留得住 ✓)
 *
 * 参数里只带**文字与数值** ✓ ⇒ 那些样式(itemStyle / label 的配色 / markLine …)
 * 是模板给的 ⇒ 合并时模板那份留着 ✓(不然贴一次参数,图就变了样 ✗)
 *
 * 长度:**参数那份说了算**(参数里有几项就是几项 ⇒ 少写就是真的少 ✗)
 */
function mergeItems(template: unknown, patch: unknown): unknown {
  if (!Array.isArray(template) || !Array.isArray(patch)) return patch;
  if (!patch.every((x) => x && typeof x === 'object' && !Array.isArray(x))) return patch;
  return patch.map((item, i) => {
    const old = template[i];
    if (!old || typeof old !== 'object' || Array.isArray(old)) return item;
    return { ...old, ...(item as Record<string, unknown>) };
  });
}

/** 深比较(不看键的顺序 ✓ —— 编辑器里手改过的 JSON 键序常常跟模板不一样) */
function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((x, i) => deepEqual(x, b[i]));
  }
  if (isObj(a) && isObj(b)) {
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every((k) => k in b && deepEqual(a[k], b[k]));
  }
  return false;
}

/**
 * 差分:base → cur,产出一份"路径 → 值"的参数。
 *
 * 规则(为了让参数短、也让读的人看得懂):
 * - 两边都是对象 ⇒ 逐键往下走(键序不同不算差 ✓)
 * - 两边都是**对象的数组**(series 那种)⇒ 逐个下标往下走
 * - 其余(数字/字符串的数组、标量)⇒ 整个当一个值换掉
 *   (一串数字逐个列出来是 16 条路径,不如整个数组换掉 ✓)
 */
function diffInto(base: unknown, cur: unknown, path: string, out: Record<string, unknown>): void {
  if (deepEqual(base, cur)) return;
  if (isObj(base) && isObj(cur)) {
    for (const k of Object.keys(cur)) diffInto(base[k], cur[k], path ? `${path}.${k}` : k, out);
    return;
  }
  if (Array.isArray(base) && Array.isArray(cur)) {
    const bothObjects = base.every((x) => isObj(x)) && cur.every((x) => isObj(x));
    if (bothObjects) {
      const n = Math.max(base.length, cur.length);
      for (let i = 0; i < n; i += 1) diffInto(base[i], cur[i], `${path}[${i}]`, out);
      return;
    }
  }
  out[path] = cur;
}

/**
 * 参数 = 模板声明的那些**内容路径**上的值 —— **只带文字与数值** ✓
 *
 * 样式那些留在模板里(链接不放样式 ✓)⇒ 链接短、读得懂 ✓
 * 而**内容全在链接里** ⇒ 光读链接就知道这张图画的是什么(agent 不用取图 ✓)
 */
export function buildPayload(base: Obj, cur: Obj, content: string[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const p of content) {
    const v = getPath(cur, p);
    if (v !== undefined) out[p] = contentOnly(v);
  }
  return out;
}
