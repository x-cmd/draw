---
x-title: Terminal — sesi baris perintah, digambar sebagai jendela macOS
x-desc: 'Terminal x-cmd/draw (`/draw/tty`): satu baris perintah plus keluarannya, digambar sebagai jendela bergaya Apple (lampu lalu lintas dan bilah judul), dengan urutan ANSI dikembalikan menjadi warna. Parameter: `cmd=` (mini shell bawaan benar-benar menjalankannya), `out=` (keluaran ANSI mentah), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminal
x-keywords: cuplikan terminal, tty, ANSI, draw, svg, gambar README, baris perintah, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminal draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 03-terminal'
---

# Terminal — sesi baris perintah, digambar sebagai jendela macOS

Masalah lama menempelkan «cuplikan terminal» ke README: bitmap cepat basi,
setiap ganti tema harus dipotret ulang, dan tidak ada yang bisa disunting.
`/draw/tty` **menggambar sesi baris perintah sebagai SVG**: jendela bersudut
bulat dengan lampu merah-kuning-hijau dan bilah judul, di bawahnya satu baris
perintah (dengan prompt `$` dan kursor), lalu keluaran — dan **urutan ANSI di
keluaran dikembalikan menjadi warna** (tebal, redup, 256 warna, dan warna asli
semua dikenali).

Beri `out=` dan keluaran Anda dipakai apa adanya; jangan beri, dan **mini shell
bawaan benar-benar menjalankan perintah**: `help` untuk petunjuk, `echo` untuk
gema, `clear` untuk membersihkan (pada gambar statis itu satu baris catatan),
dan `draw <kind> --labels A,B --values 1,2` untuk menggambar data sebagai seni
karakter Unicode. Perintah yang tidak dikenal mendapat aturan lama:
`command not found: xxx` — dan itu juga gambar yang sah.

## Parameter

| parameter | arti | bawaan |
|---|---|---|
| `cmd=` | baris perintah (baris di dalam jendela) | — |
| `out=` | keluaran (boleh membawa urutan ANSI); jika diisi, mini shell dilewati | mini shell menjalankan `cmd=` |
| `cols=` | lebar jendela dalam kolom karakter (20–200) | 72 |
| `rows=` | tinggi jendela dalam baris (1–200; kelebihan dipotong) | 24 |
| `title=` | teks bilah judul | perintah itu sendiri |
| `theme=` | `dark` / `light` | dark |

## Contoh

### Bagan di dalam shell

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminal · bagan di dalam shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Mini shell mengenal enam jenis bagan — `bar hbar pie line area gauge` — jadi
gambar yang sama berubah ketika `--labels`/`--values` berubah.

### Mini shell, menjelaskan dirinya

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Jendela terminal · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Keluaran Anda sendiri, ANSI, dan bilah judul

Dengan `out=` Anda menyerahkan keluaran mentah (kodekan di URL: baris baru
`%0A`, ESC `%1B`) dan urutan ANSI kembali menjadi warna — cara yang tepat
untuk menempelkan log CI dan jalannya pengujian:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminal · keluaran CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` mengubah bilah judul (jika tidak ada, perintah yang dipakai);
`rows=12` mengecilkan jendela menjadi dua belas baris.

## Batas

- **Mini shell hanya mengerjakan sedikit hal**: `help` / `echo` / `clear` /
  `draw …`. Untuk keluaran sungguhan, lewatkan cetakan nyata perintah lewat
  `out=`.
- **`rows=` memotong.** Kelebihan dipotong dari bawah — untuk cuplikan utuh,
  naikkan `rows=` atau pangkas keluaran.
- **Karakter lebar Asia Timur dihitung dua kolom**, dan baris dibungkus pada
  spasi bila mungkin (kalau tidak, putus paksa) — keluaran CJK tetap sejajar.
- **`out=` wajib dikodekan.** `%` sendiri adalah `%25`, baris baru `%0A`, ESC
  `%1B`; karakter kendali mentah tidak selamat di URL.

## Bedanya dengan jenis lain

Setiap jenis lain menggambar **data**; terminal menggambar sebuah **sesi** —
bukan bagan statistik, melainkan bukti sebuah perintah. Pasangannya adalah
halaman interaktif [/draw/explore/tty](https://x-cmd.com/draw/explore/tty):
jendela di kiri, perintah dan keluaran yang bisa disunting di kanan, dan URL
gambar untuk disalin setelah tampilannya pas.

Selebihnya ada di galeri: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
