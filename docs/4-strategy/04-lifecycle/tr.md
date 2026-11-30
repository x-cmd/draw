---
x-title: Yaşam döngüsü diyagramı — durumlar ve aralarındaki geçişler
x-desc: 'x-cmd/draw yaşam döngüsü diyagramı (`/draw/lifecycle`). Durumlar, kararlar ve uçlar; her kenar geçişi neyin tetiklediğini söyler. URL modeli mimari diyagramla aynıdır.'
x-sidebar: yaşam döngüsü diyagramı
x-keywords: 'yaşam döngüsü diyagramı, durum makinesi, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw yaşam döngüsü diyagramı'
      inLanguage: 'tr'
      about: 'x-cmd/draw 04-lifecycle'
---

# Yaşam döngüsü diyagramı — durumlar ve aralarındaki geçişler

Elle çizer gibi çizilmiş bir durum makinesi: durumlar, aralarındaki karar ve her okun üzerinde yazılı tetik.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Yaşam döngüsü](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Bu, bir pull request'in yaşamıdır: açılır, incelemededir, CI karar verir.

## 1. Parametreler

| parametre | anlamı | varsayılan |
| --- | --- | --- |
| `n=` | bir düğüm: `id;type;label[;sub][;pos]` | — |
| `e=` | bir geçiş: `from;to[;trigger]` | — |
| `b=` | bir grup: `label;id id …` | — |
| `title=` | diyagram başlığı | — |
| `w=` / `h=` | tuval boyutu | doğal boyut |

## 2. Sözlük

| tür | karşılığı | biçim |
| --- | --- | --- |
| `state` | şeyin bulunabileceği bir durum | daire |
| `decision` | bir dallanma noktası | eşkenar dörtgen |
| `terminal` | başladığı ya da bittiği yer | daire |

Ok etiketi tetiktir — `payment ok`, `fail`, `reopen`. Resmi akış şeması değil durum makinesi yapan budur.

## 3. Tuzaklar

- **Tür üçünden biri olmalıdır** — `state`, `decision` ya da `terminal`.
- **Tetiği kenara yazın** — onsuz okur geçişe neyin yol açtığını bilemez.
- **Bir döngü olur** — `e=closed;open;reopen` geri bir çizgi çizer ve yönlendirici onu kutuların çevresinden geçirir.
