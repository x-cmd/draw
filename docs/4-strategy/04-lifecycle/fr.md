---
x-title: Diagramme de cycle de vie — les états et les passages entre eux
x-desc: 'Diagramme de cycle de vie x-cmd/draw (`/draw/lifecycle`). États, décisions et terminaux ; chaque arête dit ce qui déclenche le passage. Le même modèle d''URL que le diagramme d''architecture.'
x-sidebar: diagramme de cycle de vie
x-keywords: 'diagramme de cycle de vie, machine à états, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramme de cycle de vie de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 04-lifecycle'
---

# Diagramme de cycle de vie — les états et les passages entre eux

Une machine à états dessinée comme vous la croqueriez : des états, la décision entre eux, et le déclencheur écrit sur chaque flèche.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Cycle de vie](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Celui-ci est la vie d'une pull request : ouverte, en relecture, CI tranche.

## 1. Paramètres

| paramètre | sens | défaut |
| --- | --- | --- |
| `n=` | un nœud : `id;type;label[;sub][;pos]` | — |
| `e=` | une transition : `from;to[;trigger]` | — |
| `b=` | un groupe : `label;id id …` | — |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | taille du canevas | taille naturelle |

## 2. Le vocabulaire

| type | c'est | forme |
| --- | --- | --- |
| `state` | un état dans lequel la chose peut être | cercle |
| `decision` | un point de branchement | losange |
| `terminal` | là où cela commence ou finit | cercle |

Le libellé de la flèche est le déclencheur — `payment ok`, `fail`, `reopen`. C'est ce qui fait de l'image une machine à états plutôt qu'un organigramme.

## 3. Pièges

- **Le type doit être l'un des trois** — `state`, `decision` ou `terminal`.
- **Mettez le déclencheur sur l'arête** — sans lui le lecteur ne peut pas dire ce qui a causé le passage.
- **Un cycle est permis** — `e=closed;open;reopen` dessine une ligne de retour, et le routeur la fait passer autour des boîtes.
