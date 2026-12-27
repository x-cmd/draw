// 场景(story)模型:一张图不只画出来,还要讲出来。
//
// 一份 JSON 里带 `story` ⇒ 这张图有了「分步讲解」:读者看到的不是一张静图,
// 是一段自己会动的图(README 里 SMIL 自播,网页里可以一步步走)。
//
// 每一步(steps[i])能做四件事:
//   reveal  点名这一步「出现」的元素(节点 id / 边 id)—— 之前没出现的先藏着
//   focus   点名这一步聚焦的元素 —— 其余淡出(讲解时只该看一处)
//   pulse   让一个点沿着某条边跑一趟(数据在流)—— 可以带一行字跟着跑
//   caption 这一步的一句话 —— 画在图下方(README 里也看得见)
//
// 时间轴:步骤按顺序推进,每步占 `stepDur` 秒(默认 1.6);步内 reveal 用前 0.35s
// 淡入+升起,pulse 从 0.15s 起跑 0.8s。也可以给 `t` 显式钉住这一步的起点。
//
// 关键:整条时间轴是**一条** SMIL 时间线(每个元素一组 values/keyTimes,
// dur = 全长,repeatCount=indefinite)⇒
//   · README 里:浏览器自己播(循环)—— GitHub 剥掉 <script> 也不影响;
//   · 网页里:svg.setCurrentTime(t) 能拖着走 ⇒ 「步进」就是改一个时间;
//   · 动画被剥掉时:元素回到自然状态(全可见)⇒ 降级成一张静图,不是半张。
import { ApiError } from '../specs/index.js';

/** 一趟「数据流动」:沿某条边跑一个点。 */
export interface ScenePulse {
  /** 边 id:`from->to`(节点的 id 可以写 `node:<id>`) */
  edge: string;
  /** 跟着跑的那行字(可省) */
  label?: string;
  /** 跑多久(秒,默认 0.8) */
  dur?: number;
  /** 反向跑(回程) */
  reverse?: boolean;
}

/** 一步。 */
export interface SceneStep {
  /** 这一步的一句话(画在图下方;播放器里当解说) */
  caption?: string;
  /** 这一步出现的元素 id(节点 id 直接写;边写 `from->to`) */
  reveal?: string[];
  /** 这一步聚焦的元素 id —— 其余淡出 */
  focus?: string[];
  /** 这一步要跑的数据流 */
  pulse?: ScenePulse[];
  /** 这一步之后停多久(秒,默认 0.8)—— 读者要看清 */
  hold?: number;
  /** 显式起点(秒);不给就顺着上一步排 */
  t?: number;
}

/** 一份场景。 */
export interface Scene {
  steps: SceneStep[];
  /** 每步占多长(秒,默认 1.6) */
  stepDur: number;
  /** 全长(秒) */
  duration: number;
  /** 每步的时间窗(给播放器用):[起, 止] */
  windows: [number, number][];
}

const STEP_DUR = 1.6;
const HOLD = 0.8;
const REVEAL_DUR = 0.35;
const PULSE_DELAY = 0.15;
const PULSE_DUR = 0.8;

function bad(detail: string): never {
  throw new ApiError(400, `${detail} Example: {"story":{"steps":[{"caption":"...","reveal":["api"],"pulse":[{"edge":"web->api"}]}]}}`);
}

function str(v: unknown, where: string): string {
  if (typeof v !== 'string' || !v.trim()) bad(`${where} must be a non-empty string`);
  return v.trim();
}

function strList(v: unknown, where: string): string[] {
  if (v === undefined) return [];
  if (!Array.isArray(v)) bad(`${where} must be an array of strings`);
  return v.map((x, i) => str(x, `${where}[${i}]`));
}

/**
 * 解析一份场景(从 JSON 的 `story` 字段来)。错了就 400 —— 静默出一张没动画的图
 * 等于骗人(读者以为图坏了)。
 */
