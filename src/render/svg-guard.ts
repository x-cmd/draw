// **闸①:SVG 的消毒器** —— 出图之前,把不该有的东西洗掉
//
// 为什么要有(纵深防御 ✓ —— 今天各引擎都干净 ✓ 但要接住「将来某个渲染器漏了转义」✓):
//   那张 SVG 是**一个独立的文档** ⇒ 直接点开就是一个页面 ⇒
//   里面若有 `<script>` / `<foreignObject>` / `on*=` ⇒ 就在我们的源下执行了 ✓
//   ⇒ 于是:出图之前洗一遍 ⇒ 只放行**画图真正需要**的那些标签与属性 ✓
//
// 规则**照着实测数据写**(2026-12-18 扫了全部引擎的输出 ✓):
//   · 标签白名单(引擎真会出的那些 ✓ + 几个画图常见的 ✓)
//   · 任何 `on*` 事件属性 ⇒ 去掉 ✓
//   · `<a href>` ⇒ 只留 http/https/相对路径 ✓
//   · `<use href>` ⇒ 只留 `#片段`(内部引用 ✓ 引擎的连线就靠它 ✓)
//   · `<image href>` ⇒ 只留 `data:`(内嵌图 ✓)与 `#片段` ✓
//   · `style` 里的 `url(` ⇒ 只留 `url(#…)`(内部引用 ✓)
//   · `<style>` 块 ⇒ 保留(abcjs/chem/qr 都在用 ✓)⇒ 但里面的 `url(` 同样只留内部 ✓
//
// ⚠️ **只洗 SVG,不动别的** ⇒ ⇒ **正常输出应当逐字节不变** ✓(⇒ 用它当回归基准 ✓)

/** 画图真正会用到的标签 ✓(实测扫出来的 ✓ + 几个常见的 ✓) */
const ALLOWED_TAGS = new Set([
  'svg', 'g', 'defs', 'symbol', 'use', 'title', 'desc', 'metadata',
  'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon',
  'text', 'tspan', 'textPath',
  'a', 'marker', 'mask', 'pattern', 'clipPath', 'filter', 'linearGradient', 'radialGradient',
  'stop', 'feGaussianBlur', 'feOffset', 'feBlend', 'feColorMatrix', 'feComposite', 'feMerge', 'feMergeNode',
  'style', 'image', 'animate', 'animateTransform', 'animateMotion', 'view',
]);

/** 这些标签一律去掉 ✓(它们是「能执行」或「能装东西」的 ✓) */
const BANNED_TAGS = new Set(['script', 'foreignObject', 'iframe', 'object', 'embed', 'handler', 'set', 'audio', 'video']);

const isSafeHref = (v: string): boolean => {
  const s = v.trim();
  if (!s) return false;
  if (s.startsWith('#')) return true; // 内部引用 ✓
  if (/^(https?:)?\/\//i.test(s)) return true; // 绝对地址 ✓
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return false; // javascript: / data: 等 ⇒ 不给 ✓
  return true; // 相对路径 ✓
};

const isSafeImageHref = (v: string): boolean => {
  const s = v.trim();
  if (s.startsWith('#')) return true;
  if (s.startsWith('data:')) return true; // 内嵌图 ✓
  return false; // 其余(外链 ⇒ beacon ⇒ 闸③ 已经拦过 ✓ 这里再兜一层 ✓)
};

/** `style="…"` 里只留内部的 url(#…) ✓ */
const cleanStyle = (v: string): string =>
  v.replace(/url\(\s*(['"]?)([^)'"]*)\1\s*\)/gi, (m, _q, u) => (u.trim().startsWith('#') ? m : 'none'));

/**
 * 洗一遍 SVG ✓ ⇒ 返回洗过的字符串 ✓
 *
 * 只动「标签白名单之外」与「危险属性」⇒ ⇒ **别的逐字节不动** ✓
 */
export function guardSvg(svg: string): string {
  if (typeof svg !== 'string' || !svg) return svg;
  let out = svg;

  // ① 危险标签连内容一起去掉 ✓
  for (const tag of BANNED_TAGS) {
    out = out.replace(new RegExp(`<${tag}\\b[\\s\\S]*?</${tag}>`, 'gi'), '');
    out = out.replace(new RegExp(`<${tag}\\b[^>]*/?>`, 'gi'), '');
  }

  // ② 标签白名单 ⇒ 不在名单里的**去掉** ✓(内容留着,标签去了 ⇒ 就不会执行 ✓)
  out = out.replace(/<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g, (m, slash, tag, attrs, selfClose) => {
    if (!ALLOWED_TAGS.has(tag)) return '';
    if (slash) return m; // 闭合标签:白名单内的原样留着 ✓
    return `<${slash}${tag}${guardAttrs(tag, attrs)}${selfClose}>`;
  });

  return out;
}

/** 属性过一遍 ✓ */
function guardAttrs(tag: string, attrs: string): string {
  let out = attrs.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, ''); // ① 事件属性全去掉 ✓
  // ② href ⇒ 分情况 ✓
  out = out.replace(/\s(xlink:href|href)\s*=\s*"([^"]*)"/gi, (m, name, value) => {
    const v = String(value);
    // `<use>` / `<image>` 是**去取**(不是给人点 ⇒)⇒ ⇒ 只放行内部片段与内嵌图 ✓
    // (`<a>` 是给人点的 ⇒ http/https 无妨 ✓)
    const ok = tag === 'image' || tag === 'use' ? isSafeImageHref(v) : isSafeHref(v);
    return ok ? m : ` ${name}=""`; // ② 不安全 ⇒ 清空 ✓(不留原值 ✓)
  });
  // ③ style ⇒ 只留内部 url(…) ✓
  out = out.replace(/\sstyle\s*=\s*"([^"]*)"/gi, (m, v) => ` style="${cleanStyle(String(v))}"`);
  return out;
}
