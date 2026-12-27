---
x-title: 架构图 —— 你摆格子,引擎走线
x-desc: 'x-cmd/draw 架构图(`/draw/archmap`)。节点摆格子、连线自动走、边界自动成组。参数:`n=` 节点(`id;类型;标签[;副标][;位置]`),`e=` 连线(`起点;终点[;标签][;样式]`),`b=` 边界(`名称;id id`),`t=` 风格(base/mono/soft),`grid=`,`title=`,`w=/h=`。'
x-sidebar: 架构图
x-keywords: 架构图, draw, svg, 拓扑图, 系统设计, kubernetes
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 架构图'
      inLanguage: 'cn'
      about: 'x-cmd/draw 01-archmap'
---

# 架构图 —— 你摆格子,引擎走线

你给方块起名字、点名谁指向谁,剩下的交给引擎:量盒子、按你给的格子摆好、
把线绕开走、画出分组边界。位置不用手算。

## 示例(URL 即所得,点击图片进入交互页)

### 三层 Web 应用

```text
https://x-cmd.com/draw/archmap?n=web%3Bfe%3B%E6%B5%8F%E8%A7%88%E5%99%A8%3Br0c0&n=cdn;cloud;CDN;r0c1&n=gw%3Bbe%3BAPI%20%E7%BD%91%E5%85%B3%3Bauth%3Br0c2&n=auth%3Bbe%3B%E8%AE%A4%E8%AF%81%E6%9C%8D%E5%8A%A1%3Br1c1&n=render%3Bbe%3B%E5%9B%BE%E8%A1%A8%E6%B8%B2%E6%9F%93%3Br1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=%E6%95%B0%E6%8D%AE%E5%B1%82%3Bpg%20cache
```

