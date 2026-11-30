---
x-title: 'Macroeconomia — indicadores, fluxos e mapas'
x-desc: 'Vitrine do x-cmd/draw: macroeconomia. URLs reais para o PIB per capita, a inflação, o desemprego, a taxa de política, os fluxos de comércio, a cesta do CPI e um mapa coroplético do PIB regional.'
x-sidebar: macroeconomia
x-keywords: gráfico de macroeconomia, gráfico de PIB, gráfico de inflação, vitrine draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Vitrine draw: macroeconomia'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw showcase 03-macro-economics'
---

# Macroeconomia — indicadores, fluxos e mapas

As formas que carregam um briefing econômico: níveis, taxas, fluxos e geografia.

### PIB per capita — o ranking

```text
https://x-cmd.com/draw?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD
```

[![PIB per capita](https://x-cmd.com/draw?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD)](https://x-cmd.com/draw/explore?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD)

Uma barra horizontal, ordenada, com a unidade no canto: o que importa é a forma da desigualdade, não a terceira casa decimal.

### Inflação — a linha de tendência

```text
https://x-cmd.com/draw?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25
```

[![Taxa de inflação](https://x-cmd.com/draw?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25)](https://x-cmd.com/draw/explore?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25)

Uma linha simples para uma taxa ao longo do tempo. Adicione `unit=%25` e o eixo carrega a unidade.

### Desemprego — a área embaixo

```text
https://x-cmd.com/draw?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25
```

[![Taxa de desemprego](https://x-cmd.com/draw?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25)

Os mesmos números de uma linha, só que preenchidos — a faixa sombreada se lê como «o quanto está ruim», não só «quanto».

### A taxa de política — onde o comitê se mexeu

```text
https://x-cmd.com/draw?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25
```

[![Taxa de política](https://x-cmd.com/draw?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25)](https://x-cmd.com/draw/explore?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25)

Os trechos quase planos ficam claros numa linha; o rótulo em cada ponta faz o resto.

### Fluxos de comércio — para onde vão os bens

```text
https://x-cmd.com/draw?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95
```

[![Fluxos de comércio](https://x-cmd.com/draw?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95)](https://x-cmd.com/draw/explore?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95)

Um Sankey é o jeito honesto de desenhar o comércio: a largura é o volume.

### A cesta do CPI — o que encareceu

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25
```

[![Cesta do CPI](https://x-cmd.com/draw?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25)

O anel em tons de cinza imprime limpo num briefing em preto e branco.

### PIB regional — o mapa

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520
```

[![Estados dos EUA · PIB per capita](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)

Um mapa coroplético sobre o GeoJSON que vem com o serviço — sem serviço de mapas, sem chave de API.

## Qual gráfico para quê

| pergunta | gráfico | referência |
|---|---|---|
| Quais economias são as mais ricas? | barras | [hbar](../../2-data-charts/03-hbar/en.md) |
| A inflação está caindo? | linha | [line](../../2-data-charts/04-line/en.md) |
| O mercado de trabalho está quão ruim? | área | [area](../../2-data-charts/05-area/en.md) |
| O que o banco central fez? | linha | [line](../../2-data-charts/04-line/en.md) |
| Para onde vai o comércio? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| O que tem na cesta de preços? | pizza | [pie](../../2-data-charts/01-pie/en.md) |
| Como isso muda por região? | mapa | [maps](../../8-maps/01-maps/en.md) |
