---
x-title: 'Marketing — entonnoirs, canaux et les chiffres derrière'
x-desc: 'Vitrine x-cmd/draw : marketing. URL réelles pour l''entonnoir d''inscription, les parts de navigateurs, l''attribution des canaux, la dépense face au ROI, la tendance du CAC et les segments de clients.'
x-sidebar: marketing
x-keywords: graphique marketing, graphique en entonnoir, rapport de campagne, vitrine draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Vitrine draw : marketing'
      inLanguage: 'fr'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — entonnoirs, canaux et les chiffres derrière

Les graphiques dont se compose une revue de croissance ou de campagne.

### L'entonnoir d'inscription — où fuit le budget

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Entonnoir d'inscription](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Le trafic entre par trois canaux et sort vers les inscriptions et les achats. La largeur de chaque bande est le nombre de personnes.

### Parts des navigateurs — le chiffre de une

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Parts de marché des navigateurs](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Le style `evil` : secteurs arrondis, valeurs dans l'anneau.

### Attribution des canaux — cette année contre la précédente

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Inscriptions par canal](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Deux barres par canal, cette année et la précédente. Le style `rank` est fait exactement pour cela.

### Dépense et ROI — le couple que demande la direction financière

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Dépense et ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Des colonnes pour la dépense, une ligne pour le retour.

### Coût d'acquisition — est-il en baisse ?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Tendance du CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Une seule ligne descendante est la diapositive la plus convaincante d'une revue de croissance.

### Segments — valeur contre coût de service

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segments de clients](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Le cadre `cross` : deux axes, un point par segment, aucune case à remplir.

## Quel graphique pour quoi

| question | graphique | référence |
|---|---|---|
| D'où viennent les inscriptions et où vont-elles ? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Quelle est notre part de marché ? | camembert | [pie](../../2-data-charts/01-pie/en.md) |
| Quel canal progresse ? | barres | [hbar](../../2-data-charts/03-hbar/en.md) |
| Quel est le retour de la dépense ? | combiné | [combo](../../2-data-charts/09-combo/en.md) |
| L'acquisition devient-elle moins chère ? | ligne | [line](../../2-data-charts/04-line/en.md) |
| Quel segment mérite le budget ? | quadrant | [quadrant](../../4-strategy/01-quadrant/en.md) |
