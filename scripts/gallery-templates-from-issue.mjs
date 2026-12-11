// 把 x-cmd/gallery#19 里的那些例子**变成模板** ⇒ 链接短下来 ✓
//
// 那批例子的链接是整份 ECharts option 塞进 URL —— 3.6KB~29KB ⇒ 贴不出去、显示不出来 ✗
//
// 做法(与手工写的模板同一套):
//   模板 = 例子那份 option(**原样** ⇒ 渲染出来一模一样 ✓)
//        + $tpl.content(内容都在哪些路径上)
//   参数 = 那些路径上的值 ⇒ URL 里只剩内容 ⇒ 短 ✓
//
//   node scripts/gallery-templates-from-issue.mjs            写模板 + 打印映射
//   node scripts/gallery-templates-from-issue.mjs --map out  只打印映射(改评论时用)
//
// 源:github.com/x-cmd/gallery 的 issue #19(逐条评论里的图)
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

// 参数(payload)那一套是**纯函数** —— 直接用库里那份 ✓
const { repairEncoded } = await import(join(dirname(fileURLToPath(import.meta.url)), '..', 'dist/render/echart-payload.js'));

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, '.x-cmd', 'clawhub', 'gallery', 'echart');
const ISSUE = 'x-cmd/gallery';
const NUMBER = 19;

/** 每个例子的名字(标题是中文 ⇒ 文件名得给个能搜的英文/拼音之外的关键词 ✓) */
const NAMES = [
  'scatter-ai-jobs', 'scatter-ai-decomposition', 'scatter-agent-models', 'scatter-compression',
  'line-hdi-china', 'line-hdi-global', 'candlestick-stock', 'heatmap-chess-endgame',
  'scatter-exercise-fatigue', 'bar-calorie-range', 'scatter-calorie-food', 'scatter-llm-latency',
  'boxplot-inference', 'scatter-terminals', 'line-grid-power', 'line-stack-lifecycle',
  'line-activity-risk', 'bar-language-popularity', 'scatter-diff-tour', 'river-keywords',
  'map-latency', 'map-cables', 'heatmap-release-hours', 'heatmap-agent-rank',
  'heatmap-cost-city', 'boxplot-ozone', 'line-photochemistry', 'heatmap-city-breath', 'line-map-wilderness',
];

const CATS = {
  'scatter-': 'relation', 'line-': 'trend', 'bar-': 'compare', 'heatmap-': 'relation',
  'candlestick-': 'finance', 'boxplot-': 'relation', 'river-': 'trend', 'map-': 'relation',
};

const KEYWORDS = {
  'scatter-ai-jobs': ['AI', '职业', '冲击', '薪资', 'jobs', 'career'],
  'scatter-ai-decomposition': ['AI', '拆解', '象限', 'decomposition'],
  'scatter-agent-models': ['agent', '模型', '成本', '通过率', 'pareto', 'benchmark'],
  'scatter-compression': ['压缩', '速度', '比率', 'compression', 'benchmark'],
  'line-hdi-china': ['人类发展指数', 'HDI', '中国', '趋势', 'trend'],
  'line-hdi-global': ['人类发展指数', 'HDI', '全球', '外推', 'trend'],
  'candlestick-stock': ['K线', '蜡烛图', '股价', '行情', 'candlestick', 'ohlc'],
  'heatmap-chess-endgame': ['残局', '棋盘', 'chess', 'heatmap'],
  'scatter-exercise-fatigue': ['运动', '疲劳', '热量', 'exercise', 'scatter'],
  'bar-calorie-range': ['热量', '区间', '运动', 'calorie', 'range'],
  'scatter-calorie-food': ['热量', '饮食', '慢跑', 'calorie', 'food'],
  'scatter-llm-latency': ['大模型', '首答案', '延迟', 'llm', 'latency'],
  'boxplot-inference': ['推理模式', '分布', 'boxplot', 'inference'],
  'scatter-terminals': ['终端', '评分', 'terminal', 'scatter'],
  'line-grid-power': ['电网', '出力', '电价', 'power', 'grid'],
  'line-stack-lifecycle': ['生命周期', '维护期', '生态', 'lifecycle', 'stack'],
  'line-activity-risk': ['剧烈活动', '死亡风险', 'activity', 'risk'],
  'bar-language-popularity': ['语言', '热度', '热度变化', 'language', 'popularity'],
  'scatter-diff-tour': ['diff', 'tour', '走查', 'diff'],
  'river-keywords': ['主题河', '关键词', 'HN', 'themeriver', 'stream'],
  'map-latency': ['延迟', '全球', 'ping', 'map', 'latency'],
  'map-cables': ['海缆', '登陆点', 'cable', 'map'],
  'heatmap-release-hours': ['发版', '时段', '星期', 'release', 'heatmap'],
  'heatmap-agent-rank': ['agent', '排名', '通过率', 'rank', 'heatmap'],
  'heatmap-cost-city': ['账单', '城市', '冷热图', 'cost', 'city', 'heatmap'],
  'boxplot-ozone': ['臭氧', '紫外线', 'ozone', 'boxplot'],
  'line-photochemistry': ['光化学', '接力', 'photochemistry'],
  'heatmap-city-breath': ['城市', '呼吸', '热力图', 'breath', 'heatmap'],
  'line-map-wilderness': ['地图', '荒野', 'GTA', 'map', 'wild'],
};

