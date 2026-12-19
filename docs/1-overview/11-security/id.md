---
x-title: 'Letak pertahanan — data, URL, dan permintaan keluar'
x-desc: 'draw menaruh seluruh diagram di dalam URL, jadi URL itu sendiri adalah isinya. Karena itu pertahanannya bukan soal "memblokir serangan", melainkan tiga titik: tempat string ditempel ke HTML, tempat URL masuk ke navigasi, dan tempat kami mengambil sesuatu atas nama pengguna. Halaman ini merangkum apa yang sudah dikerjakan dan menjadikannya daftar periksa setiap kali titik keluar baru ditambahkan.'
x-sidebar: 'Letak pertahanan'
x-keywords: 'keamanan, pertahanan, xss, ssrf, escaping, encoding, csp, referrer, privasi, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Letak pertahanan — data, URL, dan permintaan keluar'
      inLanguage: 'id'
      about: 'Tempat x-cmd/draw memusatkan pertahanan keamanan: penyisipan string ke HTML, URL yang masuk ke navigasi, dan permintaan keluar atas nama pengguna'
---

# Letak pertahanan — data, URL, dan permintaan keluar

---

## 0. Satu hal yang harus diingat: **URL adalah datanya**

Tautan draw membawa **seluruh diagram** (`?d=<the full chart JSON>` / `?tpl=<template>&d=<your change>`)
⇒ **tautan itu sendiri adalah isinya** ⇒ dan itu punya konsekuensi:

