---
x-title: Readable URLs — display them decoded, send them encoded
x-desc: 'A URL has two jobs: it is read by people and it is sent by machines. Reading wants the original characters (Chinese as Chinese, JSON as JSON); sending wants percent-encoding, because the query string cannot carry raw non-ASCII. Both happen at once in the browser, and that is why the two forms can coexist.'
x-sidebar: overview
x-keywords: url, encoding, percent-encoding, readable, urlencode, query string, utf-8, display, send
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Readable URLs — display them decoded, send them encoded'
      inLanguage: 'en'
      about: 'Why a URL can look like JSON with Chinese in it, and why it still has to be percent-encoded on the wire'
---

# Readable URLs — display them decoded, send them encoded

---

## 1. One URL, two readers

A URL is **read** by a person and **sent** by a machine. Those two want different things.

| | wants | why |
|---|---|---|
| **read** (display) | the original characters — Chinese as Chinese, `{"title.text":"…"}` as JSON | a person has to be able to tell what the link shows |
| **send** (the wire) | percent-encoded | the query string cannot carry raw non-ASCII, and `&`, `=`, `#` would be read as delimiters |

The good news: **the browser already does both** ✓
It shows you the decoded form in the address bar, and it sends the encoded form.
You have never had to think about it — and neither should a link you publish.

## 2. What breaks if you skip the encoding

Two hard limits, both measured on this service:

```
?d={"title.text":"季度营收"}          →  400   (query 里的原始中文:边缘不收)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (原始中文)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

The 400 comes from the edge, with an **empty body** — the request never reaches the
renderer. So "keep the UTF-8 as it is" is not a style question: past a certain
point the link simply does not open.

Raw `{`, `}`, `[`, `]`, `"` in a path are fine, but the same characters in a
**query** are what a proxy sees as structure — and some clients (curl among
them) refuse to send a URL that contains a raw `[`.

### Who encodes

This is the whole question, really: **does the program that fetches the link
know it has to encode?**

| consumer | encodes by itself? |
|---|---|
| **the browser** | **yes, always** — the address bar shows the decoded form, the request carries the encoded one |
| `curl` | no, not by default (raw bytes ⇒ the 400 above); `-G --data-urlencode` ⇒ 200 |
| an image proxy (GitHub camo) | it fetches **server-side**, so the image URL has to arrive encoded |
| a script in any language | it has to ask for it (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **A readable link is not a broken link.** It is a link whose *consumer* owes it
an encoding — and the browser, the one that matters for people, already does
that for free.

## 3. The rule we follow

> **Display what people read; send what the protocol requires.**

**We deliver a readable link.** That is the product: a person can read it, edit
it, paste it. The encoding is the consumer's side of the bargain — and the
browser, which is the consumer that matters for people, pays it for free.

Concretely, in draw:

- **The URL we generate is percent-encoded.** Any client can use it — a browser,
  curl, a proxy, an image fetcher. The image URLs in a README have to be
  encoded, because the image proxy fetches them **server-side**.
- **The URL we show is the readable one.** The share menu, and the links in an
  issue, use the original characters: `?d={"title.text":"季度营收",…}`.
  Pasting that into a README or an issue works — the browser encodes it when
  it sends it.

The two forms are the same URL. `readableUrl()` in the library is the whole
implementation:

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

And the encoding side keeps only what it must — commas, colons and quotes are
legal in a query string, so they stay as they are; a 11 KB JSON otherwise
spends 9 KB on `%2C` and `%22`:

```
发送用: ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
显示用: ?d={"title.text":"季度营收"}
```

## 4. Using a readable link from the command line

The readable form is what you copy. Two ways to fetch it:

**Already-encoded URL (the one we generate) — just use it:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**The readable form (Chinese as Chinese) — let the tool encode it:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` has no `--data-urlencode`, so give it the encoded URL — or encode the
value first:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> One trap worth knowing: **`encodeURIComponent` leaves `(` and `)` alone**, and a
> bare `)` inside a markdown link ends the link. So the payload encodes them
> (`%28` / `%29`) — otherwise `[text](…MB/s (faster…)` is not a link at all.

## 5. Why it matters

A link is a **sentence about a picture**. If the sentence is a wall of
`%E5%AD%A3%E5%BA%A6`, nobody reads it, nobody edits it, and an agent asked to
"correct the title" has to decode it first. The readable form keeps the link
sayable — and the readable form is still a working link.

See also: [chart templates and parameter replacement](09-chart-templates/en.md).
