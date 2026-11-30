---
x-title: Kesehatan — waktu tunggu, keterisian, dan alur pasien
x-desc: 'Contoh x-cmd/draw: kesehatan. URL sungguhan untuk waktu tunggu per bagian, kunjungan rawat jalan, keterisian tempat tidur, komposisi kasus, lama rawat terhadap usia, alur pasien, dan sistem klinis.'
x-sidebar: kesehatan
x-keywords: grafik kesehatan, panel rumah sakit, data pasien, contoh draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'contoh draw kesehatan'
      inLanguage: 'id'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Kesehatan — waktu tunggu, keterisian, dan alur pasien

Panel di dinding rumah sakit, dan dua diagram yang benar-benar diperdebatkan rapat bangsal.

### Waktu tunggu per bagian — peringkat

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Waktu tunggu per bagian](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Satuannya duduk di sudut; antrean terpanjang ada di tempat mata lebih dulu jatuh.

### Kunjungan rawat jalan sepanjang tahun — tren

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Kunjungan rawat jalan](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Dua belas bulan volume, terisi di bawah garis.

### Keterisian tempat tidur — satu angka, saat ini

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Keterisian tempat tidur](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Gaya reliability: cincin bersegmen dengan skala, jadi 78% terbaca sebagai 78%.

### Komposisi kasus — lingkaran

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Komposisi kasus](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Donat abu-abu tercetak bersih di bahan rapat.

### Lama rawat terhadap usia — sebaran

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Lama rawat terhadap usia](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Satu titik tiap pasien; kemiringannya adalah ceritanya.

### Alur pasien — pohon keputusan

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Alur pasien](https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])](https://x-cmd.com/draw/explore/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])

Sumber Mermaid masuk, diagram keluar.

### Sistem klinis — siapa bicara dengan apa

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Sistem klinis](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Diagram arsitektur: batas di sekeliling inti klinis.


## Grafik mana untuk apa

| pertanyaan | grafik | rujukan |
|---|---|---|
| Bagian mana yang melebihi kapasitas? | batang mendatar | [hbar](../../2-data-charts/03-hbar/en.md) |
| Bagaimana tren volumenya? | area | [area](../../2-data-charts/05-area/en.md) |
| Seberapa penuh tempat tidur saat ini? | pengukur | [gauge](../../2-data-charts/07-gauge/en.md) |
| Bagaimana komposisi kasusnya? | lingkaran | [pie](../../2-data-charts/01-pie/en.md) |
| Apakah usia mendorong lama rawat? | sebaran | [scatter](../../2-data-charts/08-scatter/en.md) |
| Apa yang dilalui seorang pasien? | diagram alir | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Apa yang bicara dengan apa? | diagram arsitektur | [archmap](../../5-architecture/01-archmap/en.md) |