export function parseScene(raw: unknown): Scene | undefined {
  if (raw === undefined || raw === null) return undefined;
  if (typeof raw !== 'object' || Array.isArray(raw)) bad('"story" must be an object');
  const o = raw as Record<string, unknown>;
  const rawSteps = o.steps;
  if (!Array.isArray(rawSteps) || !rawSteps.length) bad('"story.steps" must be a non-empty array');
  const stepDur = o.stepDur === undefined ? STEP_DUR : Number(o.stepDur);
  if (!Number.isFinite(stepDur) || stepDur <= 0.2 || stepDur > 20) {
    bad(`"story.stepDur" must be a number between 0.2 and 20, got ${JSON.stringify(o.stepDur)}`);
  }
  const steps: SceneStep[] = rawSteps.map((s, i) => {
    const where = `"story.steps[${i}]"`;
    if (typeof s !== 'object' || s === null || Array.isArray(s)) bad(`${where} must be an object`);
    const so = s as Record<string, unknown>;
    const pulses: ScenePulse[] | undefined = so.pulse === undefined ? undefined : (() => {
      if (!Array.isArray(so.pulse)) bad(`${where}.pulse must be an array`);
      return so.pulse.map((p, j) => {
        const pw = `${where}.pulse[${j}]`;
        if (typeof p !== 'object' || p === null) bad(`${pw} must be an object`);
        const po = p as Record<string, unknown>;
        const dur = po.dur === undefined ? PULSE_DUR : Number(po.dur);
        if (!Number.isFinite(dur) || dur <= 0.05 || dur > 10) bad(`${pw}.dur must be between 0.05 and 10`);
        return {
          edge: str(po.edge, `${pw}.edge`),
          ...(po.label !== undefined ? { label: str(po.label, `${pw}.label`) } : {}),
          dur,
          ...(po.reverse === true ? { reverse: true } : {}),
        };
      });
    })();
    const step: SceneStep = {};
    if (so.caption !== undefined) step.caption = str(so.caption, `${where}.caption`);
    const reveal = strList(so.reveal, `${where}.reveal`);
    if (reveal.length) step.reveal = reveal;
    const focus = strList(so.focus, `${where}.focus`);
    if (focus.length) step.focus = focus;
    if (pulses && pulses.length) step.pulse = pulses;
    if (so.hold !== undefined) {
      const h = Number(so.hold);
      if (!Number.isFinite(h) || h < 0 || h > 30) bad(`${where}.hold must be between 0 and 30`);
      step.hold = h;
    }
    if (so.t !== undefined) {
      const t = Number(so.t);
      if (!Number.isFinite(t) || t < 0) bad(`${where}.t must be >= 0`);
      step.t = t;
    }
    return step;
  });
  return layoutScene(steps, stepDur);
}

/**
 * 把步骤排成时间轴:每步一个时间窗,后面接 hold。
 * 给了 `t` 的步骤钉死自己的起点(后面的步骤跟着往后挪,不能重叠)。
 */
export function layoutScene(steps: SceneStep[], stepDur: number): Scene {
  const windows: [number, number][] = [];
  let t = 0;
  steps.forEach((s, i) => {
    const start = s.t !== undefined ? Math.max(s.t, t) : t;
    const hold = s.hold ?? HOLD;
    const end = start + stepDur + hold;
    windows.push([start, end]);
    t = end;
  });
  const duration = Math.max(0.5, windows[windows.length - 1][1]);
  return { steps, stepDur, duration, windows };
}

/**
 * 「这个元素什么时候出现 / 这一步聚焦谁」——由渲染器回答(不同图种的元素口径不同:
 * 架构图的边界框跟着它最后一个成员走,别的图种各有各的算法)。
 */
export interface SceneResolver {
  /** 这个元素第一次出现的步号;-1 = 从头就在;-2 = 永远不出现 */
  revealStep(id: string): number;
  /** 这一步聚焦了哪些 id(空数组 = 不聚焦,全都正常显示) */
  focusAt(i: number): string[];
}

/** 默认口径:元素 id 直接写在 reveal 里;没有 reveal 列表 ⇒ 全部从头就在。 */
export function defaultResolver(scene: Scene): SceneResolver {
  const hasReveal = scene.steps.some((s) => s.reveal && s.reveal.length);
  return {
    revealStep(id: string): number {
      if (!hasReveal) return -1;
      for (let i = 0; i < scene.steps.length; i++) {
        const r = scene.steps[i].reveal;
        if (r && r.includes(id)) return i;
      }
      return -2;
    },
    focusAt(i: number): string[] {
      return scene.steps[i].focus ?? [];
    },
  };
}

/**
 * **全貌先在,故事后讲。**
 *
 * 教训(2026-12-27,连踩两次):
 *   ① 藏起来 ⇒ 每一步的画面都是一张几乎空白的画布;
 *   ② 淡淡的影子 ⇒ 读者还是得等好几秒才看全貌 ⇒ 「超级蠢的设计」。
 * ⇒ 规矩:**图从头到尾都在**(不藏、不淡到看不见);
 *   故事靠**强调**来讲:这一步点名的元素闪一下圈,没被点名的退到背景(不是消失)。
 */
export const DIM = 0.45;

/**
 * 还没轮到的那一处:**暗,但不藏**。
 *
 * (用户判词:「没有动画到的边是暗的,不要隐藏」—— 边是这样,节点也一样:
 *  全貌一直在,只是暗;轮到它,它才亮。)
 */
export const PENDING = 0.55;

/** 元素在这一步该是什么透明度:没轮到 = 暗;没被聚焦 = 退到背景;否则 1。 */
export function opacityAt(scene: Scene, id: string, i: number, r: SceneResolver): number {
  const step = r.revealStep(id);
  if (step === -2) return 0;
  if (step >= 0 && step > i) return PENDING;
  const focus = r.focusAt(i);
  if (focus.length && !focus.includes(id)) return DIM;
  return 1;
}

/** 这一步的 pulse 在时间轴上的窗口(起, 止)。 */
export function pulseWindow(scene: Scene, i: number, p: ScenePulse): [number, number] {
  const [t0] = scene.windows[i];
  const dur = p.dur ?? PULSE_DUR;
  const start = t0 + PULSE_DELAY;
  return [start, Math.min(start + dur, scene.duration)];
}

export const SCENE_TIMING = { REVEAL_DUR, PULSE_DELAY, PULSE_DUR };
