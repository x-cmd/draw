---
x-title: Çözümleme raporları — bir raporun kurulduğu sayılar
x-desc: 'x-cmd/draw vitrini: çözümleme raporları. Yüke karşı gecikme, CI başarı oranı göstergesi, bir radar karnesi, hacme karşı oran, gelire karşı marj ve test süresi yayılımı için gerçek URL’ler.'
x-sidebar: çözümleme raporu
x-keywords: 'çözümleme raporu çizelgesi, pano, draw vitrini, svg, metrikler'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw çözümleme raporu vitrini'
      inLanguage: 'tr'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Çözümleme raporları — bir raporun kurulduğu sayılar

Üç aylık bir raporun, bir sağlık panosunun ya da bir tasarım incelemesinin tekrar tekrar uzandığı bir avuç biçim.

### Yüke karşı gecikme — eğrinin büküldüğü yer

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Yüke karşı gecikme](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Her nokta bir ölçümdür; bulutun biçimi gecikmenin usulca mı bozulduğunu yoksa bir uçurumdan mı düştüğünü söyler.

### Tek bir sayı, hemen şimdi — CI başarı oranı

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![CI başarı oranı](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Bir gösterge, bir bakışta okumak istediğiniz tek sayı için doğru biçimdir.

### Bir karne — beş eksen, tek resim

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Derleme kalitesi](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Bir profil için radar: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — tablo yerine tek resim.

### Hacim ve oran — iki ölçü, tek çizelge

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![İndirmeler ve büyüme](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Mutlak sayı için çubuklar, oran için çizgi — `combo` çizelgesi ikisini bir çerçevede tutar.

### Gelir ve marj — klasik çift

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Gelir ve marj](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Aynı `combo` biçimi, baskı için giydirilmiş: gelir sütunlarda, marj bir çizgi olarak.

### Test süresi — yayılım, yalnızca ortalama değil

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Test süresi](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Takım başına iki çubuk (`p50` ve `p95`), böylece kuyruk tipik durumun yanında görünür.

## Hangi çizelge ne için

| soru | çizelge | başvuru |
| --- | --- | --- |
| Yük altında bozulur mu? | saçılım | [scatter](../../2-data-charts/08-scatter/en.md) |
| Hemen şimdi o tek sayı nedir? | gösterge | [gauge](../../2-data-charts/07-gauge/en.md) |
| Beş eksende nasıl puan alırız? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Bir sayım ve bir oran birlikte | birleşik çizelge | [combo](../../2-data-charts/09-combo/en.md) |
| Bir değer ve bir yüzde birlikte | birleşik çizelge | [combo](../../2-data-charts/09-combo/en.md) |
| Ortanca ve kuyruk | yatay çubuklar | [hbar](../../2-data-charts/03-hbar/en.md) |
