---
x-title: Komposisi kode — angka tokei sebagai grafik
x-desc: 'Grafik komposisi kode x-cmd/draw (`/draw/tokei`). Mengambil JSON dari `tokei --output json` dan menggambar satu kolom bertumpuk per bahasa: kode, komentar, baris kosong. Parameter: `d=` json tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: komposisi kode
x-keywords: komposisi kode, tokei, draw, svg, statistik repositori, statistik bahasa
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'grafik komposisi kode draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 10-tokei'
---

# Komposisi kode — angka tokei sebagai grafik

`/draw/tokei` mengambil JSON yang dicetak `tokei --output json` lalu menggambarkannya:
satu kolom per bahasa, terbagi menjadi **kode**, **komentar**, dan **baris kosong**.

## Contoh (URL memberi apa yang Anda lihat; klik untuk membuka tampilan)

### Bahasa-bahasa sebuah repositori

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Komposisi kode](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Gambar yang sama lewat endpoint batang biasa — `stack=1` dan tiga seri:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Komposisi kode · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Empat cara menatanya

`?layout=` memilih bentuk. Bawaannya adalah kolom bertumpuk; tiga yang lain
menghamparkan data seperti [grafik kupu-kupu](../11-butterfly/en.md).

| `layout=` | yang Anda dapat |
|---|---|
| `bar` (bawaan) | satu kolom bertumpuk per bahasa — kode, komentar, baris kosong — dan, bila masukan punya jumlah berkas, sebuah **garis berkas pada sumbu kanan sendiri** (berkas dan baris bukan ukuran yang sama; satu sumbu akan menipu) |
| `butterfly` | kode di kiri, komentar + baris kosong di kanan (satu skala, supaya panjangnya bisa dibandingkan), berkas sebagai garis di atas sisi kiri |
| `files` | jumlah berkas di kiri, tiga jumlah baris di kanan — dua skala, karena satuannya berbeda |
| `tb` | data yang sama berdiri: batang tumbuh ke atas dan ke bawah, bukan ke kiri dan ke kanan |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Dua cara menyerahkan angkanya

**Yang pendek — `langs=`, dan yang kami anjurkan:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Setiap butir adalah `bahasa:kode:komentar:baris kosong[:berkas]`, dipisah koma;
tiga yang terakhir boleh tidak ditulis. Bentuk ini kira-kira delapan kali lebih pendek daripada JSON,
dan orang — atau agen — bisa membacanya tanpa melepas escape. Angka keempat, opsional, adalah
**jumlah berkas**, yang digambar oleh garis berkas dan tata letak `files`.

**Yang untuk mesin — `d=`, JSON yang dicetak `tokei --output json`:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Keduanya menghasilkan gambar yang sama. Bentuk JSON mengambil keluaran tokei apa adanya,
termasuk rincian per berkas: jumlah entri `reports` adalah jumlah berkas,
jadi satu jalan tokei yang utuh memberi garis berkas tanpa biaya tambahan. Bentuk properti adalah yang cocok di README.

## 3. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `langs=` | bentuk pendek: `Lang:code:comments:blanks[:files]`, dipisah koma | — |
| `layout=` | `bar` (bawaan), `butterfly`, `files`, atau `tb` | `bar` |
| `d=` | bentuk JSON (keluaran tokei sendiri, atau subset yang dipangkas) | — |
| `title=` | judul grafik | — |
| `unit=` | satuan di samping nilai | — |
| `w=` / `h=` | ukuran kanvas | 760 × 440 |
| `t=` | tampilan (keluarga batang) | — |
| `scheme=` | `dark` / `light` | otomatis |

## 4. Masukan

`tokei --output json` mencetak satu objek per bahasa:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Seluruh keluaran bisa dipakai — `reports` dan `children` per berkas dibaca lalu
diabaikan; yang dipakai hanya tiga jumlah per bahasa. Objek yang dipangkas dengan
hanya tiga angka itu per bahasa juga bisa, dan itulah yang Anda mau
bila URL harus tetap pendek.

Endpoint mengerjakan dua hal untuk Anda:

- baris `Total` yang ditambahkan tokei **tidak** digambar sebagai kolom;
- bahasa diurutkan menurut jumlahnya, **yang terbesar dulu**.

## 5. POST langsung dari tokei

Isi POST adalah JSON itu, jadi semuanya satu pipa:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Hanya yang diubah PR

Untuk pull request, jalankan tokei pada berkas yang disentuh diff:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

lalu kirimkan itu. Grafik lalu menunjukkan tambahan, bukan seluruh repositori —
angka yang benar-benar diinginkan peninjau. Trik yang sama memberi sebuah
rilis grafik «apa yang berubah sejak tag terakhir».

## 7. Jebakan

- **Masukan harus berbentuk seperti tokei** — objek `bahasa → {code, comments, blanks}`. Selain itu adalah 400, dan pesannya memuat bentuk yang diharapkan.
- **Bahasa yang kosong dibuang** — bahasa dengan kode nol, komentar nol, dan baris kosong nol tidak mendapat kolom.
- **Yang dihitung baris, bukan byte** — `code` tokei adalah jumlah baris kode; grafik tidak berkata apa-apa tentang ukuran berkas.
- **`t=` memilih warna, bukan bentuk** — grafik selalu kolom bertumpuk; untuk bentuk lain, pakai endpoint biasa `type=bar`.
