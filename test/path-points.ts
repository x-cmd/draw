// 路径上的点 —— 测试用。
//
// 为什么单独一个:布线渲染出来的路径**带圆角**(拐角画成 Q 的弧)⇒ 只按 M/L 切
// 会把圆角漏掉 ⇒ 相邻两点看起来是斜的(其实那段是弧)⇒
// 「不许有斜线」「不许绕远」这些规矩会**误判**。
//
// 这里把每条命令的**终点**都算作路径上的点(圆角的那一段仍然是正交的 ✓)。
export type Pt = [number, number];

/** 每条命令吃几个数 */
const ARGS: Record<string, number> = {
  M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0,
};

/**
 * 路径里的**直线段**(M/L 那些)—— 圆角(Q)与曲线(C)不算:它们本就不是直线。
 *
 * 「这一段是不是正交的」这种规矩只能问直线段 ⇒ 问整条折线会把弧算成斜线 ✗。
 */
export function pathSegments(d: string): { a: Pt; b: Pt }[] {
  const segs: { a: Pt; b: Pt }[] = [];
  let cx = 0;
  let cy = 0;
  const cmds = [...d.matchAll(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi)];
  for (const c of cmds) {
    const cmd = c[1]!.toUpperCase();
    const nums = (c[2]!.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) ?? []).map(Number);
    if (cmd === 'Z') continue;
    if (cmd === 'H') {
      if (!nums.length) continue;
      const nx = nums[nums.length - 1]!;
      segs.push({ a: [cx, cy], b: [nx, cy] });
      cx = nx;
      continue;
    }
    if (cmd === 'V') {
      if (!nums.length) continue;
      const ny = nums[nums.length - 1]!;
      segs.push({ a: [cx, cy], b: [cx, ny] });
      cy = ny;
      continue;
    }
    const pairs = Math.floor(nums.length / 2);
    if (!pairs) continue;
    if (cmd === 'M' || cmd === 'L') {
      for (let i = 0; i < pairs; i++) {
        const nx = nums[i * 2]!;
        const ny = nums[i * 2 + 1]!;
        // M 的第一个数对是「移过去」,不算一段;后面的是隐式 lineto
        if (cmd === 'L' || i > 0) segs.push({ a: [cx, cy], b: [nx, ny] });
        cx = nx;
        cy = ny;
      }
      continue;
    }
    // 曲线/弧:终点是当前位置,但不产生直线段
    const e = nums.length - 2;
    cx = nums[e]!;
    cy = nums[e + 1]!;
  }
  return segs;
}

/**
 * 从 d 里取出路径上的点(按出现顺序)。
 *
 * @param d 路径数据
 */
export function pathPoints(d: string): Pt[] {
  const out: Pt[] = [];
  let cx = 0;
  let cy = 0;
  const cmds = [...d.matchAll(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi)];
  for (const c of cmds) {
    const cmd = c[1]!.toUpperCase();
    const n = ARGS[cmd];
    if (n === undefined) continue;
    const nums = (c[2]!.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) ?? []).map(Number);
    if (cmd === 'Z') continue;
    if (cmd === 'H') {
      if (!nums.length) continue;
      cx = nums[nums.length - 1]!;
      out.push([cx, cy]);
      continue;
    }
    if (cmd === 'V') {
      if (!nums.length) continue;
      cy = nums[nums.length - 1]!;
      out.push([cx, cy]);
      continue;
    }
    const pairs = Math.floor(nums.length / 2);
    if (!pairs) continue;
    if (cmd === 'M' || cmd === 'L') {
      // 一串数对 = 隐式 lineto ⇒ 全是路径上的点
      for (let i = 0; i < pairs; i++) {
        cx = nums[i * 2]!;
        cy = nums[i * 2 + 1]!;
        out.push([cx, cy]);
      }
      continue;
    }
    // 曲线/弧:控制点不算,终点算
    const e = nums.length - 2;
    cx = nums[e]!;
    cy = nums[e + 1]!;
    out.push([cx, cy]);
  }
  return out;
}
