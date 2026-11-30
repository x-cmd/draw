---
x-title: 'Marketing — imbuti, canali e i numeri dietro'
x-desc: 'Vetrina di x-cmd/draw: marketing. URL reali per l''imbuto di iscrizione, la quota dei browser, l''attribuzione dei canali, la spesa contro il ROI, il trend del CAC e i segmenti di clienti.'
x-sidebar: marketing
x-keywords: grafico di marketing, grafico a imbuto, rapporto di campagna, vetrina draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Vetrina draw: marketing'
      inLanguage: 'it'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — imbuti, canali e i numeri dietro

I grafici con cui si monta una revisione di crescita o di campagna.

### L'imbuto di iscrizione — dove fugge il budget

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Imbuto di iscrizione](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Traffico in ingresso da tre canali, in uscita verso iscrizioni e acquisti. La larghezza di ogni fascia è il numero di persone.

### Quota dei browser — il numero da copertina

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Quota di mercato dei browser](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Lo stile `evil`: settori arrotondati, valori dentro l'anello.

### Attribuzione dei canali — quest'anno contro lo scorso

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Iscrizioni per canale](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Due barre per canale, quest'anno e lo scorso. Lo stile `rank` è fatto proprio per questo.

### Spesa e ROI — la coppia che chiede il direttore finanziario

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Spesa e ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Colonne per la spesa, una linea per il ritorno.

### Costo di acquisizione — sta scendendo?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Trend del CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Una sola linea discendente è la diapositiva più persuasiva di una revisione di crescita.

### Segmenti — valore contro costo di servizio

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segmenti di clienti](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

La cornice `cross`: due assi, un punto per segmento, nessuna casella da riempire.

## Quale grafico per cosa

| domanda | grafico | riferimento |
|---|---|---|
| Da dove arrivano le iscrizioni e dove vanno? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Qual è la nostra quota di mercato? | torta | [pie](../../2-data-charts/01-pie/en.md) |
| Quale canale sta crescendo? | barre | [hbar](../../2-data-charts/03-hbar/en.md) |
| Qual è il ritorno della spesa? | combinato | [combo](../../2-data-charts/09-combo/en.md) |
| L'acquisizione sta diventando più economica? | linea | [line](../../2-data-charts/04-line/en.md) |
| Quale segmento merita il budget? | quadrante | [quadrant](../../4-strategy/01-quadrant/en.md) |
