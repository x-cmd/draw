---
x-title: Zdravotnictví — čekací doby, obsazenost a cesty pacienta
x-desc: 'Ukázka x-cmd/draw: zdravotnictví. Skutečné URL pro čekací dobu podle oddělení, ambulantní návštěvy, obsazenost lůžek, skladbu případů, délku pobytu proti věku, cestu pacienta a klinické systémy.'
x-sidebar: zdravotnictví
x-keywords: graf zdravotnictví, nemocniční panel, data pacientů, ukázka draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ukázka draw zdravotnictví'
      inLanguage: 'cs'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Zdravotnictví — čekací doby, obsazenost a cesty pacienta

Panely na stěně nemocnice a dva diagramy, o kterých se na poradě oddělení opravdu hádá.

### Čekací doba podle oddělení — pořadí

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Čekací doba podle oddělení](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Jednotka sedí v rohu; nejdelší čekání je tam, kam oko jde nejdřív.

### Ambulantní návštěvy za rok — trend

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Ambulantní návštěvy](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Dvanáct měsíců objemu, vyplněných pod čárou.

### Obsazenost lůžek — jedno číslo, teď

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Obsazenost lůžek](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Styl reliability: dělený prstenec se stupnicí, takže 78% se čte jako 78%.

### Skladba případů — výsečový graf

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Skladba případů](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Šedý prstenec se v přehledu tiskne čistě.

### Délka pobytu proti věku — bodový graf

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Délka pobytu proti věku](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Jeden bod na pacienta; sklon je ten příběh.

### Cesta pacienta — rozhodovací strom

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Cesta pacienta](https://x-cmd.com/draw/mermaid?graph TD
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

Zdroj Mermaid dovnitř, diagram ven.

### Klinické systémy — kdo s kým mluví

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Klinické systémy](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Diagram architektury: hranice kolem klinického jádra.


## Který graf na co

| otázka | graf | odkaz |
|---|---|---|
| Které oddělení je nad kapacitou? | vodorovný pruh | [hbar](../../2-data-charts/03-hbar/en.md) |
| Jak se vyvíjí objem? | plošný graf | [area](../../2-data-charts/05-area/en.md) |
| Jak plná jsou lůžka právě teď? | měřidlo | [gauge](../../2-data-charts/07-gauge/en.md) |
| Jaká je skladba případů? | výsečový graf | [pie](../../2-data-charts/01-pie/en.md) |
| Řídí věk délku pobytu? | bodový graf | [scatter](../../2-data-charts/08-scatter/en.md) |
| Čím pacient prochází? | vývojový diagram | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Kdo s kým mluví? | diagram architektury | [archmap](../../5-architecture/01-archmap/en.md) |
