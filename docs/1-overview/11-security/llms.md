---
name: docs/1-overview/11-security
description: 'Where the defenses are in x-cmd/draw. The whole chart travels in the URL, so the URL is the content — and that puts the weight on three places: strings pasted into HTML, URLs reaching navigation, and requests we make on the user''s behalf. The page lists the work already done (escaping, scheme allowlists, SSRF gates, size caps, cache keys, privacy) and ends with a six-question checklist for the next time an outlet is added.'
type: reference
---

# Core Content

core_features:

  - **The URL is the data** — the whole chart travels in it ⇒ a sent link sends the content ⇒ no third-party scripts on data-carrying pages, and no query in telemetry or error logs
  - **Escaping at the call site** — anything the user supplied goes through `esc()` (`& < > " '`) before it reaches HTML; attributes are always double-quoted
  - **Scheme allowlists for navigation** — only `http:` and `https:` reach an `href`/`src`; `javascript:`/`data:`/`vbscript:` are refused
  - **SSRF gates on outbound fetches** — protocol allowlist, address-range judgement (not string prefixes), every redirect hop re-checked (`redirect: manual`), timeout, size cap
  - **Size and shape gates** — payload length caps, canvas clamping, fetch timeouts
  - **Cache correctness** — the cache key carries the whole query, content addressing with an integrity check, negative caching off, authenticated responses never in a public cache
  - **Privacy by default** — no cookies, authentication delegated, telemetry records only the category, error responses carry a reference id instead of a stack
  - **No CSP yet, on purpose** — five `new Function` calls and two inline scripts have to go first; there are no HTML-attribute event handlers, so `script-src` can eventually drop `unsafe-inline`

# Key Information

highlights:

  - "Escaping lives at the call site, so adding a slot is a security review"
  - "`new URL('javascript:alert(1)')` accepts it — not checking means not defending"
  - "A third-party script can read `location.href`, so referrer policies are not enough"
  - "Judged by address range, not by string prefix — `10.example.com` must not be mistaken for `10.0.0.0/8`"
  - "A cache mistake shows one person's chart to another — the key carries the whole query"
  - The recorded holes and their fixes: hub#244

# Use Cases

  - Reviewing a change that adds an HTML slot, a URL sink, or an outbound fetch
  - Self-hosting draw and deciding what to tighten first
  - Answering "why does draw not have a CSP yet" and what unblocks it
  - The six-question checklist before adding any new outlet
