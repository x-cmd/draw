---
x-title: 'URL lisibles — les afficher décodées, les envoyer encodées'
x-desc: 'Une URL a deux formes : celle que lit un humain utilise les caractères d''origine (du chinois en chinois, du JSON en JSON), celle que reçoit la machine est toujours encodée en pourcentage — la query string ne supporte pas le non-ASCII brut, et un crochet brut dans un lien markdown casse le lien. Conclusion : tout ce qui est envoyé est encodé, la forme lisible reste dans l''éditeur.'
x-sidebar: 'URL lisibles'
x-keywords: 'url, encodage, percent-encoding, encodage en pourcentage, lisible, urlencode, query string, utf-8, affichage, envoi'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL lisibles — les afficher décodées, les envoyer encodées'
      inLanguage: 'fr'
      about: 'Pourquoi une URL peut ressembler à du JSON avec du chinois, et pourquoi elle doit quand même être encodée en pourcentage sur le réseau'
---

# URL lisibles — les afficher décodées, les envoyer encodées

---

## 1. Une URL, deux lecteurs

Une URL est **lue** par une personne et **envoyée** par une machine. Les deux n'attendent pas la même chose.

| | veut | pourquoi |
|---|---|---|
| **lire** (affichage) | les caractères d'origine — du chinois en chinois, `{"title.text":"…"}` en JSON | une personne doit pouvoir voir ce que montre le lien |
| **envoyer** (sur le réseau) | l'encodage en pourcentage | la query string ne supporte pas le non-ASCII brut, et `&`, `=`, `#` seraient pris pour des séparateurs |

La bonne nouvelle : **le navigateur fait déjà les deux** ✓
Il affiche la forme décodée dans la barre d'adresse et envoie la forme encodée.
Vous n'avez jamais eu à y penser — et un lien que vous publiez ne devrait pas l'exiger non plus.

## 2. Ce qui casse si on saute l'encodage

Deux limites strictes, toutes deux mesurées sur ce service :

```
?d={"title.text":"季度营收"}          →  400   (chinois brut dans la query : refusé par l'edge)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (chinois brut)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Le 400 vient de l'edge, avec un **corps vide** — la requête n'atteint jamais le
moteur de rendu. « Garder l'UTF-8 tel quel » n'est donc pas une question de style : passé un
certain point, le lien ne s'ouvre tout simplement plus.

Des `{`, `}`, `[`, `]`, `"` bruts dans un chemin ne posent pas de problème, mais ces mêmes caractères dans une
**query** sont perçus comme de la structure par un proxy — et certains clients (curl
entre autres) refusent d'envoyer une URL contenant un `[` brut.

### Qui encode

C'est toute la question, au fond : **le programme qui récupère le lien sait-il
qu'il doit encoder ?**

| client | encode tout seul ? |
|---|---|
| **le navigateur** | **oui, toujours** — la barre d'adresse montre la forme décodée, la requête porte la forme encodée |
| `curl` | non, pas par défaut (octets bruts ⇒ le 400 ci-dessus) ; `-G --data-urlencode` ⇒ 200 |
| un proxy d'images (GitHub camo) | il récupère l'image **côté serveur**, l'URL de l'image doit donc arriver déjà encodée |
| un script, dans n'importe quel langage | il faut le lui demander (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Un lien lisible n'est pas « moche à afficher »** — il est **impossible à envoyer**.
Le navigateur l'encode pour vous ✓, mais seulement quand c'est **vous** qui l'ouvrez ✓
Dès que vous **passez le lien à quelqu'un d'autre** (une issue, un README, une fenêtre de discussion)
⇒ le travail d'encodage lui revient ✗
⇒ un lien publié doit **porter son propre encodage** ✓

## 3. La règle que nous suivons

> **Tout ce qui est envoyé est encodé en pourcentage ; la forme lisible reste dans l'éditeur.**

C'est la décision de [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Trois raisons, toutes mesurées :

1. **L'edge refuse le non-ASCII brut** — une query avec du chinois brut renvoie
   un 400 avec un corps vide ⇒ la requête n'atteint jamais le moteur de rendu ✗
   ⇒ « garder l'UTF-8 tel quel » n'est pas une question de style : le lien ne
   s'ouvre tout simplement pas ✗
