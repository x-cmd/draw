---
x-title: Diagramme de Gantt v2 — la même source, un autre visage
x-desc: 'Diagramme de Gantt v2 de x-cmd/draw (`/draw/gantt2`). La même source Gantt Mermaid que `/draw/gantt`, dessinée dans le style du diagramme d''architecture : barres colorées selon l''état, une pastille par ligne, une légende en dessous.'
x-sidebar: diagramme de Gantt v2
x-keywords: diagramme de Gantt, 甘特图, draw, svg, plan de projet, jalon
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramme de Gantt v2 de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 02-gantt2'
---

# Diagramme de Gantt v2 — la même source, un autre visage

`/draw/gantt2` prend **exactement la même entrée** que `/draw/gantt` — une source Gantt Mermaid dans `m=` — et la dessine dans le style du diagramme d'architecture : barres colorées selon l'état, une pastille sur chaque ligne, une légende en dessous.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `m=` | la source Gantt | — |
| `scale=` | axe du temps : `day`, `week` ou `month` | automatique |
| `t=` | apparence (famille de couleurs) | — |
| `title=` | titre du graphique | — |
| `w=` / `h=` | taille de la toile | taille naturelle |

## 2. Ce qui diffère de `/draw/gantt`

Même source, mêmes tâches, mêmes dates. Ce qui a changé :

- **Les barres sont colorées selon l'état** — done, active, critical — au lieu d'un gris neutre, pour que l'état du plan se lise d'un coup d'œil.
- **Chaque ligne porte une pastille** — `D` `A` `C` `M` — la même pastille que le diagramme d'architecture pose sur un nœud.
- **La légende compte les états**, comme la légende du diagramme d'architecture compte les types de nœuds.

L'ancien `/draw/gantt` est intact et garde son propre aspect.

## 3. Pièges

- **La source est la même que celle de l'ancienne adresse** — si elle marchait là, elle marche ici.
- **Seules les dates `YYYY-MM-DD` sont lues** — la même règle qu'avant.
- **Un `+` dans le nom de tâche doit être encodé** (`%2B`) — dans une requête, un `+` nu signifie une espace.
