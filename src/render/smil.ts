// SMIL 发射器:把「场景时间轴」编译成 SVG 里的一条 SMIL 时间线。
//
// 为什么是 SMIL 而不是 CSS 动画:
//   · GitHub README 里的 SVG 走 <img> ⇒ <script>/外链 CSS/@keyframes 全被剥,
//     SMIL(<animate>/<animateMotion>)是唯一还能动的东西;
//   · SMIL 是**时间轴** ⇒ 播放器能用 svg.setCurrentTime(t) 拖着走 ⇒
//     「步进」不是另写一套动画,就是把时间挪一挪。
//
// 关键取舍:每个元素一组 values/keyTimes(dur = 全长, repeatCount=indefinite)
// —— 不用 begin="3s" 那种「到点触发」写法。理由:触发式动画没法倒着拖,
// 时间轴式的可以(README 自播 + 网页步进共用同一份)。
//
// 手艺(参考 WaterTian/svg-motion-cookbook):
//   · 缓动 —— 线性匀速读起来像机器;到位的动作给 ease-out,keySplines 一段一条;
//   · keySplines 的每个数都必须在 0–1 之间(超范围浏览器会**整条动画丢掉**,一声不响);
//   · 一段 hold(两端的值相等)配 "0 0 1 1" 就行 —— 反正那段没有可见位移;
//   · 脉冲用「一小段 dash 沿着线滑过去」(stroke-dashoffset),不是另画一个点 ——
//     它贴着线走,拐角也不出格。
//
// 降级:动画被剥掉时元素回到自然状态(全可见、线全画好)⇒ 静图,不是半张。
import { r2 } from './svg.js';
import { opacityAt, SCENE_TIMING, type Scene, type ScenePulse, type SceneResolver } from './scene.js';

interface Pt { t: number; v: number }

/** 缓动预设(keySplines 的一段)。每个数都必须在 0–1。 */
export const EASE = {
  linear: '0 0 1 1',
  out: '.22 1 .36 1',      // 到位的动作:冲出去再收住
  inOut: '.65 0 .35 1',    // 进出都要的:两头慢
  sine: '.37 0 .63 1',     // 摆动、来回
} as const;

/**
 * 把「变化点」列表压成 SMIL 的 values/keyTimes。
 * 同一时刻的多个点只留最后一个;首点补到 0、末点补到全长;时刻严格递增。
 *
 * @param ease 每段的缓动 —— 给出该段起点与终点的值,自己挑缓动(hold 段自动用 linear)
 */
export function buildTimeline(
  points: Pt[], duration: number,
  ease: (from: number, to: number) => string = () => EASE.linear,
): { values: string; keyTimes: string; keySplines?: string } {
  const sorted = [...points].sort((a, b) => a.t - b.t);
  const merged: Pt[] = [];
  for (const p of sorted) {
    const t = Math.min(Math.max(p.t, 0), duration);
    const last = merged[merged.length - 1];
    if (last && Math.abs(last.t - t) < 1e-6) last.v = p.v;
    else merged.push({ t, v: p.v });
  }
  if (!merged.length) merged.push({ t: 0, v: 1 });
  if (merged[0].t > 1e-6) merged.unshift({ t: 0, v: merged[0].v });
  if (duration - merged[merged.length - 1].t > 1e-6) {
    merged.push({ t: duration, v: merged[merged.length - 1].v });
  }
  // 时刻严格递增(小数四舍五入后也不能撞)
  const ks: number[] = [];
  for (let i = 0; i < merged.length; i++) {
    let k = merged[i].t / duration;
    if (i > 0 && k <= ks[i - 1]) k = Math.min(1, ks[i - 1] + 1e-4);
    ks.push(k);
  }
  ks[ks.length - 1] = 1;
  // 每段一条缓动:hold 段(两端相等)用 linear,其余按调用方给的口径
  const splines: string[] = [];
  for (let i = 0; i < merged.length - 1; i++) {
    const from = merged[i].v;
    const to = merged[i + 1].v;
    splines.push(from === to ? EASE.linear : ease(from, to));
  }
  return {
    values: merged.map(p => String(Math.round(p.v * 1000) / 1000)).join(';'),
    keyTimes: ks.map(k => String(Math.round(k * 10000) / 10000)).join(';'),
    keySplines: splines.length ? splines.join(';') : undefined,
  };
}

/** 把 keySplines 挂到动画元素上(没有段就不用)。 */
function splineAttr(tl: { keySplines?: string }): string {
  return tl.keySplines ? ` calcMode="spline" keySplines="${tl.keySplines}"` : '';
}

