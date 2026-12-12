// 散点图(规范 scatter-1):双数值轴 + 虚线网格 + 轴标题,深浅蓝系列,点径交替(每 4 个一个大点)。
// 单系列(x=/y=)无图例;多系列(重复 x=/y= 或 JSON series)右上圆点图例。默认不标数值(轴已可读)。
import type { ScatterSpec, ScatterSeries } from '../specs/index.js';
import { TAB, card } from '../theme.js';
import { esc, fmtNum, LabelPlacer, marksLayer, niceStep, pushLineLabelsAllOrNothing, r2, refLabelReserve, refLineLayer, refLinesOf, reserveBands, reserveEdges, scaleMeta, snap, subtitleBlock, sVar, svgDoc, TAG_RESERVE, textW, titleBlock, trunc, type RenderOpts } from './svg.js';
import { tickColW } from './measure.js';

// 取整量程刻度:数据向下/向上取整到步长(规范 -18..19 → -20..20),刻度线铺满整域
function spanTicks(min: number, max: number, count: number): number[] {
  const step = niceStep((max - min) / count);
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const out: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += step) out.push(snap(v, step));
  return out;
}

// 对数轴刻度:1/2/5 × 10^k(价格这类量级差得远的轴:1 块和 20 块挤在一起就分不开了)
function logTicks(min: number, max: number): number[] {
  const lo = Math.floor(Math.log10(min));
  const hi = Math.ceil(Math.log10(max));
  const out: number[] = [];
  for (let e = lo; e <= hi; e++) {
    for (const m of [1, 2, 5]) {
      const v = m * Math.pow(10, e);
      if (v >= min * 0.999 && v <= max * 1.001) out.push(v);
    }
  }
  return out.length >= 2 ? out : spanTicks(min, max, 4);
}

/**
 * Scatter plot with two numeric axes; negative values allowed.
 */
