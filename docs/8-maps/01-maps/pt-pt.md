---
x-title: Mapas — coroplethos sobre o GeoJSON que segue com o serviço
x-desc: 'Mapas do x-cmd/draw (`/draw/echarts?d=`). Coroplethos sobre o GeoJSON que segue com o serviço: USA, CN, EU, JP, BR, AU, DE, KR. Parâmetros: `d=` a opção do ECharts em JSON, `w=/h=`.'
x-sidebar: mapa
x-keywords: mapa, 地图, draw, svg, coropletho, geo, região
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'mapa do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 01-maps'
---

# Mapas — coroplethos sobre o GeoJSON que segue com o serviço

Os mapas passam pela camada do ECharts: `d=` leva uma opção JSON simples, e os
contornos das regiões seguem com o serviço — sem serviço de mapas, sem chave de
API, sem pedidos de mosaico.

## Exemplos (o que se vê é o que o URL entrega; clique-se para explorar)

### Estados dos EUA, PIB por habitante

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520
```

[![Estados dos EUA · PIB por habitante](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)

### China, províncias

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22China%20provinces%20%C2%B7%20GDP%20per%20capita%20%28example%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22High%22%2C%22Low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700
```

[![Províncias da China · PIB por habitante](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22China%20provinces%20%C2%B7%20GDP%20per%20capita%20%28example%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22High%22%2C%22Low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22%E4%B8%AD%E5%9B%BD%E5%90%84%E7%9C%81%E5%B8%82%20%C2%B7%20%E4%BA%BA%E5%9D%87%20GDP%28%E7%A4%BA%E4%BE%8B%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22%E9%AB%98%22%2C%22%E4%BD%8E%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700)

## 1. Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `d=` | a opção do ECharts em JSON | — |
| `w=` / `h=` | tamanho da área de desenho | tamanho natural |
| `v=` | fixar a resposta numa versão | a mais recente |

A opção é ECharts corrente: `series[].type` é `map`, `series[].map` nomeia a
região, `series[].data` transporta os valores.

## 2. As regiões que seguem com o serviço

| `map=` | região | `data[].name` escreve-se em |
|---|---|---|
| `USA` | cinquenta estados e o DC | em inglês: `California`, `New York` |
| `CN` | províncias da China | formas breves em chinês: `北京`, `广东` |
| `EU` | vinte e sete Estados-Membros da UE | em inglês: `Sweden`, `Spain` |
| `JP` | quarenta e sete prefeituras | em inglês: `Hokkaido`, `Aomori` |
| `BR` | estados do Brasil | em português: `Acre`, `Amazonas` |
| `AU` | estados da Austrália | em inglês: `Northern Territory` |
| `DE` | dezasseis Länder da Alemanha | em alemão: `Hamburg`, `Niedersachsen` |
| `KR` | dezassete regiões da Coreia | em inglês: `Gyeonggi-do` |

## 3. Para se manter legível

- **`visualMap`** converte os números numa rampa de cor. `inRange.color` tem de
  ser valores hex concretos — o ECharts não interpola uma variável CSS.
- **`series[].label`** acende as etiquetas. `labelLayout.hideOverlap` deixa cair
  as que não têm lugar, e é por isso que um mapa denso continua legível.
- **Uma etiqueta pode prevalecer sobre as outras** — um estado pode trazer o
  próprio texto e a própria cor, e assim um estado escuro fica com texto branco:

```json
{"name":"California","value":103,"label":{"formatter":"CA","color":"#ffffff"}}
```

- **A projeção já está aplicada.** O motor define `aspectScale: 1`, porque o
  GeoJSON que segue já vem projetado, e não é latitude e longitude em bruto.
  Deixe-se estar.

## 4. Armadilhas

- **`series[].map` designa a região e não o país**: `USA`, `CN`, `EU` …
  Um nome desconhecido responde com 400.
- **`data[].name` tem de coincidir com o GeoJSON à letra** — `California`, não
  `CA`; `北京`, não `北京市`. Um nome que não coincide não é desenhado.
- **`visualMap` exige cores hex** — uma variável CSS em `inRange.color` sai
  como uma rampa partida.
- **`w=` / `h=` definem a área de desenho, não o mapa** — o mapa encaixa-se no
  espaço que resta, pelo que se deixa um pouco de ambos.
