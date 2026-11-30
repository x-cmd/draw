---
x-title: Diagram urutan — siapa berbicara dengan siapa, dan dalam urutan apa
x-desc: 'Diagram urutan x-cmd/draw (`/draw/seq`). Peserta di atas, satu pesan per baris, waktu berjalan ke bawah — urutan parameter `e=` adalah urutan pesan. Parameter: `n=` peserta, `e=` pesan (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: diagram urutan
x-keywords: diagram urutan, draw, svg, uml, interaksi, garis hidup
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram urutan draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 04-seq'
---

# Diagram urutan — siapa berbicara dengan siapa, dan dalam urutan apa

Diagram urutan yang sebenarnya: peserta duduk berjajar di atas, setiap pesan
jatuh pada satu baris, waktu berjalan ke bawah. **Urutan parameter `e=` di URL
adalah urutan pesan** — tulis sesuai kejadiannya.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Satu permintaan](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `n=` | seorang peserta: `id;type;label[;sub][;pos]` — satu untuk tiap peserta | — |
| `e=` | sebuah pesan: `from;to[;label][;dash]` — ulang sesuai urutan kejadian | — |
| `f=` | sebuah cabang: `kind;guard;start;end` — indeks pesan, kedua ujung termasuk | — |
| `title=` | judul diagram | — |
| `w=` / `h=` | ukuran kanvas | ukuran alami |
| `v=` | bekukan jawaban pada suatu versi | terbaru |

Jenis peserta sama seperti di tempat lain — `fe` (aplikasi Anda), `be`
(layanan), `db` (penyimpanan), `cloud`, `ext`, `sec`, `bus`, `svc` — dan
mereka mewarnai kotak kepala.

## 2. Cara menggambarnya

- **Peserta** duduk dalam satu baris; `pos` (`r0c0`, `r0c1`, …) menyebut kolom mana.
- **Garis hidup** turun dari kotak tiap peserta.
- **Sebuah pesan** adalah panah dari satu garis hidup ke garis hidup lain, pada barisnya sendiri.
- **Balasan** adalah panah yang sama, putus-putus — tulis `dash` sebagai bidang terakhir: `e=worker;app;200 with metadata;dash`.
- **Batang aktivasi** — batang tipis pada garis hidup — menandai rentang saat peserta itu sibuk: dari pesan yang diterimanya sampai pesan berikutnya yang dikirimnya.

## 3. Fragmen — alt / else / opt / loop

Cabang adalah kotak di sekeliling pesan yang dicakupnya.
`f=kind;guard;start;end` menyebut yang mana: **indeks pesan adalah urutan
parameter `e=`**, dihitung dari nol.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** dengan **`else`** sesudahnya berbagi satu kotak, dengan pembatas putus-putus di antara dua cabang — cara UML mengatakan «salah satu dari ini terjadi».
- **`opt`** (opsional), **`loop`**, **`par`**, dan **`break`** adalah kotak biasa.
- Jenis ada di bidang pertama, jadi label pada kotak terbaca `alt [ok]`.

## 4. Jebakan

- **Urutan URL adalah urutan waktu.** Mesin tidak mengurutkan; pesan 1 digambar di baris pertama, pesan 2 di baris kedua.
- **`+` di dalam label harus dikodekan** (`%2B`) — dalam query, `+` telanjang berarti spasi.
- **Pesan ke peserta yang tidak dikenal adalah 400**, bukan panah yang dihilangkan.
- **Peserta perlu `pos`** (`r0c0`, `r0c1`, …) atau ia menimpa peserta lain.
- **Indeks fragmen harus ada** — `f=alt;ok;0;9` pada tiga pesan adalah 400, bukan kotak yang dipotong diam-diam.
