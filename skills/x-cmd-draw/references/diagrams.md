# 结构图与专用文本图语法

需要编写架构、时序、UML、项目统计、甘特、Mermaid 或思维导图时读取。

## 最小可运行示例

以下示例取自仓库现有文档与配方，均已实测返回 200 且包含 `<svg>`。

### seq

```text
https://x-cmd.com/draw/seq?n=client;fe;Client;;r0c0&n=worker;be;Worker;;r0c1&n=origin;svc;Origin;;r0c2&e=client;worker;GET&e=worker;origin;Fetch&e=origin;worker;SVG;dash&e=worker;client;SVG;dash&title=Sequence
```

### erd

```text
https://x-cmd.com/draw/erd?n=users;table;users;;r0c0&n=orders;table;orders;;r1c0&n=items;table;order_items;;r2c0&e=users;orders;1:N&e=orders;items;1:N&title=Schema%20map&w=760
```

### class

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%0Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%0Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%0Aversion:%20number%0AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

### mermaid

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

### gantt

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

### mindmap

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

## 1. 结构图：统一节点与连线语法

架构图（arch2 / archmap）、时序图（seq）、用例图（uc）、数据流（dataflow）、生命周期（lifecycle）、ERD、类图（class）读同样三组参数：

```
n=id;type;label[;sub][;pos]     节点（可重复）
e=from;to[;label][;variant]      边（可重复）
b=label;id id …                  分组/边界（可重复）
```

- **id**：字母数字点横线下划线，不能以标点开头；`e=`、`b=` 里用它指代。
- **type**：每种图各一套词汇，决定颜色、角标和形状；用错了是 400，错误里带着它认识的那几个。
- **label**：大字；**sub**：小字，`%0A` 断行，ERD 字段表、类图成员表靠它。
- **pos**：可省。格子 `r0c1`、跨格 `r0c1w2` / `r1c0h2`；像素 `p40,80[,120x48]`。不写就由引擎按书写顺序布局。
- **variant**：archmap/arch2 与四种新图种用 `main`（主流程）/ `dash`（次要）；seq 用结尾一段 `dash` 表示回信；uc 用 `<<include>>` 标签表示虚线依赖。
- **b=**：把已有 id 框成一组（系统边界、泳道），可写多次；它不替你建节点。

| 路径 | 节点类型 |
|---|---|
| `/draw/arch2` `/draw/archmap` `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` |
| `/draw/uc` | `actor` `uc` |
| `/draw/dataflow` | `process` `store` `source` `sink` |
| `/draw/lifecycle` | `state` `decision` `terminal` |
| `/draw/erd` | `table` `view` |
| `/draw/class` | `class` `iface` `enum` |

架构图词汇：`fe` 前端、`be` 后端、`db` 数据库、`cloud` 云服务、`sec` 安全、`bus` 消息、`svc` 通用服务、`ext` 外部系统。

```
https://x-cmd.com/draw/arch2?n=web;fe;Web app;your browser;r0c0&n=api;be;API;Cloudflare Worker;r0c1&e=web;api;GET /draw?type=pie
```

各图种的关键差异：

- **seq**：参与方按 `n=` 出现顺序从左到右排；`e=from;to` 按时间先后写，回信在 label 尾段加 `;dash`。
- **erd**：字段表写在 `sub` 里，`%0A` 分行；每行 `名字:类型 (pk|fk|uk)` 标键，例 `id:int (pk)`；边标签写 `1:N` 自动画鱼尾记号。
- **class**：成员行 `+ name: Type`（`+` 公有 / `-` 私有 / `#` 保护），方法 `greet(): void`；边标签写 `extends` / `implements` 画 UML 空心三角。
- **dataflow**：`store` 画圆柱、`source` / `sink` 画圆角；按“谁读谁写”的方向连边。

其余细节以各图种的 explore 编辑页与文档站为准。

### 会动的架构图:JSON 规格 + `story`

架构图还可以整份写成 JSON(`?d=`),并带一段 `story` 让它**自己会动**:

```json
{
  "type": "archmap",
  "title": "一次请求的一生",
  "nodes": ["web;fe;浏览器;r0c0", "gw;be;API 网关;r1c0"],
  "edges": ["web;gw;GET /draw"],
  "story": {
    "steps": [
      { "caption": "浏览器发起请求", "reveal": ["web"] },
      { "caption": "网关接住请求", "reveal": ["gw"], "pulse": [{ "edge": "web->gw", "label": "GET /draw" }] }
    ]
  }
}
```

- 节点/边/边界可以写紧凑字符串(同 `n=` / `e=` / `b=` 语法)或展开对象。
- 一步四件事:`reveal`(这一步讲到的元素,闪一圈光)/`focus`(聚焦,其余退到背景)/`pulse`(点沿边跑一趟)/`caption`(一句话)。
- **图从头到尾都在**(没讲到的不是藏起来,是**暗着**;边也一样)⇒ 读者一打开就看全貌,故事是在图上"指哪儿"。
- **两条通道**:`?animation=never`(不动)|`only-start`(只有入场)|`only-flow`(只有呼吸,慢速的流动)|`both`(默认,两条都有)。
- 呼吸落在**关键信息**上:结构图是「一粒小点沿着边走 + 到站扩开一圈」;图表是数据本身明暗起伏(背景不动)。
- 边在 `story` 里写 `from->to`;没被 `reveal` 点名的边跟着两个端点走。
- 出来的 SVG 带 SMIL 时间轴 ⇒ 贴进 README 自己循环播;点角标的 **Play @X-CMD**
  去 `/draw/play` 一步步看(浏览器里跑,不用服务端算图)。

