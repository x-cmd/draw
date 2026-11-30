---
x-title: 'Ürün ve yol haritası — ne inşa edersiniz, ne zaman, ne önce'
x-desc: 'x-cmd/draw vitrini: ürün ve yol haritası. Ürün haritası, yayın kontrol listesi, Gantt üzerinde bir sprint planı, çeyreklik yol haritası ve öncelik çeyreği için gerçek URL adresleri.'
x-sidebar: ürün yol haritası
x-keywords: yol haritası grafiği, Gantt grafiği, ürün haritası, draw vitrini, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw vitrini: ürün yol haritası'
      inLanguage: 'tr'
      about: 'x-cmd/draw showcase 05-product-roadmap'
---

# Ürün ve yol haritası — ne inşa edersiniz, ne zaman, ne önce

Bir ürün ekibinin durmadan yeniden çizdiği üç artefakt: harita, takvim ve öncelik sırası.

### Ürün haritası — ne var, nerede

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![Ürün haritası](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

Özellikler, pazarlar ve fiyat tek bir ağaç — `bubble` biçemi çok sayıdaki kısa etikete uyar.

### Yayın kontrol listesi — kim neyin sahibi

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![Yayın kontrol listesi](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

Aynı motor, `tree` biçemi: görevler ekibe göre gruplanır.

### Sprint planı — takvim

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Sprint planı](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

Bölümler, görevler, bağımlılıklar ve bir kilometre taşı — hepsi altı satır metinde.

### Çeyreklik yol haritası — çıkan, planlanana karşı

```text
https://x-cmd.com/draw?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter
```

[![Çeyreklik yol haritası](https://x-cmd.com/draw?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter)](https://x-cmd.com/draw/explore?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter)

Yığılmış çubuk: çoktan çıkan, hâlâ planda olana karşı.

### Öncelik — değer, maliyete karşı

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Girişim önceliği](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

Her girişim bir nokta: stratejik değer yukarı, yatırım maliyeti enine.

## Neye hangi grafik

| soru | grafik | başvuru |
|---|---|---|
| Ne var ve nasıl bir arada duruyor? | zihin haritası | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Hangi görevin sahibi kim? | zihin haritası | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Her parça ne zaman çıkar? | Gantt grafiği | [gantt](../../6-schedule/01-gantt/en.md) |
| Çıkan, planlanana karşı mı? | çubuk | [bar](../../2-data-charts/02-bar/en.md) |
| Önce ne yaparız? | çeyrek | [quadrant](../../4-strategy/01-quadrant/en.md) |