/** 某个元素在整个时间轴上的透明度曲线(出现 = 1,被聚焦之外的 = 淡出,没出现 = 0)。 */
export function opacityTimeline(scene: Scene, id: string, r: SceneResolver): { values: string; keyTimes: string; keySplines?: string } {
  const pts: Pt[] = [{ t: 0, v: opacityAt(scene, id, 0, r) }];
  for (let i = 1; i < scene.steps.length; i++) {
    const t0 = scene.windows[i][0];
    const prev = opacityAt(scene, id, i - 1, r);
    const next = opacityAt(scene, id, i, r);
    if (prev === next) continue;
    const span = scene.windows[i][1] - t0;
    const trans = Math.min(SCENE_TIMING.REVEAL_DUR, span / 2);
    pts.push({ t: t0, v: prev });
    pts.push({ t: t0 + trans, v: next });
  }
  // 出来用 ease-out(冲出去收住);淡出用 ease-in-out(两头慢,别突然消失)
  return buildTimeline(pts, scene.duration, (from, to) => (to > from ? EASE.out : EASE.inOut));
}

/** 元素的「入场」:从下往上浮 6px 落位。已经在第一步的不浮。 */
export function riseAnimation(scene: Scene, id: string, r: SceneResolver): string {
  const i = r.revealStep(id);
  if (i < 0) return '';
  const t0 = scene.windows[i][0];
  if (t0 <= 1e-6) return '';
  const trans = Math.min(SCENE_TIMING.REVEAL_DUR, (scene.windows[i][1] - t0) / 2);
  const tl = buildTimeline(
    [{ t: 0, v: 6 }, { t: t0, v: 6 }, { t: t0 + trans, v: 0 }, { t: scene.duration, v: 0 }],
    scene.duration, () => EASE.out,
  );
  return `<animateTransform attributeName="transform" type="translate" values="${tl.values}" keyTimes="${tl.keyTimes}"${splineAttr(tl)} dur="${r2(scene.duration)}s" repeatCount="indefinite"/>`;
}

/**
 * 元素的透明度动画(挂进元素的 `<g>` 里)。
 * 宿主元素上带 `data-anim` 标记 —— 降级 CSS 靠它挑人(见 REDUCED_MOTION_CSS)。
 */
export function opacityAnimation(scene: Scene, id: string, r: SceneResolver): string {
  const tl = opacityTimeline(scene, id, r);
  return `<animate attributeName="opacity" values="${tl.values}" keyTimes="${tl.keyTimes}"${splineAttr(tl)} dur="${r2(scene.duration)}s" repeatCount="indefinite"/>`;
}

/**
 * 边的「画线」动画:stroke-dashoffset 从全长退到 0(线自己长出来)。
 * 需要知道线有多长(折线的弧长)⇒ 调用方给。
 */
export function drawAnimation(scene: Scene, id: string, r: SceneResolver, length: number): string {
  const i = r.revealStep(id);
  if (i < 0 || length <= 0) return '';
  const t0 = scene.windows[i][0];
  if (t0 <= 1e-6) return '';
  const trans = Math.min(SCENE_TIMING.REVEAL_DUR, (scene.windows[i][1] - t0) / 2);
  const tl = buildTimeline(
    [{ t: 0, v: length }, { t: t0, v: length }, { t: t0 + trans, v: 0 }, { t: scene.duration, v: 0 }],
    scene.duration, () => EASE.out,
  );
  return `<animate attributeName="stroke-dashoffset" values="${tl.values}" keyTimes="${tl.keyTimes}"${splineAttr(tl)} dur="${r2(scene.duration)}s" repeatCount="indefinite"/>`;
}

/**
 * 「路线底稿」的淡出:边在出场前先以一条淡淡的虚线显示(路线一直看得见),
 * 出场时实线画上来,虚线退掉。
 */
export function ghostAnimation(scene: Scene, id: string, r: SceneResolver): string {
  const i = r.revealStep(id);
  if (i < 0) return '';
  const t0 = scene.windows[i][0];
  if (t0 <= 1e-6) return '';
  const trans = Math.min(SCENE_TIMING.REVEAL_DUR, (scene.windows[i][1] - t0) / 2);
  const tl = buildTimeline(
    [{ t: 0, v: 0.5 }, { t: t0, v: 0.5 }, { t: t0 + trans, v: 0 }, { t: scene.duration, v: 0 }],
    scene.duration, () => EASE.linear,
  );
  return `<animate attributeName="opacity" values="${tl.values}" keyTimes="${tl.keyTimes}" dur="${r2(scene.duration)}s" repeatCount="indefinite"/>`;
}

