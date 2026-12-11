---
name: docs/1-overview/10-readable-urls
description: 'Readable URLs in x-cmd/draw — a URL is read by people and sent by machines. Reading wants the original characters (Chinese as Chinese, JSON as JSON); sending wants percent-encoding, because a query string cannot carry raw non-ASCII (measured: the edge returns an empty 400) and & = # would be read as delimiters. The browser does both, so the two forms coexist: the URL we generate is encoded (any client can use it), the URL we show is readable (the share menu, the links in an issue).'
type: reference
---

# Core Content

core_features:

  - One URL, two readers — **display** wants the original characters, **send** wants percent-encoding
  - The browser does both: the address bar shows the decoded form, the request carries the encoded one
  - Measured limits: raw non-ASCII in a query → the edge returns 400 with an empty body (the request never reaches the renderer)
  - We generate **encoded** URLs (any client works — including the server-side image proxy)
  - We **show** the readable form (`readableUrl()`) in the share menu and in published links
  - The encoding side keeps what the query allows raw: commas, colons and quotes are legal there

# Key Information

highlights:

  - "Display what people read; send what the protocol requires"
  - `readableUrl()` decodes the percent runs (a UTF-8 run is decoded as a whole) but keeps `%26` — that `&` is a literal inside the value
  - A link is a sentence about a picture — a wall of `%E5%AD%A3%E5%BA%A6` cannot be read or edited
  - The readable form is still a working link: pasted into a README or an issue, the browser encodes it on the way out

# Use Cases

  - Share menus and issue links where a person has to read (or edit) the link
  - Keeping image URLs encoded, because the image proxy fetches them server-side
  - Deciding how much of a JSON payload to percent-encode — the punctuation is a third of the bytes
