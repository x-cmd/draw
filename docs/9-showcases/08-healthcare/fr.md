---
x-title: Santé — attentes, occupation et parcours
x-desc: 'Vitrine x-cmd/draw : santé. Des URL réelles pour le délai d''attente par service, les consultations externes, l''occupation des lits, la composition des cas, la durée de séjour face à l''âge, le parcours du patient et les systèmes cliniques.'
x-sidebar: santé
x-keywords: graphique de santé, tableau hospitalier, données patients, vitrine draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'vitrine draw santé'
      inLanguage: 'fr'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Santé — attentes, occupation et parcours

Les panneaux sur le mur d'un hôpital, et les deux diagrammes dont une réunion de service discute vraiment.

### Délai d'attente par service — le classement

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Délai d'attente par service](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

L'unité reste dans le coin ; l'attente la plus longue est là où l'œil va d'abord.

### Consultations externes sur l'année — la tendance

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Consultations externes](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Douze mois de volume, remplis sous la courbe.

### Occupation des lits — un nombre, tout de suite

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Occupation des lits](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Le style reliability : un anneau segmenté avec une échelle, pour que 78% se lise comme 78%.

### Composition des cas — le camembert

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Composition des cas](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

L'anneau en niveaux de gris s'imprime nettement dans une note.

### Durée de séjour face à l'âge — le nuage

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Durée de séjour face à l'âge](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Un point par patient ; la pente est l'histoire.

### Le parcours du patient — un arbre de décision

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Parcours du patient](https://x-cmd.com/draw/mermaid?graph TD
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

Source Mermaid en entrée, diagramme en sortie.

### Les systèmes cliniques — qui parle à qui

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Systèmes cliniques](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Le diagramme d'architecture : une frontière autour du noyau clinique.


## Quel graphique pour quoi

| question | graphique | renvoi |
|---|---|---|
| Quel service est au-dessus de sa capacité ? | barres horizontales | [hbar](../../2-data-charts/03-hbar/en.md) |
| Comment le volume évolue-t-il ? | aire | [area](../../2-data-charts/05-area/en.md) |
| Les lits sont-ils pleins en ce moment ? | jauge | [gauge](../../2-data-charts/07-gauge/en.md) |
| Quelle est la composition des cas ? | camembert | [pie](../../2-data-charts/01-pie/en.md) |
| L'âge allonge-t-il le séjour ? | nuage de points | [scatter](../../2-data-charts/08-scatter/en.md) |
| Par quoi passe un patient ? | diagramme de flux | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Qu'est-ce qui parle à quoi ? | diagramme d'architecture | [archmap](../../5-architecture/01-archmap/en.md) |