| Konsekuensi | Apa yang kami lakukan |
|---|---|
| Mengirim tautan berarti mengirim isi | Semua yang keluar selalu **percent-encoded** (hub#239) — bentuk yang mudah dibaca hanya tinggal di editor untuk manusia |
| Skrip pihak ketiga di halaman bisa membaca seluruh diagram | **Tidak ada skrip pihak ketiga di halaman yang URL-nya membawa data** (iklan termasuk ⇒ tidak ada iklan di halaman editor) |
| Tautan yang masuk ke log atau baris analitik berarti isi masuk ke sistem pihak lain | Telemetri dan log galat hanya mencatat **path dan kategori, tidak pernah query** |

Semua poin di bawah berangkat dari satu fakta ini.

## 1. Tempat string ditempel ke HTML

Halaman dirakit lewat penggabungan string (`views/*.html` menyediakan slot, sisi TypeScript mengisinya)
⇒ **slot yang tidak di-escape adalah celah injeksi**.

**Aturannya: apa pun yang diberikan pengguna wajib melewati `esc()` sebelum menyentuh HTML.**

- Satu fungsi escape yang aman untuk konteks teks maupun atribut: `&` `<` `>` `"` `'`
- Atribut selalu memakai tanda kutip ganda sehingga tidak bisa ditutup dari dalam
- "Masukan pengguna" mencakup: judul, subjudul, nama seri, nama kategori, nilai, perintah terminal, teks anotasi, nama legenda — **apa saja yang bisa datang lewat URL**

**Celah yang pernah kami temui** (semuanya tercatat di [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- Halaman terminal menempel query mentah ke `value="…"` ⇒ satu `"` menutup atribut lalu memasang penangan kejadian
- Halaman anotasi menempel bongkahan JSON ke dalam `<div>` ⇒ JSON **tidak** meng-escape `<` atau `/` ⇒ `</div><script>` menutup div tersebut
- Di editor diagram, **nama seri / nama kategori / nilai** masuk ke `innerHTML` tanpa di-escape
- Field `start` / `end` pada kartu Gantt terlewat sementara semua field lain di fungsi yang sama sudah di-escape

⇒ **Pelajarannya**: bila escaping dilakukan di titik pemanggilan, slot berikutnya adalah slot yang rawan terlupa
⇒ maka **menambah slot berarti melakukan tinjauan keamanan** (daftar periksanya ada di bagian 8).

## 2. Tempat URL masuk ke navigasi

Alamat dari pengguna berakhir di `href` / `src` / `location` / `window.open`
⇒ **aturannya: hanya `http:` dan `https:` yang diizinkan.**

- `javascript:` / `data:` / `vbscript:` ditolak
  (`new URL('javascript:alert(1)')` *menerima* ketiganya ⇒ tidak memeriksa berarti tidak bertahan)
- Diperiksa sekali di server, lalu sekali lagi di peramban sebelum masuk ke `href` ⇒ pertahanan berlapis

**Dan yang lebih mendasar**: skrip pihak ketiga mana pun di halaman bisa membaca `location.href` — seluruh URL
⇒ **tidak ada skrip pihak ketiga di halaman yang URL-nya membawa data** (jauh lebih kuat daripada kebijakan referrer mana pun).

## 3. Tempat kami mengambil data atas nama pengguna

Beberapa endpoint mengambil file untuk pengguna (`?src=<a link to a file>`) ⇒ itu adalah **permintaan yang kami kirim mewakili mereka**
⇒ **aturannya: daftar izin protokol + pemeriksaan rentang alamat + periksa ulang di setiap lompatan + batas waktu + batas ukuran.**

| Gerbang | Cara |
|---|---|
| Protokol | Hanya `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` langsung terhenti di depan |
| Alamat | Dinilai **berdasarkan rentang alamat**, bukan awalan string ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10`, serta IPv4 yang dipetakan ke IPv6 |
| Pengalihan | **Tidak diikuti otomatis** ⇒ kami ikuti sendiri ⇒ **setiap lompatan diperiksa ulang** ⇒ URL publik yang mengembalikan 302 ke `169.254.169.254` tetap ditolak |
| Waktu | Ada batas waktu (timeout) ⇒ upstream yang lambat tidak bisa membuat halaman menggantung |
| Ukuran | Isi yang diambil dibatasi ⇒ 1MB |

Implementasi ini berada di dalam **pustaka**, sehingga Worker situs dan lapisan HTTP milik pustaka berbagi **satu** salinan kode yang sama.

## 4. Gerbang ukuran dan bentuk

Rendering adalah pekerjaan paling berat ⇒ jadi dipasangi gerbang batas:

| Gerbang | Contoh |
|---|---|
| Panjang parameter | `?d=` 16000 karakter · `?m=` (mermaid) 6000 · QR 1000 · spesifikasi yang diambil 1MB · isi permintaan 64KB |
| Ukuran kanvas | Dijepit pada 200–1600 × 140–1200 ⇒ tidak bisa dipakai sebagai penguat beban |
| Waktu | Permintaan keluar memiliki batas waktu |

## 5. Caching

Salah mengurus cache berarti **menampilkan diagram seseorang kepada orang lain**, maka:

- **Kunci cache memuat seluruh query** ⇒ dua `?d=` yang berbeda tidak pernah tercampur
- **Pengalamatan berbasis isi ditambah pemeriksaan integritas** ⇒ arsip yang diubah tidak lagi cocok dengan sidik jarinya ⇒ ditolak
- **Negative caching dimatikan secara eksplisit** ⇒ hash yang salah tidak bisa "dipanaskan", lonjakan rate-limit sesaat tidak ikut membeku
- **Respons terautentikasi tidak pernah masuk ke cache publik** ⇒ `no-store` + `Vary: Authorization`

## 6. Autentikasi dan privasi

| | Apa yang kami lakukan |
|---|---|
| Autentikasi | **Diserahkan sepenuhnya ke hub** ⇒ tidak ada pencocokan kata sandi lokal, tidak ada rahasia yang ditanam di kode |
| Cookie | **Nol** ⇒ tidak ada fiksasi sesi, tidak perlu token CSRF |
| Telemetri | Hanya **kategori** (halaman/render/PNG/jenis diagram) dan kode status ⇒ tanpa query, tanpa IP, tanpa user agent, tanpa cookie |
| Log galat | Stack trace masuk ke log server; klien hanya menerima `internal error (ref <rid>)` ⇒ tanpa stack, tanpa path internal ⇒ dan **query tidak dicatat ke log** |
| Pihak ketiga | Tidak ada skrip pihak ketiga di halaman pembawa data; `Referer` skrip iklan disetel ke `no-referrer` ⇒ bahkan path pun tidak dikirim |

## 7. Header respons (apa yang harus dibereskan sebelum CSP)

**Saat ini situs belum memasang CSP / `nosniff` / `X-Frame-Options`** — bukan karena lupa, melainkan karena CSP **belum memungkinkan**:

1. Editor diagram memiliki **5 pemanggilan `new Function`** (semuanya menjalankan **kode sumber fungsi statis milik pustaka sendiri** yang dikirim server — bukan data pengguna).
   ⇒ **Begitu ada parameter URL yang bisa menjangkau pulau data tersebut, itu langsung menjadi RCE di sisi klien** ⇒ ubah menjadi impor langsung terlebih dahulu.
2. **Dua blok `<script>` inline** (sebuah IIFE tetap dan kode sumber satu fungsi hasil kompilasi) ⇒ pindahkan ke file terpisah, atau gunakan nonce/hash.
3. Skrip pihak ketiga (Scalar dari CDN, skrip statistik) memerlukan **SRI**.

⇒ Kabar baiknya: **tidak ada penangan kejadian di atribut HTML** di seluruh kode ⇒ `script-src` tidak membutuhkan `unsafe-inline` untuk itu.

⇒ Urutannya: ① hapus pemanggilan `new Function` ② pindahkan skrip inline ke file luar ③ pasang CSP ④ tambahkan `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Enam pertanyaan sebelum menambah titik keluar baru

Inilah bagian halaman yang memang dibuat untuk dipakai sehari-hari.

1. **Apakah nilai ini berasal dari pengguna?** ⇒ sudah di-escape sebelum masuk ke HTML? skemanya sudah diperiksa sebelum masuk ke `href`/`src`?
2. **Apakah URL halaman ini membawa data?** ⇒ jika ya, **larang semua skrip pihak ketiga** (termasuk iklan).
3. **Apakah alamat ini berasal dari pengguna?** ⇒ apakah kita mengambilnya mewakili mereka? ⇒ protokol / rentang alamat / setiap lompatan sudah diperiksa?
4. **Apakah nilai ini punya batas atas?** ⇒ panjang, jumlah, kedalaman, batas waktu.
5. **Apakah respons ini akan disimpan di cache?** ⇒ apakah kunci cache memuat pembedanya? ⇒ jika membawa data, jangan pernah masuk ke cache publik.
6. **Apakah ini akan masuk ke log atau analitik?** ⇒ jika memuat query, artinya kita menulis isi milik pengguna ke sistem pihak lain ⇒ jangan lakukan.

⇒ Kalau ragu, buka daftar periksa di [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Menemukan celah? Catat di issue (lengkap dengan **reproduksi** dan **pengukuran**) ⇒ perbaiki di **lapisan bersama**
(sekali diperbaiki di pustaka, situs dan CLI sama-sama mendapat manfaatnya).

---

Lihat juga: [URL yang mudah dibaca](10-readable-urls/en.md) · [Templat diagram dan penggantian parameter](09-chart-templates/en.md) · [Deploy sendiri](05-self-hosting/en.md)
