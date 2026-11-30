---
x-title: 'Marketing — pâlnii, canale și cifrele din spate'
x-desc: 'Vitrina x-cmd/draw: marketing. URL-uri reale pentru pâlnia de înscriere, cota browserelor, atribuirea canalelor, cheltuiala față de ROI, tendința CAC și segmentele de clienți.'
x-sidebar: marketing
x-keywords: grafic de marketing, grafic pâlnie, raport de campanie, vitrină draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Vitrina draw: marketing'
      inLanguage: 'ro'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — pâlnii, canale și cifrele din spate

Graficele din care se compune o revizuire de creștere sau de campanie.

### Pâlnia de înscriere — pe unde se scurge bugetul

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Pâlnie de înscriere](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Traficul intră din trei canale și iese spre înscrieri și cumpărături. Lățimea fiecărei benzi este numărul de oameni.

### Cota browserelor — cifra de pe prima pagină

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Cotă de piață a browserelor](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Stilul `evil`: sectoare rotunjite, valori în interiorul inelului.

### Atribuirea canalelor — anul acesta față de anul trecut

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Înscrieri pe canal](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Două bare pe canal, anul acesta și anul trecut. Stilul `rank` este făcut exact pentru asta.

### Cheltuială și ROI — perechea pe care o cere directorul financiar

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Cheltuială și ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Coloane pentru cheltuială, o linie pentru randamentul ei.

### Costul de achiziție — scade?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Tendința CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

O singură linie descendentă este diapozitivul cel mai convingător dintr-o revizuire de creștere.

### Segmente — valoare față de costul de servire

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segmente de clienți](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Cadrul `cross`: două axe, un punct pe segment, nicio casetă de completat.

## Ce grafic pentru ce

| întrebare | grafic | referință |
|---|---|---|
| De unde vin înscrierile și unde se duc? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Care este cota noastră de piață? | disc | [pie](../../2-data-charts/01-pie/en.md) |
| Care canal crește? | bare | [hbar](../../2-data-charts/03-hbar/en.md) |
| Care este randamentul cheltuielii? | combinat | [combo](../../2-data-charts/09-combo/en.md) |
| Achiziția se ieftinește? | linie | [line](../../2-data-charts/04-line/en.md) |
| Care segment merită bugetul? | cadran | [quadrant](../../4-strategy/01-quadrant/en.md) |
