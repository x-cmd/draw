---
x-title: Diagram alur data — ke mana data pergi
x-desc: 'Diagram alur data x-cmd/draw (`/draw/dataflow`). Simpulnya proses, penyimpanan, sumber, dan muara; sisi membawa data. Model URL yang sama dengan diagram arsitektur: `n=` / `e=` / `b=`.'
x-sidebar: alur data
x-keywords: diagram alur data, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram alur data draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 02-dataflow'
---

# Diagram alur data — ke mana data pergi

Empat macam simpul, satu gaya sisi, dan data disebut pada sisi. Model URL yang sama dengan diagram arsitektur: tata letak ada di URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Alur data](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Ini pipeline milik draw sendiri: URL masuk, diurai, memilih tampilan, menjadi SVG — atau pergi ke penyimpanan tautan pendek.

## 1. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `n=` | sebuah simpul: `id;type;label[;sub][;pos]` | — |
| `e=` | sebuah alur: `from;to[;label]` | — |
| `b=` | sebuah kelompok: `label;id id …` | — |
| `title=` | judul diagram | — |
| `w=` / `h=` | ukuran kanvas | ukuran alami |

## 2. Kosakata

| tipe | apa itu | bentuk |
|---|---|---|
| `process` | sesuatu yang mengubah data | kotak |
| `store` | tempat data berhenti | silinder |
| `source` | tempat data masuk | lingkaran |
| `sink` | tempat data keluar | lingkaran |

Legenda di bawah menghitung tiap macam, sama seperti diagram arsitektur.

## 3. Jebakan

- **Tipenya harus salah satu dari empat** — yang lain menjadi 400 yang menyebutkannya.
- **Simpul tanpa posisi disusun sendiri** — baris demi baris, paling banyak dua belas kolom. Beri posisi (`r0c1`) bila ingin tempat tertentu.
- **Tulis nama data pada sisi** (`e=parse;store;write parquet`) — label sisi itulah yang menjadikannya *alur data*, bukan ketergantungan biasa.
