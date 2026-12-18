// ECharts **模板** —— 骨架(配色/网格/轴/系列结构)放服务端,内容放 URL
//
// 为什么要有这一层:
//   一张图整个塞进 URL ⇒ URL 长到没法贴(github issue 正文里根本显示不出来
//   —— x-cmd/gallery#19 那批例子,单个 d= 就是 3KB~15KB ⇒ 链接全废 ✓)
//   而模板把**体积大头**留在服务端,URL 里只留**内容**
//   (标题、副标题、类目、系列名、每一个数值、来源脚注)
//   ⇒ URL 短到能贴 ✓ 而且**光读 URL 就知道这张图画的是什么** ✓
//
// 模板放在哪儿:仓库的 .x-cmd/clawhub/gallery/echart/ ✓
//   (那儿是 skill 的模板仓 —— 将来整个打包成 skill,让生图 AI 自己决定:
//    用模板+打补丁,还是直接改模板)
//   打包进本库的那份由 scripts/gallery-templates.mjs 生成 ✓
//   ⇒ 渲染不依赖网络 ✓(CLI/离线/Worker 都一样 ✓)
//
// 样式叠加(多模板合并):<name>.<style>.style.echart.json
//   tpl=trend-line          ⇒ 基础模板
//   tpl=trend-line.compact  ⇒ 基础模板 + 样式层(路径 → 值,同参数那一套)
//   tpl=trend-line.a.b      ⇒ 逐层叠加(base.a、base.a.b 各一层 ✓)
//
// 参数(payload)那一套在 ./echart-payload.ts(纯函数 ✓ 浏览器端也能用 ✓)
import { ApiError } from '../specs/index.js';
import { ECHART_TEMPLATES, ECHART_TEMPLATE_STYLES, ECHART_TEMPLATE_PORTRAITS } from './vendor/echart-templates.js';
import { applyPayload, repairEncoded } from './echart-payload.js';

type Obj = Record<string, unknown>;

/** 模板的元信息(存在模板文件的 `$tpl` 里 ✓) */
export interface EchartTemplateMeta {
  /** 人看的名字 */
  title?: string;
  /** 归类(统计/趋势/关系/… —— 站点上的筛选条按它分 ✓) */
  cat?: string;
  /** 关键词 —— skill 靠它在 index.tsv 里找图 ✓ */
  keywords?: string[];
  /** 一句话说明:这张模板适合画什么 */
  desc?: string;
  /** **内容都在哪些路径上**(标题/类目/系列名/数值/脚注…) */
  content?: string[];
  /** 附带的样式层(文件名: <name>.<style>.style.echart.json) */
  styles?: string[];
  /** 建议画布(宽,高)—— URL 没给 w/h 时用它 ✓(时间线那种天生扁的图) */
  size?: [number, number];
  /**
   * **竖版(m=1)的专用改法** —— 路径 → 值 ✓(同参数那一套 ✓)
   *
   * 有些图天生是横的(时间线、示意图 ✓)—— 拉成竖的 ⇒ 那些标注挤成一团 ✗
   * ⇒ 模板自己给一份竖版的排版 ✓(横竖两份,各合适 ✓)
   *
   * `false` = **这张图没有竖版** ⇒ 竖版请求就按它自己的画布画(横的 ✓)
   *   —— 宁可横着,也不要挤成一团 ✗
   *
   * `'scale'` = **纯示意图**(框与字都是按像素写死的 ✓)
   *   ⇒ 竖版下**等比缩**到宽度、垂直居中 ✓ —— 比例不变 ⇒ 谁都不挤 ✓
   */
  portrait?: Record<string, unknown> | false | 'scale';
}

export interface EchartTemplate {
  /** 模板 id(文件名去后缀) */
  id: string;
  meta: EchartTemplateMeta;
  /** 基础 option(已叠上样式层 ✓) */
  option: Obj;
  /**
   * **竖版那一稿**(有就是重新设计过的 ✓)
   * —— 手机上排不下 ⇒ 缩放救不了 ⇒ 得另画一份 ✓
   */
  portraitOption?: Obj;
  /**
   * **竖版稿自己的元信息** ✓
   *
   * 它的 `content` 是**竖版稿那些路径**(与基础模板**不是一套** ✓)
   * ⇒ 渲染竖版时,参数**只贴它声明的那些路径** ✓
   *   (基础模板的路径贴进来 ⇒ 意思对不上 ⇒ **串味** ✗)
   */
  portraitMeta?: EchartTemplateMeta;
}

