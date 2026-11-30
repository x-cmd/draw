---
x-title: Tangga dan tangga kupu-kupu — dua model per baris
x-desc: 'Tangga (type=ladder) dan tangga kupu-kupu (type=butterfly-ladder) di x-cmd/draw: dua model per baris, tingkat (S/A/B/C) mengelompokkan baris yang berurutan. Data bisa tinggal di berkas (src=), jadi seribu baris tidak memecah panjang URL.'
x-sidebar: Tangga
x-keywords: tangga, tangga kupu-kupu, tingkat, peringkat perangkat keras, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Tangga dan tangga kupu-kupu — dua model per baris'
      inLanguage: 'id'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Tangga dan tangga kupu-kupu — dua model per baris

## Dua diagram

| diagram | bentuk | kapan |
|---|---|---|
| **Tangga** `type=ladder` | satu sisi, terurut | peringkat satu produsen (GPU, CPU) |
| **Tangga kupu-kupu** `type=butterfly-ladder` | dua sayap membentuk satu tangga | dua produsen berhadapan (NVIDIA lawan AMD/Intel) |

Bedanya dengan `type=butterfly`: butterfly adalah diagram dua deret yang **umum** (piramida penduduk, «nyala lawan mati» menurut umur) dan kedua sisinya **berbagi satu set label baris**. Tangga butuh **dua model per baris** dan bisa **bertingkat** — semantik lain, cara baca lain.

## Model data: tiap sisi adalah daftar nama dan nilai

Nama dan nilai tidak lagi terpisah (`labels=` yang lama adalah larik sejajar, jadi satu baris hanya bisa menampilkan satu nama):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` wajib pada tiap butir, `tier` opsional
- Ada juga bentuk pendek (nama dan nilai dipisah koma; hindari koma di dalam nama):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Tingkat: sifat baris

`tier` bukan bagian nama — baris dengan tingkat yang sama **duduk bersama**, garis pemisah berjalan di antara tingkat, dan nama tingkat (S / A / B / C) tercetak di kolom kiri.

Cara membacanya: «tingkat dulu, baru siapa yang lebih kuat di dalamnya».

## Urutannya menyeluruh, tetapi terbagi dua kelompok

Kartu kedua sayap membentuk **satu tangga** — diurutkan **secara keseluruhan** menurut kekuatan, bukan dua peringkat terpisah:

| `match=` | cara mengurut | yang terbaca |
|---|---|---|
| `rank` (bawaan) | **sepenuhnya bergeser**: satu tangga, yang terkuat di depan; **setiap baris memegang satu kartu saja**, di sisinya sendiri, sisi lain kosong | satu tangga yang disapu dari atas ke bawah |
| `value` | **dipasangkan**: tiap kartu di kanan **diangkat** ke baris yang kartu kirinya tepat lebih kuat (`left[n] >= right > left[n+1]`); kanan tetap berurutan | «dua ini hampir sama — mana yang lebih cepat?» |
| `tier` | **menurut tingkat**: semuanya diurutkan dulu secara keseluruhan, lalu sayap kanan diangkat **blok demi blok**, sehingga kartu setingkat berbagi baris; satu blok mengambil sebanyak baris sisi yang lebih panjang, jadi **kedua sayap bisa meninggalkan celah** | «tingkat sama, berdampingan — dan di mana satu sayap kosong, baris itu tetap kosong» |

| `ticks=` | garis skala mana yang digambar (`1000,2000,3000`); kalau tidak diberi, dipilihkan | di mana angka berdiri |
| `stripbrand=1` | lepaskan merek dari nama (`GeForce RTX 5090` → `RTX 5090`) — warna sudah menyebut NVIDIA | nama lebih pendek |
| `color=` | warna satu sisi (atau satu kartu); bawaan ditentukan nama: **NVIDIA hijau, AMD merah, Intel biru** | warna merek |

Pada mode `rank` kedua sayap **berbagi satu skala**, jadi panjangnya bisa dibandingkan lintas sayap.

## Data di berkas: `src=`

Tangga bisa punya seribu baris — terlalu banyak untuk URL (peramban memotong di beberapa ribu karakter, proksi di beberapa KB). Jadi spesifikasi bisa tinggal di berkas JSON dan URL hanya membawa tautan:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Aturan yang sama dengan `?src=` pada onepage: tautan blob github diubah ke raw sendiri; alamat loopback dan alamat privat ditolak; paling besar 1MB.

## Terkait

- [diagram kupu-kupu](../11-butterfly/en.md) — diagram dua deret yang umum
- [batang mendatar](../03-hbar/en.md) — peringkat satu sisi
