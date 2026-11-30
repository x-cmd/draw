---
x-title: Veri akış diyagramı — veri nereye gider
x-desc: 'x-cmd/draw veri akış diyagramı (`/draw/dataflow`). Düğümler süreç, depo, kaynak ve çıkıştır; kenarlar veriyi taşır. Mimari diyagramla aynı URL modeli: `n=` / `e=` / `b=`.'
x-sidebar: veri akışı
x-keywords: veri akış diyagramı, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw veri akış diyagramı'
      inLanguage: 'tr'
      about: 'x-cmd/draw 02-dataflow'
---

# Veri akış diyagramı — veri nereye gider

Dört tür düğüm, tek kenar biçimi ve kenarda adı yazan veri. Mimari diyagramla aynı URL modeli: yerleşim URL'dedir.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Veri akışı](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Bu, draw'un kendi pipeline'ıdır: bir URL girer, ayrıştırılır, bir görünüm seçer, SVG olur — ya da kısa bağlantı deposuna gider.

## 1. Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `n=` | bir düğüm: `id;type;label[;sub][;pos]` | — |
| `e=` | bir akış: `from;to[;label]` | — |
| `b=` | bir grup: `label;id id …` | — |
| `title=` | diyagram başlığı | — |
| `w=` / `h=` | tuval boyutu | doğal boyut |

## 2. Sözlük

| tür | ne olduğu | biçim |
|---|---|---|
| `process` | veriyi dönüştüren bir şey | kutu |
| `store` | verinin durulduğu yer | silindir |
| `source` | verinin girdiği yer | yuvarlak |
| `sink` | verinin çıktığı yer | yuvarlak |

Alttaki gösterge her türü sayar, mimari diyagramdaki gibi.

## 3. Tuzaklar

- **Tür dört taneden biri olmalı** — başkası, onları sıralayan bir 400'tür.
- **Konumu olmayan düğüm kendiliğinden dizilir** — satır satır, en çok on iki sütun. Belli bir yer istiyorsanız konum verin (`r0c1`).
- **Veri adını kenara yazın** (`e=parse;store;write parquet`) — kenar etiketi bunu *veri akışı* yapar, düz bir bağımlılık değil.
