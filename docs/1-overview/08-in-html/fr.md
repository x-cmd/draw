---
x-title: 'Graphiques dans un rapport HTML — une ligne `<script>`'
x-desc: 'L''entrée navigateur de draw : un script, et le graphique se dessine tout seul — **aucun appel au backend**. Les paramètres sont exactement ceux de /draw — ce qui est dans l''URL est le graphique entier.'
x-sidebar: 'Graphiques dans les rapports'
x-keywords: 'rapport html, balise script, rendu côté client, csr, data-draw, intégrer un graphique, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Graphiques dans un rapport HTML — entrée navigateur de draw'
      inLanguage: 'fr'
      about: 'bibliothèque de rendu côté client (CSR) de x-cmd/draw'
---

# Graphiques dans un rapport HTML

---

Incluez un script et le graphique se dessine tout seul — **aucun appel au backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

C'est tout : ouvrez la page, le graphique est là. Le rapport peut être un simple fichier HTML statique — pas de serveur, pas d'attente du réseau.

---

## 1. Deux façons de l'utiliser

### A. Les paramètres sur l'élément (le plus simple)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Au chargement, le script parcourt `[data-draw]` et dessine chacun ; **les éléments ajoutés ensuite sont dessinés aussi** (utile pour les rapports produits à l'exécution).

### B. L'appeler vous-même (quand il faut faire quelque chose avant)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Les paramètres sont **exactement** ceux de `/draw`

C'est le point important : **l'URL est la donnée**. Ce qui est dans la barre d'adresse *est* le graphique — copiez-le dans le rapport.

| Paramètre | Exemple | Sens |
|---|---|---|
| `type` | `type=bar` | sorte de graphique (voir plus bas) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | données des graphiques simples |
| `series` | `series=App:1,2&series=Web:3,4` | plusieurs séries (le nom après les deux-points) |
| `title` / `unit` | `title=Monthly` | le titre et l'unité sur le graphique |
| `t` | `t=macaron` | famille de style (comme `?t=`) |
| `scheme` | `scheme=light` | clair/sombre (défaut : suivre le système) |
| `w` / `h` | `w=760&h=420` | taille du canevas (les défauts viennent de la sorte) |

⇒ Les mêmes paramètres dans la barre d'adresse (`/draw?type=bar&…`) et sur un élément (`data-draw="type=bar&…"`) donnent **le même graphique**.

Sortes en v1 (la famille des graphiques) :

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. C'est interactif, pas une image

- **Survol** affiche la valeur / le nom / la ligne
- **Cliquer un élément de légende** masque cette série
- **Survoler un élément de légende** allume toute la série

⇒ un graphique de rapport que l'on peut lire et interroger, pas une capture.

---

## 4. Il ne salit pas votre page

- Les variables de couleur de l'habillage vivent sur `svg.chart` — elles **ne fuient pas** dans la page
- Pas de badge « Edit @X-CMD » (il appartient aux pages du site lui-même)
- Mettez-le en forme comme vous voulez : le conteneur est à vous

---

## 5. L'héberger vous-même (hors ligne / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Ça dessine sans internet.

---

## 6. Le construire vous-même (quand vous changez les moteurs de rendu)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Les moteurs de rendu sont dans `src/render/` — ils construisent des chaînes, donc ils ne dépendent pas de l'environnement (un petit shim DOM dans le Worker, le vrai DOM dans le navigateur).

---

**Voir aussi**: [paramètres](/draw/docs/1-overview/07-params/) · [formats de données](/draw/docs/1-overview/04-data-and-api/)

---

## 7. D'où le charger (CDN)

| CDN | URL | Convient pour |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | le monde entier |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | le monde entier |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | repli |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / bundlers (**le source TS**, pas le paquet navigateur) |

Le navigateur veut l'**IIFE du tarball npm** (`dist/*.iife.js`) ; JSR sert le source TypeScript, pour Deno / Node / bundlers.

Taille du paquet : le fond de carte du globe (GeoJSON, un demi-mégaoctet) et les données du monde **ne sont pas** dans le paquet principal — chargez `@x-cmd/draw/globe` pour dessiner un globe (projection + fond de carte), et `@x-cmd/draw/world` s'il vous faut seulement « quel pays, quelle année, combien » (quelques Ko).
