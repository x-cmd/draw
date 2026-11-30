---
x-title: Informes de análisis — los números de los que está hecho un informe
x-desc: 'Escaparate de x-cmd/draw: informes de análisis. URL reales para la latencia frente a la carga, el medidor de la tasa de éxito de CI, un marcador de radar, el volumen frente a la tasa, los ingresos frente al margen y la dispersión de la duración de las pruebas.'
x-sidebar: informe de análisis
x-keywords: 'gráfico de informe de análisis, panel, escaparate draw, svg, métricas'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'escaparate draw de informe de análisis'
      inLanguage: 'es'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Informes de análisis — los números de los que está hecho un informe

El puñado de formas al que un informe trimestral, un panel de salud o una revisión de diseño vuelve una y otra vez.

### Latencia frente a la carga — dónde se dobla la curva

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latencia frente a la carga](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Cada punto es una medición; la forma de la nube te dice si la latencia se degrada con suavidad o se cae por un precipicio.

### Un número, ahora mismo — la tasa de éxito de CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Tasa de éxito de CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Un medidor es la forma correcta para una sola cifra que quieres leer de un vistazo.

### Un marcador — cinco ejes, una imagen

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Calidad de la compilación](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar para un perfil: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — una imagen en lugar de una tabla.

### Volumen y tasa — dos medidas, un gráfico

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Descargas y crecimiento](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Barras para el recuento absoluto, la línea para la tasa — el gráfico `combo` guarda ambas en un solo marco.

### Ingresos y margen — la pareja clásica

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Ingresos y margen](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

La misma forma `combo`, vestida para imprimir: ingresos en columnas, margen como línea.

### Duración de las pruebas — la dispersión, no solo la media

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Duración de las pruebas](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Dos barras por suite (`p50` y `p95`) para que la cola se vea junto al caso típico.

## Qué gráfico para qué

| pregunta | gráfico | referencia |
| --- | --- | --- |
| ¿Se degrada bajo carga? | dispersión | [scatter](../../2-data-charts/08-scatter/en.md) |
| ¿Cuál es el único número ahora mismo? | medidor | [gauge](../../2-data-charts/07-gauge/en.md) |
| ¿Cómo puntuamos en cinco ejes? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Un recuento y una tasa juntos | gráfico combinado | [combo](../../2-data-charts/09-combo/en.md) |
| Un valor y un porcentaje juntos | gráfico combinado | [combo](../../2-data-charts/09-combo/en.md) |
| Mediana y cola | barras horizontales | [hbar](../../2-data-charts/03-hbar/en.md) |
