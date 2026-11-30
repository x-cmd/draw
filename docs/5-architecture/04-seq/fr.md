---
x-title: Diagramme de séquence — qui parle à qui, et dans quel ordre
x-desc: 'Diagramme de séquence x-cmd/draw (`/draw/seq`). Les participants en haut, un message par ligne, le temps descend — l''ordre des paramètres `e=` est l''ordre des messages. Paramètres : `n=` participant, `e=` message (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: diagramme de séquence
x-keywords: diagramme de séquence, draw, svg, uml, interaction, ligne de vie
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramme de séquence de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 04-seq'
---

# Diagramme de séquence — qui parle à qui, et dans quel ordre

Un vrai diagramme de séquence : les participants sont alignés en haut, chaque
message tombe sur une ligne, le temps descend. **L'ordre des paramètres `e=`
dans l'URL est l'ordre des messages** — écrivez-les comme ils se produisent.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Une requête](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `n=` | un participant : `id;type;label[;sub][;pos]` — un par participant | — |
| `e=` | un message : `from;to[;label][;dash]` — à répéter dans l'ordre où ils arrivent | — |
| `f=` | une branche : `kind;guard;start;end` — index des messages, bornes comprises | — |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | taille de la zone de dessin | taille naturelle |
| `v=` | figer la réponse sur une version | la dernière |

Les types de participant sont les mêmes qu'ailleurs — `fe` (votre
application), `be` (un service), `db` (un stockage), `cloud`, `ext`, `sec`,
`bus`, `svc` — et ils colorent la boîte d'en-tête.

## 2. Comment c'est dessiné

- **Les participants** tiennent sur une rangée ; `pos` (`r0c0`, `r0c1`, …) dit quelle colonne.
- **Les lignes de vie** descendent de la boîte de chaque participant.
- **Un message** est une flèche d'une ligne de vie à l'autre, sur sa propre ligne.
- **Un retour** est la même flèche en tirets — écrivez `dash` comme dernier champ : `e=worker;app;200 with metadata;dash`.
- **Les barres d'activation** — la barre fine sur une ligne de vie — marquent le tronçon où ce participant est occupé : elle va du message reçu au message suivant qu'il envoie.

## 3. Fragments — alt / else / opt / loop

Une branche est une boîte autour des messages qu'elle couvre.
`f=kind;guard;start;end` dit lesquels : **les index des messages sont l'ordre
des paramètres `e=`**, comptés depuis zéro.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** suivi d'un **`else`** partagent une boîte, avec un séparateur en tirets entre les deux branches — la façon UML de dire « l'un de ceux-ci se produit ».
- **`opt`** (facultatif), **`loop`**, **`par`** et **`break`** sont de simples boîtes.
- Le type est le premier champ, donc l'étiquette sur la boîte se lit `alt [ok]`.

## 4. Pièges

- **L'ordre dans l'URL est l'ordre dans le temps.** Le moteur ne trie pas ; il dessine le message 1 sur la première ligne, le message 2 sur la seconde.
- **Un `+` dans une étiquette doit être encodé** (`%2B`) — dans une query un `+` nu signifie une espace.
- **Un message vers un participant inconnu est un 400**, pas une flèche omise.
- **Un participant a besoin d'un `pos`** (`r0c0`, `r0c1`, …), sinon il tombe sur un autre.
- **Les index d'un fragment doivent exister** — `f=alt;ok;0;9` sur trois messages est un 400, pas une boîte rognée en silence.
