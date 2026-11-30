---
x-title: 'Analytické zprávy — čísla, ze kterých se zpráva skládá'
x-desc: 'Ukázka x-cmd/draw: analytické zprávy. Skutečné URL pro latenci proti zátěži, měřidlo úspěšnosti CI, radarový přehled, objem proti tempu, tržby proti marži a rozptyl délky testů.'
x-sidebar: analytická zpráva
x-keywords: 'graf analytické zprávy, nástěnka, ukázka draw, svg, metriky'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ukázka draw pro analytickou zprávu'
      inLanguage: 'cs'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Analytické zprávy — čísla, ze kterých se zpráva skládá

Pár tvarů, po kterých čtvrtletní zpráva, nástěnka zdraví nebo revize návrhu pořád sahá.

### Latence proti zátěži — kde se křivka zlomí

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latence proti zátěži](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Každý bod je jedno měření; tvar mraku řekne, jestli se latence zhoršuje pozvolna, nebo spadne z útesu.

### Jedno číslo, právě teď — úspěšnost CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Úspěšnost CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Měřidlo je správný tvar pro jediné číslo, které se má přečíst na první pohled.

### Přehled — pět os, jeden obrázek

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Kvalita sestavení](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar pro profil: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — jeden obrázek místo tabulky.

### Objem a tempo — dvě míry, jeden graf

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Stažení a růst](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Sloupce pro absolutní počet, čára pro tempo — graf `combo` drží obojí v jednom rámu.

### Tržby a marže — klasická dvojice

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Tržby a marže](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Tentýž tvar `combo`, upravený pro tisk: tržby ve sloupcích, marže jako čára.

### Délka testů — rozptyl, ne jen průměr

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Délka testů](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Dva pruhy na sadu (`p50` a `p95`), aby byl chvost vidět vedle typického případu.

## Který graf na co

| otázka | graf | odkaz |
| --- | --- | --- |
| Zhorší se to pod zátěží? | bodový graf | [scatter](../../2-data-charts/08-scatter/en.md) |
| Jaké je teď to jedno číslo? | měřidlo | [gauge](../../2-data-charts/07-gauge/en.md) |
| Jak skórujeme na pěti osách? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Počet a tempo dohromady | kombinovaný graf | [combo](../../2-data-charts/09-combo/en.md) |
| Hodnota a procento dohromady | kombinovaný graf | [combo](../../2-data-charts/09-combo/en.md) |
| Medián a chvost | vodorovné pruhy | [hbar](../../2-data-charts/03-hbar/en.md) |
