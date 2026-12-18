---
name: docs/1-overview/10-readable-urls
description: 'Readable URLs in x-cmd/draw — a URL has two forms: the one people read uses the original characters (Chinese as Chinese, JSON as JSON), the one machines get is always percent-encoded, because the query string cannot carry raw non-ASCII (measured: the edge returns an empty 400) and a raw bracket inside a markdown link eats the link. The ruling (hub#239): everything that gets sent is encoded; the readable form stays in the editor.'
type: reference
---

# Core Content

core_features:

  - One URL, two forms — **display** wants the original characters, **send** wants percent-encoding
  - The browser does both: the address bar shows the decoded form, the request carries the encoded one
  - Measured limits: raw non-ASCII in a query → the edge returns 400 with an empty body (the request never reaches the renderer)
  - **Everything that gets sent is encoded** — share menu, markdown snippets, issue links, READMEs
  - The **readable form is demoted to the editor** (`readableUrl()`), where a person reads and changes it
  - The encoding side keeps what the query allows raw: commas, colons and quotes are legal there

# Key Information

highlights:

  - "Send what the protocol requires; keep the readable form for the editor"
  - `readableUrl()` decodes the percent runs (a UTF-8 run is decoded as a whole) but keeps `%26` — that `&` is a literal inside the value
  - A link is a sentence about a picture — a wall of `%E5%AD%A3%E5%BA%A6` cannot be read or edited ⇒ the reading moves to the editor, not into the URL
  - Three measured reasons to send the encoded form: the edge refuses raw non-ASCII; not every client encodes for you; a raw `<`, `(` or `)` inside a markdown link truncates the link or kills it (hub#237)

# Use Cases

  - Share menus, issue links and READMEs — the copy goes out encoded, always
  - The editor's own display of the link — the readable form, for a person to read or change
  - Keeping image URLs encoded, because the image proxy fetches them server-side
  - Deciding how much of a JSON payload to percent-encode — the punctuation is a third of the bytes
