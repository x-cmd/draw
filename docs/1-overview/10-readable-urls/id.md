---
x-title: 'URL yang mudah dibaca — tampilkan terdekode, kirim terkode'
x-desc: 'Sebuah URL punya dua wujud: yang dibaca manusia memakai karakter asli (Mandarin tetap Mandarin, JSON tetap JSON), sedangkan yang diterima mesin selalu dikodekan persen (percent-encoded) — query string tidak bisa memuat non-ASCII mentah, dan tanda kurung mentah di dalam tautan markdown akan memutus tautan. Kesimpulannya: semua yang dikirim selalu dikodekan, wujud yang mudah dibaca cukup tinggal di editor.'
x-sidebar: 'URL mudah dibaca'
x-keywords: 'url, encoding, percent-encoding, mudah dibaca, urlencode, query string, utf-8, tampilan, kirim'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL yang mudah dibaca — tampilkan terdekode, kirim terkode'
      inLanguage: 'id'
      about: 'Mengapa URL bisa tampak seperti JSON berisi aksara Mandarin, dan mengapa saat dikirim lewat jaringan tetap wajib memakai percent-encoding'
---

# URL yang mudah dibaca — tampilkan terdekode, kirim terkode

---

## 1. Satu URL, dua pembaca

Sebuah URL **dibaca** oleh manusia dan **dikirim** oleh mesin. Keduanya membutuhkan hal yang berbeda.

| | yang dibutuhkan | alasannya |
|---|---|---|
| **baca** (tampilan) | karakter asli — Mandarin tetap Mandarin, `{"title.text":"…"}` tetap JSON | orang harus bisa langsung tahu apa isi diagram dari tautan itu |
| **kirim** (jaringan) | percent-encoded | query string tidak bisa membawa non-ASCII mentah, dan `&`, `=`, `#` akan dibaca sebagai pemisah |

Kabar baiknya: **peramban sudah melakukan keduanya** ✓
Di bilah alamat ia menampilkan wujud terdekode, dan di jaringan ia mengirim wujud terkode.
Anda tidak pernah perlu memikirkannya — begitu pula seharusnya setiap tautan yang Anda publikasikan.

## 2. Apa yang rusak kalau pengodean dilewati

Dua batas keras, keduanya diukur langsung pada layanan ini:

```
?d={"title.text":"季度营收"}          →  400   (aksara Mandarin mentah di query: ditolak edge)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (aksara Mandarin mentah)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Kode 400 itu datang dari edge dengan **body kosong** — permintaan sama sekali tidak pernah sampai ke perender. Jadi "biarkan UTF-8 apa adanya" bukan soal selera gaya: lewat titik tertentu, tautannya memang tidak bisa dibuka.

Karakter `{`, `}`, `[`, `]`, `"` mentah di dalam path tidak masalah, tetapi karakter yang sama di dalam **query** dianggap sebagai struktur oleh proksi — dan sebagian klien (termasuk curl) menolak mengirim URL yang mengandung `[` mentah.

### Siapa yang mengodekan

Pada akhirnya pertanyaannya cuma satu: **apakah program yang mengambil tautan itu tahu bahwa ia harus mengodekannya lebih dulu?**

