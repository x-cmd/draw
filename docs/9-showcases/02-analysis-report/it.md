---
x-title: Report di analisi — i numeri di cui è fatto un report
x-desc: 'Vetrina di x-cmd/draw: report di analisi. URL reali per la latenza contro il carico, l''indicatore del tasso di successo di CI, un cartellino radar, il volume contro il tasso, il ricavo contro il margine e la dispersione della durata dei test.'
x-sidebar: report di analisi
x-keywords: 'grafico di report di analisi, cruscotto, vetrina draw, svg, metriche'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'vetrina draw del report di analisi'
      inLanguage: 'it'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Report di analisi — i numeri di cui è fatto un report

La manciata di forme a cui un report trimestrale, un cruscotto di salute o una revisione del progetto continua a ricorrere.

### Latenza contro il carico — dove la curva si piega

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latenza contro il carico](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Ogni punto è una misura; la forma della nuvola dice se la latenza degrada con grazia o cade da un dirupo.

### Un numero, adesso — il tasso di successo di CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Tasso di successo di CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Un indicatore è la forma giusta per una sola cifra che volete leggere a colpo d'occhio.

### Un cartellino — cinque assi, un'immagine

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Qualità della build](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Il radar per un profilo: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — un'immagine al posto di una tabella.

### Volume e tasso — due misure, un grafico

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Download e crescita](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Barre per il conteggio assoluto, la linea per il tasso — il grafico `combo` tiene entrambi in una sola cornice.

### Ricavo e margine — la coppia classica

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Ricavo e margine](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

La stessa forma `combo`, vestita per la stampa: il ricavo in colonne, il margine come linea.

### Durata dei test — la dispersione, non solo la media

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Durata dei test](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Due barre per suite (`p50` e `p95`) così la coda è visibile accanto al caso tipico.

## Quale grafico per che cosa

| domanda | grafico | riferimento |
| --- | --- | --- |
| Degrada sotto carico? | dispersione | [scatter](../../2-data-charts/08-scatter/en.md) |
| Qual è l'unico numero, adesso? | indicatore | [gauge](../../2-data-charts/07-gauge/en.md) |
| Come puntiamo su cinque assi? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Un conteggio e un tasso insieme | grafico combinato | [combo](../../2-data-charts/09-combo/en.md) |
| Un valore e una percentuale insieme | grafico combinato | [combo](../../2-data-charts/09-combo/en.md) |
| Mediana e coda | barre orizzontali | [hbar](../../2-data-charts/03-hbar/en.md) |
