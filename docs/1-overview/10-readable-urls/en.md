---
x-title: Readable URLs — display them decoded, send them encoded
x-desc: 'A URL has two forms: the one people read uses the original characters (Chinese as Chinese, JSON as JSON), the one machines get is always percent-encoded — the query string cannot carry raw non-ASCII, and a raw bracket inside a markdown link eats the link. The conclusion: everything that gets sent is encoded, the readable form stays in the editor.'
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

⇒ **A readable link is not "ugly to render"** — it is **un-sendable**.
The browser encodes it for you ✓, but that is when **you** open it ✓
The moment you **hand the link to someone else** (an issue, a README, a chat
window) ⇒ the encoding job moves to them ✗
⇒ a link you publish has to **carry its own encoding** ✓

## 3. The rule we follow

> **Everything that gets sent is percent-encoded; the readable form stays in the editor.**

This is the ruling of [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Three reasons, all measured:

1. **The edge refuses raw non-ASCII** — a query with raw Chinese comes back
   400 with an empty body ⇒ the request never reaches the renderer ✗
   ⇒ "keep the UTF-8 as it is" is not a style question: the link simply does
   not open ✗
2. **Not every client encodes for you** — the browser always does ✓; curl does
   **not** by default ✗; proxies, SDKs and chat windows each have their own
   ways of failing ⇒ "usually opens" and "always opens" are different things ✓
3. **Markdown eats the link** — a raw `<`, `(` or `)` inside the target
   truncates the link or kills it outright ⇒ GitHub then prints the raw URL as
   literal text ⇒ **garbage on screen**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Concretely, in draw:

- **Every URL we generate is percent-encoded.** Any client can use it — a
  browser, curl, a proxy, an image fetcher. The image URLs in a README have to
  be encoded, because the image proxy fetches them **server-side**.
- **The share menu, the markdown snippets, the issue links, the READMEs ⇒ the
  encoded form.** Always.
- **The readable form is demoted to what the editor shows** ✓ — that is where a
  person reads it and changes it ✓
  Want a copy of it? The last row of the share menu, labelled "Readable link" ✓
  ⇒ nobody pastes it by accident ✓
- **"A person wants to understand it, wants to change it" ⇒ the editor**
  (`/draw/explore/echarts`) ✓
  Change one number there ⇒ the parameters in the address bar follow ✓
  ⇒ you are editing **parameters**, not a several-KB string ✓

The two forms are the same URL. `readableUrl()` in the library is the whole
implementation of the *display* form:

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

⚠️ It is for **display only** ✗ — sending it is exactly the trap in point 3
above ✓

And the encoding side keeps only what it must — commas, colons and quotes are
legal in a query string, so they stay as they are; a 11 KB JSON otherwise
spends 9 KB on `%2C` and `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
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
"correct the title" has to decode it first.

⇒ So "a person wants to understand it, wants to change it" is **taken off the
URL** and handed to the editor ✓
The link only has to **open anywhere** ✓ — that is the job it is good at ✓

And once a link is **published** (an issue, a README, a chat window, a proxy)
⇒ it is no longer for anybody to read ✗ it is a thing a machine has to open ⇒
so it follows the machine's rules ⇒ **encoded, always** ✓

The readable form is not gone ✓ — it just moved into the editor ✓
That is where a person belongs: change a number, fix a title, translate a
sentence — all there ✓

See also: [chart templates and parameter replacement](09-chart-templates/en.md).
