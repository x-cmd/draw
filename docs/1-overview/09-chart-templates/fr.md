---
x-title: 'Modèles de graphiques et remplacement de paramètres — liens courts, graphiques modifiables, modèles à contribuer'
x-desc: 'Un modèle de graphique est un graphique complet : palette, grille, axes, types de séries, étiquettes et données. L''ouvrir suffit à obtenir un exemple ; l''URL ne porte ensuite que ce que vous avez modifié, sous forme d''une table plate chemins → valeurs. Des liens courts, des graphiques modifiables, et la même image dans les deux cas.'
x-sidebar: 'Modèles de graphiques'
x-keywords: 'datalink, modèle, url, lien court, données modifiables, modèle de graphique, x-cmd/draw, agent, contexte ia'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Modèles de graphiques et remplacement de paramètres — liens courts, graphiques modifiables, modèles à contribuer'
      inLanguage: 'fr'
      about: 'Comment x-cmd/draw garde des URL de graphiques courtes et modifiables grâce aux modèles de graphiques, et comment en contribuer un'
---

# Modèles de graphiques et remplacement de paramètres

> **Le modèle porte l'image ; le lien porte votre modification.**
> La même idée, racontée du côté du lien : [datalink.ac](https://datalink.ac).

---

## 1. Le problème du « graphique entier dans l'URL »

Une option ECharts n'est pas petite. Une option correcte — un titre, un sous-titre, deux axes, trois séries, une légende, une ligne de source — pèse 2 à 3 Ko de JSON avant même d'y mettre une seule valeur. Encodé en URL, cela fait 4 à 6 Ko de lien. Les graphiques que l'on publie vraiment — une série temporelle de 36 points avec des annotations, un nuage de 43 points avec une étiquette sur chacun — montent à **12–15 Ko**.

Un lien aussi long ne va nulle part. GitHub le tronque dans un commentaire d'issue. Slack le coupe sur plusieurs lignes. Un badge de README avec 15 Ko de chaîne de requête fait planter le moteur de rendu. Le réflexe « partager l'image » cesse discrètement de fonctionner là où il est le plus utile.

La parade habituelle consiste à raccourcir le lien en supprimant les données — mais alors le lien n'*est* plus le graphique. Il pointe vers un graphique. Vous avez l'image d'un chiffre, et le chiffre lui-même a disparu.

## 2. Le partage des rôles : le modèle porte l'image, le lien porte la modification

Un modèle de graphique est **un graphique complet** — palette, polices, grille, style des axes, types de séries, étiquettes, légende, *et les données*. Ouvrez-le et vous obtenez ce graphique : `?tpl=trend-line` l'affiche tel quel.

Le lien ne porte alors que **ce que vous avez modifié** :

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Voilà tout le mécanisme :

- **Le modèle est la valeur par défaut.** L'ouvrir *est* un exemple — un graphique prêt à l'emploi avec une URL de quelques dizaines de caractères.
- **Les paramètres remplacent.** `d=` est une table plate de *chemins dans l'option* vers des valeurs ; ce qu'elle nomme est remplacé, tout le reste demeure tel que le modèle le définit.
- **Les chemins suivent le vocabulaire d'ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ un agent n'a aucune nouvelle syntaxe à apprendre, et un humain peut les modifier à la main.
- **N'importe quel attribut peut être remplacé** — le modèle indique où se trouve le contenu, il ne l'enferme pas.

### L'ensemble de paramètres

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Une seule forme, un seul lien : **le modèle plus ce que vous avez modifié.** Le modèle est toujours là — l'éditeur l'affiche dans le panneau à côté du graphique — si bien que le lien n'a jamais à répéter les données.

## 3. Six graphiques, six liens courts

Chacun de ces graphiques tient en un seul lien. Ouvrez-le et vous obtenez ce graphique ; changez un chiffre dans le lien et le graphique suit.

**Une tendance à deux séries** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Une carte de chaleur des heures de publication** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Des barres et un ratio sur deux axes** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Un nuage de points étiqueté** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Un flux** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Une frise chronologique** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Personnaliser un graphique revient à nommer le chemin :

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Les modèles disponibles aujourd'hui

| id | à quoi il sert |
|---|---|
| `trend-line` | tendance multi-séries sur un axe ordonné |
| `bar-compare` | deux groupes ou plus côte à côte |
| `bar-rank` | classement horizontal, noms longs |
| `combo-bar-line` | barres et un ratio sur deux axes |
| `radar-compare` | tableau de bord multidimensionnel |
| `pie-share` | part d'un tout |
| `stacked-bar-share` | composition au fil du temps |
| `treemap-share` | part d'un tout, codée par la surface |
| `scatter-labeled` | deux mesures, chaque point nommé |
| `heatmap-matrix` | croisement de deux dimensions discrètes |
| `sankey-flow` | où va le flux |
| `funnel-convert` | conversion étape par étape |
| `timeline-milestone` | un axe d'événements datés |
| `gauge-kpi` | un seul chiffre, à l'instant T |
| `candlestick-price` | OHLC au fil du temps |

Des styles se superposent au modèle : `tpl=trend-line.compact` (grille plus serrée, sans légende), `tpl=trend-line.labels` (étiquettes de valeurs), et ils se combinent — `tpl=trend-line.compact.labels`.

## 5. Contribuer un modèle

Les modèles vivent dans ce dépôt, sous [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — le même dossier qui sert à empaqueter le skill d'agent, de sorte qu'un skill peut les lire sans réseau.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Un fichier de modèle est une option ECharts complète plus un bloc `$tpl` :

```json
{
  "$tpl": {
    "title": "Trend line",
    "cat": "trend",
    "keywords": ["line", "trend", "timeseries"],
    "desc": "Multi-series trend over an ordered axis.",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "Quarterly revenue" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "Revenue", "type": "line", "data": [120, 168] }]
}
```

- `content` est le contrat : **les chemins dont les valeurs doivent figurer dans l'URL**. L'éditeur les écrit toujours explicitement, si bien qu'un lien construit à partir de ce modèle porte son propre titre, ses étiquettes, ses noms de séries et ses valeurs.
- Une couche de style est une table plate de chemins vers des valeurs, appliquée par-dessus le modèle de base.
- `npm run templates` régénère la copie embarquée et `index.tsv` ; `npm run templates:check` échoue si elles sont périmées.

Ouvrez ensuite une pull request. Si vous souhaitez que le modèle figure aussi sur le site, dites-le dans la PR — la galerie lit le même index.

## 6. Où tout cela se trouve

- **Le site** — <https://www.x-cmd.com/draw> — l'éditeur, la galerie et le sélecteur de modèles.
- **La documentation** — <https://www.x-cmd.com/draw/docs/> — cette page et ses voisines.
- **Le concept, côté lien** — <https://datalink.ac> — la même idée racontée comme « des données dans le lien : du contexte pour les agents, de la vision pour les humains ».
- **Le dépôt** — <https://github.com/x-cmd/draw> — la bibliothèque, les modèles, le skill.
