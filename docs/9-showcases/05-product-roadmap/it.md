---
x-title: 'Prodotto e roadmap — cosa costruite, quando, e cosa prima'
x-desc: 'Vetrina di x-cmd/draw: prodotto e roadmap. URL reali per la mappa di prodotto, la lista di lancio, un piano di sprint su Gantt, una roadmap per trimestre e un quadrante di priorità.'
x-sidebar: roadmap di prodotto
x-keywords: grafico di roadmap, diagramma di Gantt, mappa di prodotto, vetrina draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Vetrina draw: roadmap di prodotto'
      inLanguage: 'it'
      about: 'x-cmd/draw showcase 05-product-roadmap'
---

# Prodotto e roadmap — cosa costruite, quando, e cosa prima

I tre artefatti che un team di prodotto continua a ridisegnare: la mappa, il calendario e l'ordine di priorità.

### La mappa di prodotto — che cosa esiste e dove

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![Mappa di prodotto](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

Funzioni, mercati e prezzi come un solo albero — lo stile `bubble` si adatta alle molte etichette corte.

### La lista di lancio — chi possiede che cosa

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![Lista di lancio](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

Lo stesso motore, lo stile `tree`: attività raggruppate per team.

### Il piano dello sprint — il calendario

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Piano dello sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

Sezioni, attività, dipendenze e una pietra miliare — tutto in sei righe di testo.

### La roadmap per trimestre — consegnato contro pianificato

```text
https://x-cmd.com/draw?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter
```

[![Roadmap per trimestre](https://x-cmd.com/draw?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter)](https://x-cmd.com/draw/explore?type=bar&labels=Q1,Q2,Q3,Q4&series=shipped:12,18,9,15&series=planned:20,22,14,10&stack=1&title=Roadmap%20by%20quarter)

Una barra impilata: ciò che è già uscito contro ciò che è ancora nel piano.

### Priorità — valore contro costo

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Priorità delle iniziative](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

Ogni iniziativa è un punto: valore strategico in alto, costo di investimento di traverso.

## Quale grafico per cosa

| domanda | grafico | riferimento |
|---|---|---|
| Che cosa esiste, e come sta insieme? | mappa mentale | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Chi possiede quale attività? | mappa mentale | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Quando esce ogni pezzo? | diagramma di Gantt | [gantt](../../6-schedule/01-gantt/en.md) |
| Consegnato contro pianificato? | barre | [bar](../../2-data-charts/02-bar/en.md) |
| Che cosa facciamo prima? | quadrante | [quadrant](../../4-strategy/01-quadrant/en.md) |