export interface EchartTemplateEntry {
  id: string;
  title: string;
  cat: string;
  keywords: string[];
  desc: string;
  content: string[];
  styles: string[];
  size?: [number, number];
}

/** 模板表(生成物 ✓ —— 别手改) */
const REGISTRY = ECHART_TEMPLATES as unknown as Record<string, { option: Obj; meta?: EchartTemplateMeta }>;
/** 样式层表:链 id(如 "trend-line.compact")→ 路径→值 */
const STYLES = ECHART_TEMPLATE_STYLES as Record<string, Record<string, unknown>>;
/**
 * **竖版那一稿**:模板名 → { option, meta } ✓
 * (手机版的排版要**重新设计** ✓ —— 缩放解决不了 ✓)
 */
const PORTRAITS = ECHART_TEMPLATE_PORTRAITS as unknown as Record<string, { option: Obj; meta?: EchartTemplateMeta }>;

/** 模板清单 —— 给站点(筛选/挑选)和 skill(index.tsv)用 ✓ */
export function echartTemplateCatalog(): EchartTemplateEntry[] {
  return Object.entries(REGISTRY).map(([id, t]) => ({
    id,
    title: t.meta?.title ?? id,
    cat: t.meta?.cat ?? 'other',
    keywords: t.meta?.keywords ?? [],
    desc: t.meta?.desc ?? '',
    content: t.meta?.content ?? [],
    styles: t.meta?.styles ?? [],
    size: t.meta?.size,
  }));
}

/**
 * 取一个模板(带样式层)。
 *
 * `tpl=trend-line` / `tpl=trend-line.compact` / `tpl=trend-line.compact.flat`
 */
export function resolveEchartTemplate(id: string, portraitVariant?: string): EchartTemplate {
  const parts = id.split('.').filter((p) => p !== '');
  const baseId = parts[0];
  const base = baseId ? REGISTRY[baseId] : undefined;
  if (!base) {
    const names = Object.keys(REGISTRY).slice(0, 12).join(', ');
    throw new ApiError(400, `unknown template "${id}"; known templates: ${names}`);
  }
  // 模板里的值可能带着**双重编码**的痕迹("%230E141B" ⇒ 本该是 "#0E141B" ✓)
  //   —— 那批例子的链接被编码过两遍 ⇒ 解一层之后还留着 %XX ⇒
  //   颜色认不出来、文字里冒出 %3F ⇒ **看着就是乱码** ✓
  // ⇒ 还原了再用 ✓(样式层叠上来之前 ✓)
  const option = repairEncoded(structuredClone(base.option)) as Obj;
  // 样式层逐层叠:base.s1、base.s1.s2 …… 有一层就叠一层 ✓
  let hit = false;
  for (let i = 1; i < parts.length; i += 1) {
    const chain = parts.slice(0, i + 1).join('.');
    const style = STYLES[chain];
    if (!style) continue;
    hit = true;
    applyPayload(option, style);
  }
  if (parts.length > 1 && !hit) {
    throw new ApiError(400, `unknown template style "${id}"; the styles of "${baseId}" are: ${(base.meta?.styles ?? []).join(', ') || '(none)'}`);
  }
  // **竖版那一稿**:有就用它(排版整个换掉 ✓)
  //   (变体:PORTRAITS 里 "<名字>.<变体>" ✓ —— 例如倒 L 形那一稿 ✓)
  // 竖版稿:默认那份 ✓ 或指定变体那份 ✓(pv=… ✓)
  const entry = portraitVariant ? PORTRAITS[`${baseId}.${portraitVariant}`] : PORTRAITS[baseId];
  return {
    id,
    meta: base.meta ?? {},
    option,
    portraitOption: entry ? repairEncoded(structuredClone(entry.option)) as Obj : undefined,
    portraitMeta: entry?.meta,
  };
}

/** 模板 id 合不合法(站点拼 URL 前先问一句 ✓) */
export function hasEchartTemplate(id: string): boolean {
  try {
    resolveEchartTemplate(id);
    return true;
  } catch {
    return false;
  }
}