2. **Tous les clients n'encodent pas pour vous** — le navigateur le fait toujours ✓ ; curl
   **ne le fait pas** par défaut ✗ ; proxys, SDK et fenêtres de discussion ont chacun
   leur façon d'échouer ⇒ « s'ouvre en général » et « s'ouvre toujours » sont deux choses différentes ✓
3. **Markdown mange le lien** — un `<`, `(` ou `)` brut dans la cible
   tronque le lien ou le détruit complètement ⇒ GitHub affiche alors l'URL brute en
   texte littéral ⇒ **du charabia à l'écran**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Concrètement, dans draw :

- **Toutes les URL que nous générons sont encodées en pourcentage.** N'importe quel client peut les utiliser — un
  navigateur, curl, un proxy, un récupérateur d'images. Les URL d'images d'un README doivent être
  encodées, car le proxy d'images les récupère **côté serveur**.
- **Le menu de partage, les extraits markdown, les liens d'issue, les README ⇒ la forme
  encodée.** Toujours.
- **La forme lisible est reléguée à ce qu'affiche l'éditeur** ✓ — c'est là qu'une
  personne la lit et la modifie ✓
  Envie d'en garder une copie ? La dernière ligne du menu de partage, intitulée « Readable link » ✓
  ⇒ personne ne la colle par accident ✓
- **« Une personne veut comprendre, veut modifier » ⇒ l'éditeur**
  (`/draw/explore/echarts`) ✓
  Changez un nombre là-bas ⇒ les paramètres de la barre d'adresse suivent ✓
  ⇒ vous modifiez des **paramètres**, pas une chaîne de plusieurs Ko ✓

Les deux formes sont la même URL. `readableUrl()` dans la bibliothèque constitue toute
l'implémentation de la forme d'*affichage* :

```ts
export function readableUrl(u: string): string {
  // une suite de %XX peut former un seul caractère UTF-8 ⇒ la décoder d'un bloc
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // ce & est un littéral dans le paramètre ; le décoder couperait la query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Elle sert **uniquement à l'affichage** ✗ — l'envoyer, c'est exactement le piège du point 3
ci-dessus ✓

Et côté encodage, on ne garde que le strict nécessaire — virgules, deux-points et guillemets sont
autorisés dans une query string, ils restent donc tels quels ; sinon un JSON de 11 Ko
dépenserait 9 Ko en `%2C` et `%22` :

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Utiliser un lien lisible en ligne de commande

La forme lisible est celle que vous copiez. Deux façons de la récupérer :

**URL déjà encodée (celle que nous générons) — utilisez-la telle quelle :**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**La forme lisible (du chinois en chinois) — laissez l'outil l'encoder :**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` n'a pas de `--data-urlencode` : donnez-lui l'URL encodée, ou encodez d'abord
la valeur :

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Un piège à connaître : **`encodeURIComponent` laisse `(` et `)` tels quels**, et une
> `)` nue dans un lien markdown termine le lien. La charge utile les encode donc
> (`%28` / `%29`) — sinon `[text](…MB/s (faster…)` n'est plus un lien du tout.

## 5. Pourquoi c'est important

Un lien est une **phrase à propos d'une image**. Si cette phrase est un mur de
`%E5%AD%A3%E5%BA%A6`, personne ne la lit, personne ne la modifie, et un agent à qui l'on demande de
« corriger le titre » doit d'abord la décoder.

⇒ Ce que veut « une personne qui souhaite comprendre et modifier » est donc **retiré de
l'URL** et confié à l'éditeur ✓
Le lien n'a plus qu'à **s'ouvrir partout** ✓ — c'est ce qu'il sait faire de mieux ✓

Et dès qu'un lien est **publié** (une issue, un README, une fenêtre de discussion, un proxy)
⇒ il n'est plus fait pour être lu ✗ c'est une chose qu'une machine doit ouvrir ⇒
il suit donc les règles de la machine ⇒ **encodé, toujours** ✓

La forme lisible n'a pas disparu ✓ — elle a simplement déménagé dans l'éditeur ✓
C'est là qu'est la place d'une personne : changer un nombre, corriger un titre, traduire une
phrase — tout se fait là ✓

Voir aussi : [modèles de graphiques et remplacement de paramètres](09-chart-templates/en.md).
