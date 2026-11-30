---
x-title: 'Pemasaran — corong, kanal, dan angka di belakangnya'
x-desc: 'Contoh x-cmd/draw: pemasaran. URL sungguhan untuk corong pendaftaran, pangsa peramban, atribusi kanal, belanja terhadap ROI, tren CAC, dan segmen pelanggan.'
x-sidebar: pemasaran
x-keywords: grafik pemasaran, grafik corong, laporan kampanye, contoh draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Contoh draw: pemasaran'
      inLanguage: 'id'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Pemasaran — corong, kanal, dan angka di belakangnya

Grafik yang menyusun tinjauan pertumbuhan atau kampanye.

### Corong pendaftaran — di mana anggaran bocor

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Corong pendaftaran](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Lalu lintas masuk dari tiga kanal, keluar ke pendaftaran dan pembelian. Lebar tiap pita adalah jumlah orang.

### Pangsa peramban — angka utama

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Pangsa pasar peramban](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Gaya `evil`: sektor membulat, nilai di dalam cincin.

### Atribusi kanal — tahun ini terhadap tahun lalu

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Pendaftaran menurut kanal](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Dua batang per kanal, tahun ini dan tahun lalu. Gaya `rank` dibuat persis untuk ini.

### Belanja dan ROI — pasangan yang diminta direktur keuangan

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Belanja dan ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Kolom untuk belanja, garis untuk imbal hasilnya.

### Biaya akuisisi pelanggan — apakah turun?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Tren CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Satu garis yang menurun adalah salindia paling meyakinkan dalam tinjauan pertumbuhan.

### Segmen — nilai terhadap biaya layanan

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segmen pelanggan](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Bingkai `cross`: dua sumbu, satu titik per segmen, tanpa kotak yang harus diisi.

## Grafik mana untuk apa

| pertanyaan | grafik | rujukan |
|---|---|---|
| Pendaftaran datang dari mana dan pergi ke mana? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Berapa pangsa pasar kita? | pai | [pie](../../2-data-charts/01-pie/en.md) |
| Kanal mana yang tumbuh? | batang | [hbar](../../2-data-charts/03-hbar/en.md) |
| Berapa imbal hasil belanjanya? | gabungan | [combo](../../2-data-charts/09-combo/en.md) |
| Apakah akuisisi makin murah? | garis | [line](../../2-data-charts/04-line/en.md) |
| Segmen mana yang layak dapat anggaran? | kuadran | [quadrant](../../4-strategy/01-quadrant/en.md) |
