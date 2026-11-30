---
x-title: Relatórios de análise — os números de que um relatório é feito
x-desc: 'Vitrine do x-cmd/draw: relatórios de análise. URLs reais para latência contra carga, o medidor da taxa de sucesso do CI, um placar de radar, volume contra taxa, receita contra margem e a dispersão da duração dos testes.'
x-sidebar: relatório de análise
x-keywords: 'gráfico de relatório de análise, painel, vitrine draw, svg, métricas'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'vitrine draw de relatório de análise'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Relatórios de análise — os números de que um relatório é feito

O punhado de formas a que um relatório trimestral, um painel de saúde ou uma revisão de design continua recorrendo.

### Latência contra a carga — onde a curva dobra

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latência contra a carga](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Cada ponto é uma medição; a forma da nuvem diz se a latência degrada com calma ou despenca de um penhasco.

### Um número, agora — a taxa de sucesso do CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Taxa de sucesso do CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Um medidor é a forma certa para um único número que você quer ler de relance.

### Um placar — cinco eixos, uma figura

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Qualidade do build](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar para um perfil: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — uma figura no lugar de uma tabela.

### Volume e taxa — duas medidas, um gráfico

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Downloads e crescimento](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Barras para a contagem absoluta, a linha para a taxa — o gráfico `combo` guarda os dois no mesmo quadro.

### Receita e margem — o par clássico

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Receita e margem](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

A mesma forma `combo`, vestida para impressão: receita em colunas, margem como linha.

### Duração dos testes — a dispersão, não só a média

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Duração dos testes](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Duas barras por suíte (`p50` e `p95`) para a cauda ficar visível ao lado do caso típico.

## Qual gráfico para quê

| pergunta | gráfico | referência |
| --- | --- | --- |
| Degrada sob carga? | dispersão | [scatter](../../2-data-charts/08-scatter/en.md) |
| Qual é o único número agora? | medidor | [gauge](../../2-data-charts/07-gauge/en.md) |
| Como pontuamos em cinco eixos? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Uma contagem e uma taxa juntas | gráfico combinado | [combo](../../2-data-charts/09-combo/en.md) |
| Um valor e uma porcentagem juntos | gráfico combinado | [combo](../../2-data-charts/09-combo/en.md) |
| Mediana e cauda | barras horizontais | [hbar](../../2-data-charts/03-hbar/en.md) |
