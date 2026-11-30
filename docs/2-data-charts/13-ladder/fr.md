---
x-title: Échelle et échelle papillon — deux modèles par ligne
x-desc: 'L''échelle (type=ladder) et l''échelle papillon (type=butterfly-ladder) de x-cmd/draw : deux modèles par ligne, des paliers (S/A/B/C) regroupent les lignes qui se suivent. Les données peuvent vivre dans un fichier (src=), pour qu''un millier de lignes ne fasse pas éclater l''URL.'
x-sidebar: Échelle
x-keywords: échelle, échelle papillon, palier, classement matériel, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Échelle et échelle papillon — deux modèles par ligne'
      inLanguage: 'fr'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Échelle et échelle papillon — deux modèles par ligne

## Deux graphiques

| graphique | forme | quand |
|---|---|---|
| **Échelle** `type=ladder` | un côté, classé | le classement d'un fabricant (GPU, CPU) |
| **Échelle papillon** `type=butterfly-ladder` | les deux ailes forment une échelle | deux fabricants face à face (NVIDIA contre AMD/Intel) |

La différence avec `type=butterfly` : butterfly est un graphique **général** à deux séries (pyramides des âges, « allumé contre éteint » par âge) dont les deux côtés **partagent un seul jeu d'étiquettes de ligne**. Une échelle exige **deux modèles par ligne** et peut être **découpée en paliers** — une autre sémantique, une autre lecture.

## Le modèle de données : chaque côté est une liste nom + valeur

Les noms et les valeurs ne vivent plus à part (l'ancien `labels=` était un tableau parallèle, une ligne ne montrait donc qu'un nom) :

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` sont obligatoires sur chaque élément, `tier` est facultatif
- Il existe aussi une forme courte (noms et valeurs séparés par des virgules ; éviter les virgules dans les noms) :

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Paliers : une propriété de la ligne

`tier` ne fait pas partie du nom — les lignes du même palier **se tiennent ensemble**, un filet sépare les paliers, et le nom du palier (S / A / B / C) s'imprime dans la colonne de gauche.

On lit donc « d'abord le palier, puis qui est le plus fort dedans ».

## L'ordre est global, mais il se partage en deux groupes

Les cartes des deux ailes forment **une seule échelle** — triée **dans l'ensemble** par force, pas deux classements séparés :

| `match=` | comment c'est trié | ce qu'on lit |
|---|---|---|
| `rank` (par défaut) | **tout à fait décalée** : une échelle, le plus fort d'abord ; **chaque ligne ne tient qu'une carte**, de son propre côté, l'autre côté vide | une échelle que l'on parcourt de haut en bas |
| `value` | **appariée** : chaque carte de droite est **montée** sur la ligne dont la carte de gauche est juste plus forte (`left[n] >= right > left[n+1]`) ; la droite garde son ordre | « ces deux-là se valent à peu près — laquelle est la plus rapide ? » |
| `tier` | **par palier** : on trie d'abord l'ensemble, puis l'aile droite est montée **bloc par bloc**, pour que les cartes du même palier partagent une ligne ; un bloc prend autant de lignes que son côté le plus long, donc **chaque aile peut laisser des trous** | « même palier, côte à côte — et là où une aile n'a rien, la ligne reste vide » |

| `ticks=` | quelles lignes d'échelle dessiner (`1000,2000,3000`) ; sans cela, elles sont choisies | où se tiennent les nombres |
| `stripbrand=1` | retirer la marque des noms (`GeForce RTX 5090` → `RTX 5090`) — la couleur dit déjà NVIDIA | des noms plus courts |
| `color=` | la couleur d'un côté (ou d'une seule carte) ; par défaut le nom décide : **NVIDIA vert, AMD rouge, Intel bleu** | couleurs de marque |

En mode `rank` les deux ailes **partagent une échelle**, donc leurs longueurs se comparent d'une aile à l'autre.

## Données dans un fichier : `src=`

Une échelle peut compter un millier de lignes — trop pour une URL (les navigateurs coupent à quelques milliers de caractères, les proxys à quelques Ko). La spécification peut donc vivre dans un fichier JSON et l'URL ne porte que le lien :

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Les mêmes règles que le `?src=` d'onepage : les liens blob github sont convertis en raw tout seuls ; les adresses de bouclage et les adresses privées sont refusées ; 1 Mo au plus.

## Voir aussi

- [graphique papillon](../11-butterfly/en.md) — le graphique général à deux séries
- [barre horizontale](../03-hbar/en.md) — un classement d'un seul côté
