---
x-title: Diagram alur — sumber Mermaid masuk, diagram keluar
x-desc: 'Diagram alur x-cmd/draw (`/draw/mermaid`). Sintaks Mermaid masuk, SVG keluar. Parameter: `m=` sumber, `t=` gaya (mono/soft), `title=`, `w=/h=`.'
x-sidebar: diagram alur
x-keywords: diagram alur, 流程图, mermaid, draw, svg, pohon keputusan, diagram
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram alur draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 03-mermaid'
---

# Diagram alur — sumber Mermaid masuk, diagram keluar

Diagram ditulis dalam sintaks Mermaid dan mesin menggambarkannya — tanpa peramban, tanpa langkah tangkapan layar, dan hasilnya adalah mesin SVG yang sama dengan grafik lain.

## Contoh (yang terlihat adalah yang URL berikan; klik untuk menjelajah)

### Alur keputusan masuk

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![alur masuk](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` adalah keputusan, `[Send code]` kotak, `|yes|` label sisi.

### Alur pesanan

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![alur pesanan](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Sekelompok simpul

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![kelompok Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Blok `subgraph` menjadi kotak `EDGE` di sekeliling dua simpul.

## 1. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `m=` | sumber Mermaid | — |
| `t=` | gaya: `mono` untuk seni garis, `soft` untuk pastel | — |
| `title=` | judul diagram | — |
| `w=` / `h=` | lebar / tinggi minimum | ukuran alami |
| `v=` | membekukan jawaban pada suatu versi | yang terbaru |

## 2. Diagram mana yang didukung

Satu pintu masuk, dipecah menurut kata kunci pertama sumber — tiap keluarga diterjemahkan ke parameter jenis draw yang cocok dan digambar mesin itu (gaya, interaksi, PNG, dan tembolok semuanya sama):

| kata kunci pertama | digambar sebagai |
|---|---|
| `graph` / `flowchart` | diagram alur (bentuk simpul, sisi, batas subgraph) |
| `gantt` | [diagram Gantt](../../6-schedule/01-gantt) |
| `sequenceDiagram` | diagram urutan (peserta, pesan, kotak alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | diagram keadaan (keadaan, transisi, `[*]` awal/akhir, keadaan majemuk) |
| `erDiagram` | diagram ER (tabel bidang, PK/FK, kaki gagak 1:N) |
| `classDiagram` | diagram kelas (tabel anggota, kelihatan, segitiga berongga untuk extends/implements) |
| `mindmap` | peta pikiran (pohon berindentasi) |
| `pie` | diagram lingkaran |
| `sankey-beta` | diagram sankey |
| `quadrantChart` | diagram kuadran |
| `xychart-beta` | diagram batang / garis |
| `radar-beta` | diagram radar |
| `timeline` | linimasa (bagian + peristiwa) |
| `journey` | perjalanan pengguna (bagian + tugas + kepuasan) |
| `gitGraph` | graf git (commit, cabang, gabungan, tag) |
| `kanban` | papan kanban (kolom + kartu) |
| `block-beta` | diagram blok (kisi, kelompok, panah) |
| `packet-beta` | diagram paket (kisi bidang bit) |
| `requirementDiagram` | diagram persyaratan (kotak + satisfies/verifies) |
| `C4Context` dan kerabatnya | C4 konteks / kontainer / komponen / dinamis / penyebaran |

Untuk diagram alur, himpunan bagiannya adalah:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — arahnya. `LR` berjalan kiri ke kanan, `TD` atas ke bawah. `RL` dan `BT` juga jalan.
- **Bentuk simpul** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Sisi** — `-->` untuk panah, `---` untuk garis biasa, `-.->` bertitik, `==>` tebal. `-->|label|` menaruh teks pada sisi.
- **Subgraf** — `subgraph Name … end` menjadi kelompok batas di sekeliling simpul di dalamnya.

Untuk diagram urutan: `participant` / `actor` menyatakan pihak, `->>` dan `-->>` menggambar pesan (yang putus-putus adalah balasan), dan `alt` / `else` / `loop` / `opt` / `par` / `break` menjadi kotak cabang. `note`, `autonumber`, dan `activate` untuk sementara diabaikan.

Itu mencakup keluarga diagram mermaid v12 (yang masih absen hanya yang langka: `treemap`, `zenuml`, dan `info` — mereka gagal dengan 400, bukan menggambar sesuatu yang salah).

## 3. Jebakan

- **Sumber masuk ke `m=` dalam pengodean URL** — `>` menjadi `%3E`, spasi `%20`, baris baru `%0A`. `&` mentah di dalam sumber membelah parameter.
- **Kata kunci pertama memilih diagram** — apa yang dikatakan baris pertama itulah yang digambar; keluarga yang tidak dikenal adalah 400 dengan daftar yang didukung.
- **Blok `subgraph` adalah satu kelompok** — simpul di dalamnya dikotaki bersama, beserta sisinya; sisi yang keluar dari blok tetap terhitung miliknya.
- **Sintaks bentuk ketat** — `{…}` untuk wajik, `[(…)]` untuk silinder; tanda kurung yang nyasar mengubah bentuk atau penguraian.

## 4. Terkait

Mesin yang sama menggambar [diagram arsitektur](../01-archmap) — bila ingin menaruh kotak di kisi sendiri, tulis `n=` / `e=` alih-alih Mermaid.
