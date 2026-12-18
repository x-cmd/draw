---
x-title: 可读的 URL —— 显示用原字,发送用编码
x-desc: '一条 URL 有两份形态:给人读的那份用原字(中文就是中文,JSON 就是 JSON),给机器发的那份一律百分号编码 —— query 里装不下原始的非 ASCII,而 markdown 里的裸括号还会把链接吃掉。结论:发出去的一律编码,可读的那一份只留在编辑器里。'
x-sidebar: 总览
x-keywords: url, 编码, percent-encoding, 可读, urlencode, query string, utf-8, 显示, 发送
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: '可读的 URL —— 显示用原字,发送用编码'
      inLanguage: 'zh-CN'
      about: '为什么一条 URL 可以是带中文的 JSON,而它在网上传的时候仍然必须百分号编码'
---

# 可读的 URL —— 显示用原字,发送用编码

---

## 1. 一条 URL,两个读者

URL 是**给人读**的,也是**给机器发**的。这两件事要的东西不一样。

| | 要什么 | 为什么 |
|---|---|---|
| **读**(显示) | 原字 —— 中文就是中文,`{"title.text":"…"}` 就是 JSON | 人得能一眼看出这条链接画的是什么 |
| **发**(上网) | 百分号编码 | query 里装不下原始的非 ASCII;`&` `=` `#` 会被当成分隔符 |

好消息:**浏览器两件都替你做了** ✓
地址栏给你看的是解码后的,发出去的是编码后的 —— 你从来不用操心 ✓
你发出去的链接也一样 ✓

## 2. 不编码会坏在哪

两个硬限制(都是在这套服务上实测的 ✓):

```
?d={"title.text":"季度营收"}                →  400   (query 里的原始中文:边缘不收 ✗)
?d={"title.text":"test"}                    →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D         →  400   (原始中文 ✗)
?d=%7B%22title.text%22:%22test%22%7D             →  200 ✓
```

那个 400 是**边缘**给的,正文是空的 ⇒ 请求压根没到渲染器 ✗
⇒ 所以"保持 UTF-8 原样"不是风格问题:过了那条线,链接就是**打不开** ✗

路径里的 `{` `}` `[` `]` `"` 没问题 ✗ —— 但同样的字符放在 **query** 里,代理看到的是结构 ✗
(有些客户端 —— curl 就是 —— 干脆拒绝发送带裸 `[` 的 URL ✗)

### 谁来编码

说到底就一个问题:**用这条链接的程序,知不知道得先编码?**

| 用它的 | 自己会编码吗 |
|---|---|
| **浏览器** | **永远会** ✓ 地址栏给你看的是解码后的,发出去的是编码后的 |
| `curl` | 默认**不会**(原样发 ⇒ 就是上面那个 400 ✓);`-G --data-urlencode` ⇒ 200 ✓ |
| 抓图的代理(GitHub camo) | 它是**服务端**去抓的 ⇒ 图的链接必须带着编码来 |
| 任何脚本 | 得自己开口要(`urlencode` / `encodeURIComponent` / `--data-urlencode` …) |

⇒ **可读的链接不是"渲染得不好看"** ✓ 它是**发不出去** ✗
浏览器会替你编码 ✓ —— 但那是在**你自己打开**的时候 ✗
一旦你**把这条链接交给别人**(贴进 issue、README、聊天窗)⇒ 编码的活就落到别人头上了 ✗
⇒ 那条链接必须**自带编码** ✓

## 3. 我们守的那条规矩

> **发出去的一律百分号编码;「可读的那一份」只留在编辑器里给人看。**

