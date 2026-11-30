---
x-title: Kimia — satu untai SMILES, satu molekul
x-desc: 'Kimia x-cmd/draw (`/draw/chem`): SMILES menjadi rumus struktur, ditata smilesdrawer (ikut layanan — tanpa API luar). Parameter: `smiles=` (wajib, alias `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Coba CCO untuk etanol, aspirin, dan parasetamol.'
x-sidebar: kimia
x-keywords: struktur kimia, diagram molekul, SMILES, kimia, draw, svg, aspirin, etanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'kimia draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 02-chemistry'
---

# Kimia — satu untai SMILES, satu molekul

Berikan untai SMILES, molekulnya kembali: `/draw/chem?smiles=CCO` adalah etanol. Tata letak oleh smilesdrawer (MIT) dan gambar dibuat layanan — tanpa API kimia luar, dan pustaka tata letak ~200 KB baru dimuat saat perlu: hanya alamat ini yang menanggungnya.

Dua palet ikut situs: gelap (bawaan) mengisi kartu gelap, terang membiarkan halaman putih. Atom membawa warna unsur (oksigen merah, nitrogen biru, belerang kuning, …) dan halaman jelajah memungkinkan ketukan pada atom untuk melihat namanya.

## Parameter

| parameter | arti | bawaan |
|---|---|---|
| `smiles=` | untai SMILES (wajib; alias `s=`) | — |
| `w=` / `h=` | ukuran kanvas (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` sama dengan `theme=light`.

## Contoh

### Etanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Etanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirin

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirin](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Parasetamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Parasetamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Molekul lain (tautan galeri)

[Benzena](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Asam asetat](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Kafeina](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofen](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nikotina](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamin](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glukosa](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Sukrosa](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penisilin](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Kolesterol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Batas

- **SMILES harus terurai.** Untai yang buruk mengembalikan 400 dengan kesalahan smilesdrawer sendiri; sandikan untuk URL karakter seperti spasi, `#`, dan `%` (`%3DO` adalah `=O` yang tersandi).
- **Molekul besar berhimpit.** Puluhan atom (kolesterol, ATP) menjadi rapat; beri kanvas lebih besar (`w=760&h=560`) daripada bawaan.
- **`theme` mengikuti halaman.** Bawaan dark untuk README gelap; `theme=light` (atau `scheme=light`) untuk halaman dokumen putih.

## Bedanya dari jenis lain

Ini bukan grafik statistik, ini **diagram struktur**: datanya bukan nilai, melainkan bagaimana atom tersambung. Dan karena untai SMILES adalah satu baris teks, seluruh gambar adalah satu URL — brosur obat, bahan ajar kimia, sketsa molekul di README, tempel lalu jadi.

Selebihnya ada di galeri: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
