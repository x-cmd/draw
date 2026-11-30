---
x-title: Chimie — une chaîne SMILES, une molécule
x-desc: 'Chimie de x-cmd/draw (`/draw/chem`) : du SMILES vers une formule développée, disposée par smilesdrawer (livré avec le service — pas d''API externe). Paramètres : `smiles=` (obligatoire, alias `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Essayez CCO pour l''éthanol, l''aspirine et le paracétamol.'
x-sidebar: chimie
x-keywords: structure chimique, diagramme de molécule, SMILES, chimie, draw, svg, aspirine, éthanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'chimie de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 02-chemistry'
---

# Chimie — une chaîne SMILES, une molécule

On lui donne une chaîne SMILES, la molécule revient : `/draw/chem?smiles=CCO` est l'éthanol. La disposition est smilesdrawer (MIT) et l'image est dessinée par le service — pas d'API de chimie externe, et la bibliothèque de disposition de ~200 KB se charge à la demande : seule cette adresse la paie.

Deux palettes vont avec le site : sombre (le défaut) pose une carte sombre, claire laisse la page blanche. Les atomes portent les couleurs des éléments (oxygène en rouge, azote en bleu, soufre en jaune, …) et la page d'exploration permet de cliquer un atome pour voir son nom.

## Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `smiles=` | la chaîne SMILES (obligatoire ; alias `s=`) | — |
| `w=` / `h=` | taille de la toile (w : 120–1600 ; h : 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` équivaut à `theme=light`.

## Exemples

### Éthanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Éthanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirine

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirine](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Paracétamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Paracétamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### D'autres molécules (liens vers la galerie)

[Benzène](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Acide acétique](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Caféine](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofène](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nicotine](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamine](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glucose](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Saccharose](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Pénicilline](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Cholestérol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Limites

- **Le SMILES doit s'analyser.** Une mauvaise chaîne renvoie 400 avec l'erreur propre de smilesdrawer ; pensez à encoder pour l'URL les caractères comme l'espace, `#` et `%` (`%3DO` est le `=O` encodé).
- **Les grosses molécules se serrent.** Des dizaines d'atomes (cholestérol, ATP) deviennent denses ; donnez-leur une toile plus grande (`w=760&h=560`) que le défaut.
- **`theme` suit la page.** Le défaut dark convient à un README sombre ; `theme=light` (ou `scheme=light`) pour une page de document blanche.

## En quoi cela diffère des autres sortes

Ce n'est pas un graphique statistique, c'est un **diagramme de structure** : les données ne sont pas des valeurs, mais la façon dont les atomes se relient. Et puisqu'une chaîne SMILES est une ligne de texte, toute l'image est une URL — notices de médicaments, supports de cours de chimie, un croquis de molécule dans un README, tout se colle.

Davantage dans la galerie : [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
