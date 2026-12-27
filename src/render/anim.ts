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

/** 这一次的动画模式(给 svgDoc 用)。 */
export function animMode(): AnimMode {
  return current;
}

/**
 * 在一次同步渲染的四周设好动画模式。
 * 嵌套调用会还原成外层的(渲染器互相调用时不会串味)。
 */
export function withAnim<T>(mode: AnimMode, fn: () => T): T {
  const prev = current;
  current = mode;
  try {
    return fn();
  } finally {
    current = prev;
  }
}

/** 按 URL 里的 `?animation=` 设好模式,再跑一次同步渲染。 */
export function withAnimUrl<T>(url: URL, fn: () => T): T {
  return withAnim(parseAnimMode(url.searchParams.get('animation')), fn);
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

/** 呼吸那一层:透明度慢慢来回(不是亮度,不是位移 —— 不抢注意力)。 */
export function flowLayer(inner: string): string {
  return (
    `<g id="am-flow" opacity="1">` +
    `<animate attributeName="opacity" values="1;0.955;1" keyTimes="0;0.5;1" dur="${FLOW_DUR}s" repeatCount="indefinite"/>` +
    inner +
    `</g>`
  );
}

/** 按通道把内容包起来。 */
export function animateLayers(mode: AnimMode, inner: string): string {
  if (mode === 'never') return inner;
  let out = inner;
  if (mode === 'only-flow' || mode === 'both') out = flowLayer(out);
  if (mode === 'only-start' || mode === 'both') out = startLayer(out);
  return out;
}

/** 这一条通道开没开。 */
export function hasStart(mode: AnimMode): boolean {
  return mode === 'only-start' || mode === 'both';
}

/** 这一条通道开没开。 */
export function hasFlow(mode: AnimMode): boolean {
  return mode === 'only-flow' || mode === 'both';
}
