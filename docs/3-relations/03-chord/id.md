---
x-title: Diagram tali busur — lingkaran busur, pita di antaranya
x-desc: 'Diagram tali busur x-cmd/draw (`/draw/chord`): satu `links=from,to,value;…` sudah cukup — simpul tumbuh dari tautan, masing-masing punya busur (panjang ∝ aliran total), dan tiap tautan menarik pita di antara dua busur. Parameter: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagram tali busur
x-keywords: diagram tali busur, draw, svg, hubungan berpasangan, aliran, proporsi
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram tali busur draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 03-chord'
---

# Diagram tali busur — lingkaran busur, pita di antaranya

Diagram tali busur menunjukkan **aliran berpasangan di dalam sekelompok entitas**. Setiap entitas
memiliki busur pada lingkaran, panjangnya sebanding dengan aliran total entitas itu
(masuk + keluar); setiap tautan memotong seiris dari busur asal dan seiris dari
busur tujuan, lalu menarik pita di antara keduanya. Makin lebar pita, makin besar
alirannya — siapa berurusan dengan siapa, dan seberapa banyak, dalam sekali pandang.

draw menggambarnya sendiri: tali busur ECharts butuh seri tersendiri (fungsi
`renderItem`), dan URL hanya bisa membawa JSON polos, tanpa fungsi; tata letak
sankey yang melingkar toh diabaikan SSR. Jadi tali busur adalah implementasi
yang berdiri sendiri.

**Kasus yang khas**: genre musik yang saling memengaruhi, tim yang saling meninjau
pekerjaan, modul yang saling memanggil, arus penumpang antar kota — hubungan
apa pun yang berbentuk «semua berurusan dengan semua», padanan sankey yang lebih simetris.

## Parameter

| parameter | arti | bawaan |
|---|---|---|
| `links=` | tautan: `from,to,value;from,to,value;…` (dipisah titik koma, nilai harus > 0) | — |
| `title=` | judul (digambar di kiri atas) | — |
| `w=` / `h=` | ukuran kanvas | 560×460 |

**Daftar simpul tidak perlu**: setiap nama yang muncul di `links=` menjadi simpul
dengan sendirinya, diurutkan menurut aliran total, diwarnai dari palet 8 warna yang bergiliran.

## Contoh

### Genre musik yang saling memengaruhi

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Tali busur · genre](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Pita Rock → Metal adalah tautan tunggal yang paling lebar (34), dan busur Classical menunjukkan
tiga pita masuk (Metal 21, Jazz 16, Folk 9) dengan sedikit yang kembali — siapa
memengaruhi siapa terlihat pada pita.

### Dengan judul, pada ukuran lain

Data yang sama, ditambah `title=`, pada kanvas 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Tali busur · genre dengan judul](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Batas

- **Nilai harus > 0.** Entri bernilai nol, negatif, atau bukan angka dilewati diam-diam — tidak ada galat, hanya tidak tergambar.
- **Tahan di sekitar 20 simpul.** Nama dikumpulkan dari `links=`; lewat 20, busur menipis dan nama berdesakan. Hubungan yang lebih rapat sebaiknya sankey (`type=sankey`) — struktur kiri-ke-kanan lebih mudah membesar.
- **Arah lebih lemah daripada sankey.** Pita terbaca dua arah; untuk «konversi dari A ke B», aliran kiri-ke-kanan sankey lebih jelas. Tali busur berbicara tentang «antara A dan B».
- **Jangan ada koma di dalam nama** — koma adalah pemisah bidang; nama yang berisi koma terbelah.

## Bedanya dengan jenis lain

- **`type=sankey`**: berarah, kiri ke kanan, dengan tahap di antaranya — corong, konversi, aliran energi, apa pun yang punya hulu dan hilir yang jelas. Tali busur bundar dan simetris; ia bicara dalam hubungan berpasangan.
- **`type=pie`**: pai mengatakan bagaimana satu keseluruhan terbagi; tali busur mengatakan bagaimana anggota suatu kelompok saling bertransaksi.

Selebihnya di galeri: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
