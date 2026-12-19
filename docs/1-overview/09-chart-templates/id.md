---
x-title: 'Templat grafik dan penggantian parameter — tautan pendek, grafik yang bisa diedit, templat yang bisa dikontribusikan'
x-desc: 'Templat grafik adalah satu grafik utuh — palet, grid, sumbu, jenis seri, label, sekaligus datanya. Membukanya saja sudah menjadi contoh siap pakai; URL lalu hanya membawa apa yang Anda ubah, berupa peta datar dari path ke nilai. Tautan pendek, grafik tetap bisa diedit, dan gambarnya sama di kedua sisi.'
x-sidebar: 'Templat grafik'
x-keywords: 'datalink, templat, url, tautan pendek, data dapat diedit, templat grafik, x-cmd/draw, agen, konteks ai'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Templat grafik dan penggantian parameter — tautan pendek, grafik yang bisa diedit, templat yang bisa dikontribusikan'
      inLanguage: 'id'
      about: 'Bagaimana x-cmd/draw menjaga URL grafik tetap pendek dan bisa diedit lewat templat grafik, serta cara menyumbangkan templat baru'
---

# Templat grafik dan penggantian parameter

> **Templat membawa gambarnya; tautan membawa perubahan Anda.**
> Gagasan yang sama, diceritakan dari sisi tautan: [datalink.ac](https://datalink.ac).

---

## 1. Masalah ketika "seluruh grafik ditaruh di URL"

Satu objek `option` ECharts ukurannya tidak kecil. Grafik yang layak — judul, subjudul, dua sumbu, tiga seri, legenda, dan baris sumber data — sudah memakan 2–3 KB JSON bahkan sebelum satu angka pun dimasukkan. Setelah di-encode ke URL, panjang tautannya menjadi 4–6 KB. Grafik yang benar-benar diterbitkan orang — deret waktu 36 titik lengkap dengan anotasi, atau diagram sebar 43 titik dengan label di setiap titik — membengkak hingga **12–15 KB**.

Tautan sepanjang itu tidak bisa dibawa ke mana-mana. GitHub memotongnya di komentar issue. Slack melipatnya berkali-kali. Lencana README dengan query string 15 KB membuat perender gagal menampilkan gambar. Niat sederhana untuk "berbagi grafik lewat tautan" diam-diam berhenti bekerja justru di tempat yang paling membutuhkannya.

Solusi yang lazim dipakai adalah memperpendek tautan dengan membuang datanya — tetapi begitu data dibuang, tautan tersebut tidak lagi *menjadi* grafiknya, melainkan sekadar menunjuk ke suatu tempat. Yang tersisa hanyalah gambar dari sebuah angka, sedangkan angkanya sendiri sudah hilang.

## 2. Pembagian peran: templat membawa gambar, tautan membawa perubahan

Templat grafik adalah **grafik yang lengkap** — palet warna, font, grid, gaya sumbu, jenis seri, label, legenda, *beserta datanya*. Buka tautannya dan Anda langsung mendapatkan grafik itu: `?tpl=trend-line` merendernya apa adanya.

Tautan kemudian hanya membawa **apa yang Anda ubah**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Seluruh mekanismenya sesederhana itu:

- **Templat adalah nilai bawaannya.** Membukanya *sudah* merupakan contoh — grafik siap pakai dengan URL yang hanya beberapa puluh karakter.
- **Parameter menimpa nilai.** `d=` adalah peta datar dari *path di dalam option* ke nilai baru; path yang disebutkan akan diganti, sementara sisanya tetap mengikuti templat.
- **Path memakai kosakata asli ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ agen tidak butuh sintaks baru, dan manusia bisa mengeditnya langsung dengan tangan.
- **Atribut apa pun bisa diganti** — templat memberi tahu di mana konten berada, tanpa membatasinya.

### Kumpulan parameter

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Satu bentuk, satu tautan: **templat ditambah apa yang Anda ubah.** Templatnya selalu ada di sana — editor menampilkannya di panel sebelah grafik — sehingga tautan tidak pernah perlu mengulang data bawaan.

## 3. Enam grafik, enam tautan pendek

Masing-masing baris di bawah ini adalah satu tautan. Buka untuk melihat grafiknya; ubah satu angka di dalam tautan dan grafiknya ikut berubah.

**Tren dengan dua seri** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Peta panas waktu rilis** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Batang dan rasio pada dua sumbu** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Diagram sebar berlabel** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Diagram alir** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Lini masa** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Menyesuaikannya cukup dengan menyebutkan path yang ingin diubah:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Templat yang tersedia saat ini

| id | kegunaan |
|---|---|
| `trend-line` | tren multi-seri pada sumbu terurut |
| `bar-compare` | dua kelompok atau lebih berdampingan |
| `bar-rank` | peringkat horizontal, cocok untuk nama panjang |
| `combo-bar-line` | batang dan rasio pada dua sumbu |
| `radar-compare` | kartu skor multidimensi |
| `pie-share` | porsi terhadap keseluruhan |
| `stacked-bar-share` | komposisi dari waktu ke waktu |
| `treemap-share` | porsi terhadap keseluruhan berdasarkan luas area |
| `scatter-labeled` | dua ukuran, setiap titik diberi nama |
| `heatmap-matrix` | persilangan dua dimensi diskret |
| `sankey-flow` | ke mana aliran bergerak |
| `funnel-convert` | konversi tahap demi tahap |
| `timeline-milestone` | rangkaian peristiwa bertanggal |
| `gauge-kpi` | satu angka utama saat ini |
| `candlestick-price` | pergerakan OHLC dari waktu ke waktu |

Lapisan gaya bisa ditumpuk di atasnya: `tpl=trend-line.compact` (grid lebih rapat, tanpa legenda), `tpl=trend-line.labels` (label nilai), dan keduanya bisa digabungkan — `tpl=trend-line.compact.labels`.

## 5. Menyumbangkan templat

Semua templat disimpan di repositori ini, di bawah [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — folder yang sama dengan sumber paket skill agen, sehingga skill dapat membacanya tanpa koneksi jaringan.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Satu file templat berisi `option` ECharts yang utuh ditambah blok `$tpl`:

```json
{
  "$tpl": {
    "title": "Trend line",
    "cat": "trend",
    "keywords": ["line", "trend", "timeseries"],
    "desc": "Multi-series trend over an ordered axis.",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "Quarterly revenue" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "Revenue", "type": "line", "data": [120, 168] }]
}
```

- `content` adalah kontraknya: **daftar path yang nilainya harus masuk ke URL**. Editor selalu menuliskannya keluar, sehingga tautan yang dibuat dari templat ini membawa judul, label, nama seri, dan nilainya sendiri.
- Lapisan gaya adalah peta datar dari path ke nilai yang diterapkan di atas templat dasar.
- `npm run templates` membuat ulang salinan bundel beserta `index.tsv`; `npm run templates:check` akan gagal bila hasilnya belum diperbarui.

Setelah itu, buka pull request. Jika Anda ingin templat tersebut ikut ditampilkan di situs, sebutkan di PR — galeri membaca indeks yang sama.

## 6. Di mana semuanya berada

- **Situs** — <https://www.x-cmd.com/draw> — editor, galeri, dan pemilih templat.
- **Dokumentasi** — <https://www.x-cmd.com/draw/docs/> — halaman ini beserta halaman-halaman terkait.
- **Konsep dari sisi tautan** — <https://datalink.ac> — gagasan yang sama dijelaskan sebagai "data di dalam tautan sebagai konteks bagi agen, visual bagi manusia".
- **Repositori** — <https://github.com/x-cmd/draw> — pustaka, templat, dan skill.
