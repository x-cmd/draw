---
x-title: 'Marketing — funis, canais e os números por trás'
x-desc: 'Vitrine do x-cmd/draw: marketing. URLs reais do funil de cadastro, da fatia dos navegadores, da atribuição de canais, do gasto contra o ROI, da tendência do CAC e dos segmentos de clientes.'
x-sidebar: marketing
x-keywords: gráfico de marketing, gráfico de funil, relatório de campanha, vitrine draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Vitrine draw: marketing'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — funis, canais e os números por trás

Os gráficos de que se monta uma revisão de crescimento ou de campanha.

### O funil de cadastro — por onde o orçamento vaza

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Funil de cadastro](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

O tráfego entra por três canais e sai para cadastros e compras. A largura de cada faixa é o número de pessoas.

### Fatia dos navegadores — o número de capa

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Fatia de mercado dos navegadores](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

O estilo `evil`: setores arredondados, valores dentro do anel.

### Atribuição de canais — este ano contra o anterior

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Cadastros por canal](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Duas barras por canal, este ano e o anterior. O estilo `rank` foi feito exatamente para isso.

### Gasto e ROI — o par que o diretor financeiro pede

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Gasto e ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Colunas para o gasto, uma linha para o retorno dele.

### Custo de aquisição — está caindo?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Tendência do CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Uma única linha em queda é o slide mais persuasivo de uma revisão de crescimento.

### Segmentos — valor contra custo de atendimento

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segmentos de clientes](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

O quadro `cross`: dois eixos, um ponto por segmento, sem caixas para preencher.

## Qual gráfico para quê

| pergunta | gráfico | referência |
|---|---|---|
| De onde vêm os cadastros e para onde vão? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Qual é a nossa fatia do mercado? | pizza | [pie](../../2-data-charts/01-pie/en.md) |
| Qual canal está crescendo? | barras | [hbar](../../2-data-charts/03-hbar/en.md) |
| Qual é o retorno do gasto? | combinado | [combo](../../2-data-charts/09-combo/en.md) |
| A aquisição está ficando mais barata? | linha | [line](../../2-data-charts/04-line/en.md) |
| Qual segmento merece o orçamento? | quadrante | [quadrant](../../4-strategy/01-quadrant/en.md) |