/**
 * 「这一处刚被点到」的强调:一圈光晕闪一下又收掉。
 *
 * 图从头到尾都在 ⇒ 「这一���是新的」不能靠"它冒出来"表达 ⇒ 靠一圈短暂的光。
 */
export function emphasisAnimation(scene: Scene, id: string, r: SceneResolver): string {
  const i = r.revealStep(id);
  if (i < 0) return '';
  const t0 = scene.windows[i][0];
  if (t0 <= 1e-6) return '';
  const dur = 1.15;
  const tl = buildTimeline(
    [
      { t: 0, v: 0 },
      { t: t0, v: 0 },
      { t: t0 + 0.08, v: 0.85 },
      { t: t0 + dur * 0.55, v: 0.4 },
      { t: t0 + dur, v: 0 },
      { t: scene.duration, v: 0 },
    ],
    scene.duration, () => EASE.out,
  );
  return `<animate attributeName="opacity" values="${tl.values}" keyTimes="${tl.keyTimes}"${splineAttr(tl)} dur="${r2(scene.duration)}s" repeatCount="indefinite"/>`;
}

/** 一段折线的弧长(脉冲跑多快、线多长,都用它)。 */
export function polyLength(pts: readonly (readonly [number, number])[]): number {
  let L = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0];
    const dy = pts[i][1] - pts[i - 1][1];
    L += Math.hypot(dx, dy);
  }
  return L;
}

/** 一段窗口内的「显形」透明度曲线(脉冲、字幕都用它)。 */
function windowCurve(s0: number, s1: number, duration: number, fadeMax = 0.08): { values: string; keyTimes: string } {
  const a = Math.max(0, s0);
  const b = Math.min(duration, s1);
  const fade = Math.min(fadeMax, (b - a) / 3);
  const pts: Pt[] = [
    { t: 0, v: 0 },
    { t: a, v: 0 },
    { t: a + fade, v: 1 },
    { t: b - fade, v: 1 },
    { t: b, v: 0 },
    { t: duration, v: 0 },
  ];
  return buildTimeline(pts, duration);
}

/** 一趟「数据在流」:一小段亮 dash 沿着边滑过去(贴着线走,拐角不出格)。 */
export function pulseLayer(
  scene: Scene,
  stepIndex: number,
  pulse: ScenePulse,
  d: string,
  length: number,
  mid: readonly [number, number],
  horiz = true,
): string {
  if (!d || length <= 0) return '';
  const s0 = scene.windows[stepIndex][0] + SCENE_TIMING.PULSE_DELAY;
  const s1 = Math.min(s0 + (pulse.dur ?? SCENE_TIMING.PULSE_DUR), scene.duration);
  if (s1 <= s0) return '';
  // dash 长 16px;gap 取全长 ⇒ 路径上只可能有一小段亮 dash;
  // dashoffset 从 16 滑到 -全长 ⇒ 这段 dash 从起点走到终点。
  const seg = Math.min(16, Math.max(6, length / 3));
  const from = pulse.reverse ? -length : seg;
  const to = pulse.reverse ? seg : -length;
  const curve = windowCurve(s0, s1, scene.duration);
  // 跟着跑的那行字:落在折线中点、线的一侧(横线在上,竖线在右)——
  // 压在线上像标签,躲开又像没有。
  const lx = horiz ? mid[0] : mid[0] + 9;
  const ly = horiz ? mid[1] - 10 : mid[1] + 4;
  const label = pulse.label
    ? `<g data-anim="1"><text x="${r2(lx)}" y="${r2(ly)}" text-anchor="${horiz ? 'middle' : 'start'}" font-size="12" font-weight="600" fill="var(--d-ink)">${pulse.label.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c] as string))}</text>` +
      `<animate attributeName="opacity" values="${curve.values}" keyTimes="${curve.keyTimes}" dur="${r2(scene.duration)}s" repeatCount="indefinite"/></g>`
    : '';
  return (
    `<g data-pulse="1">` +
    `<path d="${d}" fill="none" stroke="var(--d-ink)" stroke-width="3" stroke-linecap="round" ` +
    `stroke-dasharray="${r2(seg)} ${r2(length)}" stroke-dashoffset="${r2(from)}" opacity="0">` +
    `<animate attributeName="opacity" values="${curve.values}" keyTimes="${curve.keyTimes}" dur="${r2(scene.duration)}s" repeatCount="indefinite"/>` +
    `<animate attributeName="stroke-dashoffset" values="${r2(from)};${r2(from)};${r2(to)};${r2(to)}" ` +
    `keyTimes="0;${r2(s0 / scene.duration)};${r2(s1 / scene.duration)};1" dur="${r2(scene.duration)}s" repeatCount="indefinite"/>` +
    `</path>` +
    label +
    `</g>`
  );
}

