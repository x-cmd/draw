// 城名摆在哪儿 —— 球面上的排版,两个球共用这一份 ✓
//
// 为什么单独立一份:两个球(气泡球、正射地球)都会撞名
// (上海挨着东京、新加坡挨着孟买 ⇒ 两个名字叠成一团糊字 ✗),
// 避让的规矩得是**一处**,不然两个球摆得不一样。
//
// 规矩:每个名字在点四周挑一个**空位** ——
// 先试正上(惯例),再试斜上、两边、正下……
// 挑第一个**不压着别的名字、也不压着别的点**的位置;
// 哪儿都放不下 ⇒ 这个名字不画(少一个名字好过糊成一团 ✓ —— 读者还能看图猜位置)

// 字宽的度量 —— 跟字体同源(在 styles/inter.ts ✓ 不拖整个 svg.ts 进来 ✓)
import { textW } from '../styles/inter.js';

export interface GlobeCity {
  id: string;
  label: string;
  /** 点的位置 */
  x: number;
  y: number;
  /** 点的半径 */
  r: number;
  /** 点名的(要显眼) */
  hl?: boolean;
}

export interface PlacedLabel {
  /** 文字的锚点 */
  x: number;
  y: number;
  anchor: 'start' | 'middle' | 'end';
  /** 字的盒子(锚点算出来的) */
  box: [number, number, number, number];
  /** 垫在字底下那块的大小 */
  pad: [number, number, number, number];
}

type Box = [number, number, number, number];

/** 两个盒子撞上了吗 */
const hits = (a: Box, b: Box): boolean =>
  !(a[2] <= b[0] || a[0] >= b[2] || a[3] <= b[1] || a[1] >= b[3]);

/**
 * 城名的位置。
 * @param cities 球面上的点(顺序不重要,重要的先摆 —— 点名的、点大的先占好位置)
 * @param fs 字号
 * @param bounds 画布的范围 —— 名字不许跑出画布(球边上那些点,名字得往里放 ✓)
 * @param limit 最多摆几个(球缩得小的时候,名字太多糊成一团 ⇒ 只摆几个 ✓)
 */
export function placeCityLabels(cities: GlobeCity[], fs: number, bounds?: Box, limit = Infinity): Map<string, PlacedLabel | null> {
  const out = new Map<string, PlacedLabel | null>();
  // 重要的先摆:点名的、点大的先占位置,剩下的绕着走
  const order = [...cities].sort((a, b) => (Number(b.hl ?? false) - Number(a.hl ?? false)) || (b.r - a.r));
  const placed: Box[] = [];
  // 点的位置:名字不许压住点(自己的、别人的都不行)
  const dots: Box[] = cities.map((c) => [c.x - c.r - 2, c.y - c.r - 2, c.x + c.r + 2, c.y + c.r + 2]);

  for (const c of order) {
    if (placed.length >= limit) { out.set(c.id, null); continue; }
    const w = textW(c.label, fs);
    // 候选:相对点的偏移 + 文字的锚点(先正上,再斜上,再两边,最后往下)
    const cands: [number, number, 'start' | 'middle' | 'end'][] = [
      [0, -(c.r + fs * 0.95), 'middle'],
      [c.r * 0.8 + 6, -(c.r * 0.8 + fs * 0.85), 'start'],
      [-(c.r * 0.8 + 6), -(c.r * 0.8 + fs * 0.85), 'end'],
      [c.r + 9, -fs * 0.35, 'start'],
      [-(c.r + 9), -fs * 0.35, 'end'],
      [c.r * 0.8 + 6, c.r * 0.8 + fs * 0.75, 'start'],
      [-(c.r * 0.8 + 6), c.r * 0.8 + fs * 0.75, 'end'],
      [0, c.r + fs * 0.95, 'middle'],
    ];
    let done: PlacedLabel | null = null;
    for (const [dx, dy, anchor] of cands) {
      const x = c.x + dx;
      const y = c.y + dy;
      const box: Box = anchor === 'middle'
        ? [x - w / 2, y - fs * 0.8, x + w / 2, y + fs * 0.25]
        : anchor === 'end'
          ? [x - w, y - fs * 0.8, x, y + fs * 0.25]
          : [x, y - fs * 0.8, x + w, y + fs * 0.25];
      if (placed.some((b) => hits(b, box))) continue;
      if (dots.some((d) => hits(d, box))) continue;
      if (bounds && (box[0] < bounds[0] || box[1] < bounds[1] || box[2] > bounds[2] || box[3] > bounds[3])) continue;
      done = {
        x, y, anchor, box,
        // 垫色:字底下那一块(描边被撤掉了 —— 垫色才看得清)
        pad: [box[0] - 4, box[1] - 1, box[2] + 4, box[3] + 1],
      };
      break;
    }
    if (done) placed.push(done.box);
    out.set(c.id, done);
  }
  return out;
}
