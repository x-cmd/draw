---
x-title: 'Diagram kupu-kupu — dua seri, punggung membelakangi'
x-desc: 'Diagram kupu-kupu x-cmd/draw (`/draw?type=butterfly`). Dua seri batang bercermin di sekitar sumbu tengah yang sama; tiap sisi dapat ditumpuk, dan salah satu sisi dapat membawa garis pada skalanya sendiri. Parameter: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'diagram kupu-kupu'
x-keywords: 'diagram kupu-kupu, butterfly chart, diagram tornado, piramida penduduk, batang divergen, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagram kupu-kupu'
      inLanguage: 'id'
      about: 'x-cmd/draw 11-butterfly'
---

# Diagram kupu-kupu — dua seri, punggung membelakangi

Diagram batang mendatar hanya menjawab "mana yang lebih panjang". Membandingkan
dua hal berdampingan berarti dua diagram. **Diagram kupu-kupu** meletakkan kedua
seri punggung membelakangi di sekitar satu sumbu tengah: panjangnya langsung
bisa dibandingkan, dan hanya makan setengah tempat.

Bentuk yang sama punya nama lain: **diagram tornado** bila kategori diurutkan
menurut besaran, **piramida penduduk** untuk umur × jenis kelamin, dan secara
lebih umum **diagram batang divergen** untuk apa pun di sekitar garis nol.
draw menyebutnya diagram kupu-kupu.

## Contoh (yang terlihat adalah yang diberikan URL; klik membuka halaman interaktif)

### Dibuka lawan ditutup, menurut usia

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Dua mesin: memori puncak lawan data di disk

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Penduduk menurut umur — diagram yang sama berdiri

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Batang lawan garis — satuan berbeda, skala berbeda

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Diagram yang sama, empat rupa — bersih / jalur / garis tanda / keduanya

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Nama sendiri tiap sisi (untuk tangga peringkat)

Secara bawaan kedua sisi berbagi satu set nama baris. Tangga peringkat yang
sayap kirinya kartu NVIDIA dan sayap kanannya kartu AMD butuh **dua nama model
yang berbeda pada tiap baris**. Beri tiap sisi namanya sendiri:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Begitu salah satu sisi punya nama sendiri, kolom label bersama dihilangkan —
tiap sisi diberi label di tepi luarnya. Dalam bentuk JSON ini adalah
`left.labels` / `right.labels`.

## 1. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `labels=` | kategori — baris pada `lr`, kolom pada `tb` | — |
| `llabels=` | nama baris milik sisi **kiri** (tangga peringkat yang satu barisnya adalah kartu NVIDIA dan kartu AMD) | `labels` bersama |
| `rlabels=` | nama baris milik sisi **kanan** | `labels` bersama |
| `left=` | seri pertama: `Name:v,v,v`, atau `name:v,v;name:v,v` untuk menumpuk | — |
| `right=` | seri kedua, bentuk yang sama | — |
| `line=` | garis pada skalanya sendiri: `Name:v,v,v` | — |
| `lineside=` | di belahan mana garis duduk: `left` / `right` | `right` |
| `dir=` | `lr` (batang ke kiri dan kanan) atau `tb` (batang ke atas dan ke bawah) | `lr` |
| `title=` | judul diagram | — |
| `unit=` | satuan, ditampilkan di legenda | — |
| `w=` / `h=` | ukuran kanvas | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | keluarga gaya: `base` (bawaan — bersih: tanpa jalur, tanpa garis tanda), `track` (jalur samar di belakang tiap batang), `grid` (garis tanda tegak), `scale` (keduanya) | `base` |
| `d=` | bentuk JSON (di bawah) | — |

**Bentuk JSON** — untuk apa pun yang tidak bisa dikatakan bentuk pendek:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Sisi dengan beberapa segmen memakai `"segments": [{"name": "code", "values": [...]}, …]`
— segmen bertumpuk ke luar dari tengah.

## 2. Empat varian

Satu bentuk data mencakup semuanya:

| varian | cara memintanya |
|---|---|
| **polos** — dua seri, punggung membelakangi | `left=` + `right=` |
| **bertumpuk** — tiap sisi setumpuk segmen | `left=code:1,2;comments:3,4` (titik koma di antara segmen) |
| **berdiri** — kategori menjadi kolom | `dir=tb` |
| **batang lawan garis** — satu sisi berupa garis | `line=Name:v,v,v&lineside=right` (dan jangan beri batang di sisi itu) |
| **garis di atas batang** — garis punya skala sendiri | `line=…` bersama `left=`/`right=` |

Kedua sisi berbagi **satu skala** untuk batang — itulah gunanya, panjangnya
bisa dibandingkan. Garis selalu mendapat **skalanya sendiri**, karena satuannya
biasanya berbeda.

## 3. Empat rupa (`t=`)

Jalur dan seperangkat garis tanda sama-sama "benda kosong": bagian jalur yang
tidak dicapai batang berwarna abu-abu, dan garis tanda tidak membawa angka.
Pembaca mengira abu-abu itu bagian data dan garis itu perancah yang tersisa.
Karena itu **bawaan bersifat bersih** — batang, nilai di ujung tiap batang, dan
legenda:

| `t=` | rupa | kapan |
|---|---|---|
| `base` (bawaan) | tanpa jalur, tanpa garis tanda | kasus biasa |
| `track` | menambah jalur samar di belakang tiap batang | untuk menunjukkan seberapa jauh sisi ini bisa menjangkau |
| `grid` | menambah garis tanda tegak di kedua sisi | untuk menunjukkan interval skala |
| `scale` | jalur + garis tanda | rupa penuh "ini penggaris" |

Nilai memang sudah di ujung tiap batang, jadi menghilangkan jalur dan garis
**tidak kehilangan informasi** — batang saja tetap terbaca.

## 4. Di halaman explore

`/draw/explore?type=butterfly&…` menampilkan diagram dan parameternya sebagai
tabel yang dapat diubah: satu baris per kategori, satu kolom per segmen. Nilai
yang diubah menggambar ulang diagram; URL mengikutinya.

## 5. Jebakan

- **Satuan masuk ke legenda, jangan di sumbu.** Tulis `left=peak memory (GB):…`, bukan `unit=GB`: pembaca yang menemukan "1k" di bawah sumbu tidak punya cara untuk tahu bahwa itu megabita. Legenda adalah satu-satunya tempat yang ia lihat.
- **Kedua sisi berbagi skala batang.** Jika satu sisi dalam GB dan sisi lain dalam bita, gambarnya berbohong. Konversikan dulu, atau taruh angka kedua pada sebuah garis.
- **`+` di URL adalah spasi.** Nama yang diawali tanda plus harus ditulis `%2B`.
- **Nama adalah apa yang dibandingkan pembaca.** `Opened` dan `Closed` mengalahkan `seri A` dan `seri B`.
