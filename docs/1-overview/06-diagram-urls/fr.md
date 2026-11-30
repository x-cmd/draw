---
x-title: URL de diagrammes — une grammaire, huit types
x-desc: 'Comment écrire l''URL d''un diagramme draw : `n=` nœud (`id;type;label[;sub][;pos]`), `e=` arête (`from;to[;label][;variant]`), `b=` groupe (`label;id id`). Une grammaire pour archmap, arch2, seq, uc, dataflow, lifecycle, erd et class — plus le tableau des types de nœud de chaque type.'
x-sidebar: URL de diagrammes
x-keywords: url de diagramme, diagramme d'architecture, diagramme de séquence, cas d'utilisation, ERD, diagramme de classes, cycle de vie, flux de données, syntaxe des nœuds, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL de diagrammes draw — une grammaire, huit types'
      inLanguage: 'fr'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URL de diagrammes — une grammaire, huit types

Les graphiques de données prennent des paramètres plats (`labels=`, `values=`,
`series=`). Les diagrammes prennent une **table de propriétés** : chaque nœud,
chaque arête et chaque groupe est une ligne `id;type;label` séparée par des
points-virgules.

Le sens de cette page : **on ne l'apprend qu'une fois.** Diagrammes
d'architecture, diagrammes de séquence, diagrammes de cas d'utilisation, flux
de données, cycle de vie, ERD et diagrammes de classes lisent les mêmes trois
paramètres, dans le même ordre, avec les mêmes séparateurs. Seul le
*vocabulaire* change — quels noms de type un type de diagramme accepte.

## 1. Les trois lignes

```text
n=id;type;label[;sub][;pos]     one node     (repeat it)
e=from;to[;label][;variant]      one edge     (repeat it)
b=label;id id …                  one group    (repeat it)
```

### n= — un nœud

| champ | obligatoire | ce que c'est |
|---|---|---|
| `id` | oui | le nom utilisé dans `e=` et `b=`. Lettres, chiffres, point, tiret, tiret bas ; il ne peut pas commencer par un signe de ponctuation |
| `type` | oui | ce que le nœud *est* — décide de sa couleur, de son badge et de sa forme. Chaque type a son vocabulaire (§3) |
| `label` | oui | le texte sur le nœud |
| `sub` | non | une deuxième ligne plus petite. `%0A` à l'intérieur ajoute des lignes — c'est ainsi qu'une table ERD liste ses champs |
| `pos` | non | où il va. Une cellule `r0c1`, une étendue `r0c1w2`, ou des pixels `p40,80[,120x48]`. Si on l'omet, le moteur dispose le graphe en couches (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
position = ligne 1, colonne 0, large de deux colonnes.

Les points-virgules finaux sont ignorés — `n=api;be;API Gateway;;` est le même nœud.

### e= — une arête

```text
e=from;to[;label][;variant]
```

`from` et `to` sont des ids de nœud ; les deux doivent exister, sinon c'est un 400. `label` est le
texte sur la ligne. `variant` décide comment la ligne est tracée :

| type | variant | ce qu'elle trace |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | la ligne qui porte le flux principal (plus sombre, plus lourde) |
| les mêmes | `dash` | une ligne secondaire (en pointillés) |
| seq | `dash` | une réponse — le dernier champ de la ligne du message |
| uc | — | un libellé `<<include>>` / `<<extend>>` trace la ligne en pointillés |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — un groupe

```text
b=label;id id …
```

Tout ce qui est nommé après le point-virgule est encadré ensemble sous ce
libellé : une frontière de système dans un diagramme d'architecture, un
couloir dans un diagramme de séquence, la boîte du système dans un diagramme
de cas d'utilisation. Les ids doivent déjà exister — un groupe ne crée jamais
de nœuds. Écrivez `b=` plus d'une fois pour tracer plus d'un groupe.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Un **troisième champ** facultatif choisit la couleur du cadre — un numéro de
palette 1–10 (`b=AWS Region;cdn lb api;9`). Si on l'omet, draw choisit une
couleur que les types de nœud du diagramme n'utilisent pas, pour qu'un cadre
ne se fonde jamais dans les boîtes qu'il entoure.

## 2. Positions

| forme | sens |
|---|---|
| `r0c1` | ligne 0, colonne 1 |
| `r0c1w2` | ligne 0, colonne 1, large de deux colonnes |
| `r1c0h2` | ligne 1, colonne 0, haute de deux lignes |
| `p40,80` | 40 pixels depuis la gauche, 80 depuis le haut |
| `p40,80,120x48` | la même, avec une boîte exacte de 120×48 |

