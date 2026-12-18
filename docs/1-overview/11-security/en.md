---
x-title: Where the defenses are — data, URLs and outbound requests
x-desc: 'draw puts the whole chart in the URL, so the URL is the content. The defenses therefore are not about "blocking attacks" but about three places: where strings are pasted into HTML, where a URL reaches navigation, and where we fetch something on the user''s behalf. This page lists the work that is already done, and turns it into a checklist for the next time an outlet is added.'
x-sidebar: overview
x-keywords: security, defense, xss, ssrf, escaping, encoding, csp, referrer, privacy, draw, x-cmd/draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Where the defenses are — data, URLs and outbound requests'
      inLanguage: 'en'
      about: 'Where x-cmd/draw spends its security effort: pasting into HTML, URLs reaching navigation, and outbound requests on the user''s behalf'
---

# Where the defenses are — data, URLs and outbound requests

---

## 0. The one thing to remember: **the URL is the data**

A draw link carries the **whole chart** (`?d=<the full chart JSON>` / `?tpl=<template>&d=<your change>`)
⇒ **the link is the content** ⇒ and that has consequences:

| Consequence | What we do |
|---|---|
| Sending the link sends the content | Everything that goes out is **percent-encoded** (hub#239) — the readable form stays in the editor, for a person |
| A third-party script on the page can read the whole chart | **No third-party scripts on pages whose URL carries data** (ads count ⇒ no ads on the editor pages) |
| A link that reaches a log or an analytics row is content in someone else's system | Telemetry and error logs record **the path and the category, never the query** |

Everything below follows from that one fact.

## 1. Where strings are pasted into HTML

The pages are assembled by string concatenation (`views/*.html` has the slots, the TypeScript side fills them)
⇒ **a slot that is not escaped is an injection**.

**The rule: anything the user gave us gets `esc()` before it reaches the HTML.**

- One escaper that is safe in both text and attribute context: `&` `<` `>` `"` `'`
- Attributes are always double-quoted, so they cannot be closed
- "User-supplied" covers: titles, subtitles, series names, category names, values, terminal commands, annotation text, legend names — **anything that can arrive in a URL**

**The holes we already hit** (all recorded in [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- The terminal page pasted the raw query into `value="…"` ⇒ one `"` closed the attribute and attached an event handler
- The annotate page pasted a JSON blob into a `<div>` ⇒ JSON does **not** escape `<` or `/` ⇒ `</div><script>` closed the div
- The chart editor's **series names / category names / values** went into `innerHTML` unescaped
- The gantt card's `start` / `end` were missed while every other field in the same function was escaped

⇒ **The lesson**: with escaping done at the call site, the next slot is the one that gets forgotten
⇒ so **adding a slot is a security review** (the checklist is in section 8).

## 2. Where a URL reaches navigation

A user-supplied address ends up in `href` / `src` / `location` / `window.open`
⇒ **the rule: only `http:` and `https:` are allowed.**

- `javascript:` / `data:` / `vbscript:` are refused
  (`new URL('javascript:alert(1)')` *accepts* them ⇒ not checking means not defending)
- Checked once on the server, once more in the browser before it reaches an `href` ⇒ defence in depth

**And the deeper one**: any third-party script on the page can read `location.href` — the whole URL
⇒ **no third-party scripts on pages whose URL carries data** (far stronger than a referrer policy).

## 3. Where we fetch on the user's behalf

Some endpoints fetch a file for the user (`?src=<a link to a file>`) ⇒ that is **a request we make for them**
⇒ **the rule: protocol allowlist + address-range check + re-check on every hop + timeout + size cap.**

| Gate | How |
|---|---|
| Protocol | `http:` / `https:` only ⇒ `file:` `gopher:` `data:` `javascript:` never get that far |
| Address | Judged **by address range**, not by string prefix ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10`, and IPv4-mapped IPv6 |
| Redirects | **Not followed automatically** ⇒ we follow it ourselves ⇒ **every hop is re-checked** ⇒ a public URL that 302s to `169.254.169.254` is still refused |
| Time | A timeout ⇒ a slow upstream cannot hang the page |
| Size | The fetched body is capped ⇒ 1MB |

That implementation lives in the **library**, so the site's Worker and the library's own HTTP layer share **one** copy.

## 4. Gates on size and shape

Rendering is the expensive work ⇒ it gets gates:

| Gate | Example |
|---|---|
| Parameter length | `?d=` 16000 chars · `?m=` (mermaid) 6000 · QR 1000 · fetched spec 1MB · request body 64KB |
| Canvas size | Clamped to 200–1600 × 140–1200 ⇒ it cannot be used as an amplifier |
| Time | Outbound requests time out |

## 5. Caching

A cache mistake means **showing one person's chart to another**, so:

- **The cache key contains the whole query** ⇒ two different `?d=` never mix
- **Content addressing plus an integrity check** ⇒ a tampered archive no longer matches its fingerprint ⇒ refused
- **Negative caching is explicitly off** ⇒ a bad hash cannot be "warmed", a rate-limit blip cannot be frozen
- **Authenticated responses never enter a public cache** ⇒ `no-store` + `Vary: Authorization`

## 6. Authentication and privacy

| | What we do |
|---|---|
| Authentication | **Delegated to hub entirely** ⇒ no local password comparison, no hard-coded secret |
| Cookies | **None** ⇒ no session fixation, no CSRF token needed |
| Telemetry | Only the **category** (page/render/PNG/chart kind) and the status code ⇒ no query, no IP, no user agent, no cookie |
| Error logs | The stack goes to the server log; the client only gets `internal error (ref <rid>)` ⇒ no stack, no internal paths ⇒ and **the query is not logged** |
| Third parties | No third-party scripts on data-carrying pages; the ad script's `Referer` is `no-referrer` ⇒ not even the path is sent |

## 7. Response headers (what a CSP would need first)

**The site has no CSP / `nosniff` / `X-Frame-Options` today** — not because it was forgotten, but because a CSP is **not possible yet**:

1. The chart editor has **5 `new Function` calls** (they run the **library's own static function sources** delivered by the server — not user data).
   ⇒ **The moment a URL parameter can reach that data island, it is client-side RCE** ⇒ import them directly first.
2. **Two inline `<script>` blocks** (a fixed IIFE and one compiled-in function's source) ⇒ move them to a file, or use a nonce/hash.
3. Third-party scripts (Scalar from a CDN, the statistics script) need **SRI**.

⇒ Good news: there are **no HTML-attribute event handlers** anywhere ⇒ `script-src` does not need `unsafe-inline` for them.

⇒ Order: ① drop the `new Function` calls ② externalize the inline scripts ③ then the CSP ④ then `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Six questions to ask before adding an outlet

This is the part of the page meant to be used.

1. **Is this value user-supplied?** ⇒ escaped before it reaches the HTML? scheme checked before it reaches `href`/`src`?
2. **Does this page's URL carry data?** ⇒ if it does, **no third-party scripts** (ads included).
3. **Is this address user-supplied?** ⇒ are we fetching it for them? ⇒ protocol / address range / every hop checked?
4. **Does this value have a cap?** ⇒ length, count, depth, timeout.
5. **Will this response be cached?** ⇒ does the cache key carry the difference? ⇒ if it carries data, it must not enter a public cache.
6. **Will it land in a log or in analytics?** ⇒ if it carries a query, that is writing the user's content into someone else's system ⇒ don't.

⇒ When in doubt, open the checklist in [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Found a hole? Record it in an issue (with a **reproduction** and a **measurement**) ⇒ fix it in the **shared layer**
(once in the library, the site and the CLI both benefit).

---

See also: [Readable URLs](10-readable-urls/en.md) · [Chart templates and parameter replacement](09-chart-templates/en.md) · [Deploy it yourself](05-self-hosting/en.md)
