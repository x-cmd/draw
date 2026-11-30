---
x-title: Carte mentale — un arbre de chemins, quatre formes
x-desc: 'Carte mentale de x-cmd/draw (`/draw/mindmap`). L''arbre s''écrit en chemins séparés par des barres obliques ; le moteur déduit les parents. Paramètres : `n=` chemin (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: carte mentale
x-keywords: carte mentale, 思维导图, draw, svg, diagramme en arbre, feuille de route, carte des fonctions
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'carte mentale de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 02-mindmap'
---

# Carte mentale — un arbre de chemins, quatre formes

L'arbre s'écrit en chemins séparés par des barres obliques. Le moteur retrouve les parents communs et le dispose — selon l'une des quatre formes.

## Exemples (ce que vous voyez est ce que l'URL donne ; cliquez pour explorer)

### Une carte des fonctions

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![carte des fonctions de draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Le même arbre en liste (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![liste de lancement](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Un paysage en carte radiale (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![fournisseurs et agents d'IA](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Une carte aux étiquettes courtes (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![carte du produit](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `n=` | un chemin par feuille : `root/branch/leaf` — à répéter pour chaque feuille | — |
| `style=` | forme : `organic`, `tree`, `radial` ou `bubble` | `organic` |
| `t=` | habillage (famille de couleurs) | — |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | largeur / hauteur minimales | taille naturelle |
| `v=` | figer la réponse sur une version | la plus récente |

## 2. Comment s'écrit l'arbre

Un `n=` par feuille, séparé par des barres obliques :

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Les chemins qui partagent un préfixe partagent un parent. **Les parents ne s'écrivent jamais** — `Launch` et `Launch/Eng` sont déduits, et le moteur les range selon le nombre d'enfants.

Une feuille peut aussi porter son propre `/` si l'étiquette affichée doit différer du chemin — c'est le seul cas où le chemin n'est pas l'arbre.

## 3. Les quatre formes

| `style=` | l'aspect | à quoi ça sert |
|---|---|---|
| `organic` | des branches qui s'écartent d'une racine à gauche | une carte des fonctions, un paysage |
| `tree` | un arbre de haut en bas, les parents au-dessus des enfants | une liste, un plan |
| `radial` | la racine au centre, les branches en rayons | une taxonomie, une carte mentale |
| `bubble` | des capsules arrondies, un rangement serré | beaucoup d'étiquettes courtes |

## 4. Pièges

- **La racine a besoin d'une branche** — un seul chemin sans profondeur est un 400 ; l'arbre exige au moins deux niveaux.
- **Les chemins sont toute l'entrée** : un nœud qui ne partage de préfixe avec aucun autre chemin devient une seconde racine, ce qui est rarement voulu.
- **`style=` n'est pas un thème** — il change la disposition. Les couleurs viennent de `t=`.
- **L'ordre ne compte pas** — le moteur trie par la taille du sous-arbre, pas par l'ordre d'écriture des chemins.
