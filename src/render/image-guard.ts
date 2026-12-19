// **闸③**:外链图片的闸 —— 用户给的 option 里不许带「要去别处取的东西」
//
// 为什么要有:
//   ECharts 的图片位(`graphic[].style.image` · `symbol:'image://…'` · 图案填充的
//   `itemStyle.color.image` · `rich[].backgroundColor.image` · 标签的
//   `label.backgroundColor.image` …)⇒
//   ⇒ 浏览器会**自动去取** ⇒ ⇒ 打开一条链接就等于替攻击者向他的服务器发一次请求
//   ⇒ ⇒ 访问者的 IP / UA / Referer 就漏出去了(beacon ✓)
//   ⇒ ⇒ 我们的 URL **就是数据** ⇒ 「打开别人分享的图」是特性 ⇒ ⇒ 那就更不能让打开它的人替别人跑腿 ✓
//
// 规矩(**按「键」判,不按「值」判** ✓ —— 否则「用户把一个网址写在标题里」会被误伤 ✓):
//   · 键叫 `image`(**任何层级** ✓)⇒ 那是一个图片位 ⇒ 只放行 `data:` 与 `/…` ✓
//   · `symbol:'image://…'`(任何层级 ✓)⇒ 里面那个地址也要查 ✓
//   · `extraCssText`(任何层级 ✓)⇒ **一整段 CSS** ⇒ 里面的 `url(...)` 一律去掉 ✓
//     (CSS 里的 `url()` 浏览器一样会去取 ⇒ 那也是 beacon ⇒ 同一条闸 ✓)
//   ⇒ 其余一律不管(颜色、标题、公式…… 那些不是「会去取的东西」✓)
//
// ⇒ **为什么是「递归 + 按键」而不是逐个槽位枚举**:
//   枚举 ⇒ 漏一个层级就漏一个洞 ⇒ 实测漏过 5 个 ✓
//   (`series[].rich` 里的背景图 · 图案填充的 `itemStyle.color` ·
//    `emphasis.itemStyle` · 标签的 `label.backgroundColor` · CSS 的 `url()` ✓)
//   ⇒ ⇒ 而 ECharts 的图片位**会一直加** ⇒ ⇒ 枚举追不上 ⇒ ⇒ **按键才追得上** ✓
//
// ⚠️ **字符串的 `backgroundColor` 是颜色,不是图片** ⇒ 不许动它 ✓
//   (上一版把它当图片位 ⇒ 用户的 rich 标签底色被抹掉 ✗ ⇒ 实测过 ✓)
//
// ⚠️ `data:` 与 `/…` 放行 ⇒ 内嵌图(iconbase 那些 ✓)与本站的图(短链、存档 ✓)照旧能用 ✓
//   ⇒ ⇒ 不误伤 ✓ ⇒ ⇒ 其余(http/https/协议相对/blob/…)一律拦 ⇒ ⇒ 不是「悄悄少一块」
//   ⇒ ⇒ **记下来** ⇒ ⇒ 站点可以明确告诉用户「外链图片被拦了」✓
//
// 放在**库里** ⇒ 站与 CLI 同一份实现 ✓(一处改,两处受益 ✓)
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
 * 只动「会变成外部请求」的那几个**键** ⇒ **别的字段一个都不碰** ✓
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

  /** 一整段 CSS ⇒ 去掉里面的 `url(…)` ⇒ 剩下的样式照旧 ✓(被拿掉的记下来 ✓) */
  const guardCss = (v: unknown): unknown => {
    if (typeof v !== 'string') return v;
    return v.replace(/url\(\s*(['"]?)([^)'"]*)\1\s*\)/gi, (m, _q, u) => {
      blocked.push(String(u));
      return 'none';
    });
  };

  /**
   * 递归走一遍整棵 option ✓ —— **按键判** ✓
   *
   * 走的是**所有层级** ⇒ `series[].rich` / `itemStyle.color` / `label.backgroundColor`
   * 这些「图片位」一个都跑不掉 ✓ ⇒ ⇒ 新加的图片位也自动被覆盖 ✓
   */
  const walk = (node: unknown): void => {
    if (Array.isArray(node)) {
      for (const x of node) walk(x);
      return;
    }
    if (!isObj(node)) return;
    for (const [k, v] of Object.entries(node)) {
      if (k === 'image') {
        // 只有**字符串**才是图片位(对象是 `{image:'…'}` 的容器 ⇒ 递归下去就会碰到那个 image ✓)
        if (typeof v === 'string') { node[k] = guardUrl(v); continue; }
      } else if (k === 'symbol') {
        node[k] = guardSymbol(v);
        continue;
      } else if (k === 'extraCssText') {
        node[k] = guardCss(v);
        continue;
      }
      walk(v);
    }
  };
  walk(option);

  return { option, blocked };
}
