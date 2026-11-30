---
x-title: Diagramme de Gantt — un calendrier en quelques lignes
x-desc: 'Diagramme de Gantt d''x-cmd/draw (`/draw/gantt`). Le calendrier s''écrit en texte : sections, tâches, durées, dépendances. Paramètres : source `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: diagramme de Gantt
x-keywords: 'diagramme de Gantt, calendrier de projet, draw, svg, plan de sprint, jalon'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramme de Gantt de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 01-gantt'
---

# Diagramme de Gantt — un calendrier en quelques lignes

Le calendrier s'écrit en texte : sections, tâches, durées et dépendances. Le moteur en fait un diagramme.

## Exemples (ce que vous voyez est ce que l'URL rend ; cliquez pour ouvrir explore)

### Un plan de sprint

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Plan de sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` est terminé, `Build` est en cours et commence à l'instant où `a1` finit, `Ship` est un jalon, et `Regression` est le chemin critique.

### Un plan de lancement sur deux sections

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Plan de lancement](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Paramètres

| paramètre | sens | défaut |
| --- | --- | --- |
| `m=` | la source du Gantt | — |
| `scale=` | axe du temps : `day`, `week` ou `month` | automatique |
| `t=` | habillage (famille de couleurs) | — |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | largeur / hauteur minimales | taille naturelle |
| `v=` | figer la réponse sur une version | la plus récente |

## 2. Le format de la source

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — seul `YYYY-MM-DD` est compris. Déclarer un autre format est ignoré ; les dates elles-mêmes doivent rester `YYYY-MM-DD`.
- **`section <name>`** — une bande de tâches dans le diagramme.
- **Une ligne de tâche** — `Name :status, id, start, duration`. Tout ce qui suit les deux-points est facultatif, sauf la tâche elle-même.

| partie | sens |
| --- | --- |
| état | `done`, `active`, `crit` (ou `critical`), `milestone` |
| identifiant | le nom par lequel les autres tâches en dépendent |
| début | une date (`2026-11-01`), ou `after <id>` pour commencer quand cette tâche finit |
| durée | `3d`, `2w`, `8h` — ou une date de fin |

L'ordre des drapeaux et de l'identifiant est souple, et vous pouvez aussi ajouter un pourcentage d'avancement n'importe où après les deux-points :

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Pièges

- **La source va dans `m=` encodée pour l'URL** — les sauts de ligne deviennent `%0A` et les espaces `%20` ; un `&` ou une `,` bruts dans le nom de tâche cassent l'analyse.
- **Les identifiants de tâche doivent être uniques** — `after <id>` vise une tâche définie plus tôt.
- **Un `milestone` a une longueur nulle** — écrivez `0d`.
- **Seules les dates `YYYY-MM-DD` sont lues** — tout le reste est un 400, pas une supposition.
- **On ne peut pas dépendre d'une tâche sans identifiant** — elle se dessine quand même, elle n'a simplement pas de nom vers lequel pointer.

## 4. Voir aussi

Le même moteur dessine une source Mermaid `gantt` remise à [le point d'accès du diagramme de flux](../../5-architecture/03-mermaid).
