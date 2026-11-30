---
x-title: 'Raporty analityczne — liczby, z których składa się raport'
x-desc: 'Pokaz x-cmd/draw: raporty analityczne. Prawdziwe URL dla opóźnienia wobec obciążenia, wskaźnika skuteczności CI, karty wyników radaru, wolumenu wobec tempa, przychodu wobec marży i rozrzutu czasu testów.'
x-sidebar: raport analityczny
x-keywords: 'wykres raportu analitycznego, pulpit, pokaz draw, svg, metryki'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'pokaz draw raportu analitycznego'
      inLanguage: 'pl'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Raporty analityczne — liczby, z których składa się raport

Garść kształtów, po które raport kwartalny, pulpit zdrowia albo przegląd projektu wciąż sięga.

### Opóźnienie wobec obciążenia — gdzie krzywa się zgina

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Opóźnienie wobec obciążenia](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Każdy punkt to jeden pomiar; kształt chmury mówi, czy opóźnienie pogarsza się łagodnie, czy spada z urwiska.

### Jedna liczba, teraz — skuteczność CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Skuteczność CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Wskaźnik to właściwy kształt dla jednej liczby, którą chcecie odczytać od razu.

### Karta wyników — pięć osi, jeden obraz

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Jakość builda](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar dla profilu: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — jeden obraz zamiast tabeli.

### Wolumen i tempo — dwie miary, jeden wykres

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Pobrania i wzrost](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Słupki dla liczby bezwzględnej, linia dla tempa — wykres `combo` trzyma oba w jednej ramce.

### Przychód i marża — klasyczna para

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Przychód i marża](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Ten sam kształt `combo`, ubrany do druku: przychód w słupkach, marża jako linia.

### Czas testów — rozrzut, nie tylko średnia

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Czas testów](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Dwa słupki na zestaw (`p50` i `p95`), żeby ogon był widoczny obok typowego przypadku.

## Który wykres do czego

| pytanie | wykres | odnośnik |
| --- | --- | --- |
| Czy pogarsza się pod obciążeniem? | wykres rozrzutu | [scatter](../../2-data-charts/08-scatter/en.md) |
| Jaka jest ta jedna liczba teraz? | wskaźnik | [gauge](../../2-data-charts/07-gauge/en.md) |
| Jak punktujemy na pięciu osiach? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Liczba i tempo razem | wykres złożony | [combo](../../2-data-charts/09-combo/en.md) |
| Wartość i procent razem | wykres złożony | [combo](../../2-data-charts/09-combo/en.md) |
| Mediana i ogon | poziome słupki | [hbar](../../2-data-charts/03-hbar/en.md) |
