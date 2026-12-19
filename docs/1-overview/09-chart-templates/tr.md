---
x-title: 'Grafik şablonları ve parametre değiştirme — kısa bağlantılar, düzenlenebilir grafikler, katkıya açık şablonlar'
x-desc: 'Grafik şablonu eksiksiz bir grafiktir — renk paleti, ızgara, eksen, seri türleri, etiketler ve veri. Açmak başlı başına bir örnektir; URL ise yalnızca değiştirdiklerinizi, yollardan değerlere düz bir eşleme olarak taşır. Kısa bağlantılar, düzenlenebilir grafikler ve her iki yolda aynı görüntü.'
x-sidebar: 'Grafik şablonları'
x-keywords: 'datalink, şablon, template, url, kısa bağlantı, düzenlenebilir veri, grafik şablonu, x-cmd/draw, ajan, ai bağlamı'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Grafik şablonları ve parametre değiştirme — kısa bağlantılar, düzenlenebilir grafikler, katkıya açık şablonlar'
      inLanguage: 'tr'
      about: 'x-cmd/draw grafik URL''lerini grafik şablonlarıyla nasıl kısa ve düzenlenebilir tutar ve bir şablona nasıl katkı verilir'
---

# Grafik şablonları ve parametre değiştirme

> **Şablon görüntüyü taşır; bağlantı değişikliğinizi taşır.**
> Aynı fikir, bağlantı tarafından anlatılmış hâliyle: [datalink.ac](https://datalink.ac).

---

## 1. "Grafiğin tamamı URL'de" yaklaşımının sorunu

Bir ECharts option'ı küçük değildir. Düzgün bir grafik — başlık, alt başlık, iki eksen, üç seri, bir gösterge, bir kaynak satırı — tek bir değer girilmeden önce bile 2–3 KB JSON eder. URL kodlamasıyla bu 4–6 KB bağlantı demektir. İnsanların gerçekten yayımladığı grafikler — açıklamalı 36 noktalı bir zaman serisi ya da her noktası etiketli 43 noktalı bir dağılım — **12–15 KB**'a çıkar.

Bu kadar uzun bir bağlantı hiçbir yere gitmez. GitHub onu issue yorumunda keser. Slack satırı böler. 15 KB sorgu dizesi olan bir README rozeti çizici bileşeni bozar. "Grafiği paylaş" refleksi, en çok gerektiği yerde sessizce çalışmayı bırakır.

Alışılmış çözüm, veriyi atarak bağlantıyı kısaltmaktır — ama o zaman bağlantı artık grafiğin *kendisi* olmaz, yalnızca ona işaret eder. Elinizde bir sayının resmi kalır, sayının kendisi gitmiştir.

## 2. Bölüşüm: şablon görüntüyü, bağlantı değişikliği taşır

Grafik şablonu **eksiksiz bir grafiktir** — palet, yazı tipleri, ızgara, eksen stili, seri türleri, etiketler, gösterge *ve veri*. Açtığınızda o grafiği alırsınız: `?tpl=trend-line` onu olduğu gibi çizer.

Bağlantı ise yalnızca **değiştirdiklerinizi** taşır:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Mekanizmanın tamamı bu:

- **Şablon varsayılandır.** Onu açmak başlı başına bir örnektir — URL'si birkaç düzine karakterlik, hazır bir grafik.
- **Parametreler yerine geçer.** `d=`, *option içindeki yollardan* değerlere düz bir eşlemedir; adı geçen değiştirilir, geri kalan şablondaki gibi kalır.
- **Yollar ECharts sözlüğüdür** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ bir ajanın yeni bir sözdizimi öğrenmesi gerekmez, bir insan da elle düzenleyebilir.
- **Her öznitelik değiştirilebilir** — şablon içeriğin nerede olduğunu söyler, onu çitle çevirmez.

### Parametre kümesi

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Tek biçim, tek bağlantı: **şablon artı değiştirdikleriniz.** Şablon her zaman oradadır — düzenleyici onu grafiğin yanındaki panelde gösterir — bu yüzden bağlantının temel veriyi tekrar etmesi gerekmez.

## 3. Altı grafik, altı kısa bağlantı

Bunların her biri tek bir bağlantıdır. Açın, o grafiği alın; bağlantıdaki bir sayıyı değiştirin, grafik de değişir.

**İki serili bir eğilim** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Yayın saatlerinin ısı haritası** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**İki eksende çubuklar ve bir oran** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Etiketli bir dağılım grafiği** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Bir akış (Sankey)** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Bir zaman çizelgesi** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Birini özelleştirmek, yolu adlandırmaktan ibarettir:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Bugün hazır gelen şablonlar

| id | ne işe yarar |
|---|---|
| `trend-line` | sıralı bir eksen üzerinde çok serili eğilim |
| `bar-compare` | iki ya da daha fazla grup yan yana |
| `bar-rank` | yatay sıralama, uzun adlar için |
| `combo-bar-line` | iki eksende çubuklar ve bir oran |
| `radar-compare` | çok boyutlu puan kartı |
| `pie-share` | bütünün bir parçası |
| `stacked-bar-share` | zaman içinde bileşim |
| `treemap-share` | bütünün bir parçası, alanla kodlanmış |
| `scatter-labeled` | iki ölçü, her nokta adlandırılmış |
| `heatmap-matrix` | iki ayrık boyutun kesişimi |
| `sankey-flow` | akışın nereye gittiği |
| `funnel-convert` | adım adım dönüşüm |
| `timeline-milestone` | tarihli olayların bir omurgası |
| `gauge-kpi` | tek bir sayı, şu an |
| `candlestick-price` | zaman içinde OHLC |

Stiller üstüne katman olarak biner: `tpl=trend-line.compact` (daha sıkı ızgara, gösterge yok), `tpl=trend-line.labels` (değer etiketleri) ve birbirleriyle birleşirler — `tpl=trend-line.compact.labels`.

## 5. Şablona katkı vermek

Şablonlar bu depoda, [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) altında durur — ajan becerisinin paketlendiği klasörle aynı; böylece bir beceri onları ağa ihtiyaç duymadan okuyabilir.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Şablon dosyası, eksiksiz bir ECharts option'ı artı bir `$tpl` bloğudur:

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

- `content` sözleşmedir: **değerleri URL'de bulunması gereken yollar.** Düzenleyici bunları her zaman yazar; böylece bu şablondan üretilen bir bağlantı kendi başlığını, etiketlerini, seri adlarını ve değerlerini taşır.
- Stil katmanı, yollardan değerlere düz bir eşlemedir ve temel şablonun üstüne uygulanır.
- `npm run templates` paketlenmiş kopyayı ve `index.tsv`'yi yeniden üretir; `npm run templates:check` bunlar eskiyse başarısız olur.

Ardından bir pull request açın. Şablonun sitede de listelenmesini istiyorsanız PR'da belirtin — galeri aynı dizini okur.

## 6. Her şey nerede

- **Site** — <https://www.x-cmd.com/draw> — düzenleyici, galeri ve şablon seçici.
- **Belgeler** — <https://www.x-cmd.com/draw/docs/> — bu sayfa ve komşuları.
- **Kavram, bağlantı tarafından** — <https://datalink.ac> — aynı fikir, "bağlantıdaki veri: ajanlar için bağlam, insanlar için görüntü" olarak anlatılır.
- **Depo** — <https://github.com/x-cmd/draw> — kitaplık, şablonlar, beceri.
