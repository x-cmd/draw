---
x-title: 'Macroeconomia — indicatori, flussi e mappe'
x-desc: 'Vetrina di x-cmd/draw: macroeconomia. URL reali per il PIL pro capite, l''inflazione, la disoccupazione, il tasso ufficiale, i flussi commerciali, il paniere CPI e una mappa coropletica del PIL regionale.'
x-sidebar: macroeconomia
x-keywords: grafico di macroeconomia, grafico del PIL, grafico dell'inflazione, vetrina draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Vetrina draw: macroeconomia'
      inLanguage: 'it'
      about: 'x-cmd/draw showcase 03-macro-economics'
---

# Macroeconomia — indicatori, flussi e mappe

Le forme che reggono un brief economico: livelli, tassi, flussi e geografia.

### PIL pro capite — la classifica

```text
https://x-cmd.com/draw?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD
```

[![PIL pro capite](https://x-cmd.com/draw?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD)](https://x-cmd.com/draw/explore?type=hbar&title=GDP%20per%20capita%202024&labels=Ireland,Switzerland,Singapore,United%20States,Japan,China&values=106000,100000,90500,87300,33800,12600&unit=USD)

Una barra orizzontale, ordinata, con l'unità nell'angolo: conta la forma della disuguaglianza, non il terzo decimale.

### Inflazione — la linea di tendenza

```text
https://x-cmd.com/draw?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25
```

[![Tasso di inflazione](https://x-cmd.com/draw?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25)](https://x-cmd.com/draw/explore?type=line&title=Inflation%20rate&labels=2021,2022,2023,2024,2025,2026&values=4.7,8.0,4.1,2.9,2.4,2.2&unit=%25)

Una linea semplice per un tasso nel tempo. Aggiungete `unit=%25` e l'asse porta l'unità.

### Disoccupazione — l'area sotto la linea

```text
https://x-cmd.com/draw?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25
```

[![Tasso di disoccupazione](https://x-cmd.com/draw?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Unemployment%20rate&labels=2021,2022,2023,2024,2025,2026&values=5.4,3.6,3.6,4.1,4.3,4.2&unit=%25)

Gli stessi numeri di una linea, ma riempiti — la fascia ombreggiata si legge come «quanto è grave», non solo «quanto».

### Il tasso ufficiale — dove si è mosso il comitato

```text
https://x-cmd.com/draw?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25
```

[![Tasso ufficiale](https://x-cmd.com/draw?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25)](https://x-cmd.com/draw/explore?type=line&title=Policy%20rate&labels=2021,2022,2023,2024,2025,2026&values=0.25,4.50,5.50,5.00,4.25,3.75&unit=%25)

I tratti quasi piatti si leggono bene su una linea; l'etichetta a ogni estremità fa il resto.

### Flussi commerciali — dove vanno i beni

```text
https://x-cmd.com/draw?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95
```

[![Flussi commerciali](https://x-cmd.com/draw?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95)](https://x-cmd.com/draw/explore?type=sankey&title=Trade%20flows&labels=China,ASEAN,EU,US&links=China>ASEAN:180;China>EU:210;China>US:140;ASEAN>US:60;EU>US:95)

Un diagramma di Sankey è il modo onesto di disegnare il commercio: le larghezze sono i volumi.

### Il paniere CPI — quali prezzi sono saliti

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25
```

[![Paniere CPI](https://x-cmd.com/draw?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=CPI%20basket&labels=Housing,Food,Energy,Transport,Core&values=32,19,15,12,22&unit=%25)

L'anello in scala di grigi si stampa nitido in un brief in bianco e nero.

### PIL regionale — la mappa

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520
```

[![Stati USA · PIL pro capite](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)

Una mappa coropletica sul GeoJSON distribuito con il servizio — niente servizio di mappe, niente chiave API.

## Quale grafico per cosa

| domanda | grafico | riferimento |
|---|---|---|
| Quali economie sono le più ricche? | barre | [hbar](../../2-data-charts/03-hbar/en.md) |
| L'inflazione sta scendendo? | linea | [line](../../2-data-charts/04-line/en.md) |
| Quanto è grave il mercato del lavoro? | superficie | [area](../../2-data-charts/05-area/en.md) |
| Che cosa ha fatto la banca centrale? | linea | [line](../../2-data-charts/04-line/en.md) |
| Dove va il commercio? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Che cosa c'è nel paniere dei prezzi? | torta | [pie](../../2-data-charts/01-pie/en.md) |
| Come cambia secondo la regione? | mappa | [maps](../../8-maps/01-maps/en.md) |
