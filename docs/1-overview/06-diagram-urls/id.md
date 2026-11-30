---
x-title: URL diagram — satu tata bahasa, delapan jenis
x-desc: 'Cara menulis URL diagram draw: `n=` simpul (`id;type;label[;sub][;pos]`), `e=` sisi (`from;to[;label][;variant]`), `b=` grup (`label;id id`). Satu tata bahasa untuk archmap, arch2, seq, uc, dataflow, lifecycle, erd, dan class — plus tabel tipe simpul tiap jenis.'
x-sidebar: URL diagram
x-keywords: url diagram, diagram arsitektur, diagram sekuens, kasus penggunaan, ERD, diagram kelas, siklus hidup, aliran data, sintaks simpul, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL diagram draw — satu tata bahasa, delapan jenis'
      inLanguage: 'id'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URL diagram — satu tata bahasa, delapan jenis

Grafik data memakai parameter datar (`labels=`, `values=`, `series=`).
Diagram memakai **tabel properti**: setiap simpul, setiap sisi, dan setiap grup
adalah satu baris `id;type;label` yang dipisah titik koma.

Inti halaman ini: **ini cukup dipelajari sekali.** Diagram arsitektur, diagram
sekuens, diagram kasus penggunaan, aliran data, siklus hidup, ERD, dan diagram
kelas membaca tiga parameter yang sama, dalam urutan yang sama, dengan pemisah
yang sama. Yang berubah hanya *kosakata* — nama tipe mana yang diterima suatu jenis.

## 1. Tiga baris

```text
n=id;type;label[;sub][;pos]     one node     (repeat it)
e=from;to[;label][;variant]      one edge     (repeat it)
b=label;id id …                  one group    (repeat it)
```

### n= — sebuah simpul

