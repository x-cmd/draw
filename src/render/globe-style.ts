// 两个球(气泡球 globe.ts、正射地球 globe-earth.ts)**共用**的这一份:
// 配色、渐变、交互那几行 CSS。
//
// 为什么放在一处:
// ① 两个球本来就是同一个「球」的概念 —— 长成一样才对。
//    以前各写一份样式,改一处就忘了另一处(两份已经不一样了)✗
// ② **样子写在属性上**(不只写在 CSS 里):SVG 存成文件、或者用 resvg 转成位图时,
//    `#am .g-xxx` 这类选择器未必生效 ⇒ 只靠 CSS 的话弧线没了、陆地没了、地名白了 ✗
//    (2026-11 修过一次:球的 PNG 转出来只剩几个孤零零的点)
//
// CSS 里只留**交互**那几行(悬停变亮、点选高亮)—— 那些只有浏览器里用得上。

/** 弧线的颜色 */
export const GLOBE_EDGE = '#DBEAFE';
/** 地名的字色 */
export const GLOBE_LABEL = '#F0F9FF';
/** 垫在字与点底下的一层深色(球面上不垫就看不清) */
export const GLOBE_INK_BG = '#050B1C';

/** 暗色那套配色(两个球一样) */
export const GLOBE_VARS =
  `--d-s1:#34D399;--d-s2:#F87171;--d-s3:#A78BFA;--d-s4:#22D3EE;--d-s5:#60A5FA;--d-s6:#FB923C;` +
  `--d-s7:#4ADE80;--d-s8:#FB7185;--d-s9:#F59E0B;--d-s10:#0EA5E9;` +
  `--d-ink:#FAFAFA;--d-text:#D4D4D8;--d-muted:#A1A1AA;--d-faint:#71717A;--d-grid:#29292E;--d-card:#0E0F11;--d-link:#60A5FA;`;

/** 球体与大气那两个渐变(两个球一样) */
export const GLOBE_DEFS =
  `<defs><radialGradient id="g-grad" cx="35%" cy="28%" r="78%">` +
  `<stop offset="0%" stop-color="#1E3A8A"/><stop offset="55%" stop-color="#0C1E45"/><stop offset="100%" stop-color="#050B1C"/>` +
  `</radialGradient>` +
  `<radialGradient id="g-atmo" cx="50%" cy="50%" r="50%">` +
  `<stop offset="76%" stop-color="#60A5FA" stop-opacity="0"/>` +
  `<stop offset="88%" stop-color="#60A5FA" stop-opacity="0.16"/>` +
  `<stop offset="100%" stop-color="#60A5FA" stop-opacity="0"/>` +
  `</radialGradient></defs>`;

/** 交互那几行(只有浏览器里用得上 ⇒ 留在 CSS 里) */
export const GLOBE_CSS_INTERACT =
  `#am g[data-node]{cursor:pointer;transition:filter .12s ease,opacity .15s ease}` +
  `#am g[data-node]:hover,#am g[data-node]:focus-visible{filter:brightness(1.3)}` +
  `#am g[data-node].on{filter:brightness(1.3)}` +
  `#am.hl g[data-node]{opacity:.25}#am.hl g[data-node].on{opacity:1}` +
  `#am.hl path[data-from]{opacity:.1}#am.hl path[data-from].on{opacity:1}`;

/** 球的样式块:配色 + 交互(样子本身写在元素属性上) */
export function globeStyle(): string {
  return (
    `<style>:root{color-scheme:dark;${GLOBE_VARS}` +
    // 命中区:看不见的粗线 —— 弧太细悬停不着 ⇒ 给它一条 12px 的透明线接着 ✓
    `#am .g-edge path.g-edge-hit{pointer-events:stroke}` +
    GLOBE_CSS_INTERACT +
    `}</style>` +
    GLOBE_DEFS
  );
}

/* ---------------------------------------------------------------- 那些属性

   样子写成一份**函数**:两个球调同一处 ⇒ 改一处两边都跟着变 ✓ */

/** 球面那一层(半透明,看得见里面的陆地) */
export const sphereAttrs = ' fill-opacity="0.92"';

/** 陆地:正面深、背面淡 */
export const landAttrs = (fill: string, stroke: string, fillOpacity: number, strokeOpacity: number, back = false): string =>
  ` fill="${fill}" fill-opacity="${back ? 0.16 : fillOpacity}" stroke="${stroke}" stroke-opacity="${back ? 0.12 : strokeOpacity}" stroke-width="0.9"`;

/** 弧:正面亮、背面淡;边多的时候画细一点 */
export const edgeAttrs = (back = false, many = false): string =>
  ` stroke="${GLOBE_EDGE}" stroke-opacity="${back ? 0.2 : many ? 0.8 : 0.92}" stroke-width="${many ? 2.4 : 3}"`;

/** 弧上的字 */
export const edgeLabelAttrs = ` fill="${GLOBE_EDGE}" fill-opacity="0.9"`;

/** 点周围那圈淡光 */
export const haloAttrs = (hl = false): string => ` fill-opacity="${hl ? 0.3 : 0.2}"`;

/** 点本身(底下描一圈深色,免得跟陆地糊在一起) */
export const dotAttrs = ` stroke="${GLOBE_INK_BG}" stroke-width="1.5"`;

/**
 * 地名:不描边(house style)—— 底下**垫**一块深色,
 * 球面上才看得清(描边的字在深底上会糊成一团 ✗)。
 */
export const labelAttrs = (hl = false): string =>
  ` fill="${GLOBE_LABEL}" fill-opacity="0.95"${hl ? ' font-weight="600"' : ''}`;

/** 垫在地名下面那块(圆角矩形) */
export const labelPadAttrs = ` fill="${GLOBE_INK_BG}" fill-opacity="0.55"`;

/** 背面那些点/字:整组淡下去 */
export const backAttrs = ' opacity="0.4"';
