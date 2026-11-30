---
x-title: Organigramme — source Mermaid dedans, diagramme dehors
x-desc: 'Organigramme de x-cmd/draw (`/draw/mermaid`). Syntaxe Mermaid dedans, SVG dehors. Paramètres : `m=` source, `t=` style (mono/soft), `title=`, `w=/h=`.'
x-sidebar: organigramme
x-keywords: organigramme, 流程图, mermaid, draw, svg, arbre de décision, diagramme
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'organigramme de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 03-mermaid'
---

# Organigramme — source Mermaid dedans, diagramme dehors

Le diagramme s'écrit en syntaxe Mermaid et le moteur le dessine — pas de navigateur, pas d'étape de capture d'écran, et le résultat est la même machinerie SVG que pour tout autre graphique.

## Exemples (ce que vous voyez est ce que l'URL donne ; cliquez pour explorer)

### Un flux de décision de connexion

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![flux de connexion](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` est une décision, `[Send code]` une boîte, `|yes|` une étiquette d'arête.

### Un flux de commande

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![flux de commande](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Un groupe de nœuds

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![groupe Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Le bloc `subgraph` est devenu la boîte `EDGE` autour des deux nœuds.

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `m=` | la source Mermaid | — |
| `t=` | style : `mono` pour le trait, `soft` pour le pastel | — |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | largeur / hauteur minimales | taille naturelle |
| `v=` | figer la réponse sur une version | la plus récente |

## 2. Quels diagrammes sont pris en charge

Une entrée, aiguillée par le premier mot-clé de la source — chaque famille est traduite dans les paramètres du type draw correspondant et dessinée par ce moteur (styles, interactivité, PNG et cache sont les mêmes partout) :

| premier mot-clé | dessiné comme |
|---|---|
| `graph` / `flowchart` | organigramme (formes de nœud, arêtes, frontières de subgraph) |
| `gantt` | [diagramme de Gantt](../../6-schedule/01-gantt) |
| `sequenceDiagram` | diagramme de séquence (participants, messages, boîtes alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | diagramme d'états (états, transitions, `[*]` début/fin, états composites) |
| `erDiagram` | diagramme ER (tables de champs, PK/FK, pattes de corbeau 1:N) |
| `classDiagram` | diagramme de classes (tables de membres, visibilité, triangles creux pour extends/implements) |
| `mindmap` | carte mentale (arbre indenté) |
| `pie` | camembert |
| `sankey-beta` | diagramme sankey |
| `quadrantChart` | graphique en quadrants |
| `xychart-beta` | graphique en barres / lignes |
| `radar-beta` | graphique radar |
| `timeline` | chronologie (sections + événements) |
| `journey` | parcours utilisateur (sections + tâches + satisfaction) |
| `gitGraph` | graphe git (commits, branches, fusions, étiquettes) |
| `kanban` | tableau kanban (colonnes + cartes) |
| `block-beta` | diagramme de blocs (grille, groupes, flèches) |
| `packet-beta` | diagramme de paquet (grille de champs de bits) |
| `requirementDiagram` | diagramme d'exigences (boîtes + satisfies/verifies) |
| `C4Context` et proches | C4 contexte / conteneur / composant / dynamique / déploiement |

Pour les organigrammes, le sous-ensemble est celui-ci :

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — la direction. `LR` va de gauche à droite, `TD` de haut en bas. `RL` et `BT` marchent aussi.
- **Formes de nœud** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Arêtes** — `-->` pour une flèche, `---` pour un simple trait, `-.->` pointillé, `==>` épais. `-->|label|` pose du texte sur l'arête.
- **Sous-graphes** — `subgraph Name … end` devient un groupe frontière autour des nœuds qu'il contient.

Pour les diagrammes de séquence : `participant` / `actor` déclarent les parties, `->>` et `-->>` dessinent les messages (un traitillé est une réponse), et `alt` / `else` / `loop` / `opt` / `par` / `break` deviennent des boîtes de branche. `note`, `autonumber` et `activate` sont ignorés pour l'instant.

Cela couvre les familles de diagrammes de mermaid v12 (il ne manque que les rares `treemap`, `zenuml` et `info` — ils échouent par un 400 au lieu de dessiner quelque chose de faux).

## 3. Pièges

- **La source va dans `m=` encodée pour l'URL** — `>` devient `%3E`, une espace `%20`, un saut de ligne `%0A`. Un `&` brut dans la source coupe le paramètre.
- **Le premier mot-clé choisit le diagramme** — ce que dit la première ligne est ce qui est dessiné ; une famille inconnue est un 400 avec la liste des familles prises en charge.
- **Un bloc `subgraph` est un groupe** — les nœuds dedans sont encadrés ensemble, arêtes comprises ; une arête qui sort du bloc compte encore pour lui.
- **La syntaxe des formes est stricte** — `{…}` pour un losange, `[(…)]` pour un cylindre ; un crochet de trop change la forme ou l'analyse.

## 4. Voir aussi

Le même moteur dessine le [diagramme d'architecture](../01-archmap) — pour placer vous-même les boîtes sur une grille, écrivez `n=` / `e=` au lieu de Mermaid.
