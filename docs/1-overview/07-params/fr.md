---
x-title: Paramètres — un jeu, trois entrées (URL / CLI / npm)
x-desc: 'Référence des paramètres x-cmd/draw : le même graphique sous trois formes, les règles d''encodage d''URL et l''extrémité de chaque type.'
x-sidebar: paramètres
x-keywords: paramètres, URL, CLI, npm, encodage, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'paramètres draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 07-params'
---

# Paramètres — un jeu, trois entrées (URL / CLI / npm)

**Les mêmes paramètres, trois façons de les écrire.** La sémantique et le résultat
sont identiques — changer d'entrée ne doit rien vous coûter.

## Trois entrées

| entrée | appel | sert à |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | coller dans un README, une issue ou une PR ; `format=png` enregistre l'image |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | rendu local ; un suffixe `.png` rastérise pour vous |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | dessiner dans votre propre programme ; sans réseau |

## Le même graphique, trois formes

| paramètre | URL | CLI | npm |
|---|---|---|---|
| type de graphique | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| catégories | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| valeurs | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| titre | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| unité | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| style | `t=evil` | `--theme evil` (ou `--t evil`) | `{ t: 'evil' }` |
| clair/sombre | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| taille | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| étiquettes de valeur | `num=all` | `--num all` | `{ num: 'all' }` |
| paramètres répétés | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Un indicateur long de la CLI est le nom du paramètre de requête (`--theme` = `t=`,
> `--width` = `w=`), et un indicateur inconnu passe tel quel comme paramètre de
> requête ; un indicateur répété est un paramètre répété. La CLI accepte aussi une
> chaîne de requête nue :
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Règles d'encodage d'URL

| caractère | l'écrire | pourquoi |
|---|---|---|
| espace | `%20` | pas `+` — un `+` dans une chaîne de requête se lit comme une espace |
| `+` (un vrai plus) | `%2B` | quand un nom commence par un (`C++`) |
| `&` | `%26` | il sépare les paramètres |
| `=` | `%3D` | il sépare la clé de la valeur |
| `;` | `%3B` | la syntaxe des nœuds d'architecture utilise des points-virgules ; les échapper dans les noms |
| `#` | `%23` | il ouvre le fragment |
| `<` `>` | `%3C` `%3E` | pour une notation UML comme `<<include>>` |
| chinois | encodage pourcent | les navigateurs le font ; une URL écrite à la main exige l'UTF-8 |

`;` `=` `,` `:` `/` `@` n'ont pas besoin d'échappement — la syntaxe d'architecture
`n=` `e=` `b=` s'appuie sur eux pour découper les champs.

## Quelle extrémité pour chaque type

| entrée | extrémité | types |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | la couche ECharts : graphe de forces, relations circulaires, sunburst, treemap, entonnoir, theme river, cartes… |
| **arch2** | `/draw/arch2?n=…&e=…` | architecture v2 (colorée par type, avec une légende) |
| **archmap** | `/draw/archmap?n=…&e=…` | architecture (boîtes nues) |
| **mermaid** | `/draw/mermaid?m=…` | organigrammes Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | séquence, cas d'utilisation, ERD, classe, flux de données, cycle de vie |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | carte mentale |
| **tokei** | `/draw/tokei?langs=…` | composition du code |

## Deux liens, deux rôles

| lien | ce que c'est |
|---|---|
| `https://x-cmd.com/draw?type=…` | **l'image** — SVG/PNG, prête à embarquer |
| `https://x-cmd.com/draw/explore?type=…` | **l'éditeur** — le graphique à côté d'un tableau ; changez une cellule et il se redessine, puis copiez l'URL de l'image |

Chaque carte de la page de démo (`/draw/demo`) a un bouton « Copier l'URL de l'image »,
et il copie le premier lien.