| bidang | wajib | apa itu |
|---|---|---|
| `id` | ya | nama yang dipakai di `e=` dan `b=`. Huruf, angka, titik, tanda hubung, garis bawah; tidak boleh diawali tanda baca |
| `type` | ya | *apa* simpul itu — menentukan warna, lencana, dan bentuk. Tiap jenis punya kosakata sendiri (§3) |
| `label` | ya | teks pada simpul |
| `sub` | tidak | baris kedua yang lebih kecil. `%0A` di dalamnya menambah baris — begitulah tabel ERD mencantumkan bidangnya |
| `pos` | tidak | letaknya. Sel kisi `r0c1`, rentang `r0c1w2`, atau piksel `p40,80[,120x48]`. Jika dikosongkan, mesin menata graf berlapis (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
posisi = baris 1, kolom 0, selebar dua kolom.

Titik koma di akhir diabaikan — `n=api;be;API Gateway;;` adalah simpul yang sama.

### e= — sebuah sisi

```text
e=from;to[;label][;variant]
```

`from` dan `to` adalah id simpul; keduanya harus ada, kalau tidak hasilnya 400. `label` adalah
teks pada garis. `variant` menentukan bagaimana garis digambar:

| jenis | variant | apa yang digambar |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | garis yang membawa alur utama (lebih gelap, lebih tebal) |
| yang sama | `dash` | garis sekunder (putus-putus) |
| seq | `dash` | balasan — bidang terakhir pada baris pesan |
| uc | — | label `<<include>>` / `<<extend>>` menggambar garis putus-putus |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — sebuah grup

```text
b=label;id id …
```

Semua yang disebut setelah titik koma dikotakkan bersama di bawah label itu:
batas sistem pada diagram arsitektur, jalur pada diagram sekuens, kotak sistem
pada diagram kasus penggunaan. Id harus sudah ada — grup tidak pernah membuat
simpul. Tulis `b=` lebih dari sekali untuk menggambar lebih dari satu grup.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

**Bidang ketiga** yang opsional memilih warna bingkai — nomor palet 1–10
(`b=AWS Region;cdn lb api;9`). Jika dikosongkan, draw memilih warna yang tidak
dipakai tipe simpul diagram itu, supaya bingkai tidak menyatu dengan kotak yang dilingkupinya.

## 2. Posisi

| bentuk | arti |
|---|---|
| `r0c1` | baris 0, kolom 1 |
| `r0c1w2` | baris 0, kolom 1, selebar dua kolom |
| `r1c0h2` | baris 1, kolom 0, setinggi dua baris |
| `p40,80` | 40 piksel dari kiri, 80 dari atas |
| `p40,80,120x48` | sama, dengan kotak pasti 120×48 |

Sel kisi dihitung dari nol. Dua simpul dalam sel yang sama adalah 400.

**Jika posisi dikosongkan**, mesin menempatkan simpul sendiri — untuk tampilan
arsitektur, siklus hidup, aliran data, dan kelas, itu berarti **tata letak
berlapis**: diurut menurut ketergantungan (sumber dulu, muara terakhir),
diurut dalam satu lapisan supaya sisi tidak bersilangan, dan disejajarkan
dengan tetangga. Grup (`b=`) menjadi kotak rapat sendiri — simpul yang tidak
berkaitan tidak pernah terseret masuk. Diagram tanpa posisi sama sekali tetap terbaca:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (bawaan) menaruh lapisan berdampingan — arsitektur dibaca dari kiri ke kanan.
- `dir=tb` menumpuknya — mesin status dibaca dari atas ke bawah.
- `grid=N` meminta kisi sebagai gantinya: N per baris, sesuai urutan penulisan.
- Jika hanya sebagian simpul diberi posisi, sisanya mendarat di samping tetangga, bukan di sudut kiri atas.

> **Untuk pengguna pustaka**: paket `@x-cmd/draw` mengirim penempatan *generik*
> (mengisi kisi sesuai urutan penulisan) — algoritma yang lebih baik tidak
> diterbitkan bersamanya. Pustaka menyisakan titik kait: pemanggil dapat
> memasang mesin sendiri (`renderArchCore({ layout })`). Tidak ada parameter
> mesin di URL — memilih mesin adalah urusan pemanggil.

Pada **diagram sekuens**, posisi adalah kolom tempat partisipan berdiri
(`r0c0`, `r0c1`, … — satu baris, banyak kolom). Pada **diagram kasus
penggunaan**, posisi opsional; jika dikosongkan, aktor berbaris di kiri dan
kasus penggunaan dalam satu kolom di kanan.

## 3. Kosakata tiap jenis

Tata bahasa sama, nama tipe berbeda. Inilah satu-satunya hal yang perlu dicari per jenis.

| jenis | jalur | tipe simpul | tampilannya |
|---|---|---|---|
| Arsitektur | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | kotak berwarna + lencana tipe |
| Arsitektur (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | kotak polos |
| Sekuens | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | kotak judul di atas garis hidup |
| Kasus penggunaan | `/draw/uc` | `actor` `uc` | figur tongkat / oval |
| Aliran data | `/draw/dataflow` | `process` `store` `source` `sink` | persegi panjang / silinder / lingkaran |
| Siklus hidup | `/draw/lifecycle` | `state` `decision` `terminal` | lingkaran / belah ketupat / lingkaran |
| ERD | `/draw/erd` | `table` `view` | kotak dengan daftar bidang |
| Kelas | `/draw/class` | `class` `iface` `enum` | kotak dengan daftar anggota |

Delapan tipe arsitektur:

| tipe | artinya |
|---|---|
| `fe` | front end — peramban, aplikasi, UI |
| `be` | back end — layanan, worker, API |
| `db` | basis data — Postgres, Redis, penyimpanan |
| `cloud` | cloud atau layanan terkelola |
| `sec` | keamanan — auth, gateway, WAF |
| `bus` | bus — antrean, topic, stream |
| `svc` | layanan generik |
| `ext` | sistem eksternal — pihak ketiga |

Memakai tipe yang tidak dikenal suatu jenis menghasilkan 400 beserta daftar tipe
yang dikenalnya — kesalahan itu memberi tahu apa yang harus ditulis.

## 4. Contoh utuh

Aliran data, empat simpul, tiga sisi, satu penyimpanan:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — sebuah source, tanpa baris kedua, di baris 0 kolom 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — sebuah proses dengan baris sub.
- `e=raw;extract;rows` — sisi berlabel. Kedua id ada, jadi garisnya tergambar.
- `store` adalah `store`, jadi bentuknya silinder; `dash` adalah `process`, jadi bentuknya persegi panjang.

Tata bahasa yang sama dengan kosakata lain adalah diagram kasus penggunaan:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Teks beberapa baris

`%0A` di dalam bidang `sub` memutus baris. Begitulah tabel ERD mencantumkan
bidangnya dan kelas mencantumkan anggotanya:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

Pada **ERD** dan **class**, tiap baris digambar sebagai deret: nama di kiri,
tipe di kanan dengan huruf monospace, dan lencana kunci di depan. Baris terbelah
pada titik dua pertama *di luar* tanda kurung, supaya metode mempertahankan
parameternya — `charge(amount: Money): Result` adalah anggota
`charge(amount: Money)` bertipe `Result`.

| baris | dibaca sebagai |
|---|---|
| `id:int (pk)` | nama `id`, tipe `int`, kunci primer |
| `user_id:int (fk)` | nama `user_id`, tipe `int`, kunci asing |
| `slug:text (uk)` | nama `slug`, tipe `text`, kunci unik |
| `greet(): void` | nama `greet()`, tipe `void` |
| `+ id:int` | `+` adalah penanda visibilitas UML (tulis `%2B` di URL) |

## 6. Pengodean

Pemisah `;` `=` `,` `:` `/` `@` dan `-` tetap apa adanya. Yang lain yang bermakna
di URL harus diloloskan:

| karakter | tulis sebagai | mengapa |
|---|---|---|
| spasi | `%20` | `+` juga berarti spasi dalam query string, jadi jangan pernah menulis `+` mentah |
| `+` | `%2B` | tanda plus harfiah |
| `&` | `%26` | ia memisah parameter |
| `#` | `%23` | ia memulai fragmen |
| `<` `>` | `%3C` `%3E` | untuk `<<include>>` |
| baris baru | `%0A` | untuk teks beberapa baris |

## 7. Coba di peramban

Setiap jenis diagram punya halaman explore: `/draw/explore/arch2?n=…` (dan
sama untuk `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

Halaman itu menampilkan diagram dan **parameternya sebagai tabel yang bisa
diedit** — satu baris per `n=` / `e=` / `b=`. Ubah sebuah nilai dan diagram
digambar ulang saat mengetik; tambah baris untuk menambah simpul atau sisi;
hapus baris untuk menghapus satu. Jika salah, keluhan server sendiri ditampilkan
apa adanya ("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)") sementara diagram
menyimpan versi terakhir yang berhasil digambar.

**Copy Markdown** / **Copy HTML** lalu memberi URL yang baru saja disusun —
diagram sebagai tautan, bukan gambar dari sebuah diagram.

## 8. Tanda rendering

| parameter | fungsinya |
|---|---|
| `legend=0` | tanpa legenda di bawah |
| `paper=1` | menghampar kisi samar dari kotak di bawah diagram — diagram besar mendapat "selembar kertas" sebagai alas |
| `dir=lr\|tb` | arah tata letak otomatis: lapisan berdampingan (bawaan) atau bertumpuk |
| `bstyle=tint\|dash\|faint\|glow\|plain` | cara grup (`b=`) digambar: wilayah bernuansa (bawaan, tanpa tepi) / bingkai putus-putus / garis putus yang lebih samar / garis berpendar / hanya label |
| `title=` | judul diagram |
| `w=` / `h=` | lebar / tinggi minimum |
| `v=N` | bekukan respons pada suatu versi |

**Judul diletakkan di mana.** Setiap jenis grafik — yang inti maupun lapisan
ECharts — menaruh judulnya di **kiri atas**, dan menyisihkan pita di bawahnya
supaya plot tidak pernah mulai dari bawah judul. Pada lapisan ECharts, posisi
judul boleh ditimpa (`title.left` / `title.top`); jika dilakukan, pita disisihkan
dari tempat judul diletakkan.

## 9. Jenis lain, tata bahasa lain

Tiga jalur diagram tidak memakai tabel properti, karena mereka punya standar sendiri:

| jalur | parameter | yang diterima |
|---|---|---|
| `/draw/mindmap` | `n=` | sebuah jalur: `n=Root/Child/Grandchild`, satu per cabang |
| `/draw/mermaid` | `m=` | sumber flowchart Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | sumber Gantt Mermaid |

## 10. Jebakan

- **Sisi hanya boleh menunjuk ke simpul yang ada.** Salah ketik pada id adalah 400, bukan garis yang dibuang diam-diam.
- **Satu `n=` per simpul.** Id yang berulang adalah 400.
- **Grup mencantumkan id, tidak membuatnya.**
- **Posisi adalah sel kisi, bukan piksel**, kecuali bentuk `p` yang ditulis.
- **Kosakata tipe berlaku per jenis.** `process` bukan tipe pada diagram arsitektur; `fe` bukan tipe pada diagram aliran data.
- **Label yang lebih lebar daripada celah antara dua simpul mendorong kolom menjauh** — mesin melebarkan kolom supaya label punya tempat, alih-alih menimpa simpul.