这是 [枢纽 #239](https://github.com/x-cmd-hub/draw/issues/239) 定的口径 ✓ 理由三条,都实测过:

1. **边缘不收裸中文** —— query 里留着原始中文,Cloudflare 直接 400(正文是空的 ⇒ 压根到不了渲染器 ✗)
   ⇒ 「原样中文」不是"渲染不好看",是**连打开都做不到** ✗
2. **不是每个客户端都会替你编码** —— 浏览器永远会 ✓;curl 默认**不会** ✗;代理、SDK、聊天窗各有各的脾气
   ⇒ 「通常能开」与「保证能开」是两件事 ⇒ 取后者 ✓
3. **markdown 会把链接吃掉** —— 目标里一个裸的 `<` `(` `)` ⇒ 链接被截断、或整条报废
   ⇒ GitHub 干脆把原文当字面显示 ⇒ **满屏乱码**([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

落到 draw 上:

- **我们生成的 URL 一律是百分号编码的** ✓ —— 任何客户端都能用:浏览器、curl、代理、抓图的 ✓
  (README / issue 里那些**图**的链接必须是编码的 ⇒ 抓图是**服务端**去抓的 ✗)
- **分享菜单、markdown、issue、README ⇒ 一律是 encode 那份** ✓
- **「可读的那一份」降级为编辑器里的显示形态** ✓ —— 编辑器给人看的那一眼,用它读、用它改 ✓
  想抄它:分享菜单最后一行「可读链接」✓ 名字写得很清楚 ⇒ 不会误发 ✓
- **人要理解、人要改 ⇒ 走编辑器**(`/draw/explore/echarts`)✓
  在那儿改一个数 ⇒ 地址栏里那份参数跟着变 ⇒ 改的是**参数**,不是一个几 KB 的字符串 ✓

两份是**同一条 URL** ✓ 库里那个 `readableUrl()` 就是「显示形态」的全部实现:

```ts
export function readableUrl(u: string): string {
  // 一串 %XX 可能是一个 UTF-8 字符 ⇒ 整串一起解
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // 那个 & 是参数里的字面量,还原了就切开 query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ 它**只用来显示** ✗ —— 拿去外发就是上面第 3 条那个坑 ✓
(空格、圆括号、尖括号、百分号它会编码回去 —— 那是给**显示**用的取值 ✓)

编码那一边也只留**必须留的** —— 逗号、冒号、引号在 query 里本来就合法 ⇒ 原样留着 ✓
(不然一份 11KB 的 JSON 要在 `%2C` `%22` 上多花 9KB ✗)

```
发出去: ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
给人看: ?d={"title.text":"季度营收"}
```

### 顺带:AI 读得懂 encode 后的参数吗

读得懂 ✓ —— 实测过几个 AI,它们能直接看明白 encode 后的 `d=`
⇒ 不需要另做一套「给人看的 CLI」✓
(真要改:解码 → 改 → 再编码 ✓ 三步)


## 4. 命令行里怎么用那条可读的链接

可读的那份就是你复制走的那份。两种取法:

**已经编码好的那份(我们生成的那份)—— 直接用:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**可读的那份(中文原样)—— 让工具自己编码:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` 没有 `--data-urlencode` ⇒ 给它编码好的那份 ✓ 或者先编一下:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> 有个坑值得记一笔:**`encodeURIComponent` 不管 `(` 和 `)`** ✗
> 而 markdown 的链接里一个裸 `)` 就是**链接的结束** ✗
> ⇒ 所以参数里的括号要编码(`%28` / `%29` ✓)——
> 不然 `[文字](…MB/s (faster…)` 压根就不是一条链接 ✗

## 5. 为什么这事值得较真

链接是**关于一张图的一句话** ✗ 那句话要是一堵 `%E5%AD%A3%E5%BA%A6` ✗ ⇒ 没人读得懂 ✗
没人改得动 ✗ agent 被叫去"把标题改对"的时候,先得花力气解码 ✗

⇒ 所以「人要理解、人要改」这件事**从 URL 上卸下来,交给编辑器** ✓
链接只负责**哪儿都能开** ✓ —— 那才是它该干的活 ✓

而链接**一旦发出去**(issue、README、聊天窗、代理)⇒ 它就不再是给谁看的了 ✗
它是个**要被机器打开的东西** ⇒ 那就按机器的规矩来 ⇒ **一律 encode** ✓

「可读」不是不要了 ✓ —— 是**挪到编辑器里去了** ✓
那儿才是人待的地方:改一个数、换个标题、翻译一句话,都在那儿做 ✓

另见:[图表模板与参数替换](09-chart-templates/cn.md)
