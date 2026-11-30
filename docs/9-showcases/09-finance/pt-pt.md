---
x-title: "Finanças — afetação, risco e o funil de negócios"
x-desc: "Montra do x-cmd/draw: finanças. Ligações reais para a afetação de ativos, a rendibilidade face à referência, a rendibilidade face ao risco, receitas e margem, as quatro vias de um ramo de atividade e o funil de negócios."
x-sidebar: "finanças"
x-keywords: "gráfico financeiro, relatório de carteira, gráfico de risco, draw, montra, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "montra draw de finanças"
      inLanguage: "pt-PT"
      about: "x-cmd/draw showcase 09-finance"
---

# Finanças — afetação, risco e o funil de negócios

Os gráficos de que se compõe uma revisão trimestral de investimentos, e o diagrama que decide o que sucede a um ramo de atividade.

### Afetação de ativos — o corte

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25
```

[![Afetação de ativos](https://x-cmd.com/draw?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Asset%20allocation&labels=Equities,Bonds,Cash,Real%20estate,Commodities&values=42,28,12,10,8&unit=%25)

Um anel, cinco compartimentos; o estilo em tons de cinzento imprime-se.

### Rendibilidade acumulada face à referência

```text
https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index
```

[![Rendibilidade acumulada face à referência](https://x-cmd.com/draw?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)](https://x-cmd.com/draw/explore?type=line&title=Cumulative%20return%20vs%20benchmark&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=portfolio:100,102,105,106,109,108,110,113,112,115,117,120&series=benchmark:100,101,104,105,107,106,107,109,109,111,112,114&unit=index)

Duas linhas que quase se sobrepõem — a carteira acrescenta um pouco.

### Rendibilidade face ao risco — onde fica a fronteira de eficiência

```text
https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk
```

[![Rendibilidade face ao risco](https://x-cmd.com/draw?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)](https://x-cmd.com/draw/explore?type=scatter&title=Return%20vs%20volatility&x=6,8,11,14,17,21,25,29&y=3,5,9,12,18,24,31,38&title=Return%20against%20risk)

Cada ponto é uma carteira; os do canto superior esquerdo são os eficientes.

### Receitas e margem — o par que o conselho pede

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Receitas e margem](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

Colunas para as receitas, uma linha para a margem.

### As quatro vias de um ramo de atividade

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Quatro vias](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

A bússola: investir, manter, reduzir ou sair, a irradiar do meio.

### O funil de negócios — por onde se escapa

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22
```

[![Funil de negócios](https://x-cmd.com/draw?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Deal%20funnel&labels=Leads,Qualified,Pitch,DueDiligence,Closed&links=Leads>Qualified:180;Leads>Pitch:40;Qualified>Pitch:90;Pitch>DueDiligence:45;DueDiligence>Closed:22)

Onde o canal estreita, e em quanto.


## Qual gráfico para quê

| pergunta | gráfico | remissão |
|---|---|---|
| Como se reparte a carteira? | circular | [pie](../../2-data-charts/01-pie/en.md) |
| Ultrapassa-se a referência? | linhas | [line](../../2-data-charts/04-line/en.md) |
| O que se obtém pelo risco? | dispersão | [scatter](../../2-data-charts/08-scatter/en.md) |
| Receitas e margem em conjunto | combinado | [combo](../../2-data-charts/09-combo/en.md) |
| O que se faz com este ramo? | bússola | [compass](../../4-strategy/02-compass/en.md) |
| Por onde se escapa o canal? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
