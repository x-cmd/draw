---
x-title: "Diagramme de classes — les types et comment ils tiennent ensemble"
x-desc: "Diagramme de classes de x-cmd/draw (`/draw/class`). Classes, interfaces et énumérations ; les membres sont dans le nœud, un par ligne. Le même modèle d'URL que le diagramme d'architecture."
x-sidebar: "diagramme de classes"
x-keywords: "diagramme de classes, class diagram, 类图, draw, svg, uml, types"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw diagramme de classes"
      inLanguage: "fr"
      about: "x-cmd/draw 06-class"
---

# Diagramme de classes — les types et comment ils tiennent ensemble

Les types publics d'une bibliothèque, dessinés comme on les mettrait dans
un document de conception : les membres dans chaque boîte, les relations sur
les flèches.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Diagramme de classes](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Ce sont les points d'entrée de draw lui-même : `draw()`, les parties qui
dessinent chaque diagramme, et le `DrawResult` qu'elles renvoient toutes.

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `n=` | une classe : `id;type;label;members;pos` | — |
| `e=` | une relation : `from;to[;label]` | — |
| `b=` | un groupe : `label;id id …` | — |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | taille du canevas | taille naturelle |

## 2. Écrire les membres

La liste des membres est le quatrième champ du nœud, **un par ligne, séparés par `%0A`** :

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Deux lignes : `spec: object` et `returns: DrawResult`. Une méthode se lit
comme on l'écrirait dans le code — `greet(): void`.

Chaque ligne est dessinée comme une **ligne de membre** : le nom à gauche,
le type à droite (chasse fixe, pour que les types s'alignent dans la
colonne). La coupure se fait au premier deux-points *hors* des parenthèses, de
sorte qu'une méthode garde ses paramètres : `charge(amount: Money): Result`
est le membre `charge(amount: Money)` de type `Result`.

**Visibilité** — Une ligne qui commence par `+`, `-` ou `#` reçoit cette marque devant elle.
Un `+` littéral s'écrit `%2B` (dans une chaîne de requête, un `+` nu signifie
un espace).

**Relations** — L'étiquette de l'arête décide la notation : `extends` trace un trait plein
avec un triangle creux (héritage), `implements` un trait tireté avec un
triangle creux. Toute autre étiquette est une association ordinaire.

## 3. Le vocabulaire

| type | c'est |
|---|---|
| `class` | une classe |
| `iface` | une interface |
| `enum` | une énumération |

## 4. Pièges

- **La liste des membres est le quatrième champ** — `id;type;name;members;pos`.
- **`%0A` est un saut de ligne** — un espace ordinaire met toute la liste sur une seule ligne.
- **Les relations sont des arêtes, et l'étiquette est libre** — `e=user;repo;implements`.
  draw ne connaît pas les mots-clés du langage.
