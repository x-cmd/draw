---
x-title: 'Grafik di laporan HTML — satu baris `<script>`'
x-desc: 'Pintu masuk draw di peramban: sertakan satu skrip dan diagram menggambar dirinya — **tanpa permintaan ke backend**. Parameternya persis yang dipakai /draw — isi URL adalah seluruh diagram.'
x-sidebar: 'Grafik di laporan'
x-keywords: 'laporan html, tag script, rendering di klien, csr, data-draw, sematkan diagram, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Grafik di laporan HTML — pintu masuk peramban draw'
      inLanguage: 'id'
      about: 'pustaka rendering sisi klien (CSR) x-cmd/draw'
---

# Grafik di laporan HTML

---

Sertakan satu skrip dan diagram menggambar dirinya — **tanpa permintaan ke backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

Itu saja: buka halaman, diagramnya sudah ada. Laporan boleh berupa file HTML statis biasa — tanpa server, tanpa menunggu jaringan.

---

## 1. Dua cara memakainya

### A. Parameter di elemen (paling sederhana)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Saat muat, skrip memindai `[data-draw]` dan menggambar masing-masing; **elemen yang ditambah kemudian juga digambar** (berguna untuk laporan yang dibuat saat runtime).

### B. Panggil sendiri (kalau ada yang harus dikerjakan dulu)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Parameternya **persis** yang dipakai `/draw`

Inilah yang penting: **URL adalah datanya**. Apa pun yang ada di bilah alamat *adalah* diagramnya — salin ke laporan.

| Parameter | Contoh | Arti |
|---|---|---|
| `type` | `type=bar` | jenis diagram (lihat di bawah) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | data untuk diagram sederhana |
| `series` | `series=App:1,2&series=Web:3,4` | beberapa seri (nama setelah titik dua) |
| `title` / `unit` | `title=Monthly` | judul dan satuan pada diagram |
| `t` | `t=macaron` | keluarga gaya (sama dengan `?t=`) |
| `scheme` | `scheme=light` | terang/gelap (bawaan: ikut sistem) |
| `w` / `h` | `w=760&h=420` | ukuran kanvas (bawaan datang dari jenisnya) |

⇒ Parameter yang sama di bilah alamat (`/draw?type=bar&…`) dan pada elemen (`data-draw="type=bar&…"`) menghasilkan **diagram yang sama**.

Jenis di v1 (keluarga diagram):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Interaktif, bukan gambar mati

- **Arahkan kursor** menampilkan nilai / nama / baris
- **Klik item legenda** menyembunyikan seri itu
- **Arahkan kursor ke item legenda** menyalakan seluruh seri

⇒ diagram dalam laporan yang bisa dibaca dan ditelusuri, bukan tangkapan layar.

---

## 4. Tidak mengotori halaman

- Variabel warna kulit ada di `svg.chart` — **tidak** bocor ke halaman
- Tidak ada lencana "Edit @X-CMD" (itu milik halaman situs sendiri)
- Atur gayanya sesuka Anda: kontainernya milik Anda

---

## 5. Host sendiri (luring / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Tetap menggambar tanpa internet.

---

## 6. Bangun sendiri (saat Anda mengubah perender)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Perender ada di `src/render/` — mereka menyusun string, jadi tidak tergantung lingkungan (shim DOM kecil di Worker, DOM asli di peramban).

---

**Lihat juga**: [parameter](/draw/docs/1-overview/07-params/) · [format data](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Dari mana memuatnya (CDN)

| CDN | URL | Cocok untuk |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | seluruh dunia |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | seluruh dunia |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | cadangan |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / bundler (**sumber TS**, bukan bundel peramban) |

Peramban menginginkan **IIFE di tarball npm** (`dist/*.iife.js`); JSR menyajikan sumber TypeScript, untuk Deno / Node / bundler.

Ukuran bundel: peta dasar globe (GeoJSON, setengah megabita) dan data dunia **tidak** ada di bundel utama — muat `@x-cmd/draw/globe` saat menggambar globe (proyeksi + peta dasar), dan `@x-cmd/draw/world` bila hanya perlu "negara mana, tahun mana, berapa" (beberapa KB).
