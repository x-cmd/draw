---
x-title: 'Graphique papillon — deux séries, dos à dos'
x-desc: 'Graphique papillon de x-cmd/draw (`/draw?type=butterfly`). Deux séries de barres se reflètent autour d''un axe central commun ; chaque côté peut être empilé, et l''un ou l''autre peut porter une ligne sur sa propre échelle. Paramètres : `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'graphique papillon'
x-keywords: 'graphique papillon, butterfly chart, graphique tornade, pyramide des âges, barres divergentes, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw graphique papillon'
      inLanguage: 'fr'
      about: 'x-cmd/draw 11-butterfly'
---

# Graphique papillon — deux séries, dos à dos

Un graphique à barres horizontales ne répond qu'à « lequel est le plus long ».
Comparer deux choses côte à côte, c'est deux graphiques. Un **graphique
papillon** place les deux séries dos à dos autour d'un même axe central : les
longueurs se comparent directement, et cela tient dans la moitié de la place.

La même construction porte d'autres noms : **graphique tornade** quand les
catégories sont classées par grandeur, **pyramide des âges** pour l'âge × le
sexe, et plus largement **graphique à barres divergentes** pour tout ce qui
s'organise autour d'une ligne de zéro. draw l'appelle graphique papillon.

## Exemples (ce que vous voyez est ce que l'URL donne ; un clic ouvre la page interactive)

### Ouverts contre fermés, par ancienneté

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Deux moteurs : mémoire de pointe contre données sur disque

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Population par âge — le même graphique debout

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Barres contre une ligne — unités différentes, échelles différentes

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Le même graphique, quatre aspects — net / piste / graduations / les deux

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Un nom par côté (pour un classement)

Par défaut, les deux côtés partagent un seul jeu de noms de ligne. Un
classement dont l'aile gauche montre des cartes NVIDIA et l'aile droite des
cartes AMD a besoin de **deux noms de modèle différents par ligne**. Donnez
donc à chaque côté les siens :

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Dès qu'un côté a ses propres noms, la colonne d'étiquettes commune disparaît :
chaque côté est légendé sur son bord extérieur. Dans la forme JSON, ce sont
`left.labels` / `right.labels`.

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `labels=` | les catégories — des lignes en `lr`, des colonnes en `tb` | — |
| `llabels=` | les noms de ligne propres au côté **gauche** (un classement où une ligne est une carte NVIDIA et une carte AMD) | les `labels` partagés |
| `rlabels=` | les noms de ligne propres au côté **droit** | les `labels` partagés |
| `left=` | la première série : `Name:v,v,v`, ou `name:v,v;name:v,v` pour empiler | — |
| `right=` | la deuxième série, même forme | — |
| `line=` | une ligne sur sa propre échelle : `Name:v,v,v` | — |
| `lineside=` | dans quelle moitié se place la ligne : `left` / `right` | `right` |
| `dir=` | `lr` (barres à gauche et à droite) ou `tb` (barres vers le haut et le bas) | `lr` |
| `title=` | titre du graphique | — |
| `unit=` | unité, affichée dans la légende | — |
| `w=` / `h=` | taille du canevas | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | famille de style : `base` (défaut — net : pas de piste, pas de graduations), `track` (une piste légère derrière chaque barre), `grid` (les graduations verticales), `scale` (les deux) | `base` |
| `d=` | la forme JSON (ci-dessous) | — |

**La forme JSON** — pour tout ce que la forme courte ne peut pas dire :

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Un côté à plusieurs segments utilise `"segments": [{"name": "code", "values": [...]}, …]`
— ils s'empilent vers l'extérieur depuis le centre.

## 2. Les quatre variantes

Une seule forme de données les couvre toutes :

| variante | comment la demander |
|---|---|
| **simple** — deux séries, dos à dos | `left=` + `right=` |
| **empilée** — chaque côté, une pile de segments | `left=code:1,2;comments:3,4` (point-virgule entre les segments) |
| **debout** — les catégories deviennent des colonnes | `dir=tb` |
| **barres contre une ligne** — un côté est une ligne | `line=Name:v,v,v&lineside=right` (et omettre les barres de ce côté) |
| **une ligne sur les barres** — la ligne a sa propre échelle | `line=…` avec `left=`/`right=` |

Les deux côtés partagent **une échelle** pour les barres — c'est tout
l'intérêt, les longueurs sont comparables. Une ligne reçoit toujours **sa
propre échelle**, parce que son unité est en général différente.

## 3. Les quatre aspects (`t=`)

Une piste et un jeu de graduations sont des « choses vides » : la partie de la
piste que la barre n'atteint pas est grise, et les graduations ne portent pas
de nombres. On prend le gris pour une part des données et les lignes pour un
échafaudage resté en place. Le **défaut est donc net** — les barres, la valeur
au bout de chaque barre et une légende :

| `t=` | aspect | quand |
|---|---|---|
| `base` (défaut) | pas de piste, pas de graduations | le cas courant |
| `track` | ajoute une piste légère derrière chaque barre | pour montrer jusqu'où ce côté pourrait aller |
| `grid` | ajoute les graduations verticales des deux côtés | pour montrer les intervalles de l'échelle |
| `scale` | piste + graduations | l'aspect complet « ceci est une règle » |

Les valeurs sont déjà au bout de chaque barre. Retirer la piste et les lignes
**ne perd donc aucune information** — les barres seules se lisent encore.

## 4. Dans la page explore

`/draw/explore?type=butterfly&…` montre le graphique et ses paramètres sous
forme de tableau modifiable : une ligne par catégorie, une colonne par segment.
Une valeur changée redessine le graphique ; l'URL suit.

## 5. Pièges

- **L'unité va dans la légende, pas sur l'axe.** Écrivez `left=peak memory (GB):…` plutôt que `unit=GB` : qui trouve « 1k » sous un axe n'a aucun moyen de savoir que cela veut dire mégaoctets. La légende est le seul endroit regardé.
- **Les deux côtés partagent l'échelle des barres.** Si un côté est en Go et l'autre en octets, l'image ment. Convertissez d'abord, ou placez le second nombre sur une ligne.
- **`+` dans une URL est une espace.** Un nom qui commence par un plus doit s'écrire `%2B`.
- **Les noms sont ce que l'on compare.** `Opened` et `Closed` valent mieux que `série A` et `série B`.
