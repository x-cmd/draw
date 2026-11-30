---
x-title: Bagan Gantt — jadwal dalam beberapa baris
x-desc: 'Bagan Gantt x-cmd/draw (`/draw/gantt`). Jadwal ditulis sebagai teks: bagian, tugas, durasi, ketergantungan. Parameter: sumber `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: bagan Gantt
x-keywords: 'bagan Gantt, jadwal proyek, draw, svg, rencana sprint, tonggak'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'bagan Gantt draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 01-gantt'
---

# Bagan Gantt — jadwal dalam beberapa baris

Jadwal ditulis sebagai teks: bagian, tugas, durasi, dan ketergantungan. Mesin mengubahnya menjadi bagan.

## Contoh (yang Anda lihat adalah yang URL berikan; klik untuk membuka explore)

### Rencana sprint

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Rencana sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` sudah selesai, `Build` sedang berjalan dan mulai saat `a1` berakhir, `Ship` adalah tonggak, dan `Regression` adalah jalur kritis.

### Rencana peluncuran lintas dua bagian

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Rencana peluncuran](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parameter

| parameter | arti | bawaan |
| --- | --- | --- |
| `m=` | sumber Gantt | — |
| `scale=` | sumbu waktu: `day`, `week`, atau `month` | otomatis |
| `t=` | kulit (keluarga warna) | — |
| `title=` | judul bagan | — |
| `w=` / `h=` | lebar / tinggi minimum | ukuran alami |
| `v=` | membekukan jawaban pada suatu versi | terbaru |

## 2. Format sumber

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — hanya `YYYY-MM-DD` yang dipahami. Format lain diabaikan; tanggalnya sendiri tetap harus `YYYY-MM-DD`.
- **`section <name>`** — pita tugas di dalam bagan.
- **Baris tugas** — `Name :status, id, start, duration`. Semua bagian setelah titik dua bersifat opsional, kecuali tugasnya sendiri.

| bagian | arti |
| --- | --- |
| status | `done`, `active`, `crit` (atau `critical`), `milestone` |
| pengenal | nama yang dipakai tugas lain untuk bergantung padanya |
| mulai | tanggal (`2026-11-01`), atau `after <id>` agar mulai ketika tugas itu selesai |
| durasi | `3d`, `2w`, `8h` — atau tanggal selesai |

Urutan bendera dan pengenal bebas, dan Anda juga dapat menambahkan persentase penyelesaian di mana saja setelah titik dua:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Jebakan

- **Sumber masuk ke `m=` dalam pengodean URL** — baris baru menjadi `%0A` dan spasi menjadi `%20`; `&` atau `,` mentah di nama tugas memutus urai.
- **Pengenal tugas harus unik** — `after <id>` menunjuk tugas yang didefinisikan lebih dulu.
- **`milestone` panjangnya nol** — tulis `0d`.
- **Hanya tanggal `YYYY-MM-DD` yang terurai** — yang lain adalah 400, bukan tebakan.
- **Tugas tanpa pengenal tidak dapat dijadikan ketergantungan** — tetap tergambar, hanya tidak punya nama untuk ditunjuk.

## 4. Terkait

Mesin yang sama merender sumber Mermaid `gantt` yang diserahkan ke [titik akhir diagram alir](../../5-architecture/03-mermaid).