[![三层 Web 应用](https://x-cmd.com/draw/archmap?n=web%3Bfe%3B%E6%B5%8F%E8%A7%88%E5%99%A8%3Br0c0&n=cdn;cloud;CDN;r0c1&n=gw%3Bbe%3BAPI%20%E7%BD%91%E5%85%B3%3Bauth%3Br0c2&n=auth%3Bbe%3B%E8%AE%A4%E8%AF%81%E6%9C%8D%E5%8A%A1%3Br1c1&n=render%3Bbe%3B%E5%9B%BE%E8%A1%A8%E6%B8%B2%E6%9F%93%3Br1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=%E6%95%B0%E6%8D%AE%E5%B1%82%3Bpg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

图里的 `Data Layer` 框是**边界**:被点名的两个节点框在一起,读者一眼看出哪层归谁管。

### 同一张图换个风格

```text
https://x-cmd.com/draw/archmap?t=mono&n=web%3Bfe%3B%E6%B5%8F%E8%A7%88%E5%99%A8%3Br0c0&n=cdn;cloud;CDN;r0c1&n=gw%3Bbe%3BAPI%20%E7%BD%91%E5%85%B3%3Bauth%3Br0c2&n=auth%3Bbe%3B%E8%AE%A4%E8%AF%81%E6%9C%8D%E5%8A%A1%3Br1c1&n=render%3Bbe%3B%E5%9B%BE%E8%A1%A8%E6%B8%B2%E6%9F%93%3Br1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=%E6%95%B0%E6%8D%AE%E5%B1%82%3Bpg%20cache
```

[![三层 Web 应用 · mono](https://x-cmd.com/draw/archmap?t=mono&n=web%3Bfe%3B%E6%B5%8F%E8%A7%88%E5%99%A8%3Br0c0&n=cdn;cloud;CDN;r0c1&n=gw%3Bbe%3BAPI%20%E7%BD%91%E5%85%B3%3Bauth%3Br0c2&n=auth%3Bbe%3B%E8%AE%A4%E8%AF%81%E6%9C%8D%E5%8A%A1%3Br1c1&n=render%3Bbe%3B%E5%9B%BE%E8%A1%A8%E6%B8%B2%E6%9F%93%3Br1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=%E6%95%B0%E6%8D%AE%E5%B1%82%3Bpg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` 去掉填色只留线条 —— 复印也不糊。`soft` 是同图的柔和版:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web%3Bfe%3B%E6%B5%8F%E8%A7%88%E5%99%A8%3Br0c0&n=cdn;cloud;CDN;r0c1&n=gw%3Bbe%3BAPI%20%E7%BD%91%E5%85%B3%3Bauth%3Br0c2&n=auth%3Bbe%3B%E8%AE%A4%E8%AF%81%E6%9C%8D%E5%8A%A1%3Br1c1&n=render%3Bbe%3B%E5%9B%BE%E8%A1%A8%E6%B8%B2%E6%9F%93%3Br1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=%E6%95%B0%E6%8D%AE%E5%B1%82%3Bpg%20cache
```

[![三层 Web 应用 · soft](https://x-cmd.com/draw/archmap?t=soft&n=web%3Bfe%3B%E6%B5%8F%E8%A7%88%E5%99%A8%3Br0c0&n=cdn;cloud;CDN;r0c1&n=gw%3Bbe%3BAPI%20%E7%BD%91%E5%85%B3%3Bauth%3Br0c2&n=auth%3Bbe%3B%E8%AE%A4%E8%AF%81%E6%9C%8D%E5%8A%A1%3Br1c1&n=render%3Bbe%3B%E5%9B%BE%E8%A1%A8%E6%B8%B2%E6%9F%93%3Br1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=%E6%95%B0%E6%8D%AE%E5%B1%82%3Bpg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### 带命名空间边界的 Kubernetes 拓扑

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw%3Bfe%3BWeb%20%E7%95%8C%E9%9D%A2%3Br0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=%E5%91%BD%E5%90%8D%E7%A9%BA%E9%97%B4%3Bp1%20p2&title=Kubernetes%20%E6%8B%93%E6%89%91&w=560
```

[![Kubernetes 拓扑](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw%3Bfe%3BWeb%20%E7%95%8C%E9%9D%A2%3Br0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=%E5%91%BD%E5%90%8D%E7%A9%BA%E9%97%B4%3Bp1%20p2&title=Kubernetes%20%E6%8B%93%E6%89%91&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 一、参数

| 参数 | 含义 | 默认 |
|---|---|---|
| `n=` | 一个节点:`id;类型;标签[;副标][;位置]` —— 每个节点写一次 | — |
| `e=` | 一条连线:`起点;终点[;标签][;样式]` | — |
| `b=` | 一个边界:`名称;id id …` | — |
| `t=` | 风格:`base`、`mono`(线框)或 `soft`(柔和) | `base` |
| `grid=` | 强制分成 1–12 列 | 自动 |
| `title=` | 图标题 | — |
| `w=` / `h=` | 最小宽 / 高 | 自然尺寸 |
| `v=` | 固定输出版本 | 最新 |

## 二、还有一张更新的脸:`/draw/arch2`

同一套 URL 模型(`n=` / `e=` / `b=`),换个长相:节点按类型着色、每个节点带一个
类型角标、图底部多一行图例:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` 一行未动,还在老地方;要拿给人看的那张,用 `/draw/arch2`。

v2 里边界框是**有颜色的** —— 第三段可以指定色板编号(`b=AWS Region;cdn lb api;9`),
不写就由 draw 挑一个这套图的节点类型没用到的颜色。绕行的边会待在它所属的框里,
不会跑出「区域」。

## 三、节点怎么写

```
n=id;类型;标签[;副标][;位置]
```

- **id** —— 你在 `e=` 和 `b=` 里引用的名字。字母、数字、点、横线、下划线;不能以数字或标点开头。
- **类型** —— 方块是什么,决定颜色和图标:

| 类型 | 是什么 |
|---|---|
| `fe` | 前端 —— 浏览器、App、界面 |
| `be` | 后端 —— 服务、worker、API |
| `db` | 数据库 —— Postgres、Redis、存储 |
| `cloud` | 云服务或托管服务 |
| `ext` | 外部系统 —— 第三方 |
| `sec` | 安全 —— 认证、网关、WAF |
| `bus` | 消息 —— 队列、主题、流 |
| `svc` | 通用服务 |

- **标签** —— 方块里的字。
- **副标** —— 第二行小字,可省。
- **位置** —— 方块摆哪,可省。格位 `r0c1`(第 0 行第 1 列)或 `r0c1w2` 横跨两列;
  也可以写像素 `p40,80` 或 `p40,80,120x48` 指定大小。

不写位置,引擎按你给的顺序自己打包(`/draw/arch2` 那张脸会走分层布局:按依赖
分层、层内少交叉 —— 见[图种 URL 总览](../../1-overview/06-diagram-urls/cn.md))。

## 四、连线怎么写

```
e=起点;终点[;标签][;样式]
```

- **起点** / **终点** —— 节点 id,两个都得存在。
- **标签** —— 线上的字。
- **样式** —— `main` 走主线,`dash` 走次要分支。

## 五、边界怎么写

```
b=名称;id id …
```

分号后面点名的节点会被框在一起,归到这个名字下。边界里没有成员会 400。

## 六、规格写成 JSON(`?d=`)

图也可以整份写成一个 JSON 交给 `?d=`(URL 里只带它)。**JSON 的形状就是 `<metadata>`
回读的形状** ⇒ 存下来的规格能原样再画一次。

```json
{
  "type": "archmap",
  "title": "一次请求的一生",
  "nodes": ["web;fe;浏览器;r0c0", "gw;be;API 网关;r1c0"],
  "edges": ["web;gw;GET /draw"],
  "boundaries": ["数据层;pg cache"]
}
```

- 节点/边/边界两种写法都行:上面的**紧凑字符串**(同 URL 语法)或展开的对象
  (`{"id":"web","type":"fe","label":"浏览器","pos":"r0c0"}`)。
- 位置可以写 `pos: "r0c0"`(格位)或 `p40,80`(像素)。

## 七、会动的图(`story`)

规格里再加一段 `story`,这张图就**自己会动**了:

```json
{
  "type": "archmap",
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

一步能做四件事:

| 字段 | 意思 |
|---|---|
| `reveal` | 这一步**讲到**的元素(节点 id 直接写;边写 `from->to`;边界写名字)—— 它会闪一圈光 |
| `focus` | 这一步**聚焦**的元素 —— 其余退到背景(不是消失) |
| `pulse` | 让一个点沿着某条边跑一趟(`edge` / `label` / `dur` / `reverse`) |
| `caption` | 这一步的一句话 —— 画在图下方 |

**图从头到尾都在**:没被讲到的东西不是藏起来,是**暗着**(还能看清);
边也一样 —— 没动画到的边是暗的,不是没有。
读者一打开就看到全貌,故事是在这张图上"指哪儿",不是等它长出来。

**两条通道**(`?animation=`):

| 值 | 意思 |
|---|---|
| `never` | 完全不动(静态图:邮件、打印、截图) |
| `only-start` | 只有入场(落定之后就不动了) |
| `only-flow` | 只有呼吸(慢速的流动,图一直有活感) |
| `both`(默认) | 两条都有 |

- **start(入场)**:启动的前两三秒把画面落定。
- **flow(呼吸)**:之后慢速地一直动 —— **一粒小点沿着每条边慢慢走**(数据在流),
  故事里的脉冲到站时,目的地节点上扩开一圈光环。频率刻意压得很低(几秒一轮):
  是"活感",不是"动画"。

- 元素没被 `reveal` 点名 ⇒ 它跟着自己的邻居走:边跟着两个端点,边界框跟着**最后一个**
  成员(框早于成员出现是空的,晚于成员出现是悬空的)。
- 场景里点名的 id 必须真的存在 ⇒ 写错是 400(不悄悄少画一块)。
- 每步占 1.6 秒(可写 `story.stepDur` 改);步内出现用 0.35 秒淡入+升起。

出来的 SVG 里带一条 **SMIL 时间轴**:GitHub README 里它自己循环播,
点右上角 **Play @X-CMD** 去网页里一步步看(`/draw/play`,浏览器里跑,不用服务端算图)。

```text
https://x-cmd.com/draw/archmap?d=<上面那份 JSON>
```

**两侧的分工**(一致性靠同一份数据,不靠同一套技术):

| | README 那一侧(SMIL SVG) | 网页那一侧(`/draw/play`) |
|---|---|---|
| 谁在动 | 浏览器自己播(循环) | 浏览器按你的步子走 |
| 能做什么 | 出现、淡出、画线、数据在流 | 上面那些 + **镜头推到聚焦处**、解说、拍点进度条、键盘 |
| 算力 | 零(SVG 是静态文件) | 零(页面是壳,图是静态文件) |

⇒ **网页那一侧必须更强**,否则没人值得点进去(镜头就是 SMIL 塞不进去的那种能力)。

**SVG 是成品,不是中间产物**:渲染出来就是一张自包含的静态文件 ——
放 GitHub、放 CDN、放仓里都行,播放器直接取它(一点服务端算力都不用)。

## 八、底稿 + 改动(`?src=`)

规格放在仓里当**底稿**,链接指向那个文件,再带几处改动:

```text
https://x-cmd.com/draw/archmap?src=https://x-cmd.com/draw/scenes/request-life.json&n=gw;be;网关&title=我的变体
```

- `src=` 的文件是一份 JSON(github blob 链接自动转 raw;只允许 http(s);1MB 上限)。
- 链接里的改动**赢**底稿:节点按 `id` 认、边按 `from;to` 认、边界按名字认;
  没写的字段 = 不改,写 `-` = 清掉。
- 底稿里没有那个 id ⇒ 400(不悄悄加一个节点)。
- 底稿改了,链接照样能用 —— 底稿是活的,链接只声明这次要改什么。

现成的底稿(可直接引用):
[x-cmd.com/draw/scenes/request-life.json](https://x-cmd.com/draw/scenes/request-life.json)、
[deploy-pipeline.json](https://x-cmd.com/draw/scenes/deploy-pipeline.json)、
[review-to-report.json](https://x-cmd.com/draw/scenes/review-to-report.json)、
[data-pipeline.json](https://x-cmd.com/draw/scenes/data-pipeline.json)、
[auth-flow.json](https://x-cmd.com/draw/scenes/auth-flow.json)。

## 九、踩坑

- **连线只能指向存在的节点** —— id 写错是 400,不是悄悄少画一根线。
- **一个节点一条 `n=`** —— id 重复会 400,每个方块都要自己的 id。
- **边界成员用 id 列出**,空格分隔 —— 它不会替你建节点。
- **位置默认是格位不是像素**,除非写 `p` 形式;不写位置就由引擎打包。
- **`grid=` 定的是列数**(1–12);写死了格位的节点不动。

- **动起来的图**:SMIL 只改 `opacity` / `transform` / `stroke-dashoffset` ⇒
  动画被剥掉(有些平台会)时元素回到自然状态 ⇒ 降级成静图,不是半张。
- **开了「减少动态效果」的系统**:图按终态显示(整张图都在,只是不动)——
  这是 CSS `!important` 压过 SMIL 做到的。
