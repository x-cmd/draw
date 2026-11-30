---
x-title: Rapoarte de analiză — numerele din care este făcut un raport
x-desc: 'Vitrina x-cmd/draw: rapoarte de analiză. URL-uri reale pentru latență față de sarcină, indicatorul ratei de succes CI, un tablou radar, volumul față de rată, venitul față de marjă și împrăștierea duratei testelor.'
x-sidebar: raport de analiză
x-keywords: 'grafic de raport de analiză, panou, vitrină draw, svg, metrici'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'vitrina draw a raportului de analiză'
      inLanguage: 'ro'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Rapoarte de analiză — numerele din care este făcut un raport

Pumnul de forme la care un raport trimestrial, un panou de sănătate sau o revizie de proiect tot întinde mâna.

### Latență față de sarcină — unde se îndoaie curba

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latență față de sarcină](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Fiecare punct este o măsurătoare; forma norului spune dacă latența se degradează lin sau cade de pe o stâncă.

### Un număr, chiar acum — rata de succes CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Rata de succes CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Un indicator este forma potrivită pentru o singură cifră pe care vreți s-o citiți dintr-o privire.

### Un tablou de scor — cinci axe, o imagine

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Calitatea build-ului](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar pentru un profil: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — o imagine în locul unui tabel.

### Volum și rată — două măsuri, un grafic

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Descărcări și creștere](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Bare pentru numărul absolut, linia pentru rată — graficul `combo` le ține pe amândouă într-o singură ramă.

### Venit și marjă — perechea clasică

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Venit și marjă](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Aceeași formă `combo`, îmbrăcată pentru tipar: venitul în coloane, marja ca linie.

### Durata testelor — împrăștierea, nu doar media

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Durata testelor](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Două bare pe suită (`p50` și `p95`) ca să se vadă coada lângă cazul tipic.

## Ce grafic pentru ce

| întrebare | grafic | referință |
| --- | --- | --- |
| Se degradează sub sarcină? | împrăștiere | [scatter](../../2-data-charts/08-scatter/en.md) |
| Care este singurul număr chiar acum? | indicator | [gauge](../../2-data-charts/07-gauge/en.md) |
| Cum punctăm pe cinci axe? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Un număr și o rată împreună | grafic combinat | [combo](../../2-data-charts/09-combo/en.md) |
| O valoare și un procent împreună | grafic combinat | [combo](../../2-data-charts/09-combo/en.md) |
| Mediană și coadă | bare orizontale | [hbar](../../2-data-charts/03-hbar/en.md) |
