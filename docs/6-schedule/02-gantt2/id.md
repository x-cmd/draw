---
x-title: Diagram Gantt v2 — sumber yang sama, wajah yang lain
x-desc: 'Diagram Gantt v2 x-cmd/draw (`/draw/gantt2`). Sumber Gantt Mermaid yang sama dengan `/draw/gantt`, digambar dengan gaya diagram arsitektur: batang diwarnai menurut status, lencana di tiap baris, legenda di bawah.'
x-sidebar: diagram Gantt v2
x-keywords: diagram Gantt, 甘特图, draw, svg, rencana proyek, tonggak
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram Gantt v2 draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 02-gantt2'
---

# Diagram Gantt v2 — sumber yang sama, wajah yang lain

`/draw/gantt2` menerima **masukan yang persis sama** dengan `/draw/gantt` — sumber Gantt Mermaid di `m=` — dan menggambarnya dengan gaya diagram arsitektur: batang diwarnai menurut status, lencana di setiap baris, legenda di bawah.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `m=` | sumber Gantt | — |
| `scale=` | sumbu waktu: `day`, `week`, atau `month` | otomatis |
| `t=` | tampilan (keluarga warna) | — |
| `title=` | judul grafik | — |
| `w=` / `h=` | ukuran kanvas | ukuran alami |

## 2. Apa yang beda dari `/draw/gantt`

Sumber sama, tugas sama, tanggal sama. Yang berubah:

- **Batang diwarnai menurut status** — done, active, critical — bukan abu-abu netral, supaya keadaan rencana terbaca sekilas.
- **Setiap baris membawa lencana** — `D` `A` `C` `M` — lencana yang sama dengan yang dipasang diagram arsitektur pada simpul.
- **Legenda menghitung status**, seperti legenda diagram arsitektur menghitung tipe simpul.

`/draw/gantt` yang lama tidak diubah dan tetap dengan tampilannya sendiri.

## 3. Jebakan

- **Sumbernya sama dengan alamat yang lama** — kalau di sana jalan, di sini juga jalan.
- **Hanya tanggal `YYYY-MM-DD` yang terbaca** — aturan yang sama seperti sebelumnya.
- **`+` dalam nama tugas harus dikodekan** (`%2B`) — dalam kueri, `+` telanjang berarti spasi.
