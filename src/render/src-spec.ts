// `?src=<url>`:规格放在文件里,URL 只带一个链接。
//
// 天梯图这类会有上千行数据 —— 塞进 URL 会超长(浏览器几千字符、代理几 KB 都有上限)。
// 所以规格可以放在一个 JSON 文件里,URL 只给链接。
//
// 跟 onepage 的 `?src=` 一个规矩:github blob 链接自动转 raw ✓;
// 不许取回环和私网地址(SSRF)✓;体积上限 1MB ✓。
//
// **一份实现** ✓ —— 库自己的 HTTP 层与站里的 worker 都用这个 ✓(别各抄一份 ✓)。
import { ApiError } from '../specs/index.js';
import { toRawGithub } from './onepage.js';

/** 取规格的上限:慢就是慢,不能一直挂着 ✓ */
const SRC_TIMEOUT_MS = 10_000;

/** 最多跟几跳重定向 ✓(每一跳都重新校验 ✓) */
const MAX_HOPS = 3;

/**
 * 这个 host 是不是**私网/环回/链路本地**?⇒ 不能去取 ✓
 *
 * 原先那条正则**漏了 172.16.0.0/12**(整段 RFC1918 ✓)⇒ 云上 VPC 里处处是 ✗
 * ⇒ 改成**按地址段判**(不是字符串前缀 ✓ —— `10.example.com` 那种会误伤 ✓)
 */
export function isPrivateHost(hostname: string): boolean {
  const h = hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (!h) return true; // 没有 host ⇒ 不认 ✓
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local')) return true;
  if (h.includes(':')) {
    // IPv6 ✓
    if (h === '::1' || h === '::') return true;
    if (h.startsWith('::ffff:')) return isPrivateHost(h.slice(7)); // IPv4 映射的 ✓
    const first = h.split(':')[0] ?? '';
    if (/^f[cd]/.test(first)) return true; // fc00::/7 独有地址 ✓
    if (/^fe[89ab]/.test(first)) return true; // fe80::/10 链路本地 ✓
    return false;
  }
  const p = h.split('.').map((x) => Number(x));
  if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b] = p;
  if (a === 0) return true; // 0.0.0.0/8 ✓
  if (a === 10) return true; // 10/8 ✓
  if (a === 127) return true; // 环回 ✓
  if (a === 169 && b === 254) return true; // 链路本地 + 云元数据 ✓
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16/12 ← **原先漏了** ✓
  if (a === 192 && b === 168) return true; // 192.168/16 ✓
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64/10 ✓
  if (a >= 224) return true; // 组播/保留 ✓
  return false;
}

/** 这个 url 能不能去取?⇒ 协议 + host 两道 ✓ */
function assertFetchable(target: string): void {
  let u: URL;
  try {
    u = new URL(target);
  } catch {
    throw new ApiError(400, `"src" is not a valid URL: ${target}`);
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') {
    throw new ApiError(400, `"src" must be http(s), got ${u.protocol}`);
  }
  if (isPrivateHost(u.hostname)) {
    throw new ApiError(400, 'refusing to fetch private/loopback addresses');
  }
}

/**
 * 把 `?src=<url>` 取来的规格折进 `d=` —— 返回一个改好的 URL ✓
 * (取来的 JSON 当成 d= 用 ✓;其余参数:标题、尺寸、风格照旧 ✓)。
 */
export async function resolveSrcSpec(url: URL): Promise<URL> {
  const src = url.searchParams.get('src');
  if (src === null || src === '') return url;
  const raw = toRawGithub(src);
  // **每一跳都重新校验** ✓ —— 公网 URL 302 到 169.254.169.254 那种 ⇒ 挡得住 ✓
  // (原先 `redirect: 'follow'` ⇒ 校验只管**重定向前**那个 URL ⇒ 形同虚设 ✗)
  assertFetchable(raw);
  let up: Response | undefined;
  try {
    let target = raw;
    for (let hop = 0; hop <= MAX_HOPS; hop += 1) {
      const res = await fetch(target, {
        headers: { 'user-agent': 'x-cmd/draw', accept: '*/*' },
        redirect: 'manual', // **不自动跟** ✓ 自己跟,自己校验 ✓
        signal: AbortSignal.timeout(SRC_TIMEOUT_MS),
      });
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location');
        if (!loc) throw new ApiError(502, `upstream ${res.status} without a Location header: ${target}`);
        if (hop === MAX_HOPS) throw new ApiError(502, `too many redirects (>${MAX_HOPS}) for ${raw}`);
        target = new URL(loc, target).toString();
        assertFetchable(target); // 下一跳:协议 + host 再验一遍 ✓
        continue;
      }
      up = res;
      break;
    }
    if (!up) throw new ApiError(502, `too many redirects (>${MAX_HOPS}) for ${raw}`);
  } catch (e) {
    if (e instanceof ApiError) throw e;
    const timedOut = e instanceof Error && (e.name === 'TimeoutError' || e.name === 'AbortError');
    throw new ApiError(
      timedOut ? 504 : 502,
      timedOut
        ? `upstream timed out after ${SRC_TIMEOUT_MS / 1000}s: ${raw}`
        : `upstream fetch failed: ${e instanceof Error ? e.message : 'network error'}`,
    );
  }
  const response: Response = up;
  if (response.status >= 400) {
    throw new ApiError(response.status >= 500 ? 502 : 404, `upstream ${response.status} for ${raw}`);
  }
  const text = await response.text();
  if (text.length > 1024 * 1024) {
    throw new ApiError(413, `upstream spec is ${text.length}B (max 1048576)`);
  }
  let spec: unknown;
  try {
    spec = JSON.parse(text);
  } catch {
    throw new ApiError(400, `upstream spec is not valid JSON: ${raw}`);
  }
  const next = new URL(url);
  next.searchParams.delete('src');
  next.searchParams.set('d', text);
  // 规格文件自己知道是什么图(JSON 里的 type ✓)—— URL 没带 type 就补上 ✓
  // (只给一个文件链接就能画 ✓ —— 这就是 ?src= 的用法 ✓)
  if (!next.searchParams.get('type') && spec && typeof spec === 'object' && typeof (spec as { type?: unknown }).type === 'string') {
    next.searchParams.set('type', (spec as { type: string }).type);
  }
  return next;
}