Les cellules se comptent à partir de zéro. Deux nœuds dans la même cellule, c'est un 400.

**Si la position est omise**, le moteur place les nœuds lui-même — pour les
vues architecture, cycle de vie, flux de données et classes, cela veut dire une
**disposition en couches** : rangés par dépendance (sources d'abord, puits
ensuite), ordonnés dans une couche pour que les arêtes ne se croisent pas, et
alignés sur leurs voisins. Les groupes (`b=`) deviennent leurs propres boîtes
serrées — les nœuds sans rapport n'y sont jamais entraînés. Un diagramme sans
aucune position reste lisible :

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (la valeur par défaut) met les couches côte à côte — une architecture se lit de gauche à droite.
- `dir=tb` les empile — une machine à états se lit de haut en bas.
- `grid=N` demande la grille à la place : N par ligne, dans l'ordre d'écriture.
- Si seuls certains nœuds ont une position, les autres se posent à côté de leurs voisins, pas dans le coin supérieur gauche.

> **Pour les utilisateurs de la bibliothèque** : le paquet `@x-cmd/draw` livre
> le placement *générique* (remplir la grille dans l'ordre d'écriture) — les
> meilleurs algorithmes ne sont pas publiés avec lui. La bibliothèque laisse un
> point de montage : l'appelant peut brancher son propre moteur
> (`renderArchCore({ layout })`). Il n'y a pas de paramètre de moteur dans
> l'URL — choisir un moteur est l'affaire de l'appelant.

Dans un **diagramme de séquence**, la position est la colonne où se tient le
participant (`r0c0`, `r0c1`, … — une ligne, beaucoup de colonnes). Dans un
**diagramme de cas d'utilisation**, la position est facultative ; si on l'omet,
les acteurs s'alignent à gauche et les cas d'utilisation dans une colonne à droite.

## 3. Le vocabulaire de chaque type

Même grammaire, autres noms de type. C'est la seule chose à chercher par type.

