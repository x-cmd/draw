---
x-title: Kalender — sebulan, seminggu, setahun, plus jadwal kuliah dan papan rencana
x-desc: 'Kalender x-cmd/draw (`/draw?type=calendar`): bulan, minggu, tahun, dua bulan, tiga bulan, jadwal kuliah, dan jadwal proyek — URL yang membawa isi.'
x-sidebar: kalender
x-keywords: kalender, tampilan bulan, tampilan minggu, tampilan tahun, jadwal, jadwal kuliah, mirip gantt, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'kalender draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 12-calendar'
---

# Kalender — sebulan, seminggu, setahun, plus jadwal kuliah dan papan rencana

Jadwal kuliah, jadwal kerja, tampilan minggu dan bulan — semuanya tabel **rentang waktu × satu sel**. draw menjadikannya satu jenis diagram: mesin kisi yang sama, isinya ada di URL.

Tata letak mengikuti kalender Apple: kartu putih, garis setipis rambut, angka tanggal kecil dan hemat, **hari ini dalam cakram merah**, angka akhir pekan berwarna abu-abu, serta satu titik berwarna plus nama untuk tiap acara. Jika kategorinya banyak, legenda pindah ke baris bawah.

## Tujuh bentuk

| `layout=` | apa | tampilan |
|---|---|---|
| `month` | tampilan bulan | satu bulan, 7 kolom, acara tiap hari di selnya |
| `week` | tampilan minggu | kisi waktu: kolom adalah hari, baris adalah ruas waktu |
| `year` | tampilan tahun | 12 bulan kecil, titik pada hari yang ada isinya |
| `bimonth` | dua bulan | berdampingan (sel sempit, hanya titik) |
| `quarter` | tiga bulan | berdampingan, catatan di bawah (`npos=right` menaruhnya di samping) |
| `course` | jadwal kuliah | kisi minggu, tetapi mulai Senin (`ws=1`) dan barisnya adalah jam pelajaran |
| `plan` | papan jadwal | baris adalah butir dengan rentang tanggal, kolom adalah hari, garis merah menandai hari ini |

## Parameter

| parameter | arti |
|---|---|
| `layout=` | salah satu dari tujuh di atas |
| `start=` | tanggal patokan (`YYYY-MM-DD`) — bulan, minggu, atau tahun yang mana |
| `ev=` | satu acara: `tanggal;jenis;nama[;waktu atau tanggal akhir]`, boleh berulang |
| `day=` | sifat hari itu sendiri: `tanggal;work\|rest\|holiday[;nama]`, boleh berulang |
| `note=` | catatan: `tanggal (atau YYYY-MM);teks`, boleh berulang |
| `months=` | bulan mana yang ditampilkan tampilan dua atau tiga bulan (`2026-10,2026-11`) |
| `periods=` | baris kisi minggu atau kuliah (waktu mulai tiap ruas) |
| `ws=` | hari apa minggu dimulai: `0`=Minggu (bawaan), `1`=Senin |
| `npos=` | ke mana catatan pada tampilan tiga bulan: `below` (bawaan)/`right`/`left` |
| `title=` `w=` `h=` `t=` | judul, ukuran, gaya |

Jenis acara memilih warna dan muncul di legenda: `work`, `meeting`, `review`, `release`, `focus`, `travel`, `health`, `personal`, `class`, `oncall`.

## Contoh

### Sebulan

```text
https://x-cmd.com/draw?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00
```

[![Satu tim di bulan November](https://x-cmd.com/draw?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00)](https://x-cmd.com/draw/explore?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00)

Tampilan bulan tidak menulis waktu — selnya terlalu sempit, dan nama lebih penting. Waktu tinggal di tampilan minggu.

### Seminggu

```text
https://x-cmd.com/draw?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00
```

[![Satu minggu kerja](https://x-cmd.com/draw?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00)](https://x-cmd.com/draw/explore?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00)

Pada tampilan minggu, acara jatuh di kolom harinya dan di baris ruas waktunya.

## Jebakan

- **Sel sempit tidak diisi teks.** Pada tampilan dua dan tiga bulan, satu sel lebarnya sekitar lima puluh piksel, jadi yang digambar hanya titik; nama tinggal di tampilan minggu dan di catatan.
- **Nama hari libur makan tempat.** Ruas ketiga `day=` adalah nama hari libur ("国庆"); yang panjang akan mendesak angka tanggal.
- **Ruas keempat `ev=` waktu atau tanggal akhir?** Lihat isinya: `14:00` adalah waktu, `2026-11-09` adalah tanggal akhir (papan jadwal memakainya). Keduanya tidak pernah bentrok.
