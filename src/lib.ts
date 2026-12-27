// npm 库入口(@x-cmd/draw):
//   import { draw } from '@x-cmd/draw';
//   const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });
// 高层 draw() 同步渲染,与 GET /draw?type=... 完全同参同输出,无需网络。
// 亦可直接使用下层解析/渲染/皮肤 API(与线上服务同一套代码)。
export * from './specs/index.js';
export * from './styles/index.js';
export { renderChartFromParams, CHART_KINDS, type ChartKind, type AnySpec } from './render/params-dispatch.js';
export { BASELINE } from './styles/baseline.js';
export { CURRENT_VERSION, resolveVersion, type VersionInfo } from './version.js';
export { renderPie } from './render/pie.js';
export { renderBar } from './render/bar.js';
export { renderBarGrid } from './render/bar-grid.js';
export { renderBarMulti } from './render/bar-grouped.js';
export { renderBarStacked } from './render/bar-stacked.js';
export { renderLine } from './render/line.js';
export { renderLineMulti } from './render/line-multi.js';
export { renderAreaByMode } from './render/area.js';
export { renderRadarByMode } from './render/radar.js';
export { renderHbarByMode } from './render/hbar-spec.js';
export { renderGauge } from './render/gauge.js';
export { renderScatter } from './render/scatter.js';
export { renderCombo } from './render/combo.js';
export { renderQR } from './render/qr.js';
export { parseAnnos, injectAnnos, annoLayer, type Anno } from './render/anno.js';
export {
  globeProjection, globeLandPath, globeCountryPath, globeGraticule, globePoint, globeArc,
  globeAngle, globeCentroid, GLOBE_COUNTRIES, DEFAULT_VIEW,
  type GlobeView, type GlobeCountry,
} from './render/globe-proj.js';
export {
  COUNTRIES, resolveCountry, regionKey, parseRegionKey,
  type CountryKeys,
} from './render/globe-keys.js';
export { parseLadderSpec, ladderSpecFromParams, type LadderSpec, type LadderItem, type LadderSide } from './specs/ladder.js';
export { resolveSrcSpec } from './render/src-spec.js';
export { parseAnimMode, withAnim, withAnimUrl, animMode, type AnimMode } from './render/anim.js';
export { footerUnit, headerMeta, tipUnit, tipHeight, type FooterItem, type TipRow } from './render/units.js';
export { renderSankey } from './render/sankey.js';
export { trimSvgToContent } from './render/svg.js';
export { renderQuadrant } from './render/quadrant.js';
export { renderCompass } from './render/compass.js';
export { renderButterfly } from './render/butterfly.js';
export { renderLadder, renderButterflyLadder } from './render/ladder.js';
export { renderCalendar } from './render/calendar.js';
export { renderTable, tableToGrid, type TableGrid } from './render/table.js';
export { parseTableSpec, tableSpecFromParams } from './specs/table.js';
export { renderStored } from './render/dispatch.js';
// Small helpers that page builders (and the x-cmd-hosted worker) reuse:
export { esc, fmtFull, fmtNum, textW, EDIT_TAG_STRIP_SRC, roundedPath } from './render/svg.js';
// US 各州 GeoJSON(浏览器端 echarts 注册地图要用:运行时那份不带地图数据)
export {
  loadMapGeoJson, loadUsStatesGeoJson, loadWorldSphericalGeoJson,
  WORLD_WRAP_COPIES, worldWrapGeo, worldWrapLayout, worldWrapNeeded,
} from './render/maps.js';
export { parseColor, requireQRText, QR_DEFAULTS } from './render/qr.js';
export { assertDims } from './render/radar.js';
export type { RenderOpts, RefLine } from './render/svg.js';
// 参考线图层:hub 的编辑器与各图种共用同一份画法
export { refLinesOf, refLineLayer, type RefLineLayer } from './render/svg.js';
import { renderFromUrl, type DrawResult } from './render/query.js';
export { renderFromUrl, renderStoredFromUrl, checkSlotColors, refParams as refLinesParam } from './render/query.js';
// echarts 覆盖层:异步(SSR 引擎按需加载),与 GET /draw/echarts 同参同输出
export { renderEchartsFromUrl, renderEchartsOption, mapLayout, mapCanvasHeight, headLayout, HEAD_RULES, MAP_BANDS, ECHARTS_CANVAS, suggestCanvasSize } from './render/echarts-ssr.js';
export type { EchartExtras } from './render/echarts-ssr.js';
// ECharts 模板 + 参数替换:骨架走模板,URL 里只留内容 ⇒ 链接短、光读 URL 就知道图画的是什么
export {
  resolveEchartTemplate,
  echartTemplateCatalog,
  hasEchartTemplate,
} from './render/echart-templates.js';
export type { EchartTemplate, EchartTemplateEntry, EchartTemplateMeta } from './render/echart-templates.js';
// 参数(payload)那一套是**纯函数** ⇒ 浏览器端也能直接 import(编辑器现算参数 ✓)
// 单独一个入口 @x-cmd/draw/templates —— 别把整个渲染库拖进浏览器包 ✗
export { applyPayload, buildPayload, contentOnly, getPath, setPath, parsePath, qEncode, readableUrl, repairEncoded } from './render/echart-payload.js';
// archmap 拓扑图:同步,与 GET /draw/archmap 同参同输出(draw({type:'archmap', n:[...]}) 亦可)
export { renderArchmapFromUrl, parseNodes, parseEdges, parseBoundaries, edgeId } from './render/archmap.js';
export { parseArchmapSpec, applyArchmapPatch, type ArchSpec } from './render/archmap-spec.js';
export { parseScene, defaultResolver, type Scene, type SceneStep, type ScenePulse, type SceneResolver } from './render/scene.js';
export type { ArchNode, ArchEdge, ArchBoundary, NodeType, EdgeVariant, Box, Side, Placed } from './render/archmap.js';
export { renderArchFromUrl, renderArchCore, renderCloudFromUrl, CLOUD_TYPES } from './render/arch.js';
// 摆位引擎的挂载点:库只管把「怎么画」做好,「怎么摆」可以换 ——
// 自带一个通用的实现,站上装的是更好的那个(引擎的选择不是 URL 的一部分)
export {
  gridLayout,
  labelGaps,
  type LayoutEngine,
  type LayoutCtx,
  type LayoutResult,
} from './render/layout.js';
// 布线的挂载点:线怎么走(选面、排端口、走哪条通道)可以换 ——
// 库只管把「怎么画」做好,「怎么走」可以换(引擎的选择不是 URL 的一部分)
export {
  routeEdges,
  routeOrthogonal,
  portAt,
  portOffset,
  segsCross,
  segsOverlap,
  segsMeet,
  PORT_GAP,
  type RoutingEngine,
  type RoutingCtx,
  type RoutingWeights,
  type Drawn,
} from './render/route.js';
// 新图族(timeline/journey/gitgraph/kanban/block/packet/requirement):
// mermaid 的对应图型也走这几台引擎,这里是给调用方(站上/库用户)的入口。
export { renderTimeline, renderTimelineFromUrl } from './render/timeline.js';
export { renderJourney, renderJourneyFromUrl } from './render/journey.js';
export { renderGitGraph, renderGitGraphFromUrl } from './render/gitgraph.js';
export { renderKanban, renderKanbanFromUrl } from './render/kanban.js';
export { renderBlock, renderBlockFromUrl } from './render/block.js';
export { renderPacket, renderPacketFromUrl } from './render/packet.js';
export { renderRequirement, renderRequirementFromUrl } from './render/requirement.js';
// mermaid 语法糖 → draw 的各种图种(/draw/mermaid?m=<mermaid 源码>)
export { renderMermaidFromUrl, parseFlow, mermaidSkinKind, mermaidFamilyOf } from './render/mermaid.js';
export { parseGantt, renderGantt, renderGanttFromUrl } from './render/gantt.js';
export { parseTokei, renderTokeiFromUrl } from './render/tokei.js';
export { renderGantt2FromUrl, renderGantt2Core } from './render/gantt2.js';
export { renderKindFromUrl, KIND_NAMES } from './render/kinds.js';
export { ARCH_TYPES, type HouseTypes } from './render/arch.js';
export { renderSeqFromUrl, renderSeqCore } from './render/seq.js';
export { renderUcFromUrl, renderUcCore } from './render/uc.js';
// mindmap 树形导图:同步,与 GET /draw/mindmap 同参同输出
export { renderMindmapFromUrl } from './render/mindmap.js';
// PNG 导出(x-cmd-hub/draw#24):任意渲染产出的 SVG → 平面化(烘焙) → resvg-wasm 光栅化;
// 异步且 lazy 加载 wasm,库用户不调 png 则零成本;Workers 入口需静态 import wasm 后
// 经 injectResvgWasm 注入(Node/Deno 走 node_modules 文件读取,无需注入)
export { svgToPng, bakeFlatSvg, injectResvgWasm } from './render/png.js';
export type { DrawResult } from './render/query.js';
export {
  CHART_TEMPLATES, fingerprint, canonicalJson,
  type ChartTemplate, type StoredChart,
} from './store.js';

