---
x-title: Diagram siklus hidup — keadaan dan perpindahan di antaranya
x-desc: 'Diagram siklus hidup x-cmd/draw (`/draw/lifecycle`). Keadaan, keputusan, dan terminal; setiap sisi menyebut apa yang memicu perpindahan. Model URL yang sama dengan diagram arsitektur.'
x-sidebar: diagram siklus hidup
x-keywords: 'diagram siklus hidup, mesin keadaan, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram siklus hidup draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 04-lifecycle'
---

# Diagram siklus hidup — keadaan dan perpindahan di antaranya

Mesin keadaan yang digambar seperti Anda membuat sketsanya: keadaan, keputusan di antaranya, dan pemicu yang tertulis pada setiap panah.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Siklus hidup](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Yang ini adalah hidup sebuah pull request: dibuka, sedang ditinjau, CI yang memutuskan.

## 1. Parameter

| parameter | arti | bawaan |
| --- | --- | --- |
| `n=` | sebuah simpul: `id;type;label[;sub][;pos]` | — |
| `e=` | sebuah transisi: `from;to[;trigger]` | — |
| `b=` | sebuah kelompok: `label;id id …` | — |
| `title=` | judul diagram | — |
| `w=` / `h=` | ukuran kanvas | ukuran alami |

## 2. Kosakata

| jenis | artinya | bentuk |
| --- | --- | --- |
| `state` | suatu keadaan yang dapat ditempati | lingkaran |
| `decision` | titik percabangan | belah ketupat |
| `terminal` | tempat mulai atau selesai | lingkaran |

Label panah adalah pemicu — `payment ok`, `fail`, `reopen`. Itulah yang membuat gambar ini mesin keadaan, bukan diagram alir.

## 3. Jebakan

- **Jenis harus salah satu dari tiga** — `state`, `decision`, atau `terminal`.
- **Taruh pemicu pada sisinya** — tanpa itu pembaca tidak tahu apa yang menyebabkan perpindahan.
- **Siklus tidak masalah** — `e=closed;open;reopen` menggambar garis kembali, dan perute mengelakkannya dari kotak-kotak.
