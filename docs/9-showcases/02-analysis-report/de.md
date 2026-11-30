---
x-title: 'Analyseberichte — die Zahlen, aus denen ein Bericht besteht'
x-desc: 'Showcase von x-cmd/draw: Analyseberichte. Echte URLs für Latenz gegen Last, die Anzeige der CI-Erfolgsquote, eine Radar-Scorekarte, Menge gegen Rate, Umsatz gegen Marge und die Streuung der Testdauer.'
x-sidebar: Analysebericht
x-keywords: 'Diagramm für Analyseberichte, Dashboard, draw-Showcase, svg, Metriken'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Showcase Analysebericht'
      inLanguage: 'de'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Analyseberichte — die Zahlen, aus denen ein Bericht besteht

Die wenigen Formen, nach denen ein Quartalsbericht, ein Health-Dashboard oder ein Design-Review immer wieder greift.

### Latenz gegen Last — wo die Kurve knickt

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latenz gegen Last](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Jeder Punkt ist eine Messung; die Form der Wolke sagt dir, ob die Latenz sanft nachgibt oder über eine Kante fällt.

### Eine Zahl, genau jetzt — die CI-Erfolgsquote

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![CI-Erfolgsquote](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Eine Anzeige ist die richtige Form für eine einzelne Zahl, die du auf einen Blick lesen willst.

### Eine Scorekarte — fünf Achsen, ein Bild

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Build-Qualität](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar für ein Profil: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — ein Bild statt einer Tabelle.

### Menge und Rate — zwei Maße, ein Diagramm

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Downloads und Wachstum](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Säulen für die absolute Zahl, die Linie für die Rate — das `combo`-Diagramm hält beides in einem Rahmen.

### Umsatz und Marge — das klassische Paar

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Umsatz und Marge](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Dieselbe `combo`-Form, für den Druck gestylt: Umsatz in Säulen, Marge als Linie.

### Testdauer — die Streuung, nicht nur der Durchschnitt

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Testdauer](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Zwei Balken je Suite (`p50` und `p95`), damit der Schweif neben dem typischen Fall sichtbar ist.

## Welches Diagramm wofür

| Frage | Diagramm | Verweis |
| --- | --- | --- |
| Wird es unter Last schlechter? | Streudiagramm | [scatter](../../2-data-charts/08-scatter/en.md) |
| Was ist die eine Zahl genau jetzt? | Anzeige | [gauge](../../2-data-charts/07-gauge/en.md) |
| Wie schneiden wir auf fünf Achsen ab? | Radar | [radar](../../2-data-charts/06-radar/en.md) |
| Eine Anzahl und eine Rate zusammen | Kombinationsdiagramm | [combo](../../2-data-charts/09-combo/en.md) |
| Ein Wert und ein Prozentsatz zusammen | Kombinationsdiagramm | [combo](../../2-data-charts/09-combo/en.md) |
| Median und Schweif | waagerechte Balken | [hbar](../../2-data-charts/03-hbar/en.md) |