**底稿 + 改动**:规格放仓里当底稿,链接只带改动(`n=` 按 id、`e=` 按 from;to、`b=` 按名字;
没写 = 不改,`-` = 清掉;底稿里没有那个 id = 400):

```
https://x-cmd.com/draw/archmap?src=https://x-cmd.com/draw/scenes/request-life.json&title=我的变体
```

现成底稿:`https://x-cmd.com/draw/scenes/{request-life,deploy-pipeline,review-to-report,data-pipeline,auth-flow}.json`;
现成成品(静态 SVG,自包含、会动):同名的 `.svg`。

**两侧的分工**:README 那一侧 = SMIL SVG(自播、循环);网页那一侧(`/draw/play`)走同一条
时间轴但**更强**(镜头推到聚焦处、解说、拍点、键盘)⇒ SVG 是成品,播放器取静态文件即可,
不用服务端算图。

### 新图族(各有自己的参数,跟上面的 n=/e=/b= 不是一套)

| 图种 | 参数 |
|---|---|
| `/draw/timeline` | `section=`(分段)、`event=段\|事件\|时间`(可重复) |
| `/draw/journey` | `section=`、`task=段\|任务\|满意度1-5\|角色` |
| `/draw/gitgraph` | `branch=`(泳道)、`commit=id\|泳道\|说明\|父1\|父2` |
| `/draw/kanban` | `column=`(列)、`task=列\|标题\|备注` |
| `/draw/block` | `cols=`(列数)、`item=id\|列\|标题`、`block=id\|列…\|标题`、`edge=起\|止` |
| `/draw/packet` | `field=起\|止\|字段名`(位区间,按位宽成比例) |
| `/draw/requirement` | `req=名\|id\|说明\|风险\|验证方式`、`el=名\|类型`、`rel=起\|止\|关系` |
| `/draw/c4` | 跟架构图同一套 `n=` / `e=` / `b=`,词汇是 person/system/container/component/external |

mermaid 的同名图型走这几台引擎:`/draw/mermaid?m=timeline…`(源码进,图出)。

### ECharts 覆盖层:`/draw/echarts?d=<option json>`

option 是**纯 JSON**(无回调、无函数)⇒ 能 SSR 出静态 SVG。核心渲染器没有的图型走这里:
treemap / 旭日 / 主题河 / 关系图 / 矩形树等。`d=` 里塞现成的 option 即可,例:

```
/draw/echarts?d={"series":[{"type":"treemap","data":[{"name":"A","value":10}]}]}
```

⚠️ 覆盖层的图**不吃我们的皮肤**(`t=` 无效):配色是 option 里自己写的;color 走 `#rrggbb`。
自己画的图型(饼/柱/线/桑基/雷达…)优先用 draw 原生的,样式统一还能换皮。

派生形态：`/draw/cloud` 使用同一套 `n=` / `e=` 模型，节点画成大图标（diagrams.net 风格的云架构海报）。

## 2. 项目统计：`/draw/tokei`

把 `tokei --output json` 的结果直接成图：GET `?d=<tokei json>` 或 POST body（亦可 `langs=` 收 property 短形态）。画“代码 / 注释 / 空行”三段堆叠柱（含文件数）。

AI 分析代码库时的首选入口：先跑真实统计，再成图。tokei 不内嵌原始统计 JSON，校验时对照原始统计，不从图形反推。

## 3. 排期：`/draw/gantt` 与 `/draw/gantt2`

同一份 Mermaid 甘特源码（`m=`，首行 `gantt` 关键字可省），两张脸：`/draw/gantt` 是甘特本命脸；`/draw/gantt2` 换成架构图 v2 风格。

## 4. Mermaid 源码：`/draw/mermaid`

`m=<mermaid 源码>`，按源码首关键字分派到对应图种（样式/交互/PNG 与那些图种完全一致）：

| 首关键字 | 画成 |
|---|---|
| `graph` / `flowchart` | 流程图（节点形状、边样式/标签、subgraph 转分组；线上有 Flow / Mono 两种形态） |
| `gantt` | 甘特图 |
| `sequenceDiagram` | 时序图（参与方、消息、alt/else/loop/opt/par/break 分支框） |
| `stateDiagram` / `stateDiagram-v2` | 状态图（状态、迁移、`[*]` 起止、复合状态） |
| `erDiagram` | 实体关系图（字段表、主外键、1:N 鱼尾） |
| `classDiagram` | 类图（成员表、可见性、extends/implements 空心三角） |
| `mindmap` | 导图（缩进树） |
| `pie` / `sankey-beta` / `quadrantChart` / `xychart-beta` / `radar-beta` | 对应的图表 |

| `timeline` / `journey` / `gitGraph` / `kanban` | 时间轴 / 用户旅程 / 分支图 / 看板 |
| `block-beta` / `packet-beta` / `requirementDiagram` | 块图 / 包字段图 / 需求图 |
| `C4Context` 等五档 | C4 上下文 / 容器 / 组件 / 动态 / 部署 |

mermaid v12 的图种到这儿齐了（只剩 `treemap` / `zenuml` / `info` 三个冷门的，
它们会 400 并列出支持的清单）。

## 5. 思维导图：`/draw/mindmap`

`n=根/子/孙` 路径树，树 → 自动布局。
