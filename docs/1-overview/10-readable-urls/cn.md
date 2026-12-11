---
x-title: 可读的 URL —— 显示用原字,发送用编码
x-desc: '一条 URL 有两份工作:给人读,给机器发。读要原字(中文就是中文,JSON 就是 JSON);发要百分号编码 —— query 里装不下原始的非 ASCII。两件事浏览器同时替你做了,所以两种形态可以并存:显示的那份可以读懂,发出去的那份照样打得开。'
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

⇒ **可读的链接不是坏链接** ✓ 它只是要求**用它的人**还一份编码 ——
而对人最重要的那个(浏览器)本来就免费替你做了 ✓

## 3. 我们守的那条规矩

> **给人看的用原字,发出去的按协议来。**

**我们交付的是一条可读的链接** ✓ 这才是产品:人读得懂 ✓ 改得动 ✓ 贴得出去 ✓
编码是**用链接的人**那边的约定 ✓ —— 而对人最重要的那个(浏览器)本来就免费替你做了 ✓

落到 draw 上:

- **我们生成的 URL 是百分号编码的** ✓ —— 任何客户端都能用:浏览器、curl、代理、抓图的 ✓
  (README 里那些**图**的链接必须是编码的 ⇒ 抓图是**服务端**去抓的 ✗)
- **我们**显示**的那份是可读的** ✓ —— 分享菜单、issue 里的链接,都用原字:
  `?d={"title.text":"季度营收",…}` ✓
  把它贴进 README 或 issue 照样能用 —— 浏览器发出去的时候会自己编码 ✓

两份是**同一条 URL** ✓ 库里那个 `readableUrl()` 就是全部实现:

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

编码那一边也只留**必须留的** —— 逗号、冒号、引号在 query 里本来就合法 ⇒ 原样留着 ✓
(不然一份 11KB 的 JSON 要在 `%2C` `%22` 上多花 9KB ✗)

```
发送用: ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
显示用: ?d={"title.text":"季度营收"}
```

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

可读的那份让链接**还能当句子读** ✓ —— 而它同时还是一条**能打开的**链接 ✓

另见:[图表模板与参数替换](09-chart-templates/cn.md)
