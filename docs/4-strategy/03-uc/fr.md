---
x-title: 'Diagramme de cas d''utilisation — qui s''en sert, et pour quoi'
x-desc: 'Diagramme de cas d''utilisation x-cmd/draw (`/draw/uc`). Acteurs en bonshommes, cas d''utilisation en ovales, une frontière de système et des dépendances `<<include>>` / `<<extend>>`. Paramètres : `n=` élément (`id;actor|label` ou `id;uc|label`), `e=` association, `b=` frontière, `title=`, `w=/h=`.'
x-sidebar: 'diagramme de cas d''utilisation'
x-keywords: 'diagramme de cas d''utilisation, draw, svg, uml, acteur, frontière de système'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramme de cas d''utilisation de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 03-uc'
---

# Diagramme de cas d'utilisation — qui s'en sert, et pour quoi

Les acteurs à gauche en bonshommes, les cas d'utilisation à droite en ovales, le système lui-même encadré autour.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![À quoi sert draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Paramètres

| paramètre | sens | défaut |
| --- | --- | --- |
| `n=` | un élément : `id;actor\|label[;sub]` ou `id;uc\|label[;sub]` | — |
| `e=` | une association : `from;to[;label]` | — |
| `b=` | la frontière du système : `label;id id …` | — |
| `actors=` | placer les acteurs à droite plutôt qu'à gauche | `left` |
| `title=` | titre du diagramme | — |
| `w=` / `h=` | taille du canevas | taille naturelle |
| `v=` | figer la réponse sur une version | la dernière |

## 2. Comment c'est dessiné

- Les **acteurs** sont des bonshommes dans une colonne ; les **cas d'utilisation** sont des ovales dans une colonne à eux. `actors=right` échange les deux côtés.
- **Les associations sont orthogonales** — elles quittent l'acteur, longent l'intervalle entre les deux colonnes et entrent dans l'ovale, si bien qu'un acteur qui atteint plusieurs cas d'utilisation ne dessine jamais par-dessus un ovale.
- **Une association** est un trait plein. Un libellé `<<include>>` ou `<<extend>>` en fait une dépendance en pointillés — c'est la façon UML de dire « ce cas d'utilisation a toujours besoin de celui-là ».
- **La frontière du système** (`b=`) est le cadre en pointillés autour des cas d'utilisation.

## 3. Pièges

- **Le genre est `actor` ou `uc`** — tout le reste est un 400.
- **Une frontière n'encadre que des cas d'utilisation** — y mettre un acteur dessine le cadre autour de l'acteur aussi.
- **Les cas d'utilisation sont empilés dans une colonne** — l'ordre dans l'URL est l'ordre depuis le haut.
- **Un `+` dans un libellé doit être encodé** (`%2B`), comme partout ailleurs.
