// **外链图片的闸** —— 用户给的 option 里不许带「要去别处取的东西」
//
// 为什么要有:
//   ECharts 的图片位(`graphic[].style.image` · `symbol:'image://…'` · `rich[].backgroundColor.image` …)
//   ⇒ 浏览器会**自动去取** ⇒ ⇒ 打开一条链接就等于替攻击者向他的服务器发一次请求
//   ⇒ ⇒ 访问者的 IP / UA / Referer 就漏出去了(beacon ✓)
//   ⇒ ⇒ 我们的 URL **就是数据** ⇒ 「打开别人分享的图」是特性 ⇒ ⇒ 那就更不能让打开它的人替别人跑腿 ✓
//
// 规矩(两条,一起才成立 ✓):
//   · **只放行 `data:`** ⇒ 图里的图片只能是**内嵌的** ✓
//     (iconbase 那些图标本来就是 data URI ✓ ⇒ 地图底图是本地的 ✓ ⇒ ⇒ 不误伤 ✓)
//   · **根路径(`/…`)也放行** ⇒ 同一套服务上的图(短链、存档 ✓)⇒ ⇒ 有一���正路 ✓
//   ⇒ 其余(http/https/协议相对/blob/data:之外的一切)⇒ **拦下来** ⇒
//     ⇒ 不是「悄悄少一块」⇒ ⇒ **记下来** ⇒ ⇒ 站点可以明确告诉用户「外链图片被拦了」✓
//
// 放在**库里** ⇒ 站与 CLI 同一份实现 ✓(一处改,两处受益 ✓)
//
// ⚠️ 这只是**闸 ③**;同一条 option 还有别的出网口(自定义字体等)⇒ 那是别的闸的事 ✓

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

/** 这个图片地址准不准走?✓ */
export function imageAllowed(url: string): boolean {
  const u = url.trim();
  if (!u) return false;
  if (u.startsWith('data:')) return true; // 内嵌的 ✓
  if (u.startsWith('/') && !u.startsWith('//')) return true; // 同一套服务上的 ✓
  return false; // 其余一律拦 ✓
}

/**
 * 把 option 里的外链图片**换掉** ⇒ 返回 [新 option, 被拦下的地址列表] ✓
 *
 * 只动「会变成外部请求」的那几个槽位 ⇒ **别的字段一个都不碰** ✓
 * (⇒ 不伤表达力 ✓ ⇒ 误伤面最小 ✓)
 */
export function guardExternalImages(user: Obj): { option: Obj; blocked: string[] } {
  const blocked: string[] = [];
  const option = structuredClone(user);

  /** 一处图片位:不准就换掉(换成空 ⇒ 等于「没图」⇒ 不报错 ✓) */
  const guardUrl = (v: unknown): unknown => {
    if (typeof v !== 'string' || !v) return v;
    if (imageAllowed(v)) return v;
    blocked.push(v);
    return '';
  };

  /** `symbol:'image://…'` ⇒ 里面那个地址也要查 ✓ */
  const guardSymbol = (v: unknown): unknown => {
    if (typeof v !== 'string') return v;
    if (!v.startsWith('image://')) return v;
    const inner = v.slice('image://'.length);
    if (imageAllowed(inner)) return v;
    blocked.push(inner);
    return '';
  };

  /** rich 的 backgroundColor 可能是 `{ image: '…' }` ⇒ */
  const guardRich = (rich: unknown): void => {
    if (!isObj(rich)) return;
    for (const v of Object.values(rich)) {
      if (!isObj(v)) continue;
      if (typeof v.backgroundColor === 'string') v.backgroundColor = guardUrl(v.backgroundColor);
      else if (isObj(v.backgroundColor) && typeof v.backgroundColor.image === 'string') {
        v.backgroundColor.image = guardUrl(v.backgroundColor.image);
      }
    }
  };

  /** graphic ⇒ 三种形态都认(数组 / {elements:[]} / 单个)✓ */
  const guardGraphic = (g: unknown): void => {
    const list = Array.isArray(g) ? g : isObj(g) && Array.isArray(g.elements) ? g.elements : isObj(g) ? [g] : [];
    for (const el of list) {
      if (!isObj(el) || !isObj(el.style)) continue;
      if (typeof el.style.image === 'string') el.style.image = guardUrl(el.style.image);
    }
  };

  // 顶层
  guardGraphic(option.graphic);
  guardRich(option.rich);
  if (isObj(option.backgroundColor) && typeof option.backgroundColor.image === 'string') {
    option.backgroundColor.image = guardUrl(option.backgroundColor.image);
  }

  // 系列
  const series = Array.isArray(option.series) ? option.series : [];
  for (const s of series) {
    if (!isObj(s)) continue;
    if (typeof s.symbol === 'string') s.symbol = guardSymbol(s.symbol);
    if (Array.isArray(s.data)) {
      for (const d of s.data) {
        if (isObj(d) && typeof d.symbol === 'string') d.symbol = guardSymbol(d.symbol);
      }
    }
    for (const key of ['markPoint', 'markLine'] as const) {
      const mk = s[key];
      if (!isObj(mk)) continue;
      if (typeof mk.symbol === 'string') mk.symbol = guardSymbol(mk.symbol);
      if (Array.isArray(mk.data)) {
        for (const d of mk.data) {
          if (isObj(d) && typeof d.symbol === 'string') d.symbol = guardSymbol(d.symbol);
        }
      }
    }
  }

  return { option, blocked };
}
