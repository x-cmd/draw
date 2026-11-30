---
x-title: "Logistique — débit, taux de remplissage et le réseau"
x-desc: "Vitrine de x-cmd/draw : logistique et chaîne d'approvisionnement. Liens réels pour les livraisons à l'heure par zone, le débit hebdomadaire, le remplissage de l'entrepôt, les envois par mode, le flux de la commande à la porte et le réseau d'exécution."
x-sidebar: "logistique"
x-keywords: "graphique logistique, chaîne d'approvisionnement, draw, vitrine, svg"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "vitrine draw logistique"
      inLanguage: "fr"
      about: "x-cmd/draw showcase 10-logistics"
---

# Logistique — débit, taux de remplissage et le réseau

L'image du jour d'un réseau de livraison — combien a bougé, à quel point les entrepôts sont pleins, et à quoi le réseau ressemble sur le papier.

### Livraisons à l'heure par zone

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region
```

[![Livraisons à l'heure par zone](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=East,North,South,West,Central&series=on%20time:62,48,71,55,44&series=late:14,26,11,21,33&title=Deliveries%20on%20time%20by%20region)

Deux barres par zone : à l'heure contre en retard.

### Débit hebdomadaire — colis et palettes

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput
```

[![Débit hebdomadaire](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=Parcels:1200,1340,1280,1510,1620,1740,1810,1930&series=Pallets:340,380,360,420,455,470,505,530&title=Weekly%20throughput)

Deux séries sur huit semaines.

### Remplissage de l'entrepôt — à quel point il est plein

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100
```

[![Remplissage de l'entrepôt](https://x-cmd.com/draw?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Warehouse%20fill&value=72&max=100)

L'anneau en dégradé se remplit à mesure que le nombre monte.

### Envois par mode — la coupe

```text
https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25
```

[![Envois par mode](https://x-cmd.com/draw?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)](https://x-cmd.com/draw/explore?type=pie&title=Shipments%20by%20mode&labels=Road,Rail,Sea,Air&values=48,26,19,7&unit=%25)

Route, rail, mer, air — la forme du réseau en un anneau.

### De la commande à la porte — où passe le temps

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340
```

[![De la commande à la porte](https://x-cmd.com/draw?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Order%20to%20door&labels=Order,Pick,Pack,Ship,Deliver&links=Order>Pick:420;Order>Ship:60;Pick>Pack:380;Pack>Ship:360;Ship>Deliver:340)

Chaque étape, et les commandes qui sautent une étape entière.

### Le réseau d'exécution

```text
https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner
```

[![Réseau d'exécution](https://x-cmd.com/draw/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)](https://x-cmd.com/draw/explore/archmap?n=hub;sec;Sorting%20hub;r0c0&n=depot;be;Regional%20depot;r1c0&n=van;fe;Delivery%20van;r2c0&n=scanner;db;WMS;r1c1&e=hub;depot&e=depot;van&e=depot;scanner&b=Fulfilment;hub%20depot%20scanner)

Le schéma d'architecture : centre de tri, dépôt, fourgon, et le système qui les alimente.


## Quel graphique pour quoi

| question | graphique | renvoi |
|---|---|---|
| Quelle zone est en retard ? | barres horizontales | [hbar](../../2-data-charts/03-hbar/en.md) |
| Combien a bougé cette semaine ? | courbes | [line](../../2-data-charts/04-line/en.md) |
| À quel point les entrepôts sont-ils pleins ? | jauge | [gauge](../../2-data-charts/07-gauge/en.md) |
| Comment expédie-t-on ? | secteurs | [pie](../../2-data-charts/01-pie/en.md) |
| Où passe le temps ? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| À quoi ressemble le réseau ? | schéma d'architecture | [archmap](../../5-architecture/01-archmap/en.md) |
