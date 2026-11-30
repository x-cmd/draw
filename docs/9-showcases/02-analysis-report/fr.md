---
x-title: 'Rapports d''analyse — les nombres dont un rapport est fait'
x-desc: 'Vitrine d''x-cmd/draw : rapports d''analyse. De vraies URL pour la latence face à la charge, la jauge du taux de succès de CI, un tableau de bord radar, le volume face au taux, le revenu face à la marge et la dispersion de la durée des tests.'
x-sidebar: 'rapport d''analyse'
x-keywords: 'graphique de rapport d''analyse, tableau de bord, vitrine draw, svg, métriques'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'vitrine draw du rapport d''analyse'
      inLanguage: 'fr'
      about: 'x-cmd/draw showcase 02-analysis-report'
---

# Rapports d'analyse — les nombres dont un rapport est fait

La poignée de formes qu'un rapport trimestriel, un tableau de santé ou une revue de conception va chercher encore et encore.

### Latence face à la charge — où la courbe plie

```text
https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load
```

[![Latence face à la charge](https://x-cmd.com/draw?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)](https://x-cmd.com/draw/explore?type=scatter&x=5,12,18,25,31,38,44,52,58,63,71,78,84,92&y=42,38,51,47,60,55,68,63,75,70,82,78,90,86&title=Latency%20vs%20load)

Chaque point est une mesure ; la forme du nuage dit si la latence se dégrade en douceur ou tombe d'une falaise.

### Un nombre, tout de suite — le taux de succès de CI

```text
https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100
```

[![Taux de succès de CI](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100)

Une jauge est la bonne forme pour un seul chiffre que vous voulez lire d'un coup d'œil.

### Un tableau de scores — cinq axes, une image

```text
https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9
```

[![Qualité du build](https://x-cmd.com/draw?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)](https://x-cmd.com/draw/explore?type=radar&title=Build%20quality&labels=Speed,Tests,Coverage,Docs,Release&values=7,8,6,7,9)

Le radar pour un profil : `Speed`, `Tests`, `Coverage`, `Docs`, `Release` — une image à la place d'un tableau.

### Volume et taux — deux mesures, un graphique

```text
https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26
```

[![Téléchargements et croissance](https://x-cmd.com/draw?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)](https://x-cmd.com/draw/explore?type=combo&title=Downloads%20%26%20growth&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=downloads:900,1200,1050,1600,1400,1800,2100,1950,2200,2500,2300,2700&line=growth:5,8,6,12,10,15,18,16,20,23,21,26)

Des barres pour le compte absolu, la ligne pour le taux — le graphique `combo` garde les deux dans un seul cadre.

### Revenu et marge — le couple classique

```text
https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12
```

[![Revenu et marge](https://x-cmd.com/draw?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)](https://x-cmd.com/draw/explore?type=combo&t=evil&title=Revenue%20%26%20margin&labels=Q1,Q2,Q3,Q4&series=revenue:1200,1800,1500,2400&line=margin:5,8,6,12)

La même forme `combo`, habillée pour l'impression : le revenu en colonnes, la marge en ligne.

### Durée des tests — la dispersion, pas seulement la moyenne

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration
```

[![Durée des tests](https://x-cmd.com/draw?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=unit,integration,e2e,docs&series=p50:12,34,88,6&series=p95:28,96,240,14&title=Test%20duration)

Deux barres par suite (`p50` et `p95`) pour que la queue soit visible à côté du cas typique.

## Quel graphique pour quoi

| question | graphique | référence |
| --- | --- | --- |
| Est-ce que cela se dégrade sous la charge ? | nuage de points | [scatter](../../2-data-charts/08-scatter/en.md) |
| Quel est le seul nombre, tout de suite ? | jauge | [gauge](../../2-data-charts/07-gauge/en.md) |
| Comment notons-nous sur cinq axes ? | radar | [radar](../../2-data-charts/06-radar/en.md) |
| Un compte et un taux ensemble | graphique combiné | [combo](../../2-data-charts/09-combo/en.md) |
| Une valeur et un pourcentage ensemble | graphique combiné | [combo](../../2-data-charts/09-combo/en.md) |
| Médiane et queue | barres horizontales | [hbar](../../2-data-charts/03-hbar/en.md) |
