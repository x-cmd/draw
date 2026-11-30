---
x-title: Composition du code — les chiffres de tokei en graphique
x-desc: 'Graphique de composition du code d''x-cmd/draw (`/draw/tokei`). Prend le JSON de `tokei --output json` et dessine une colonne empilée par langage : code, commentaires, lignes vides. Paramètres : `d=` le json de tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: composition du code
x-keywords: composition du code, tokei, draw, svg, statistiques du dépôt, statistiques des langages
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'graphique de composition du code de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 10-tokei'
---

# Composition du code — les chiffres de tokei en graphique

`/draw/tokei` prend le JSON que `tokei --output json` imprime et le dessine :
une colonne par langage, partagée en **code**, **commentaires** et **lignes vides**.

## Exemples (l'URL donne ce que vous voyez ; le clic ouvre la vue)

### Les langages d'un dépôt

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Composition du code](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

La même image par l'endpoint de barres ordinaire — `stack=1` et trois séries :

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Composition du code · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Quatre façons de le disposer

`?layout=` choisit la forme. Par défaut, c'est la colonne empilée ; les trois autres
étalent les données comme le fait un [graphique papillon](../11-butterfly/en.md).

| `layout=` | ce que vous obtenez |
|---|---|
| `bar` (par défaut) | une colonne empilée par langage — code, commentaires, lignes vides — et, quand l'entrée a des nombres de fichiers, une **ligne de fichiers sur son propre axe droit** (fichiers et lignes ne mesurent pas la même chose ; un seul axe mentirait) |
| `butterfly` | le code à gauche, commentaires + lignes vides à droite (une seule échelle, pour que les longueurs se comparent), les fichiers en ligne au-dessus du côté gauche |
| `files` | les nombres de fichiers à gauche, les trois nombres de lignes à droite — deux échelles, parce que les unités diffèrent |
| `tb` | les mêmes données debout : les barres poussent vers le haut et vers le bas au lieu de gauche et de droite |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Deux façons de lui donner les chiffres

**La courte — `langs=`, et celle que nous poussons :**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Chaque élément est `langage:code:commentaires:lignes vides[:fichiers]`, séparé par des virgules ;
les trois derniers peuvent manquer. Elle est environ huit fois plus courte que la forme JSON,
et une personne — ou un agent — la lit sans rien déséchapper. Le quatrième nombre, facultatif, est le
**nombre de fichiers**, celui que dessinent la ligne de fichiers et la disposition `files`.

**Celle de la machine — `d=`, le JSON que `tokei --output json` imprime :**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Les deux donnent la même image. La forme JSON prend la sortie propre de tokei telle quelle,
détail par fichier compris : le nombre d'entrées `reports` est le nombre de fichiers,
donc un passage complet de tokei offre la ligne de fichiers. La forme à propriétés est celle d'un README.

## 3. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `langs=` | la forme courte : `Lang:code:comments:blanks[:files]`, séparée par des virgules | — |
| `layout=` | `bar` (par défaut), `butterfly`, `files` ou `tb` | `bar` |
| `d=` | la forme JSON (la sortie propre de tokei, ou un sous-ensemble allégé) | — |
| `title=` | titre du graphique | — |
| `unit=` | unité affichée à côté des valeurs | — |
| `w=` / `h=` | taille de la toile | 760 × 440 |
| `t=` | apparence (les familles de barres) | — |
| `scheme=` | `dark` / `light` | auto |

## 4. L'entrée

`tokei --output json` imprime un objet par langage :

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

La sortie entière convient — les `reports` et `children` par fichier sont lus puis
ignorés ; seuls les trois totaux par langage servent. Un objet allégé avec
juste ces trois nombres par langage convient aussi, et c'est celui qu'il faut
quand l'URL doit rester courte.

L'endpoint fait deux choses pour vous :

- la ligne `Total` que tokei ajoute **n'est pas** dessinée comme colonne ;
- les langages sont triés par leur total, **le plus grand d'abord**.

## 5. POST direct depuis tokei

Le corps d'un POST est le JSON, donc le tout tient dans un tuyau :

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Seulement ce que la PR a changé

Pour une pull request, lancez tokei sur les fichiers que le diff touche :

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

et envoyez ça. Le graphique montre alors l'incrément, pas tout le dépôt —
le chiffre qu'une relecture veut vraiment. Le même tour donne à une
version son graphique « ce qui a changé depuis le dernier tag ».

## 7. Pièges

- **L'entrée doit avoir la forme de tokei** — un objet `langage → {code, comments, blanks}`. Tout le reste est un 400, avec la forme attendue dans le message.
- **Les langages vides sont écartés** — un langage avec zéro code, zéro commentaire et zéro ligne vide n'a pas de colonne.
- **Les comptes sont des lignes, pas des octets** — le `code` de tokei est le nombre de lignes de code ; le graphique ne dit rien de la taille du fichier.
- **`t=` choisit les couleurs, pas la forme** — le graphique est toujours une colonne empilée ; pour une autre forme, prenez l'endpoint ordinaire `type=bar`.