/** 少数几个例子的名字要人起(标题是中文 ⇒ 自动起的名没词 ✗)—— 按评论 id 记 ✓ */
const NAME_OVERRIDE = {
  7552071265: 'timeline-riemann',
  7552010585: 'diagram-price-attribution',
  7552094669: 'climate-risk-zones',
  7552356971: 'map-latency-cn',
};


/** 评论里所有 echarts 的链接(参数顺序不限 ✓ 括号配平 ✓) */
function echartsUrls(body) {
  const out = [];
  const re = /https:\/\/(?:www\.)?x-cmd\.com\/draw\/(?:explore\/)?echarts\?/g;
  let m;
  while ((m = re.exec(body))) {
    let k = m.index + m[0].length;
    let depth = 0;
    while (k < body.length) {
      const c = body[k];
      if (c === '(') depth += 1;
      else if (c === ')') {
        if (depth === 0) break;
        depth -= 1;
      } else if (c === ' ' || c === '\n') break;
      k += 1;
    }
    out.push(body.slice(m.index, k));
    re.lastIndex = k;
  }
  return out;
}

/* ── 取那些例子 ──────────────────────────────────────────────────────── */

function comments() {
  const out = execFileSync('gh', ['api', `repos/${ISSUE}/issues/${NUMBER}/comments`, '--paginate'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return JSON.parse(out);
}

/** markdown 里取 URL:括号配平(URL 里可能有裸的 '(' ')') */
function grab(body, prefix) {
  const found = [];
  let i = 0;
  for (;;) {
    const j = body.indexOf(prefix, i);
    if (j < 0) break;
    let k = j + prefix.length;
    let depth = 0;
    while (k < body.length) {
      const c = body[k];
      if (c === '(') depth += 1;
      else if (c === ')') {
        if (depth === 0) break;
        depth -= 1;
      }
      k += 1;
    }
    found.push(body.slice(j, k));
    i = k;
  }
  return found;
}

/** 原链接上的画布与明暗 —— 新链接得跟着走(布局是按那个尺寸排的 ✓) */
function extraParams(url) {
  const q = url.split('?', 2)[1] ?? '';
  const keep = ['w', 'h', 'scheme', 't', 'v'];
  const parts = [];
  for (const key of keep) {
    const m = new RegExp(`(?:^|&)${key}=([^&]*)`).exec(q);
    if (m) parts.push(`${key}=${m[1]}`);
  }
  return parts.length ? `&${parts.join('&')}` : '';
}

function decodeOption(url) {
  // 参数顺序不限 ⇒ 走 URLSearchParams(跟 server 那边一样 ✓ '+' 当空格 ✓)
  const q = url.split('?', 2)[1] ?? '';
  let d = new URLSearchParams(q).get('d') ?? '';
  for (let i = 0; i < 3; i += 1) {
    try {
      const obj = JSON.parse(d);
      // ⚠️ JSON 能 parse **不代表**解干净了 ✓
      //   链接被编码过两遍时(那批例子里就有 ✓)解一层之后 JSON 照样成立 ✓
      //   但值里还留着 "%230E141B"(该是 "#0E141B" ✓)、"%3F"(该是 "?" ✓)
      //   ⇒ 颜色认不出来(底色没了 ✓)、文字里冒出 %3F ⇒ **看着就是乱码** ✓
      // ⇒ 解到"不再变"为止 ✓
      return repairEncoded(obj);
    } catch {
      d = decodeURIComponent(d);
    }
  }
  return null;
}

/* ── 内容在哪些路径上(人能看见的字 + 数值) ──────────────────────────── */

function contentPaths(o) {
  const paths = [];
  const title = o.title;
  if (title && typeof title === 'object' && !Array.isArray(title)) {
    if (typeof title.text === 'string') paths.push('title.text');
    if (typeof title.subtext === 'string') paths.push('title.subtext');
  }
  for (const key of ['xAxis', 'yAxis', 'radiusAxis', 'angleAxis', 'singleAxis']) {
    const ax = o[key];
    if (!ax) continue;
    const list = Array.isArray(ax) ? ax : [ax];
    list.forEach((one, i) => {
      if (!one || typeof one !== 'object') return;
      const pre = Array.isArray(ax) ? `${key}[${i}]` : key;
      if (Array.isArray(one.data)) paths.push(`${pre}.data`);
      if (typeof one.name === 'string') paths.push(`${pre}.name`);
    });
  }
  const series = Array.isArray(o.series) ? o.series : o.series ? [o.series] : [];
  series.forEach((s, i) => {
    if (!s || typeof s !== 'object') return;
    if (typeof s.name === 'string') paths.push(`series[${i}].name`);
    if (typeof s.type === 'string') paths.push(`series[${i}].type`);
    paths.push(...seriesDataPaths(s, i));
    if (s.links !== undefined) paths.push(`series[${i}].links`);
  });
  if (o.radar && Array.isArray(o.radar.indicator)) paths.push('radar.indicator');
  if (o.legend && typeof o.legend === 'object' && Array.isArray(o.legend.data)) paths.push('legend.data');
  const graphic = Array.isArray(o.graphic) ? o.graphic : o.graphic ? [o.graphic] : [];
  graphic.forEach((g, i) => {
    if (g && typeof g === 'object' && g.style && typeof g.style === 'object' && typeof g.style.text === 'string') {
      paths.push(`graphic[${i}].style.text`);
    }
  });
  if (o.visualMap && typeof o.visualMap === 'object' && Array.isArray(o.visualMap.text)) paths.push('visualMap.text');
  return paths;
}


/** 一条系列的 data 数组:哪些是**内容**,哪些是**装饰** */
const CONTENT_KEYS = ['name', 'value', 'x', 'y'];

/**
 * 数据的路径。
 *
 * 整份带上(`series[i].data`)最省事 —— 但如果那些点里塞着**装饰**
 * (每个职业一枚图标、一堆配色与标签)⇒ 装饰也跟着进了 URL ⇒ 白搭 ✗
 * ⇒ 装饰占大头时,**逐项只带内容那几项**(名字与数值),装饰留在模板里 ✓
 */
function seriesDataPaths(s, i) {
  const data = s.data;
  if (data === undefined) return [];
  if (!Array.isArray(data) || !data.length) return [`series[${i}].data`];
  // 海岸线那类**几何**:一串 [经度,纬度] 且点很多 ⇒ 是底图不是数据 ⇒ 不进 URL ✓
  // (真实的折线数据是裸数字或点名对象,不是这种 ✗)
  if (data.length > 100 && data.every((x) => x === null || (Array.isArray(x) && x.length === 2 && x.every((n) => typeof n === 'number' || n === null)))) {
    return [];
  }
  if (!data.every((x) => x && typeof x === 'object' && !Array.isArray(x))) return [`series[${i}].data`];
  let content = 0;
  let total = 0;
  for (const it of data) {
    for (const [k, v] of Object.entries(it)) {
      const sz = JSON.stringify(v).length;
      total += sz;
      if (CONTENT_KEYS.includes(k)) content += sz;
    }
  }
  if (content >= total * 0.6) return [`series[${i}].data`];
  const out = [];
  data.forEach((it, j) => {
    for (const k of Object.keys(it)) {
      if (CONTENT_KEYS.includes(k)) out.push(`series[${i}].data[${j}].${k}`);
    }
  });
  return out;
}

/* ── 走起 ────────────────────────────────────────────────────────────── */

const cs = comments();
const examples = [];
for (const c of cs) {
  // 图的链接与编辑器的链接都算(有的评论只贴了编辑器那个 ✗)
  // **参数顺序不限**:有的链接是 ?w=720&h=650&d=… ✗
  // 已经换成模板版的(tpl=)跳过 —— 它的 d= 是**参数**不是 option ✓
  const urls = [...new Set(echartsUrls(c.body).filter((u) => !u.includes('tpl=')))];
  if (!urls.length) continue;
  const opt = decodeOption(urls[0]);
  if (!opt) continue;
  const key = JSON.stringify(opt);
  const seen = examples.find((e) => e.key === key);
  if (seen) { seen.commentIds.push(c.id); seen.url = urls[0]; continue; }
  examples.push({ commentId: c.id, commentIds: [c.id], url: urls[0], opt, key });
}

if (!examples.length) throw new Error('一个例子都没取到');

// 名字按**评论 id**记 —— 例子收集的顺序会变(同一张图在两条评论里各贴一次 ⇒ 去重后变了 ✓)
// 按下标取名字会把名字张冠李戴 ✗ ⇒ 名字得认评论 id ✓
const NAME_BY_COMMENT = new Map();
{
  // 已有模板里带着它来自哪条评论(§ 里的 source ✓)⇒ 先把老名字捡回来 ✓
  const dir = OUT;
  if (existsSync(dir)) {
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.echart.json')) continue;
      const raw = JSON.parse(readFileSync(join(dir, f), 'utf8'));
      const src = raw?.$tpl?.source ?? '';
      const m = /comment (\d+)/.exec(src);
      if (m) NAME_BY_COMMENT.set(m[1], f.replace('.echart.json', ''));
    }
  }
  // 新出现的评论 ⇒ 按标题起个名(取不到就按序号 ✗ 但至少不重名 ✓)
  let seq = 0;
  for (const ex of examples) {
    for (const cid of ex.commentIds) {
      if (NAME_OVERRIDE[cid]) { NAME_BY_COMMENT.set(String(cid), NAME_OVERRIDE[cid]); continue; }
      if (NAME_BY_COMMENT.has(String(cid))) continue;
      const t = ex.opt.title && typeof ex.opt.title === 'object' ? String(ex.opt.title.text ?? '') : '';
      const slug = t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24);
      NAME_BY_COMMENT.set(String(cid), slug ? `chart-${slug}` : `chart-${String(seq).padStart(2, '0')}`);
      seq += 1;
    }
  }
}

