---
x-title: Relatórios analíticos — os valores com que um relatório se constrói
x-desc: 'Montra do x-cmd/draw: relatórios analíticos. URL reais para a latência face à carga, o mostrador da taxa de sucesso do CI, um quadro de radar, o volume face à taxa, a receita face à margem e a dispersão da duração dos testes.'
x-sidebar: relatório analítico
x-keywords: 'diagrama de relatório analítico, painel, montra draw, svg, métricas'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'montra draw de relatório analítico'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Relatórios analíticos — os valores com que um relatório se constrói

O punhado de formas a que um relatório trimestral, um painel de saúde ou uma revisão de desenho continua a recorrer.

### Latência face à carga — onde a curva verga

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latência face à carga](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Cada ponto é uma medição; a forma da nuvem diz se a latência se degrada com mansidão ou cai de um precipício.

### Um número, neste momento — a taxa de sucesso do CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Taxa de sucesso do CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Um mostrador é a forma certa para um único número que se quer ler de relance.

### Um quadro de notas — cinco eixos, uma imagem

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Qualidade da compilação](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Radar para um perfil: `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — uma imagem em vez de uma tabela.

### Volume e taxa — duas medidas, um diagrama

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Transferências e crescimento](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Barras para a contagem absoluta, a linha para a taxa — o diagrama `combo` guarda ambos no mesmo quadro.

### Receita e margem — o par clássico

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Receita e margem](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

A mesma forma `combo`, vestida para impressão: a receita em colunas, a margem como linha.

### Duração dos testes — a dispersão, não apenas a média

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Duração dos testes](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Duas barras por conjunto (`p50` e `p95`) para a cauda ficar visível ao lado do caso típico.

## Que diagrama para quê

| pergunta | diagrama | referência |
| --- | --- | --- |
| Degrada-se sob carga? | dispersão | [scatter](../../2-data-charts/08-scatter/en.md) |
| Qual é o único número neste momento? | mostrador | [gauge](../../2-data-charts/07-gauge/en.md) |
| Como pontuamos em cinco eixos? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Uma contagem e uma taxa em conjunto | diagrama combinado | [combo](../../2-data-charts/09-combo/en.md) |
| Um valor e uma percentagem em conjunto | diagrama combinado | [combo](../../2-data-charts/09-combo/en.md) |
| Mediana e cauda | barras horizontais | [hbar](../../2-data-charts/03-hbar/en.md) |
