---
x-title: 'Marketing — funis, canais e os números por detrás'
x-desc: 'Montra do x-cmd/draw: marketing. URL reais do funil de inscrição, da quota dos navegadores, da atribuição de canais, da despesa face ao ROI, da tendência do CAC e dos segmentos de clientes.'
x-sidebar: marketing
x-keywords: gráfico de marketing, gráfico de funil, relatório de campanha, montra draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Montra draw: marketing'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — funis, canais e os números por detrás

Os gráficos com que se compõe uma revisão de crescimento ou de campanha.

### O funil de inscrição — por onde o orçamento se escapa

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Funil de inscrição](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Entram três canais e saem inscrições e compras. A largura de cada banda é a quantidade de pessoas.

### Quota dos navegadores — o número de manchete

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Quota de mercado dos navegadores](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

No estilo `evil` os sectores são arredondados e os valores ficam dentro do anel.

### Atribuição dos canais — este ano face ao anterior

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Inscrições por canal](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Dois traços por canal, o ano corrente e o anterior. O estilo `rank` serve precisamente este confronto.

### Despesa e ROI — o par que a direcção financeira pede

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Despesa e ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

As colunas são a despesa; a linha é o retorno que ela dá.

### Custo de aquisição — está a descer?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Tendência do CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Uma só linha a descer é o diapositivo mais convincente de uma revisão de crescimento.

### Segmentos — valor contra custo de serviço

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segmentos de clientes](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

A moldura `cross`: dois eixos, um ponto por segmento, sem casas para preencher.

## Que gráfico para quê

| pergunta | gráfico | referência |
|---|---|---|
| De onde vêm as inscrições e para onde seguem? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Qual é a nossa quota de mercado? | circular | [pie](../../2-data-charts/01-pie/en.md) |
| Qual canal está a crescer? | barras | [hbar](../../2-data-charts/03-hbar/en.md) |
| Qual é o retorno da despesa? | combinado | [combo](../../2-data-charts/09-combo/en.md) |
| A aquisição está a ficar mais barata? | linha | [line](../../2-data-charts/04-line/en.md) |
| Que segmento merece o orçamento? | quadrante | [quadrant](../../4-strategy/01-quadrant/en.md) |
