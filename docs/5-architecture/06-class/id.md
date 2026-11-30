---
x-title: "Diagram kelas — tipe dan bagaimana mereka saling terkait"
x-desc: "Diagram kelas x-cmd/draw (`/draw/class`). Kelas, antarmuka, dan enumerasi; anggota berada di dalam simpul, satu per baris. Model URL yang sama dengan diagram arsitektur."
x-sidebar: "diagram kelas"
x-keywords: "diagram kelas, class diagram, 类图, draw, svg, uml, tipe"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw diagram kelas"
      inLanguage: "id"
      about: "x-cmd/draw 06-class"
---

# Diagram kelas — tipe dan bagaimana mereka saling terkait

Tipe publik sebuah pustaka, digambar seperti saat dimasukkan ke dokumen
rancangan: anggota di dalam tiap kotak, hubungan pada panah.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Diagram kelas](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Ini titik masuk milik draw sendiri: `draw()`, bagian yang menggambar tiap
diagram, dan `DrawResult` yang semuanya kembalikan.

## 1. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `n=` | sebuah kelas: `id;type;label;members;pos` | — |
| `e=` | sebuah hubungan: `from;to[;label]` | — |
| `b=` | sebuah kelompok: `label;id id …` | — |
| `title=` | judul diagram | — |
| `w=` / `h=` | ukuran kanvas | ukuran alami |

## 2. Menulis anggota

Daftar anggota adalah bidang keempat simpul, **satu per baris, dipisah `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Dua baris: `spec: object` dan `returns: DrawResult`. Metode dibaca seperti
saat ditulis dalam kode — `greet(): void`.

Setiap baris digambar sebagai **baris anggota**: nama di kiri, tipe di kanan
(lebar tetap, supaya tipe sejajar di kolom). Pemisahan jatuh pada titik dua
pertama *di luar* tanda kurung, jadi metode mempertahankan parameternya:
`charge(amount: Money): Result` adalah anggota `charge(amount: Money)`
bertipe `Result`.

**Keterlihatan** — Baris yang diawali `+`, `-`, atau `#` mendapat tanda itu di depan. `+`
harfiah ditulis `%2B` (dalam teks permintaan, `+` telanjang berarti spasi).

**Hubungan** — Label sisi menentukan notasi: `extends` menggambar garis utuh dengan
segitiga berongga (pewarisan), `implements` garis putus-putus dengan segitiga
berongga. Label lain adalah asosiasi biasa.

## 3. Kosakata

| tipe | itu adalah |
|---|---|
| `class` | sebuah kelas |
| `iface` | sebuah antarmuka |
| `enum` | sebuah enumerasi |

## 4. Jebakan

- **Daftar anggota adalah bidang keempat** — `id;type;name;members;pos`.
- **`%0A` adalah baris baru** — spasi biasa menaruh seluruh daftar pada satu baris.
- **Hubungan adalah sisi, dan labelnya milik sendiri** — `e=user;repo;implements`.
  draw tidak mengenal kata kunci bahasa tersebut.
