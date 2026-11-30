---
x-title: "Finans — dağılım, risk ve anlaşma hunisi"
x-desc: "x-cmd/draw vitrini: finans. Varlık dağılımı, kıyas ölçüsüne karşı getiri, riske karşı getiri, gelir ve kâr payı, bir iş kolunun dört yolu ve anlaşma hunisi için gerçek çağrılar."
x-sidebar: "finans"
x-keywords: "finans grafiği, portföy raporu, risk grafiği, draw, vitrin, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw vitrini finans"
      inLanguage: "tr"
      about: "x-cmd/draw showcase 09-finance"
---

# Finans — dağılım, risk ve anlaşma hunisi

Üç aylık bir yatırım gözden geçirmesini kuran grafikler ve bir iş kolunun yazgısını belirleyen tek çizim.

### Varlık dağılımı — kesit

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Varlık dağılımı](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Bir halka, beş bölme; gri tonlar basılır.

### Kıyas ölçüsüne karşı birikmiş getiri

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Kıyas ölçüsüne karşı birikmiş getiri](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Büyük ölçüde üst üste binen iki çizgi — portföy biraz ekler.

### Riske karşı getiri — etkin sınır nerede

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Riske karşı getiri](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Her nokta bir portföydür; sol üsttekiler etkin olanlardır.

### Gelir ve kâr payı — kurulun istediği çift

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Gelir ve kâr payı](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Gelir için sütunlar, kâr payı için bir çizgi.

### Bir iş kolunun dört yolu

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Dört yol](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Pusula: yatırmak, tutmak, küçültmek ya da çıkmak, ortadan dışarı.

### Anlaşma hunisi — nereden sızar

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Anlaşma hunisi](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Akış nerede daralır ve ne kadar.


## Ne için hangi grafik

| soru | grafik | gönderi |
|---|---|---|
| Portföy nasıl bölünür? | daire | [pie](../../2-data-charts/01-pie/en.md) |
| Kıyas ölçüsü geçilir mi? | çizgi | [line](../../2-data-charts/04-line/en.md) |
| Risk için ne alınır? | saçılım | [scatter](../../2-data-charts/08-scatter/en.md) |
| Gelir ve kâr payı birlikte | birleşik | [combo](../../2-data-charts/09-combo/en.md) |
| Bu kolla ne yapılır? | pusula | [compass](../../4-strategy/02-compass/en.md) |
| Akış nereden sızar? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