// 对象/查询串/URLSearchParams → DrawResult(同步)。
// 对象值支持数组(重复参数,labels 含逗号时用):
//   draw({ type: 'bar', labels: ['Q1, 2024', 'Q2'], values: [1, 2] })
function toSearchParams(o: Record<string, string | string[]>): URLSearchParams {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(o)) {
    if (Array.isArray(v)) for (const item of v) sp.append(k, item);
    else sp.append(k, v);
  }
  return sp;
}

/**
 * Render a chart to an SVG string — synchronously, with no network access.
 *
 * Params mirror the `GET /draw` query string exactly (`type` required):
 * `labels`/`values` (or `series=`), `t` style family, `scheme`, `w`/`h`, `num`,
 * `title`, `unit`, `v`, and the chart-specific params from the README.
 *
 * @example
 * ```ts
 * import { draw } from "@x-cmd/draw";
 *
 * const { svg, version } = draw({ type: "pie", labels: "A,B", values: "3,2" });
 * draw("?type=bar&labels=Mon,Tue&values=3,5");                        // query string form
 * draw({ type: "bar", labels: ["Q1, 2024", "Q2"], values: [1, 2] });  // arrays = repeated params
 * ```
 *
 * @throws ApiError(400) with a corrective message on bad params
 */
export function draw(params: Record<string, string | string[]> | URLSearchParams | string): DrawResult {
  const sp = typeof params === 'string'
    ? new URLSearchParams(params.startsWith('?') ? params.slice(1) : params)
    : params instanceof URLSearchParams
      ? params
      : toSearchParams(params);
  // renderFromUrl 只读 searchParams;host 用占位符,不发起任何网络请求
  return renderFromUrl(new URL(`https://draw.local/?${sp.toString()}`));
}
export { guardExternalImages, imageAllowed } from './render/image-guard.js';
export { assertSvgSize, MAX_SVG_BYTES } from './render/query.js';
export { guardSvg } from './render/svg-guard.js';
