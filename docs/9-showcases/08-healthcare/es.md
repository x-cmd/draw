---
x-title: Sanidad — esperas, ocupación y recorridos
x-desc: 'Caso de x-cmd/draw: sanidad. URL reales del tiempo de espera por servicio, las visitas ambulatorias, la ocupación de camas, la mezcla de casos, la estancia frente a la edad, el recorrido del paciente y los sistemas clínicos.'
x-sidebar: sanidad
x-keywords: gráfico sanitario, panel hospitalario, datos de pacientes, caso draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'caso draw de sanidad'
      inLanguage: 'es'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Sanidad — esperas, ocupación y recorridos

Los paneles de la pared de un hospital, y los dos diagramas sobre los que una reunión de planta discute de verdad.

### Tiempo de espera por servicio — el ranking

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Tiempo de espera por servicio](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

La unidad queda en la esquina; la espera más larga está donde va primero el ojo.

### Visitas ambulatorias a lo largo del año — la tendencia

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Visitas ambulatorias](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Doce meses de volumen, rellenos bajo la línea.

### Ocupación de camas — un número, ahora mismo

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Ocupación de camas](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

El estilo reliability: un anillo segmentado con escala, así 78% se lee como 78%.

### Mezcla de casos — el gráfico circular

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Mezcla de casos](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

La rosquilla en escala de grises se imprime limpia en un informe.

### Estancia frente a la edad — la dispersión

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Estancia frente a la edad](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Un punto por paciente; la pendiente es el relato.

### El recorrido del paciente — un árbol de decisión

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Recorrido del paciente](https://x-cmd.com/draw/mermaid?graph TD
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

Fuente Mermaid dentro, diagrama fuera.

### Los sistemas clínicos — quién habla con quién

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Sistemas clínicos](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

El diagrama de arquitectura: un límite alrededor del núcleo clínico.


## Qué gráfico para qué

| pregunta | gráfico | referencia |
|---|---|---|
| ¿Qué servicio está por encima de su capacidad? | barras horizontales | [hbar](../../2-data-charts/03-hbar/en.md) |
| ¿Cómo evoluciona el volumen? | área | [area](../../2-data-charts/05-area/en.md) |
| ¿Cómo de llenas están las camas ahora? | medidor | [gauge](../../2-data-charts/07-gauge/en.md) |
| ¿Cuál es la mezcla de casos? | gráfico circular | [pie](../../2-data-charts/01-pie/en.md) |
| ¿La edad empuja la estancia? | dispersión | [scatter](../../2-data-charts/08-scatter/en.md) |
| ¿Por qué pasa un paciente? | diagrama de flujo | [mermaid](../../5-architecture/03-mermaid/en.md) |
| ¿Qué habla con qué? | diagrama de arquitectura | [archmap](../../5-architecture/01-archmap/en.md) |
