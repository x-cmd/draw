---
x-title: Laporan analisis — angka-angka yang menyusun sebuah laporan
x-desc: 'Etalase x-cmd/draw: laporan analisis. URL sungguhan untuk latensi lawan beban, pengukur tingkat lulus CI, kartu skor radar, volume lawan laju, pendapatan lawan margin, dan sebaran durasi pengujian.'
x-sidebar: laporan analisis
x-keywords: 'bagan laporan analisis, dasbor, etalase draw, svg, metrik'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'etalase draw laporan analisis'
      inLanguage: 'id'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Laporan analisis — angka-angka yang menyusun sebuah laporan

Segenggam bentuk yang terus dicari laporan kuartalan, dasbor kesehatan, atau tinjauan desain.

### Latensi lawan beban — tempat kurva membengkok

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latensi lawan beban](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Setiap titik adalah satu pengukuran; bentuk awan memberitahu apakah latensi menurun perlahan atau jatuh dari tebing.

### Satu angka, saat ini — tingkat lulus CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Tingkat lulus CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Pengukur adalah bentuk yang tepat untuk satu angka yang ingin Anda baca dalam sekali lihat.

### Kartu skor — lima sumbu, satu gambar

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Mutu build](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar untuk sebuah profil: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — satu gambar, bukan tabel.

### Volume dan laju — dua ukuran, satu bagan

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Unduhan dan pertumbuhan](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Batang untuk jumlah mutlak, garis untuk laju — bagan `combo` menahan keduanya dalam satu bingkai.

### Pendapatan dan margin — pasangan klasik

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Pendapatan dan margin](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Bentuk `combo` yang sama, ditata untuk cetak: pendapatan sebagai kolom, margin sebagai garis.

### Durasi pengujian — sebaran, bukan hanya rata-rata

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Durasi pengujian](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Dua batang per rangkaian (`p50` dan `p95`) supaya ekor terlihat di samping kasus yang lazim.

## Bagan yang mana untuk apa

| pertanyaan | bagan | rujukan |
| --- | --- | --- |
| Apakah ia menurun di bawah beban? | sebaran | [scatter](../../2-data-charts/08-scatter/en.md) |
| Apa satu angka itu saat ini? | pengukur | [gauge](../../2-data-charts/07-gauge/en.md) |
| Bagaimana skor kami pada lima sumbu? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Jumlah dan laju bersama-sama | bagan gabungan | [combo](../../2-data-charts/09-combo/en.md) |
| Nilai dan persentase bersama-sama | bagan gabungan | [combo](../../2-data-charts/09-combo/en.md) |
| Median dan ekor | batang mendatar | [hbar](../../2-data-charts/03-hbar/en.md) |
