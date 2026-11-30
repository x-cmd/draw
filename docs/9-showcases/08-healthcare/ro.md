---
x-title: Sănătate — timpi de așteptare, ocupare și trasee
x-desc: 'Exemplu x-cmd/draw: sănătate. URL reale pentru timpul de așteptare pe secție, vizitele ambulatorii, ocuparea paturilor, structura cazurilor, durata spitalizării față de vârstă, traseul pacientului și sistemele clinice.'
x-sidebar: sănătate
x-keywords: grafic medical, panou de spital, date despre pacienți, exemplu draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'exemplu draw sănătate'
      inLanguage: 'ro'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Sănătate — timpi de așteptare, ocupare și trasee

Panourile de pe peretele unui spital și cele două diagrame despre care o ședință de secție chiar se ceartă.

### Timpul de așteptare pe secție — clasamentul

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Timpul de așteptare pe secție](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Unitatea stă în colț; așteptarea cea mai lungă este acolo unde ochiul merge întâi.

### Vizite ambulatorii de-a lungul anului — tendința

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Vizite ambulatorii](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Douăsprezece luni de volum, umplute sub linie.

### Ocuparea paturilor — un număr, chiar acum

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Ocuparea paturilor](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Stilul reliability: un inel segmentat cu o scală, astfel încât 78% se citește ca 78%.

### Structura cazurilor — plăcinta

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Structura cazurilor](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Inelul în tonuri de gri se tipărește curat într-o notă.

### Durata spitalizării față de vârstă — norul de puncte

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Durata spitalizării față de vârstă](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Un punct pe pacient; panta este povestea.

### Traseul pacientului — un arbore de decizie

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Traseul pacientului](https://x-cmd.com/draw/mermaid?graph TD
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

Sursa Mermaid intră, diagrama iese.

### Sistemele clinice — cine vorbește cu ce

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Sistemele clinice](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Diagrama de arhitectură: o graniță în jurul nucleului clinic.


## Ce diagramă pentru ce

| întrebare | diagramă | trimitere |
|---|---|---|
| Care secție este peste capacitate? | bare orizontale | [hbar](../../2-data-charts/03-hbar/en.md) |
| Cum evoluează volumul? | arie | [area](../../2-data-charts/05-area/en.md) |
| Cât de pline sunt paturile acum? | indicator | [gauge](../../2-data-charts/07-gauge/en.md) |
| Care este structura cazurilor? | plăcintă | [pie](../../2-data-charts/01-pie/en.md) |
| Vârsta lungește spitalizarea? | nor de puncte | [scatter](../../2-data-charts/08-scatter/en.md) |
| Prin ce trece un pacient? | diagramă de flux | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Ce vorbește cu ce? | diagramă de arhitectură | [archmap](../../5-architecture/01-archmap/en.md) |
