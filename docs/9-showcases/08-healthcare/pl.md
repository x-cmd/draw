---
x-title: Ochrona zdrowia — czasy oczekiwania, obłożenie i ścieżki
x-desc: 'Przykład x-cmd/draw: ochrona zdrowia. Prawdziwe URL czasu oczekiwania według oddziału, wizyt ambulatoryjnych, obłożenia łóżek, struktury przypadków, długości pobytu wobec wieku, ścieżki pacjenta i systemów klinicznych.'
x-sidebar: ochrona zdrowia
x-keywords: wykres medyczny, panel szpitalny, dane pacjentów, przykład draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'przykład draw ochrona zdrowia'
      inLanguage: 'pl'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Ochrona zdrowia — czasy oczekiwania, obłożenie i ścieżki

Panele na ścianie szpitala i dwa diagramy, o które naprawdę kłóci się odprawa oddziału.

### Czas oczekiwania według oddziału — ranking

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Czas oczekiwania według oddziału](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Jednostka siedzi w rogu; najdłuższe oczekiwanie jest tam, gdzie oko idzie najpierw.

### Wizyty ambulatoryjne w ciągu roku — trend

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Wizyty ambulatoryjne](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Dwanaście miesięcy wolumenu, wypełnionych pod linią.

### Obłożenie łóżek — jedna liczba, teraz

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Obłożenie łóżek](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Styl reliability: podzielony pierścień ze skalą, więc 78% czyta się jako 78%.

### Struktura przypadków — wykres kołowy

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Struktura przypadków](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Szary pierścień drukuje się czysto w notatce.

### Długość pobytu wobec wieku — wykres punktowy

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Długość pobytu wobec wieku](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Jeden punkt na pacjenta; nachylenie jest historią.

### Ścieżka pacjenta — drzewo decyzyjne

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Ścieżka pacjenta](https://x-cmd.com/draw/mermaid?graph TD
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

Źródło Mermaid wchodzi, diagram wychodzi.

### Systemy kliniczne — kto z kim rozmawia

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Systemy kliniczne](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Diagram architektury: granica wokół rdzenia klinicznego.


## Jaki wykres do czego

| pytanie | wykres | odnośnik |
|---|---|---|
| Który oddział jest ponad pojemnością? | słupki poziome | [hbar](../../2-data-charts/03-hbar/en.md) |
| Jak zmienia się wolumen? | wykres warstwowy | [area](../../2-data-charts/05-area/en.md) |
| Jak pełne są łóżka w tej chwili? | wskaźnik | [gauge](../../2-data-charts/07-gauge/en.md) |
| Jaka jest struktura przypadków? | wykres kołowy | [pie](../../2-data-charts/01-pie/en.md) |
| Czy wiek wydłuża pobyt? | wykres punktowy | [scatter](../../2-data-charts/08-scatter/en.md) |
| Przez co przechodzi pacjent? | schemat blokowy | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Co rozmawia z czym? | diagram architektury | [archmap](../../5-architecture/01-archmap/en.md) |
