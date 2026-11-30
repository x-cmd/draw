---
x-title: "Finanzas — reparto, riesgo y el embudo de operaciones"
x-desc: "Muestra de x-cmd/draw: finanzas. Enlaces reales para el reparto de activos, el rendimiento frente a la referencia, el rendimiento frente al riesgo, ingresos y margen, las cuatro vías de una línea de actividad y el embudo de operaciones."
x-sidebar: "finanzas"
x-keywords: "gráfico financiero, informe de cartera, gráfico de riesgo, draw, muestra, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "muestra draw de finanzas"
      inLanguage: "es"
      about: "x-cmd/draw showcase 09-finance"
---

# Finanzas — reparto, riesgo y el embudo de operaciones

Los gráficos de los que se compone una revisión trimestral de inversiones, y el diagrama que decide qué ocurre con una línea de actividad.

### Reparto de activos — el corte

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Reparto de activos](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Un anillo, cinco casillas; el estilo en grises se imprime.

### Rendimiento acumulado frente a la referencia

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Rendimiento acumulado frente a la referencia](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Dos líneas que casi se solapan — la cartera añade un poco.

### Rendimiento frente al riesgo — dónde está el borde eficiente

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Rendimiento frente al riesgo](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Cada punto es una cartera; los de arriba a la izquierda son los eficientes.

### Ingresos y margen — la pareja que pide el consejo

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Ingresos y margen](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Columnas para los ingresos, una línea para el margen.

### Las cuatro vías de una línea de actividad

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Cuatro vías](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

La brújula: invertir, mantener, reducir o salir, desde el centro.

### El embudo de operaciones — por dónde se escapa

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Embudo de operaciones](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Dónde se estrecha el conducto, y cuánto.


## Qué gráfico para qué

| pregunta | gráfico | referencia |
|---|---|---|
| ¿Cómo se reparte la cartera? | círculo | [pie](../../2-data-charts/01-pie/en.md) |
| ¿Se supera la referencia? | líneas | [line](../../2-data-charts/04-line/en.md) |
| ¿Qué se obtiene por el riesgo? | dispersión | [scatter](../../2-data-charts/08-scatter/en.md) |
| Ingresos y margen juntos | combinado | [combo](../../2-data-charts/09-combo/en.md) |
| ¿Qué se hace con esta línea? | brújula | [compass](../../4-strategy/02-compass/en.md) |
| ¿Por dónde se escapa el conducto? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