/**
 * 到达环:信号到站时,目的地节点上扩开一圈光环再收掉。
 *
 * 手法照 Storyink 的「ring-pulse」—— 脉冲的**另一半**:光斑在飞,到了要有个"到了"。
 */
export function arrivalRing(scene: Scene, stepIndex: number, cx: number, cy: number, color = 'var(--d-ink)'): string {
  const pulse = scene.steps[stepIndex].pulse?.[0];
  const dur = pulse?.dur ?? SCENE_TIMING.PULSE_DUR;
  const [t0] = scene.windows[stepIndex];
  const start = t0 + SCENE_TIMING.PULSE_DELAY + dur - 0.45;
  const end = start + 0.45;
  if (end > scene.duration) return '';
  const tl = buildTimeline(
    [
      { t: 0, v: 0 },
      { t: start, v: 0 },
      { t: start + 0.05, v: 0.75 },
      { t: end, v: 0 },
      { t: scene.duration, v: 0 },
    ],
    scene.duration, () => EASE.out,
  );
  const tlR = buildTimeline(
    [
      { t: 0, v: 4 },
      { t: start, v: 4 },
      { t: end, v: 17 },
      { t: scene.duration, v: 17 },
    ],
    scene.duration, () => EASE.out,
  );
  return (
    `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="4" fill="none" stroke="${color}" stroke-width="1.6" opacity="0">` +
    `<animate attributeName="opacity" values="${tl.values}" keyTimes="${tl.keyTimes}" calcMode="spline" keySplines="${tl.keySplines}" dur="${r2(scene.duration)}s" repeatCount="indefinite"/>` +
    `<animate attributeName="r" values="${tlR.values}" keyTimes="${tlR.keyTimes}" calcMode="spline" keySplines="${tlR.keySplines}" dur="${r2(scene.duration)}s" repeatCount="indefinite"/>` +
    `</circle>`
  );
}

/** 字幕层:每一步一句话,画在图下方,到点换一句。 */
export function captionLayer(scene: Scene, width: number, baselineY: number): string {
  const parts: string[] = [];
  scene.steps.forEach((s, i) => {
    if (!s.caption) return;
    const [t0, t1] = scene.windows[i];
    // 字幕的淡入淡出比脉冲点柔(0.18s)—— 文字要看得清,闪一下等于没读
    const curve = windowCurve(t0, Math.min(t1, scene.duration), scene.duration, 0.18);
    parts.push(
      // base 的 opacity=0 ⇒ 静态渲染(PNG/截图)时不会把几句解说叠在一处
      `<text x="${r2(width / 2)}" y="${r2(baselineY)}" text-anchor="middle" font-size="13" fill="var(--d-text)" data-cap="1" data-anim="1" opacity="0">` +
      `${s.caption.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c] as string))}` +
      `<animate attributeName="opacity" values="${curve.values}" keyTimes="${curve.keyTimes}" dur="${r2(scene.duration)}s" repeatCount="indefinite"/>` +
      `</text>`,
    );
  });
  if (!parts.length) return '';
  return `<g id="am-caps">${parts.join('')}</g>`;
}

/**
 * 降级样式:系统开了「减少动态效果」时,动画停在终态(整张图都在,线都画好),
 * 字幕与脉冲点不画(它们没有「终态」可言)。
 *
 * 靠 CSS 的 `!important` 压过 SMIL(SVG 2 的级联:animation origin 在
 * normal author 之上、important author 之下)⇒ 媒体查询里能真的把它按停。
 * ⚠ 标记要打在**被动的宿主元素**上 —— 打在 `<animate>` 上就压不住(踩过)。
 */
export const REDUCED_MOTION_CSS =
  '<style>@media (prefers-reduced-motion: reduce){' +
  ':root [data-anim]{opacity:1 !important}' +
  ':root [data-rise]{transform:none !important}' +
  ':root [data-draw]{stroke-dashoffset:0 !important}' +
  ':root [data-cap],:root [data-pulse]{display:none !important}' +
  '}</style>';
