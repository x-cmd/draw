---
x-title: Parameter — satu set, tiga pintu masuk (URL / CLI / npm)
x-desc: 'Referensi parameter x-cmd/draw: diagram yang sama dalam tiga bentuk, aturan pengodean URL, dan endpoint yang dipakai tiap jenis.'
x-sidebar: parameter
x-keywords: parameter, URL, CLI, npm, pengodean, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'parameter draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 07-params'
---

# Parameter — satu set, tiga pintu masuk (URL / CLI / npm)

**Parameter yang sama, tiga cara menuliskannya.** Semantik dan hasilnya identik —
berganti pintu masuk tidak perlu dipikirkan.

## Tiga pintu masuk

| pintu | cara | cocok untuk |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | menempel ke README, issue, atau PR; `format=png` menyimpan gambar |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | merender di mesin sendiri; akhiran `.png` meraster untuk Anda |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | menggambar di dalam program sendiri; tanpa jaringan |

## Diagram yang sama, tiga cara

| parameter | URL | CLI | npm |
|---|---|---|---|
| jenis diagram | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| kategori | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| nilai | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| judul | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| satuan | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| gaya | `t=evil` | `--theme evil` (atau `--t evil`) | `{ t: 'evil' }` |
| terang/gelap | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| ukuran | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| label nilai | `num=all` | `--num all` | `{ num: 'all' }` |
| parameter berulang | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Flag panjang CLI adalah nama parameter kueri (`--theme` = `t=`, `--width` = `w=`),
> dan flag yang tidak dikenal diteruskan apa adanya sebagai parameter kueri; flag
> yang diulang adalah parameter yang diulang. CLI juga menerima string kueri polos:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Aturan pengodean URL

| karakter | tulis sebagai | mengapa |
|---|---|---|
| spasi | `%20` | bukan `+` — `+` di string kueri dibaca sebagai spasi |
| `+` (plus sungguhan) | `%2B` | bila nama diawali plus (`C++`) |
| `&` | `%26` | memisahkan parameter |
| `=` | `%3D` | memisahkan kunci dari nilai |
| `;` | `%3B` | sintaks simpul arsitektur memakai titik koma; escape di dalam nama |
| `#` | `%23` | mengawali fragmen |
| `<` `>` | `%3C` `%3E` | untuk notasi UML seperti `<<include>>` |
| bahasa Tionghoa | pengodean persen | peramban yang mengerjakannya; URL tulis tangan perlu UTF-8 |

`;` `=` `,` `:` `/` `@` tidak perlu di-escape — sintaks arsitektur `n=` `e=` `b=`
mengandalkan mereka untuk memecah bidang.

## Endpoint untuk tiap jenis diagram

| pintu | endpoint | jenis |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | lapisan ECharts: graf gaya, relasi melingkar, sunburst, treemap, corong, theme river, peta… |
| **arch2** | `/draw/arch2?n=…&e=…` | arsitektur v2 (diwarnai menurut tipe, dengan legenda) |
| **archmap** | `/draw/archmap?n=…&e=…` | arsitektur (kotak polos) |
| **mermaid** | `/draw/mermaid?m=…` | bagan alir Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | urutan, kasus penggunaan, ERD, kelas, aliran data, daur hidup |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | peta pikiran |
| **tokei** | `/draw/tokei?langs=…` | komposisi kode |

## Dua tautan, dua tugas

| tautan | apa itu |
|---|---|
| `https://x-cmd.com/draw?type=…` | **gambar** — SVG/PNG, siap disematkan |
| `https://x-cmd.com/draw/explore?type=…` | **editor** — diagram di samping tabel; ubah satu sel dan diagram digambar ulang, lalu salin URL gambar |

Setiap kartu di halaman demo (`/draw/demo`) punya tombol "Salin URL gambar", dan
tombol itu menyalin yang pertama.