| type | chemin | types de nœud | à quoi ils ressemblent |
|---|---|---|---|
| Architecture | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | boîte colorée + badge de type |
| Architecture (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | boîte unie |
| Séquence | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | boîte d'en-tête au-dessus d'une ligne de vie |
| Cas d'utilisation | `/draw/uc` | `actor` `uc` | bonhomme / ovale |
| Flux de données | `/draw/dataflow` | `process` `store` `source` `sink` | rectangle / cylindre / cercle |
| Cycle de vie | `/draw/lifecycle` | `state` `decision` `terminal` | cercle / losange / cercle |
| ERD | `/draw/erd` | `table` `view` | boîte avec une liste de champs |
| Classe | `/draw/class` | `class` `iface` `enum` | boîte avec une liste de membres |

Les huit types d'architecture :

| type | c'est |
|---|---|
| `fe` | front end — navigateur, app, UI |
| `be` | back end — service, worker, API |
| `db` | base de données — Postgres, Redis, un stockage |
| `cloud` | cloud ou service géré |
| `sec` | sécurité — auth, passerelle, WAF |
| `bus` | bus — file, topic, flux |
| `svc` | service générique |
| `ext` | système externe — un tiers |

Utiliser un type qu'un type de diagramme ne connaît pas donne un 400 avec la
liste de ceux qu'il connaît — l'erreur dit quoi écrire.

## 4. Un exemple travaillé

Un flux de données, quatre nœuds, trois arêtes, un stockage :

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — une source, pas de deuxième ligne, en ligne 0 colonne 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — un processus avec une ligne secondaire.
- `e=raw;extract;rows` — une arête libellée. Les deux ids existent, donc elle se trace.
- `store` est un `store`, donc il reçoit la forme cylindre ; `dash` est un `process`, donc il reçoit un rectangle.

La même grammaire avec un autre vocabulaire est un diagramme de cas d'utilisation :

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Texte sur plusieurs lignes

Un `%0A` dans le champ `sub` coupe la ligne. C'est ainsi qu'une table ERD liste
ses champs et qu'une classe liste ses membres :

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

Dans **ERD** et **class**, chaque ligne est tracée comme une rangée : le nom à
gauche, le type à droite dans une police à chasse fixe, et un badge de clé
devant. La ligne se coupe au premier deux-points *hors* parenthèses, pour qu'une
méthode garde ses paramètres — `charge(amount: Money): Result` est le membre
`charge(amount: Money)` de type `Result`.

| ligne | se lit comme |
|---|---|
| `id:int (pk)` | nom `id`, type `int`, clé primaire |
| `user_id:int (fk)` | nom `user_id`, type `int`, clé étrangère |
| `slug:text (uk)` | nom `slug`, type `text`, clé unique |
| `greet(): void` | nom `greet()`, type `void` |
| `+ id:int` | le `+` est un marqueur de visibilité UML (écrire `%2B` dans une URL) |

## 6. Encodage

Les séparateurs `;` `=` `,` `:` `/` `@` et `-` restent tels quels. Tout le
reste qui a un sens dans une URL doit être échappé :

| caractère | l'écrire comme | pourquoi |
|---|---|---|
| espace | `%20` | `+` signifie aussi espace dans une chaîne de requête, donc ne jamais écrire un `+` brut |
| `+` | `%2B` | un plus littéral |
| `&` | `%26` | il sépare les paramètres |
| `#` | `%23` | il commence le fragment |
| `<` `>` | `%3C` `%3E` | pour `<<include>>` |
| saut de ligne | `%0A` | pour le texte sur plusieurs lignes |

## 7. L'essayer dans le navigateur

Chaque type de diagramme a une page explore : `/draw/explore/arch2?n=…` (et
de même pour `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

La page montre le diagramme et ses **paramètres sous forme de tableau
modifiable** — une ligne par `n=` / `e=` / `b=`. Changez une valeur et le
diagramme se redessine à la frappe ; ajoutez une ligne pour ajouter un nœud ou
une arête ; supprimez une ligne pour en retirer un. En cas d'erreur, la plainte
du serveur lui-même s'affiche mot pour mot ("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)") pendant que le diagramme
garde la dernière version qui s'est dessinée.

**Copy Markdown** / **Copy HTML** donnent ensuite l'URL qui vient d'être
construite — le diagramme comme lien, pas comme l'image d'un diagramme.

## 8. Indicateurs de rendu

| paramètre | ce qu'il fait |
|---|---|
| `legend=0` | pas de légende en bas |
| `paper=1` | pose une grille pâle de carrés sous le diagramme — un grand diagramme a une "feuille de papier" sur laquelle se poser |
| `dir=lr\|tb` | la direction de la disposition automatique : couches côte à côte (par défaut) ou empilées |
| `bstyle=tint\|dash\|faint\|glow\|plain` | comment les groupes (`b=`) sont tracés : région teintée (par défaut, sans bord) / cadre en pointillés / pointillés plus pâles / ligne lumineuse / libellé seul |
| `title=` | le titre du diagramme |
| `w=` / `h=` | largeur / hauteur minimales |
| `v=N` | figer la réponse à une version |

**Où va le titre.** Chaque type de graphique — ceux du cœur comme la couche
ECharts — place son titre **en haut à gauche** et réserve la bande en dessous
pour que le tracé ne commence jamais dessous. Dans la couche ECharts, la
position du titre se remplace (`title.left` / `title.top`) ; si vous le faites,
la bande est réservée à partir de l'endroit où vous le posez.

## 9. D'autres types, d'autres grammaires

Trois chemins de diagramme n'utilisent pas la table de propriétés, parce qu'ils
ont un standard à eux :

| chemin | paramètre | ce qu'il prend |
|---|---|---|
| `/draw/mindmap` | `n=` | un chemin : `n=Root/Child/Grandchild`, un par branche |
| `/draw/mermaid` | `m=` | une source de flowchart Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | une source de Gantt Mermaid |

## 10. Pièges

- **Une arête ne peut pointer que vers un nœud qui existe.** Une coquille dans un id est un 400, jamais une ligne abandonnée en silence.
- **Un `n=` par nœud.** Les ids répétés sont un 400.
- **Un groupe liste des ids, il ne les crée pas.**
- **Les positions sont des cellules, pas des pixels**, sauf si vous écrivez la forme `p`.
- **Le vocabulaire des types est propre à chaque type de diagramme.** `process` n'est pas un type dans un diagramme d'architecture ; `fe` n'est pas un type dans un diagramme de flux de données.
- **Un libellé plus large que l'écart entre deux nœuds écarte les colonnes** — le moteur élargit la colonne pour que le libellé ait de la place, au lieu d'atterrir sur un nœud.