| pemakai | mengodekan sendiri? |
|---|---|
| **peramban** | **ya, selalu** — bilah alamat menampilkan wujud terdekode, permintaan membawa wujud terkode |
| `curl` | bawaannya tidak (byte mentah ⇒ 400 di atas); `-G --data-urlencode` ⇒ 200 |
| proksi gambar (GitHub camo) | mengambil **dari sisi server**, jadi URL gambar harus sudah tiba dalam keadaan terkode |
| skrip dalam bahasa apa pun | harus memintanya secara eksplisit (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Tautan yang mudah dibaca bukan "jelek saat dirender"** — melainkan **tidak bisa dikirim**.
Peramban memang mengodekannya untuk Anda ✓, tetapi itu saat **Anda sendiri** yang membukanya ✓
Begitu Anda **menyerahkan tautan itu ke orang lain** (di issue, README, atau jendela obrolan) ⇒ tugas pengodean berpindah ke pihak mereka ✗
⇒ tautan yang Anda publikasikan harus **membawa pengodeannya sendiri** ✓

## 3. Aturan yang kami pegang

> **Semua yang dikirim keluar wajib percent-encoded; wujud yang mudah dibaca tetap tinggal di editor.**

Ini ketetapan di [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Ada tiga alasan, semuanya hasil pengukuran nyata:

1. **Edge menolak non-ASCII mentah** — query dengan aksara Mandarin mentah dibalas 400 dengan body kosong ⇒ permintaan tidak pernah menyentuh perender ✗
   ⇒ "biarkan UTF-8 apa adanya" bukan soal gaya: tautannya memang tidak bisa dibuka ✗
2. **Tidak semua klien mengodekan untuk Anda** — peramban selalu ✓; curl bawaannya **tidak** ✗; proksi, SDK, dan aplikasi obrolan punya cara gagalnya masing-masing ⇒ "biasanya terbuka" dan "pasti terbuka" adalah dua hal berbeda ✓
3. **Markdown memakan tautannya** — karakter `<`, `(`, atau `)` mentah di dalam target memotong atau merusak tautan sama sekali ⇒ GitHub lalu mencetak URL mentah sebagai teks biasa ⇒ **tampilan berantakan di layar** ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Secara konkret di draw:

- **Setiap URL yang kami hasilkan sudah percent-encoded.** Klien mana pun bisa memakainya — peramban, curl, proksi, maupun pengambil gambar. URL gambar di README wajib terkode karena proksi gambar mengambilnya **dari sisi server**.
- **Menu bagikan, cuplikan markdown, tautan issue, README ⇒ semuanya wujud terkode.** Selalu.
- **Wujud yang mudah dibaca diturunkan perannya menjadi tampilan di dalam editor** ✓ — di sanalah manusia membaca dan mengubahnya ✓
  Ingin menyalinnya? Baris paling bawah di menu bagikan, berlabel "Readable link" ✓
  ⇒ tidak ada yang menempelkannya tanpa sengaja ✓
- **"Manusia ingin memahami dan mengubahnya" ⇒ lewat editor** (`/draw/explore/echarts`) ✓
  Ubah satu angka di sana ⇒ parameter di bilah alamat ikut berubah ✓
  ⇒ yang Anda sunting adalah **parameter**, bukan string berukuran beberapa KB ✓

Kedua wujud itu adalah URL yang sama. Fungsi `readableUrl()` di pustaka adalah seluruh implementasi untuk wujud *tampilan*:

```ts
export function readableUrl(u: string): string {
  // rangkaian %XX bisa jadi satu karakter UTF-8 ⇒ dekode seluruh rangkaian sekaligus
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // & itu literal di dalam parameter; didekode malah membelah query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Fungsi ini **hanya untuk tampilan** ✗ — mengirim hasilnya sama saja masuk ke jebakan nomor 3 di atas ✓

Di sisi pengodean, kami juga hanya mengodekan yang memang wajib — koma, titik dua, dan tanda kutip legal di dalam query string sehingga dibiarkan apa adanya; kalau tidak, JSON 11 KB akan menghabiskan 9 KB hanya untuk `%2C` dan `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Memakai tautan mudah dibaca dari baris perintah

Wujud yang Anda salin bisa diambil dengan dua cara:

**URL yang sudah terkode (yang kami hasilkan) — langsung pakai:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**Wujud mudah dibaca (karakter asli) — biarkan alatnya yang mengodekan:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` tidak punya `--data-urlencode`, jadi berikan URL yang sudah terkode — atau kodekan nilainya lebih dulu:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Satu jebakan yang patut diingat: **`encodeURIComponent` membiarkan `(` dan `)` apa adanya**, padahal `)` telanjang di dalam tautan markdown langsung mengakhiri tautan tersebut. Karena itu payload mengodekannya (`%28` / `%29`) — kalau tidak, `[text](…MB/s (faster…)` sama sekali bukan tautan yang utuh.

## 5. Mengapa ini penting

Sebuah tautan adalah **satu kalimat tentang sebuah gambar**. Kalau kalimat itu berupa tembok `%E5%AD%A3%E5%BA%A6`, tidak ada yang membacanya, tidak ada yang menyuntingnya, dan agen AI yang diminta "perbaiki judulnya" harus mendekodenya lebih dulu.

⇒ Maka urusan "manusia ingin memahami dan mengubahnya" **dilepas dari URL** dan diserahkan ke editor ✓
Tugas tautan cukup satu: **bisa dibuka di mana saja** ✓ — itulah pekerjaan yang memang dikuasainya ✓

Dan begitu sebuah tautan **dipublikasikan** (di issue, README, jendela obrolan, atau proksi) ⇒ tautan itu bukan lagi untuk dibaca manusia ✗ melainkan sesuatu yang harus dibuka oleh mesin ⇒ jadi ia mengikuti aturan mesin ⇒ **selalu terkode** ✓

Wujud yang mudah dibaca tidak hilang ✓ — ia hanya pindah ke dalam editor ✓
Di sanalah tempat manusia bekerja: mengubah angka, memperbaiki judul, menerjemahkan kalimat — semuanya di sana ✓

Lihat juga: [templat diagram dan penggantian parameter](09-chart-templates/en.md).
