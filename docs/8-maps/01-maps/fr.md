---
x-title: Cartes — choroplèthes sur le GeoJSON livré avec le service
x-desc: 'Cartes de x-cmd/draw (`/draw/echarts?d=`). Choroplèthes sur le GeoJSON livré avec le service : USA, CN, EU, JP, BR, AU, DE, KR. Paramètres : `d=` l''option ECharts en JSON, `w=/h=`.'
x-sidebar: carte
x-keywords: carte, 地图, draw, svg, choroplèthe, geo, région
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'carte de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 01-maps'
---

# Cartes — choroplèthes sur le GeoJSON livré avec le service

Les cartes passent par la couche ECharts : `d=` porte une option JSON simple,
et les contours des régions sont livrés avec le service — pas de service de
cartes, pas de clé d'API, pas de tuiles.

## Exemples (ce que vous voyez est ce que l'URL donne ; cliquez pour explorer)

### États des États-Unis, PIB par habitant

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520
```

[![États des États-Unis · PIB par habitant](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)

### Chine, provinces

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22China%20provinces%20%C2%B7%20GDP%20per%20capita%20%28example%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22High%22%2C%22Low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700
```

[![Provinces de Chine · PIB par habitant](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22China%20provinces%20%C2%B7%20GDP%20per%20capita%20%28example%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22High%22%2C%22Low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22%E4%B8%AD%E5%9B%BD%E5%90%84%E7%9C%81%E5%B8%82%20%C2%B7%20%E4%BA%BA%E5%9D%87%20GDP%28%E7%A4%BA%E4%BE%8B%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22%E9%AB%98%22%2C%22%E4%BD%8E%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700)

## 1. Paramètres

| paramètre | sens | défaut |
|---|---|---|
| `d=` | l'option ECharts en JSON | — |
| `w=` / `h=` | taille de la zone de dessin | taille naturelle |
| `v=` | figer la réponse sur une version | la plus récente |

L'option est de l'ECharts ordinaire : `series[].type` vaut `map`,
`series[].map` nomme la région, `series[].data` porte les valeurs.

## 2. Les régions livrées avec le service

| `map=` | région | `data[].name` s'écrit en |
|---|---|---|
| `USA` | les 50 États + DC | anglais — `California`, `New York` |
| `CN` | les provinces chinoises | formes courtes chinoises — `北京`, `广东` |
| `EU` | les 27 États membres de l'UE | anglais — `Sweden`, `Spain` |
| `JP` | les 47 préfectures | anglais — `Hokkaido`, `Aomori` |
| `BR` | les États brésiliens | portugais — `Acre`, `Amazonas` |
| `AU` | les États australiens | anglais — `Northern Territory` |
| `DE` | les 16 Länder allemands | allemand — `Hamburg`, `Niedersachsen` |
| `KR` | les 17 régions coréennes | anglais — `Gyeonggi-do` |

## 3. Pour que ce soit lisible

- **`visualMap`** transforme les nombres en un dégradé de couleurs.
  `inRange.color` doit être des valeurs hex concrètes — ECharts ne sait pas
  interpoler une variable CSS.
- **`series[].label`** allume les étiquettes. `labelLayout.hideOverlap` écarte
  celles qui ne tiennent pas, et c'est ce qui garde une carte dense lisible.
- **Une étiquette peut l'emporter sur les autres** — un État peut porter son
  propre texte et sa propre couleur, ainsi un État sombre garde un texte blanc :

```json
{"name":"California","value":103,"label":{"formatter":"CA","color":"#ffffff"}}
```

- **La projection est déjà appliquée.** Le moteur vous pose `aspectScale: 1`,
  parce que le GeoJSON livré est projeté et non une latitude/longitude brute.
  N'y touchez pas.

## 4. Pièges

- **`series[].map` nomme la région**, pas le pays : `USA`, `CN`, `EU` … Un nom
  inconnu est un 400.
- **`data[].name` doit correspondre exactement au GeoJSON** — `California`, pas
  `CA` ; `北京`, pas `北京市`. Un nom qui ne correspond pas n'est tout simplement
  pas dessiné.
- **`visualMap` veut des couleurs hex** — une variable CSS dans `inRange.color`
  se dessine en dégradé cassé.
- **`w=` / `h=` fixent la zone de dessin, pas la carte** — la carte est ajustée
  dans la place qui reste, laissez donc un peu des deux.