const map = [];
examples.forEach((ex) => {
  const name = NAME_BY_COMMENT.get(String(ex.commentIds[0]));
  if (!name) throw new Error(`例子 ${ex.commentIds[0]} 没有名字`);
  // 只留**option 里真有的**那些路径(有的路径指向的位置不存在 ✗ ⇒ 留着会让参数指向虚空 ✓)
  const content = contentPaths(ex.opt).filter((p) => {
    const segs = p.replace(/\[(\d+)\]/g, '.$1').split('.');
    let cur = ex.opt;
    for (const seg of segs) {
      if (cur === null || cur === undefined || typeof cur !== 'object') return false;
      cur = cur[seg];
    }
    return cur !== undefined;
  });
  if (!content.length) throw new Error(`${name}: 一条内容路径都没找出来`);
  const title = ex.opt.title && typeof ex.opt.title === 'object' ? ex.opt.title.text : '';
  const cat = CATS[Object.keys(CATS).find((k) => name.startsWith(k)) ?? ''] ?? 'other';
  const tpl = {
    $tpl: {
      title: typeof title === 'string' ? title : name,
      cat,
      keywords: KEYWORDS[name] ?? [name],
      desc: `来自 x-cmd/gallery#19 的例子:${typeof title === 'string' ? title : name}。`,
      content,
      source: `x-cmd/gallery#19 (comment ${ex.commentId})`,
    },
    ...ex.opt,
  };
  // 参数 = 那些路径上的值
  const payload = {};
  for (const p of content) {
    const segs = p.replace(/\[(\d+)\]/g, '.$1').split('.');
    let cur = ex.opt;
    let ok = true;
    for (const s of segs) {
      if (cur === null || cur === undefined || typeof cur !== 'object') { ok = false; break; }
      cur = cur[s];
    }
    if (ok && cur !== undefined) payload[p] = cur;
  }
  const extra = extraParams(ex.url);
  const q = `tpl=${name}&d=${encodeURIComponent(JSON.stringify(payload))}${extra}`;
  map.push({
    name,
    commentId: ex.commentId,
    commentIds: ex.commentIds,
    title: typeof title === 'string' ? title : name,
    oldUrl: ex.url,
    oldLen: ex.url.length,
    newUrl: `https://www.x-cmd.com/draw/echarts?${q}`,
    newLen: `https://www.x-cmd.com/draw/echarts?${q}`.length,
    payloadLen: JSON.stringify(payload).length,
    payload,
    paths: Object.entries(payload).map(([k,v]) => [k, JSON.stringify(v).length]).sort((a,b)=>b[1]-a[1]).slice(0,8),
    content: content.length,
  });

  if (process.argv.includes('--map')) return;
  const file = join(OUT, `${name}.echart.json`);
  writeFileSync(file, JSON.stringify(tpl, null, 2) + '\n');
  const readme = `# ${typeof title === 'string' ? title : name}(${name})

来自 [x-cmd/gallery#19](https://github.com/x-cmd/gallery/issues/19) 的例子 —— 原来那条链接把整份 option 塞进 URL
(${ex.url.length.toLocaleString('en-US')} 字符,贴不出去),现在走模板:**骨架在服务端,链接里只留内容** ✓
(这条链接 ${`https://www.x-cmd.com/draw/echarts?tpl=${name}&d=<参数>`} ≈ ${Math.round(map.at(-1).newLen / 100) * 100} 字符量级 ✓)

## 参数:内容都在这几条路径上

${content.map((p) => `- \`${p}\``).join('\n')}

> 这几条**不管改没改都带上** ⇒ 链接自带全部可见文字与数值 ⇒ 读到链接的人(AI 或人)不用翻模板就知道这张图画的是什么 ✓

## 完整示例

<!-- example:start -->
<!-- example:end -->

## 用法

\`\`\`
https://www.x-cmd.com/draw/echarts?tpl=${name}&d=<把上面那份 JSON 百分号编码>
\`\`\`
`;
  writeFileSync(join(OUT, `${name}.README.md`), readme);
});

if (process.argv.includes('--map')) {
  const outFile = process.argv[process.argv.indexOf('--map') + 1];
  if (outFile) writeFileSync(outFile, JSON.stringify(map, null, 2));
} else {
  console.log(`写了 ${examples.length} 个模板 ⇒ ${OUT}`);
}
console.log('\n名字'.padEnd(26) + '旧链接'.padStart(8) + '新链接'.padStart(8) + '参数'.padStart(8) + '  标题');
for (const m of map) {
  console.log(m.name.padEnd(26) + String(m.oldLen).padStart(8) + String(m.newLen).padStart(8) + String(m.payloadLen).padStart(8) + '  ' + m.title.slice(0, 26));
}
const totalOld = map.reduce((a, b) => a + b.oldLen, 0);
const totalNew = map.reduce((a, b) => a + b.newLen, 0);
console.log(`\n合计:${totalOld.toLocaleString('en-US')} → ${totalNew.toLocaleString('en-US')} 字符(短 ${(100 - (totalNew / totalOld) * 100).toFixed(0)}%)`);
