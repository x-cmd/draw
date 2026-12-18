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
 * **非 ASCII 必须编码** —— 试过了:query 里留着原始中文,边缘(Cloudflare)直接
 * 返 400(空的正文 ⇒ 根本到不了我们的 Worker ✗)⇒ 链接得能打开才算数 ✓
 *
 * 那"可读性"呢?—— **浏览器地址栏自己会把它显示成中文** ✓
 * (地址栏显示的是解码后的形式 ✓ 复制出来的才是编码后的 ✓)
 * ⇒ 可读性在浏览器里已经有了 ✓ 不必为了它把链接搞坏 ✓
 */
export function qEncode(s: string): string {
  // 只编码**必须编码**的那些:
  //   { }  —— 边缘直接 400(实测 ✓)· 空格非法 · & 会把参数切开 · # 是片段 ·
  //   + 会被解成空格 · % 是转义 · **非 ASCII 边缘不收**(400 ✓)
  // 逗号 / 冒号 / 引号在 query 里是**合法**的 ⇒ 留着
  //   (编码它们每个要多花两个字符 —— 一份 11KB 的 JSON 光这些就多出 9KB ✗)
  // 方括号**不行** —— curl 直接报 URL malformed ✗ ⇒ 老实编码 ✓
  return encodeURIComponent(s)
    .replace(/%2C/g, ',')
    .replace(/%3A/g, ':')
    .replace(/%22/g, '"')
    // **括号要编码** —— encodeURIComponent 不管它 ✗
    //   而 markdown 的链接目标里一个裸 ')' 就是**链接的结束** ✗
    //   ("MB/s (faster →" 这种链接会被截断 ⇒ 整条评论报废 ✗)
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29');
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


/**
 * 给人看的那一份 URL —— **显示形态** ✓
 *
 * ⚠️ **只给「编辑器里显示给人看」用** —— **不能直接外发**(枢纽 #239 ✓)
 *   外发的那一份一律是 `qEncode` 过的 **encode 版** ✓
 *   理由(都实测过 ✓):
 *     · query 里留着裸中文 ⇒ **边缘直接 400**(连打开都做不到 ✗)
 *     · markdown 里的裸 '<' '(' ')' ⇒ 链接被吃掉/截断 ⇒ 满屏乱码(#237 ✓)
 *   ⇒ 「可读」是**给人看的**,不是**给人转发的** ✓
 *
 * 原则(两条,一起才成立 ✓):
 *
 * 1. **显示要可读** —— 中文原样、`{"title.text":"…"}` 的结构原样 ✓
 *    (一眼看得懂这条链接画的是什么 ✓)
 * 2. **发送必须编码** —— 百分号编码是协议的要求 ✓
 *    (query 里的原始中文边缘直接 400 ✗ —— 实测 ✓;浏览器自己会编码 ✓)
 *
 * ⇒ 浏览器天然两样都做:地址栏显示解码后的 ✓ 发出去的是编码后的 ✓
 * ⇒ 我们生成的链接**默认编码**(任何客户端都能用 ✓);
 *   **编辑器里显示给人看的那一份**用这个函数还原 ✓
 *
 * ⚠️ 还原要**还原到底,但只留必须留的那几个** —— 实测(github 的 markdown 渲染器 ✓):
 *   · 方括号、中文、引号、大括号、逗号、冒号 —— **原样留着** ✓
 *     (留成 %5B %5D ⇒ 满屏乱码 ⇒ 那不叫"可读" ✓)
 *   · 空格、圆括号、尖括号、百分号 —— **得编码** ✓
 *     空格会把链接目标切断 ✗;'(' ')' 会把链接截断 ✗;
 *     '<' 更狠 —— 它会把**整条链接**吃掉 ⇒ GitHub 干脆把原文当字面显示
 *     ⇒ **满屏乱码** ✗(这才是"乱码"的由来 ✓)
 */
export function readableUrl(u: string): string {
  // 一串 %XX 可能是**一个** UTF-8 字符(中文)⇒ 得整串一起解(逐个解会散架 ✗)
  // (整串解 ⇒ 结构上的 %22 %7B … 也一并还原了 ⇒ 读起来就是一段 JSON ✓)
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    // %26 那个 & 是参数里的**字面量** ⇒ 还原了就把 query 切开 ✗ ⇒ 留着 ✓
    if (/%26/i.test(m)) return m;
    try { return decodeURIComponent(m); } catch { return m; }
  });
  // **只有这几个**得编码回去 —— 一次过(不然刚编码的 %20 又被再编码 ✗)
  const danger: Record<string, string> = {
    ' ': '%20', '(': '%28', ')': '%29', '<': '%3C', '>': '%3E', '%': '%25',
  };
  return out.replace(/[ ()<>%]/g, (c) => danger[c]);
}


/**
 * 值里**还留着百分号编码** —— 双重编码的痕迹 ✓
 *
 * 链接被编码过两遍时(生成链接的那一步多编了一次 ✓)解一层之后,
 * 值里还留着 `%23`(颜色里的 `#` ✓)、`%3F`(问号 ✓)、`%E6%AF%8F`(中文 ✓)……
 * ⇒ ECharts 拿到的就是这些字面量 ⇒ 颜色认不出来(底色没了 ✓)、
 *   文字里冒出 `%3F` 这种 ⇒ **看着就是乱码** ✓
 *
 * ⇒ 把值里的 `%XX` 还原 ✓
 *   (只认**成串**的 `%XX` ⇒ "50% off"、"100%" 这种不受影响 ✓)
 */
export function repairEncoded(v: unknown): unknown {
  if (typeof v === 'string') {
    let out = v;
    // 多编了两三遍就多解几遍 ⇒ 每一遍都到"不再变"为止 ✓
    for (let i = 0; i < 3; i += 1) {
      const next = out.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
        try { return decodeURIComponent(m); } catch { return m; }
      });
      if (next === out) break;
      out = next;
    }
    return out;
  }
  if (Array.isArray(v)) return v.map(repairEncoded);
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) out[k] = repairEncoded(x);
    return out;
  }
  return v;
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
    // 值里可能还留着**双重编码**的痕迹 ⇒ 顺手还原 ✓(颜色/文字才认得出来 ✓)
    setPath(out, k, repairEncoded(v));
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

// **闸③**:外链图片的闸 —— 浏览器端重画时也要用同一份 ⇒ ⇒ 所以放在这儿导出 ✓
export { guardExternalImages, imageAllowed } from './image-guard.js';
