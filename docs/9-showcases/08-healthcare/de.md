---
x-title: Gesundheitswesen — Wartezeiten, Belegung und Patientenwege
x-desc: 'Beispiel von x-cmd/draw: Gesundheitswesen. Echte URLs für die Wartezeit nach Abteilung, ambulante Besuche, die Bettenbelegung, den Fallmix, die Verweildauer gegen das Alter, den Patientenweg und die klinischen Systeme.'
x-sidebar: Gesundheitswesen
x-keywords: Gesundheitsdiagramm, Krankenhauspanel, Patientendaten, draw-Beispiel, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Beispiel Gesundheitswesen'
      inLanguage: 'de'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Gesundheitswesen — Wartezeiten, Belegung und Patientenwege

Die Panels an einer Krankenhauswand und die zwei Diagramme, über die eine Stationsbesprechung wirklich streitet.

### Wartezeit nach Abteilung — die Rangliste

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Wartezeit nach Abteilung](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Die Einheit sitzt in der Ecke; die längste Wartezeit liegt dort, wohin das Auge zuerst geht.

### Ambulante Besuche über das Jahr — der Trend

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Ambulante Besuche](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Zwölf Monate Volumen, unter der Linie gefüllt.

### Bettenbelegung — eine Zahl, genau jetzt

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Bettenbelegung](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Der Stil reliability: ein segmentierter Ring mit Skala, damit 78% als 78% gelesen wird.

### Fallmix — das Kreisdiagramm

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Fallmix](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Der graue Ring lässt sich für eine Besprechung sauber drucken.

### Verweildauer gegen Alter — das Streudiagramm

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Verweildauer gegen Alter](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Ein Punkt je Patient; die Steigung ist die Geschichte.

### Der Patientenweg — ein Entscheidungsbaum

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Patientenweg](https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])](https://x-cmd.com/draw/explore/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])

Mermaid-Quelle hinein, Diagramm heraus.

### Die klinischen Systeme — wer mit wem spricht

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Klinische Systeme](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Das Architekturdiagramm: eine Grenze um den klinischen Kern.


## Welches Diagramm wofür

| Frage | Diagramm | Verweis |
|---|---|---|
| Welche Abteilung ist über der Kapazität? | horizontaler Balken | [hbar](../../2-data-charts/03-hbar/en.md) |
| Wie entwickelt sich das Volumen? | Flächendiagramm | [area](../../2-data-charts/05-area/en.md) |
| Wie voll sind die Betten gerade? | Messanzeige | [gauge](../../2-data-charts/07-gauge/en.md) |
| Wie ist der Fallmix? | Kreisdiagramm | [pie](../../2-data-charts/01-pie/en.md) |
| Treibt das Alter die Verweildauer? | Streudiagramm | [scatter](../../2-data-charts/08-scatter/en.md) |
| Was durchläuft ein Patient? | Ablaufdiagramm | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Was spricht mit was? | Architekturdiagramm | [archmap](../../5-architecture/01-archmap/en.md) |