export function renderScatter(spec: ScatterSpec, o: RenderOpts): string {
  const { width, height, version, skin } = o;
  const series: ScatterSeries[] = spec.series?.length
    ? spec.series
    : [{ name: '', points: spec.points ?? [] }];
  const all = series.flatMap((s) => s.points);
  const xs = all.map((p) => p.x);
  const ys = all.map((p) => p.y);
  const logx = spec.logx === true;
  const xTicks = logx ? logTicks(Math.min(...xs), Math.max(...xs)) : spanTicks(Math.min(...xs), Math.max(...xs), 4);
  const yTicks = spanTicks(Math.min(...ys), Math.max(...ys), 6);
  // 对数轴:量程取数据本身(刻度只是参考线,不能把最远的点切掉)
  const minX = logx ? Math.min(...xs) : xTicks[0];
  const maxX = logx ? Math.max(...xs) : xTicks[xTicks.length - 1];
  const minY = yTicks[0];
  const maxY = yTicks[yTicks.length - 1];
  let peakS = 0;
  let peakP = 0;
  series.forEach((s, si) => s.points.forEach((p, pi) => {
    if (p.y > series[peakS].points[peakP].y) { peakS = si; peakP = pi; }
  }));

  // 几何(规范 920×490 实测):绘图区 92..852 × 90..420,刻度行 y=444,X 标题 y=470。
  // 左内边距 = max(规范 0.1w, 实测刻度列 + 旋转 Y 标题带)—— 长刻度/窄画布不再压轴标题
  const showTitles = width >= 320 && height >= 240;
  const left = Math.round(Math.max(
    width * 0.1,
    tickColW(yTicks, 12, 16) + (showTitles ? width * 0.024 + 14 : 6),
  ));
  // 参考线文案在绘图区右边 —— 先给它腾出位置(否则只能翻到左边跟刻度叠字)
  const right = left + Math.round(width * 0.826) - refLabelReserve(refLinesOf(o));
  const bottom = Math.round(height * 0.857);
  const top = Math.round(height * 0.184);
  const tickY = Math.round(height * 0.906);

  // 对数轴:x 先取 log10 再线性映射(刻度按 1/2/5×10^k 排)
  const px = (x: number): number => {
    if (maxX === minX) return (left + right) / 2;
    if (!logx) return left + ((x - minX) / (maxX - minX)) * (right - left);
    const lx = Math.log10(x);
    const lo = Math.log10(minX);
    const hi = Math.log10(maxX);
    return left + ((lx - lo) / (hi - lo)) * (right - left);
  };
  const py = (y: number): number =>
    maxY === minY ? (top + bottom) / 2 : bottom - ((y - minY) / (maxY - minY)) * (bottom - top);

  const bg = card(width, height, o.skin.rules.canvas === 'plain');
  const parts: string[] = [];

  // 网格 + 刻度(虚线 4 6)
  for (const t of yTicks) {
    const gy = py(t);
    parts.push(`<line x1="${left}" y1="${r2(gy)}" x2="${right}" y2="${r2(gy)}" stroke="var(--d-grid)" stroke-dasharray="4 6"/>`);
    parts.push(`<text x="${r2(left - 16)}" y="${r2(gy + 4)}" text-anchor="end" font-size="13" fill="var(--d-muted)" style="${TAB}">${fmtNum(t)}</text>`);
  }
  for (const t of xTicks) {
    const gx = px(t);
    parts.push(`<line x1="${r2(gx)}" y1="${r2(top)}" x2="${r2(gx)}" y2="${r2(bottom)}" stroke="var(--d-grid)" stroke-dasharray="4 6"/>`);
    parts.push(`<text x="${r2(gx)}" y="${r2(tickY)}" text-anchor="middle" font-size="13" fill="var(--d-muted)" style="${TAB}">${fmtNum(t)}</text>`);
  }
  parts.push(`<line x1="${left}" y1="${r2(bottom)}" x2="${right}" y2="${r2(bottom)}" stroke="var(--d-baseline)" stroke-width="1"/>`);

  // 参考线画在点之下:它是参照,不是数据(散点图的参考线按 y 值画横线)
  if (refLinesOf(o).length) {
    refLineLayer(parts, {
      refs: refLinesOf(o),
      toPixel: py,
      plot: { start: bottom, end: top },
      span: { from: left, to: right },
      orient: 'h',
      width,
      height,
    });
  }

  // 轴标题:画布太小则省(会与刻度挤在一起)
  if (showTitles) {
    parts.push(`<text x="${r2((left + right) / 2)}" y="${r2(height * 0.959)}" text-anchor="middle" font-size="13" fill="var(--d-muted)">${esc(spec.xname ?? spec.unit ?? 'X value')}</text>`);
    parts.push(`<text x="${r2(width * 0.024)}" y="${r2(height / 2)}" text-anchor="middle" font-size="13" fill="var(--d-muted)" transform="rotate(-90 ${r2(width * 0.024)} ${r2(height / 2)})">${esc(spec.yname ?? 'Y value')}</text>`);
  }

  // 数据点:每系列一色,点径交替(每 4 个大点),半透明+白描边
  const num = o.valueLabels ?? 'none';
  const numItems: { px: number; py: number; text: string; isPeak: boolean }[] = [];
  series.forEach((s, si) => {
    const color = sVar(si % skin.series.length);
    s.points.forEach((p, pi) => {
      const isPeak = si === peakS && pi === peakP;
      parts.push(`<circle cx="${r2(px(p.x))}" cy="${r2(py(p.y))}" r="${pi % 4 === 0 ? 7 : 5}" fill="${color}" fill-opacity="0.78" stroke="var(--d-halo)" stroke-width="2"${o.interactive ? ` data-tip="${esc(`${fmtNum(p.x)}${spec.unit ? ' ' + spec.unit : ''} · ${fmtNum(p.y)}`)}" data-series="${si}"` : ''}/>`);
      if (num === 'all' || (num === 'peak' && isPeak)) {
        numItems.push({ px: px(p.x), py: py(p.y), text: fmtNum(p.y), isPeak });
      }
    });
  });
  // 数值标签:全有或全无(num=all 时密集点必撞,整层不标优于重叠)。
  // 预留 Y 刻度带/X 刻度带/图例带与画布边带:标签不得压轴文字、不得出画布
  if (numItems.length > 0) {
    const placer = new LabelPlacer();
    reserveBands(placer, left, right, top, bottom, tickY, spec.series ?? [], right, 24 + 14);
    reserveEdges(placer, width, height);
    pushLineLabelsAllOrNothing(parts, placer, numItems);
  }

  // 点旁边的名字(榜单类散点:名字是信息本身)。放不下就不画 —— 宁可少一个名字,不可叠字。
  const labelled = series.flatMap((sr, si) => sr.points.map((p, pi) => ({ p, si, pi })))
    .filter((it) => !!it.p.label);
  if (labelled.length) {
    const placer = new LabelPlacer();
    reserveBands(placer, left, right, top, bottom, tickY, spec.series ?? [], right, 24 + 14);
    reserveEdges(placer, width, height);
    // 点本身占位:名字不能压在别的点上
    series.forEach((sr) => sr.points.forEach((p) => {
      placer.reserve(px(p.x) - 8, py(p.y) - 8, 16, 16);
    }));
    for (const it of labelled) {
      const lines = (it.p.label as string).split('\n');
      const tw = Math.max(...lines.map((l) => textW(l, 11)));
      const th = lines.length * 13;
      const cx = px(it.p.x);
      const cy = py(it.p.y);
      // 候选位:先右后左,再上/下 —— 挨着的点多了就往空的一边挪
      const cands: [number, number, 'start' | 'end'][] = [
        [cx + 10, cy - th / 2, 'start'],
        [cx - 12 - tw, cy - th / 2, 'end'],
        [cx - tw / 2, cy - 10 - th, 'start'],
        [cx - tw / 2, cy + 10, 'start'],
        [cx + 10, cy - th - 10, 'start'],
        [cx - 12 - tw, cy - th - 10, 'end'],
        [cx + 10, cy + 6, 'start'],
        [cx - 12 - tw, cy + 6, 'end'],
      ];
      for (const [lx, by, anchor] of cands) {
        // 候选位给的是文字的左边缘;占位框按左边缘算,画的时候再按对齐方式收口
        if (!placer.fits(lx, by, tw + 4, th + 2)) continue;
        const tx = anchor === 'end' ? lx + tw : lx;
        lines.forEach((l, li) => {
          parts.push(`<text x="${r2(tx)}" y="${r2(by + 10 + li * 13)}" text-anchor="${anchor}" font-size="11" fill="var(--d-text)" style="${TAB}">${esc(l)}</text>`);
        });
        break;
      }
    }
  }

  // 多系列:右上圆点图例(坐标题基线,与 Edit 角标同排,向左让出角标宽度 #27)
  if (spec.series?.length) {
    let lx = right - TAG_RESERVE;
    const legendY = 24 + 14;
    for (let i = spec.series.length - 1; i >= 0; i--) {
      const name = trunc(spec.series[i].name, 12);
      parts.push(`<text x="${r2(lx)}" y="${r2(legendY)}" text-anchor="end" font-size="13" fill="var(--d-muted)">${esc(name)}</text>`);
      lx -= 12 + name.length * 6.5 + 10;
      parts.push(`<circle cx="${r2(lx)}" cy="${r2(legendY - 4)}" r="5" fill="${sVar(i % skin.series.length)}"/>`);
      lx -= 24;
    }
  }

  // 标注层(散点为双数值锚):锚值直接按量程映射,夹在绘图区内
  if (o.marks && o.marks.length > 0) {
    const mpts = o.marks.map((m) => ({
      x: Math.min(Math.max(px(Number(m.ax)), left), right),
      y: Math.min(Math.max(py(m.ay), top), bottom),
      text: m.text,
    }));
    parts.push(marksLayer(mpts, width));
  }

  // 交互模式:像素↔值的映射(散点图的纵轴不从 0 起 —— 用真实的 minY)
  const dscale = o.interactive ? scaleMeta(minY, bottom, maxY, top, ys) : '';

  return svgDoc(width, height, 'scatter', version, spec.title ?? 'scatter chart', spec, skin, bg + titleBlock(spec.title) + subtitleBlock(spec.subtitle) + dscale + parts.join(''));
}
