---
x-title: 'Diagramme d''architecture — les cases se placent, le moteur trace les traits'
x-desc: 'Diagramme d''architecture de x-cmd/draw (`/draw/archmap`). Nœuds posés sur une grille, arêtes tracées par le moteur, groupes en frontières. Paramètres : `n=` nœud (`id;type;label[;sub][;pos]`), `e=` arête (`from;to[;label][;variant]`), `b=` frontière (`label;id id`), `t=` style (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagramme d''architecture'
x-keywords: 'diagramme d''architecture, architecture diagram, draw, svg, topologie, conception de système, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagramme d''architecture'
      inLanguage: 'fr'
      about: 'x-cmd/draw 01-archmap'
---

# Diagramme d'architecture — les cases se placent, le moteur trace les traits

On nomme les boîtes et on dit laquelle pointe vers laquelle. Le moteur mesure
les boîtes, les range sur la grille indiquée, trace les traits autour et
dessine les groupes de frontière. Rien n'est placé à la main.

## Exemples (ce que vous voyez est ce que l'URL donne ; un clic ouvre la page interactive)

### Une application web à trois niveaux

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

La boîte `Data Layer` est une **frontière** : les deux nœuds qui y sont nommés
sont encadrés ensemble, et l'on voit quel niveau appartient à qui.

### Le même diagramme dans les deux autres styles

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` retire les aplats et garde le dessin au trait — celui qui survit à une
photocopie. `soft` (ci-dessous) est la version en tons pâles :

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Une topologie Kubernetes avec une frontière d'espace de noms

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `n=` | un nœud : `id;type;label[;sublabel][;position]` — un par nœud | — |
| `e=` | une arête : `from;to[;label][;variant]` | — |
| `b=` | une frontière : `label;id id …` | — |
| `t=` | style : `base`, `mono` (dessin au trait) ou `soft` (tons pâles) | `base` |
| `grid=` | force la grille à 1–12 colonnes | automatique |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | largeur minimale / hauteur minimale | taille naturelle |
| `v=` | fige la réponse sur une version | la plus récente |

## 2. Un visage plus récent : `/draw/arch2`

Le même modèle d'URL (`n=` / `e=` / `b=`), un autre visage — les types de nœud
reçoivent des couleurs, chaque nœud porte un badge de type, et le diagramme
se termine par une légende :

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` ne change pas et reste à sa place ; `/draw/arch2` est celui
que l'on prend quand le diagramme doit être montré. Dans la v2, les cadres de
frontière sont colorés — une couleur se choisit dans un troisième champ
facultatif (`b=AWS Region;cdn lb api;9`), ou bien draw en choisit une que les
types de nœud n'utilisent pas. Les arêtes qui doivent contourner une boîte
restent dans le cadre auquel elles appartiennent.

## 3. La ligne du nœud

```
n=id;type;label[;sublabel][;position]
```

- **id** — le nom utilisé dans `e=` et `b=`. Lettres, chiffres, point, tiret, tiret bas ; il ne peut pas commencer par un chiffre ni par un signe de ponctuation.
- **type** — ce qu'est la boîte ; cela décide de la couleur et de l'icône :

| type | c'est |
|---|---|
| `fe` | interface — navigateur, application, écran |
| `be` | serveur — service, processus, API |
| `db` | base de données — Postgres, Redis, un stockage |
| `cloud` | nuage ou service géré |
| `ext` | système externe — un tiers |
| `sec` | sécurité — authentification, passerelle, WAF |
| `bus` | bus — file, sujet, flux |
| `svc` | service générique |

- **label** — le texte dans la boîte.
- **sublabel** — la seconde ligne, plus petite, facultative.
- **position** — où va la boîte, facultatif. Une case `r0c1` (ligne 0, colonne 1) ou `r0c1w2` pour couvrir deux colonnes ; ou des pixels `p40,80` ou `p40,80,120x48` pour une boîte exacte.

Sans position, le moteur range les boîtes lui-même, dans l'ordre indiqué
(`/draw/arch2` fait mieux : il dispose le graphe en couches — classées par
dépendance, peu de croisements — voir
[URL des diagrammes](../../1-overview/06-diagram-urls/en.md)).

## 4. La ligne de l'arête

```
e=from;to[;label][;variant]
```

- **from** / **to** — identifiants de nœud. Les deux doivent exister.
- **label** — le texte sur le trait.
- **variant** — `main` pour le trait du flux principal, `dash` pour un flux secondaire.

## 5. La ligne de la frontière

```
b=label;id id …
```

Tout ce qui est nommé après le point-virgule est encadré ensemble sous ce
nom. Une frontière sans membres est un 400.

## 6. Pièges

- **Une arête ne peut pointer que vers un nœud qui existe** — une faute dans un identifiant est un 400, pas un trait qui disparaît en silence.
- **Un `n=` par nœud.** Les identifiants répétés sont un 400 ; chaque boîte a besoin du sien.
- **Une frontière énumère ses membres par identifiant**, séparés par des espaces — elle ne crée pas les nœuds.
- **Les positions sont des cases, pas des pixels**, sauf si l'on écrit la forme `p`. Un nœud sans position est rangé par le moteur.
- **`grid=` fixe le nombre de colonnes** (1–12) des nœuds rangés ; les nœuds qui ont une case explicite gardent leur place.
