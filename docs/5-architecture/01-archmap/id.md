---
x-title: 'Diagram arsitektur — sel ditempatkan, garis dirutekan mesin'
x-desc: 'Diagram arsitektur x-cmd/draw (`/draw/archmap`). Simpul di kisi, sisi dirutekan mesin, kelompok sebagai batas. Parameter: `n=` simpul (`id;type;label[;sub][;pos]`), `e=` sisi (`from;to[;label][;variant]`), `b=` batas (`label;id id`), `t=` gaya (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagram arsitektur'
x-keywords: 'diagram arsitektur, architecture diagram, draw, svg, topologi, rancangan sistem, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagram arsitektur'
      inLanguage: 'id'
      about: 'x-cmd/draw 01-archmap'
---

# Diagram arsitektur — sel ditempatkan, garis dirutekan mesin

Kotak diberi nama dan dinyatakan mana yang menunjuk ke mana. Mesin mengukur
kotak, menata mereka pada kisi yang diberikan, merutekan garis di sekelilingnya,
dan menggambar kelompok batas. Tidak ada yang ditempatkan dengan tangan.

## Contoh (yang terlihat adalah yang diberikan URL; klik membuka halaman interaktif)

### Aplikasi web tiga lapis

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

Kotak `Data Layer` adalah **batas**: dua simpul yang disebut di dalamnya
dilingkup bersama, sehingga terlihat lapis mana milik siapa.

### Diagram yang sama dalam dua gaya lain

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` membuang isian dan menyisakan gambar garis — yang tetap terbaca setelah
difotokopi. `soft` (di bawah) adalah versi berwarna lembut:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Topologi Kubernetes dengan batas ruang nama

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `n=` | satu simpul: `id;type;label[;sublabel][;position]` — sekali tiap simpul | — |
| `e=` | satu sisi: `from;to[;label][;variant]` | — |
| `b=` | satu batas: `label;id id …` | — |
| `t=` | gaya: `base`, `mono` (gambar garis) atau `soft` (warna lembut) | `base` |
| `grid=` | memaksa kisi menjadi 1–12 kolom | otomatis |
| `title=` | judul diagram | — |
| `w=` / `h=` | lebar minimum / tinggi minimum | ukuran alami |
| `v=` | membekukan jawaban pada satu versi | yang terbaru |

## 2. Wajah yang lebih baru: `/draw/arch2`

Model URL yang sama (`n=` / `e=` / `b=`), wajah lain — tipe simpul mendapat
warna, tiap simpul membawa lencana tipe, dan diagram diakhiri legenda:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` tidak berubah dan tetap di tempatnya; `/draw/arch2` adalah
yang diambil ketika diagram akan diperlihatkan. Di v2 bingkai batas berwarna
— warna dipilih lewat ruas ketiga yang opsional (`b=AWS Region;cdn lb api;9`),
atau draw memilih warna yang tidak dipakai tipe simpul. Sisi yang harus
mengitari kotak tetap di dalam bingkai tempatnya berada.

## 3. Baris simpul

```
n=id;type;label[;sublabel][;position]
```

- **id** — nama yang dipakai di `e=` dan `b=`. Huruf, angka, titik, tanda hubung, garis bawah; tidak boleh diawali angka atau tanda baca.
- **type** — apa kotak itu; inilah yang menentukan warna dan ikon:

| tipe | artinya |
|---|---|
| `fe` | antarmuka — peramban, aplikasi, layar |
| `be` | peladen — layanan, proses, API |
| `db` | basis data — Postgres, Redis, penyimpanan |
| `cloud` | awan atau layanan terkelola |
| `ext` | sistem luar — pihak ketiga |
| `sec` | keamanan — autentikasi, gerbang, WAF |
| `bus` | bus — antrean, topik, aliran |
| `svc` | layanan umum |

- **label** — teks di dalam kotak.
- **sublabel** — baris kedua yang lebih kecil, opsional.
- **position** — ke mana kotak diletakkan, opsional. Sel `r0c1` (baris 0, kolom 1) atau `r0c1w2` untuk merentang dua kolom; atau piksel `p40,80` maupun `p40,80,120x48` untuk kotak yang pasti.

Tanpa posisi, mesin menata kotak sendiri, sesuai urutan yang diberikan
(`/draw/arch2` lebih baik: ia menata graf berlapis — diurutkan menurut
ketergantungan, sedikit persilangan — lihat
[URL diagram](../../1-overview/06-diagram-urls/en.md)).

## 4. Baris sisi

```
e=from;to[;label][;variant]
```

- **from** / **to** — id simpul. Keduanya harus ada.
- **label** — teks pada garis.
- **variant** — `main` untuk garis aliran utama, `dash` untuk yang sekunder.

## 5. Baris batas

```
b=label;id id …
```

Semua yang disebut setelah titik koma dilingkup bersama di bawah nama itu.
Batas tanpa anggota adalah 400.

## 6. Jebakan

- **Sisi hanya boleh menunjuk ke simpul yang ada** — salah tulis id adalah 400, bukan garis yang hilang diam-diam.
- **Satu `n=` per simpul.** Id yang berulang adalah 400; tiap kotak butuh id sendiri.
- **Batas mencantumkan anggota menurut id**, dipisah spasi — ia tidak membuat simpul.
- **Posisi adalah sel kisi, bukan piksel**, kecuali bentuk `p` ditulis. Simpul tanpa posisi ditata mesin.
- **`grid=` menetapkan jumlah kolom** (1–12) untuk simpul yang ditata; simpul dengan sel eksplisit tetap di tempatnya.
