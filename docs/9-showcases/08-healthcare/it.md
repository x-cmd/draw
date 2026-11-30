---
x-title: Sanità — attese, occupazione e percorsi
x-desc: 'Caso di x-cmd/draw: sanità. URL reali per il tempo di attesa per reparto, le visite ambulatoriali, l''occupazione dei letti, il mix dei casi, la degenza rispetto all''età, il percorso del paziente e i sistemi clinici.'
x-sidebar: sanità
x-keywords: grafico sanitario, pannello ospedaliero, dati dei pazienti, caso draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'caso draw di sanità'
      inLanguage: 'it'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Sanità — attese, occupazione e percorsi

I pannelli sul muro di un ospedale, e i due diagrammi di cui una riunione di reparto discute davvero.

### Tempo di attesa per reparto — la classifica

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Tempo di attesa per reparto](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

L'unità sta nell'angolo; l'attesa più lunga è dove va prima l'occhio.

### Visite ambulatoriali nell'anno — il trend

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Visite ambulatoriali](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Dodici mesi di volume, riempiti sotto la linea.

### Occupazione dei letti — un numero, adesso

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Occupazione dei letti](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Lo stile reliability: un anello segmentato con una scala, così 78% si legge come 78%.

### Mix dei casi — la torta

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Mix dei casi](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

La ciambella in scala di grigi si stampa pulita in un appunto.

### Degenza rispetto all'età — la dispersione

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Degenza rispetto all'età](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Un punto per paziente; la pendenza è il racconto.

### Il percorso del paziente — un albero decisionale

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Percorso del paziente](https://x-cmd.com/draw/mermaid?graph TD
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

Sorgente Mermaid in ingresso, diagramma in uscita.

### I sistemi clinici — chi parla con chi

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Sistemi clinici](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Il diagramma di architettura: un confine intorno al nucleo clinico.


## Quale grafico per cosa

| domanda | grafico | riferimento |
|---|---|---|
| Quale reparto è oltre la capacità? | barre orizzontali | [hbar](../../2-data-charts/03-hbar/en.md) |
| Come sta andando il volume? | ad area | [area](../../2-data-charts/05-area/en.md) |
| Quanto sono pieni i letti adesso? | indicatore | [gauge](../../2-data-charts/07-gauge/en.md) |
| Qual è il mix dei casi? | a torta | [pie](../../2-data-charts/01-pie/en.md) |
| L'età allunga la degenza? | dispersione | [scatter](../../2-data-charts/08-scatter/en.md) |
| Che cosa attraversa un paziente? | diagramma di flusso | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Che cosa parla con che cosa? | diagramma di architettura | [archmap](../../5-architecture/01-archmap/en.md) |
