---
x-title: 'Marketing — embudos, canales y las cifras detrás'
x-desc: 'Escaparate de x-cmd/draw: marketing. URL reales del embudo de registro, la cuota de navegadores, la atribución de canales, el gasto frente al ROI, la tendencia del CAC y los segmentos de clientes.'
x-sidebar: marketing
x-keywords: gráfico de marketing, gráfico de embudo, informe de campaña, escaparate draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Escaparate draw: marketing'
      inLanguage: 'es'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — embudos, canales y las cifras detrás

Los gráficos con los que se arma una revisión de crecimiento o de campaña.

### El embudo de registro — por dónde se escapa el presupuesto

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Embudo de registro](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

El tráfico entra por tres canales y sale hacia registros y compras. El ancho de cada banda es el número de personas.

### Cuota de navegadores — la cifra de portada

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Cuota de mercado de navegadores](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

El estilo `evil`: sectores redondeados, valores dentro del anillo.

### Atribución de canales — este año frente al anterior

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Registros por canal](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Dos barras por canal, este año y el anterior. El estilo `rank` está hecho justo para esto.

### Gasto y ROI — el par que pide el director financiero

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Gasto y ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Columnas para el gasto, una línea para el retorno.

### Coste de adquisición — ¿está bajando?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Tendencia del CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Una sola línea descendente es la diapositiva más persuasiva de una revisión de crecimiento.

### Segmentos — valor frente al coste de servicio

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segmentos de clientes](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

El marco `cross`: dos ejes, un punto por segmento, sin casillas que rellenar.

## Qué gráfico para qué

| pregunta | gráfico | referencia |
|---|---|---|
| ¿De dónde vienen los registros y adónde van? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| ¿Cuál es nuestra cuota de mercado? | tarta | [pie](../../2-data-charts/01-pie/en.md) |
| ¿Qué canal crece? | barras | [hbar](../../2-data-charts/03-hbar/en.md) |
| ¿Cuál es el retorno del gasto? | combinado | [combo](../../2-data-charts/09-combo/en.md) |
| ¿Se abarata la adquisición? | línea | [line](../../2-data-charts/04-line/en.md) |
| ¿Qué segmento merece el presupuesto? | cuadrante | [quadrant](../../4-strategy/01-quadrant/en.md) |
