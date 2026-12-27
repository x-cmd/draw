// 动画的两条通道:start(入场)与 flow(呼吸)。
//
// 图种不同,但节奏是同一件事:
//   · **start** —— 启动的前两三秒:画面落定(入场)。完了就完了。
//   · **flow**  —— 之后:慢速的"呼吸",让图一直有活感(别动得快)。
//
// `?animation=` 选哪几条通道:
//   · never        —— 都不动(静态图:邮件、打印、PNG、截图)
//   · only-start   —— 只有入场
//   · only-flow    —— 只有呼吸
//   · both(默认)   —— 两条都有
//
// 为什么用"通道"而不是"一个总开关":两种动效的用处不同 ——
// 入场是**一次**的(看图的开头),呼吸是**一直**的(图的底色)。
// README 里要的是"一打开就看到全貌,过两秒落定,之后它还活着"。
//
// ⚠ 渲染器是同步的 ⇒ 用一个模块级变量把「这一次要哪种动画」带进 svgDoc
//   (56 个 svgDoc 调用点,不值得为它改一遍签名;异步渲染器不走这条路)。
import { ApiError } from '../specs/index.js';

export type AnimMode = 'never' | 'only-start' | 'only-flow' | 'both';

const MODES: AnimMode[] = ['never', 'only-start', 'only-flow', 'both'];

let current: AnimMode = 'both';
/** 这一次是链接里**显式**写了 animation= 吗(显式 ⇒ 压过「减少动态效果」)。 */
let explicit = false;

/** 这一次的动画模式(给 svgDoc 用)。 */
export function animMode(): AnimMode {
  return current;
}

/**
 * 在一次同步渲染的四周设好动画模式。
 * 嵌套调用会还原成外层的(渲染器互相调用时不会串味)。
 */
export function withAnim<T>(mode: AnimMode, fn: () => T, isExplicit = false): T {
  const prev = current;
  const prevExplicit = explicit;
  current = mode;
  explicit = isExplicit;
  try {
    return fn();
  } finally {
    current = prev;
    explicit = prevExplicit;
  }
}

/** 这一次是显式指定的吗。 */
export function animExplicit(): boolean {
  return explicit;
}

/** 按 URL 里的 `?animation=` 设好模式,再跑一次同步渲染。 */
export function withAnimUrl<T>(url: URL, fn: () => T): T {
  const raw = url.searchParams.get('animation');
  return withAnim(parseAnimMode(raw), fn, raw !== null && raw !== '');
}

/** 解析 `?animation=`;不认识的值 ⇒ 报错(别悄悄给个别的)。 */
export function parseAnimMode(raw: string | null | undefined): AnimMode {
  if (raw === null || raw === undefined || raw === '') return 'both';
  if ((MODES as string[]).includes(raw)) return raw as AnimMode;
  throw new ApiError(400, `"animation" must be one of: ${MODES.join(', ')} (got ${JSON.stringify(raw)})`);
}

/** 入场:淡入 + 轻轻抬起,0.5 秒落定(启动两三秒内看完)。 */
export const START_DUR = 0.5;

/** 呼吸:慢,来回(6 秒一轮)—— 活感,不是动画。 */
export const FLOW_DUR = 6;

/** 入场那一层(内容整体)。base 的 opacity=1 ⇒ 静态渲染时照样看得见。 */
export function startLayer(inner: string): string {
  return (
    `<g id="am-start" opacity="1">` +
    `<animate attributeName="opacity" values="0;1" dur="${START_DUR}s" fill="freeze"/>` +
    `<animateTransform attributeName="transform" type="translate" values="0 8;0 0" dur="${START_DUR}s" fill="freeze"/>` +
    inner +
    `</g>`
  );
}

/** 呼吸的幅度:小到看不出来就等于没动(用户判词:「没有动呀」)。 */
export const FLOW_BREATH = 0.72;

/**
 * 呼吸那一层:**呼吸的是关键信息**(数据本身),不是背景。
 *
 * 用户判词(2026-12-28):「这个背景扫描光没必要。呼吸应该在关键信息上吧。
 * 帮助聚焦。而不是 distraction。」⇒
 *   · 背景、坐标轴、标签、卡片 —— 一律不动(背景一动就成干扰了);
 *   · 数据本身(柱子/折线/扇区/线段)—— 慢速地明暗起伏 ⇒ 眼睛自然落在数据上。
 *
 * 用 CSS 而不是 SMIL:要「挑出数据那些元素」得按属性选(CSS 能,SMIL 不能);
 * CSS 动画在 SVG 里照跑(README 的 <img> 里也跑 ✓)。
 */
export function flowCss(explicit = false): string {
  const sel =
    '[data-mark],[fill^="url(#dg-"],[fill^="var(--d-s"],[stroke^="var(--d-s"]';
  return (
    `<style>` +
    `${sel}{animation:draw-breathe ${FLOW_DUR}s ease-in-out infinite}` +
    `@keyframes draw-breathe{0%,100%{opacity:1}50%{opacity:${FLOW_BREATH}}}` +
    // 系统开了「减少动态效果」⇒ 默认不动(这是对人的尊重);
    // 但**链接里显式写了 animation=** ⇒ 那是明确要看动效 ⇒ 照给。
    (explicit ? '' : `@media (prefers-reduced-motion: reduce){${sel}{animation:none}}`) +
    `</style>`
  );
}

/** 按通道把内容包起来。 */
export function animateLayers(mode: AnimMode, inner: string, width = 0, height = 0): string {
  if (mode === 'never') return inner;
  let out = inner;
  if (mode === 'only-start' || mode === 'both') out = startLayer(out);
  return out;
}

/** 结构图族:flow 用「光沿着边走」,不用「数据明暗起伏」(节点本来就在按故事变明暗)。 */
let noFlowMarks = false;

/** 这一张图不要那层「数据呼吸」(结构图族用边上的光)。 */
export function withoutFlowMarks<T>(fn: () => T): T {
  const prev = noFlowMarks;
  noFlowMarks = true;
  try {
    return fn();
  } finally {
    noFlowMarks = prev;
  }
}

/** 这一张图要不要「数据呼吸」那层 CSS。 */
export function flowMarksOn(): boolean {
  return !noFlowMarks;
}

/** 这一条通道开没开。 */
export function hasStart(mode: AnimMode): boolean {
  return mode === 'only-start' || mode === 'both';
}

/** 这一条通道开没开。 */
export function hasFlow(mode: AnimMode): boolean {
  return mode === 'only-flow' || mode === 'both';
}
