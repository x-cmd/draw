---
x-title: Diagramme en cordes — un anneau d'arcs, des bandes entre eux
x-desc: 'Diagramme en cordes d''x-cmd/draw (`/draw/chord`) : un seul `links=from,to,value;…` suffit — les nœuds naissent des liens, chacun possède un arc (longueur ∝ flux total), et chaque lien tire une bande entre les deux arcs. Paramètres : `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagramme en cordes
x-keywords: diagramme en cordes, draw, svg, relations par paires, flux, proportions
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramme en cordes de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 03-chord'
---

# Diagramme en cordes — un anneau d'arcs, des bandes entre eux

Un diagramme en cordes montre **les flux par paires au sein d'un groupe d'entités**. Chaque entité
possède un arc de l'anneau, d'une longueur proportionnelle au flux total de l'entité
(entrant + sortant) ; chaque lien découpe une part de l'arc source et une part de
l'arc cible, et tire une bande entre les deux. Plus la bande est large, plus le
flux est grand — qui traite avec qui, et pour combien, d'un seul regard.

draw le dessine lui-même : la corde d'ECharts exige une série propre (une
fonction `renderItem`), et une URL ne porte que du JSON brut, pas de fonctions ; la
disposition circulaire du sankey est de toute façon ignorée par le SSR. La corde est donc une
implémentation à part.

**Cas typiques** : des genres musicaux qui s'influencent, des équipes qui se relisent
le travail, des modules qui s'appellent, des flux de voyageurs entre villes — toute
relation « chacun traite avec chacun », le pendant plus symétrique d'un
sankey.

## Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `links=` | liens : `from,to,value;from,to,value;…` (séparés par des points-virgules, la valeur doit être > 0) | — |
| `title=` | titre (dessiné en haut à gauche) | — |
| `w=` / `h=` | taille de la toile | 560×460 |

**Pas de liste de nœuds** : chaque nom présent dans `links=` devient un nœud
tout seul, ordonné par le flux total, coloré dans une palette tournante de 8 couleurs.

## Exemples

### Des genres musicaux qui s'influencent

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Cordes · genres](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

La bande Rock → Metal est le lien isolé le plus large (34), et l'arc Classical montre
trois bandes entrantes (Metal 21, Jazz 16, Folk 9) et peu dans l'autre sens — qui
influence qui se lit dans les bandes.

### Avec un titre, dans une autre taille

Les mêmes données, plus `title=`, sur une toile de 760×620 :

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Cordes · genres avec un titre](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Limites

- **Les valeurs doivent être > 0.** Les entrées à zéro, négatives ou non numériques sont sautées en silence — pas d'erreur, elles ne se dessinent pas.
- **Restez autour de 20 nœuds.** Les noms sont recueillis dans `links=` ; au-delà de 20, les arcs s'amincissent et les noms se pressent. Pour des relations plus denses, prenez un sankey (`type=sankey`) — sa structure de gauche à droite tient mieux l'échelle.
- **Direction plus faible qu'un sankey.** Les bandes se lisent dans les deux sens ; pour une « conversion de A vers B », le flux gauche-droite du sankey est plus net. La corde parle de « entre A et B ».
- **Pas de virgules dans les noms** — la virgule sépare les champs ; un nom qui en contient est coupé.

## En quoi il diffère des autres sortes

- **`type=sankey`** : orienté, de gauche à droite, avec des étapes entre les deux — entonnoirs, conversions, flux d'énergie, tout ce qui a un amont et un aval nets. La corde est ronde et symétrique ; elle parle en relations par paires.
- **`type=pie`** : un camembert dit comment un tout se partage ; une corde dit comment les membres d'un groupe échangent entre eux.

Davantage dans la galerie : [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
