// echarts 族的**浏览器入口** —— 单独一个,因为它重。
//
// echarts 自己 1MB+ ⇒ 不进主包(`@x-cmd/draw/client` 里没有它)⇒
// 浏览器端用 **CDN 的 echarts**:
//   <script src="https://cdn.jsdelivr.net/npm/echarts@6/dist/echarts.min.js"></script>
//   <script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/echarts"></script>
//   <div data-echarts='{"type":"bar","xAxis":{...},"series":[...]}'></div>
//
// 与服务端那条路(/draw/echarts?d=…)**同一份 option 补缺省逻辑** ⇒ 两端同图 ✓
// (服务端是 SSR 出静态 SVG;浏览器端是真 echarts ⇒ 有动画、有 tooltip、能点)
//
// 「一份实现」的边界:option 的补缺省、地图底图、皮肤色板在库里一份;
// echarts 本体是外部库(浏览器端从 CDN 取,服务端 npm 装)—— 不是我们抄一份。

import { echartsOption } from './render/echarts-ssr.js';
import { resolveSkin } from './styles/index.js';
import { loadMapGeoJson } from './render/maps.js';

type Obj = Record<string, unknown>;

interface EChartsLike {
  init(el: HTMLElement, theme?: unknown, opts?: unknown): {
    setOption(o: unknown, notMerge?: boolean): void;
    resize(): void;
    dispose(): void;
  };
  registerMap(name: string, geo: unknown): void;
}

declare global {
  interface Window { echarts?: EChartsLike }
}

/** 等 CDN 的 echarts 到货(最多等 15 秒) */
export async function waitEcharts(timeoutMs = 15000): Promise<EChartsLike | null> {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    if (typeof window !== 'undefined' && window.echarts) return window.echarts;
    await new Promise((r) => setTimeout(r, 60));
  }
  return null;
}

/** option 里用到哪些地图 ⇒ 把底图注册进去(浏览器端也要,否则 echarts 找不到) */
async function registerMaps(echarts: EChartsLike, user: Obj): Promise<void> {
  const names = new Set<string>();
  const collect = (x: unknown): void => {
    if (Array.isArray(x)) { x.forEach(collect); return; }
    if (!x || typeof x !== 'object') return;
    const o = x as { type?: string; map?: string };
    if (o.type === 'map' && typeof o.map === 'string') names.add(o.map);
  };
  collect(user.series); collect(user.geo);
  for (const n of names) {
    try {
      const geo = await loadMapGeoJson(n);
      if (geo) echarts.registerMap(n, geo);
    } catch { /* 没收录的地图交给 echarts 自己报错 */ }
  }
}

/**
 * 把一张 echarts 图画进元素。
 *
 * @param el     容器
 * @param option 用户 option(与 /draw/echarts?d=… 里的那份等价)
 * @param size   画布大小(缺省用容器自己的)
 */
export async function renderEchartsTo(
  el: HTMLElement,
  option: Obj,
  size?: { w: number; h: number },
): Promise<boolean> {
  const echarts = await waitEcharts();
  if (!echarts) {
    el.textContent = '[draw] echarts 没加载(引一下 CDN 的 echarts)';
    return false;
  }
  await registerMaps(echarts, option);
  const w = size?.w ?? el.clientWidth ?? 560;
  const h = size?.h ?? el.clientHeight ?? 320;
  const skin = resolveSkin('line', (option as { t?: string }).t ?? null, 'dark');
  const opt = echartsOption(option, skin, w, h);
  const inst = echarts.init(el, undefined, { renderer: 'canvas', width: w, height: h });
  inst.setOption(opt, true);
  return true;
}

/**
 * 扫页面,把带 `data-echarts` 的元素都画出来。
 *
 *   <div data-echarts='{"type":"bar","xAxis":{"type":"category","data":["A","B"]},"series":[{"type":"bar","data":[1,2]}]}'></div>
 */
export async function autoRenderEcharts(root: ParentNode = typeof document !== 'undefined' ? document : (undefined as never)): Promise<number> {
  if (typeof document === 'undefined') return 0;
  const scope = root ?? document;
  const els = Array.from(scope.querySelectorAll('[data-echarts]'));
  let n = 0;
  for (const el of els) {
    if (el.getAttribute('data-echarts-done') === '1') continue;
    const raw = el.getAttribute('data-echarts');
    if (!raw) continue;
    try {
      const option = JSON.parse(raw) as Obj;
      await renderEchartsTo(el as HTMLElement, option);
      el.setAttribute('data-echarts-done', '1');
      n++;
    } catch (e) {
      el.textContent = `[draw] ${e instanceof Error ? e.message : String(e)}`;
    }
  }
  return n;
}

if (typeof document !== 'undefined') {
  const boot = (): void => { void autoRenderEcharts(document); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}
