---
x-title: "Keuangan — pembagian, risiko, dan corong kesepakatan"
x-desc: "Etalase x-cmd/draw: keuangan. Tautan nyata untuk pembagian aset, imbal hasil terhadap tolok ukur, imbal hasil terhadap risiko, pendapatan dan marjin, empat jalan sebuah jalur usaha, dan corong kesepakatan."
x-sidebar: "keuangan"
x-keywords: "grafik keuangan, laporan portofolio, grafik risiko, draw, etalase, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "etalase draw keuangan"
      inLanguage: "id"
      about: "x-cmd/draw showcase 09-finance"
---

# Keuangan — pembagian, risiko, dan corong kesepakatan

Grafik yang menyusun tinjauan investasi triwulan, dan satu gambar yang memutuskan nasib sebuah jalur usaha.

### Pembagian aset — potongannya

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Pembagian aset](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Satu cincin, lima wadah; gaya abu-abu bisa dicetak.

### Imbal hasil kumulatif terhadap tolok ukur

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Imbal hasil kumulatif terhadap tolok ukur](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Dua garis yang sebagian besar bertumpuk — portofolio menambah sedikit.

### Imbal hasil terhadap risiko — di mana tepi efisien

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Imbal hasil terhadap risiko](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Setiap titik adalah portofolio; yang di kiri atas adalah yang efisien.

### Pendapatan dan marjin — pasangan yang diminta dewan

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Pendapatan dan marjin](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Kolom untuk pendapatan, garis untuk marjin.

### Empat jalan sebuah jalur usaha

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Empat jalan](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Kompas: menanam, menahan, menyusut, atau keluar, dari tengah.

### Corong kesepakatan — di mana ia bocor

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Corong kesepakatan](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Di mana aliran menyempit, dan seberapa banyak.


## Grafik mana untuk apa

| pertanyaan | grafik | rujukan |
|---|---|---|
| Bagaimana portofolio terbagi? | lingkaran | [pie](../../2-data-charts/01-pie/en.md) |
| Apakah tolok ukur terlampaui? | garis | [line](../../2-data-charts/04-line/en.md) |
| Apa yang didapat untuk risiko itu? | sebaran | [scatter](../../2-data-charts/08-scatter/en.md) |
| Pendapatan dan marjin bersama | gabungan | [combo](../../2-data-charts/09-combo/en.md) |
| Apa yang dilakukan pada jalur ini? | kompas | [compass](../../4-strategy/02-compass/en.md) |
| Di mana aliran bocor? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
