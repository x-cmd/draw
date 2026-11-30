---
x-title: 'Pazarlama — huniler, kanallar ve arkadaki sayılar'
x-desc: 'x-cmd/draw vitrini: pazarlama. Kayıt hunisi, tarayıcı payı, kanal atfı, harcamaya karşı ROI, CAC eğilimi ve müşteri dilimleri için gerçek URL adresleri.'
x-sidebar: pazarlama
x-keywords: pazarlama grafiği, huni grafiği, kampanya raporu, draw vitrini, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw vitrini: pazarlama'
      inLanguage: 'tr'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Pazarlama — huniler, kanallar ve arkadaki sayılar

Bir büyüme ya da kampanya değerlendirmesinin toplandığı grafikler.

### Kayıt hunisi — bütçe nereden akıyor

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Kayıt hunisi](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Trafik üç kanaldan girer, kayıtlara ve satın almalara çıkar. Her şeridin genişliği kişi sayısıdır.

### Tarayıcı payı — manşet sayı

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Tarayıcı pazar payı](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

`evil` biçemi: yuvarlatılmış dilimler, değerler halkanın içinde.

### Kanal atfı — bu yıl geçen yıla karşı

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Kanala göre kayıtlar](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Kanal başına iki çubuk, bu yıl ve geçen yıl. `rank` biçemi tam bunun için kuruludur.

### Harcama ve ROI — mali işlerin her seferinde istediği çift

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Harcama ve ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Sütunlar harcama, çizgi onun getirisi.

### Müşteri edinme maliyeti — düşüyor mu?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![CAC eğilimi](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Tek bir düşen çizgi, bir büyüme değerlendirmesinin en inandırıcı slaydıdır.

### Dilimler — değer, hizmet maliyetine karşı

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Müşteri dilimleri](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

`cross` çerçevesi: iki eksen, dilim başına bir nokta, doldurulacak kutu yok.

## Neye hangi grafik

| soru | grafik | başvuru |
|---|---|---|
| Kayıtlar nereden gelir, nereye gider? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Pazar payımız nedir? | pasta | [pie](../../2-data-charts/01-pie/en.md) |
| Hangi kanal büyüyor? | çubuk | [hbar](../../2-data-charts/03-hbar/en.md) |
| Harcamanın getirisi nedir? | karma | [combo](../../2-data-charts/09-combo/en.md) |
| Edinme ucuzluyor mu? | çizgi | [line](../../2-data-charts/04-line/en.md) |
| Bütçeyi hangi dilim hak eder? | çeyrek | [quadrant](../../4-strategy/01-quadrant/en.md) |
