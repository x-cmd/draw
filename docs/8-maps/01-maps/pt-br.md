---
x-title: Mapas — coropletas sobre o GeoJSON que vem com o serviço
x-desc: 'Mapas do x-cmd/draw (`/draw/echarts?d=`). Coropletas sobre o GeoJSON que vem com o serviço: USA, CN, EU, JP, BR, AU, DE, KR. Parâmetros: `d=` a opção do ECharts como JSON, `w=/h=`.'
x-sidebar: mapa
x-keywords: mapa, 地图, draw, svg, coropleta, geo, região
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'mapa do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 01-maps'
---

# Mapas — coropletas sobre o GeoJSON que vem com o serviço

Os mapas passam pela camada do ECharts: `d=` carrega uma opção JSON simples, e
os contornos das regiões vêm com o serviço — sem serviço de mapas, sem chave de
API, sem pedidos de tile.

## Exemplos (o que você vê é o que a URL entrega; clique para explorar)

### Estados dos EUA, PIB per capita

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520
```

[![Estados dos EUA · PIB per capita](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22US%20states%20%C2%B7%20GDP%20per%20capita%202024%20%C2%B7%20thousand%20USD%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A50%2C%22max%22%3A120%2C%22orient%22%3A%22horizontal%22%2C%22left%22%3A%22center%22%2C%22bottom%22%3A8%2C%22text%22%3A%5B%22high%22%2C%22low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A200%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22USA%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22New%20York%22%2C%22value%22%3A117%7D%2C%7B%22name%22%3A%22Washington%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22California%22%2C%22value%22%3A103%7D%2C%7B%22name%22%3A%22Illinois%22%2C%22value%22%3A90%7D%2C%7B%22name%22%3A%22Texas%22%2C%22value%22%3A89%7D%2C%7B%22name%22%3A%22Florida%22%2C%22value%22%3A74%7D%2C%7B%22name%22%3A%22Mississippi%22%2C%22value%22%3A54%7D%5D%7D%5D%7D&w=760&h=520)

### China, províncias

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22China%20provinces%20%C2%B7%20GDP%20per%20capita%20%28example%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22High%22%2C%22Low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700
```

[![Províncias da China · PIB per capita](https://x-cmd.com/draw/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22China%20provinces%20%C2%B7%20GDP%20per%20capita%20%28example%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22High%22%2C%22Low%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22%3A%7B%22text%22%3A%22%E4%B8%AD%E5%9B%BD%E5%90%84%E7%9C%81%E5%B8%82%20%C2%B7%20%E4%BA%BA%E5%9D%87%20GDP%28%E7%A4%BA%E4%BE%8B%29%22%7D%2C%22visualMap%22%3A%7B%22min%22%3A40%2C%22max%22%3A130%2C%22orient%22%3A%22vertical%22%2C%22left%22%3A10%2C%22bottom%22%3A16%2C%22text%22%3A%5B%22%E9%AB%98%22%2C%22%E4%BD%8E%22%5D%2C%22itemWidth%22%3A12%2C%22itemHeight%22%3A150%2C%22inRange%22%3A%7B%22color%22%3A%5B%22%23dbeafe%22%2C%22%2393c5fd%22%2C%22%233b82f6%22%2C%22%231d4ed8%22%5D%7D%7D%2C%22series%22%3A%5B%7B%22type%22%3A%22map%22%2C%22map%22%3A%22CN%22%2C%22roam%22%3Afalse%2C%22label%22%3A%7B%22show%22%3Atrue%2C%22fontSize%22%3A9%2C%22color%22%3A%22%230f172a%22%7D%2C%22labelLayout%22%3A%7B%22hideOverlap%22%3Atrue%7D%2C%22itemStyle%22%3A%7B%22areaColor%22%3A%22%23f1f5f9%22%2C%22borderColor%22%3A%22%23ffffff%22%2C%22borderWidth%22%3A0.6%7D%2C%22data%22%3A%5B%7B%22name%22%3A%22%E5%8C%97%E4%BA%AC%22%2C%22value%22%3A118%7D%2C%7B%22name%22%3A%22%E4%B8%8A%E6%B5%B7%22%2C%22value%22%3A121%7D%2C%7B%22name%22%3A%22%E5%B9%BF%E4%B8%9C%22%2C%22value%22%3A104%7D%2C%7B%22name%22%3A%22%E6%B1%9F%E8%8B%8F%22%2C%22value%22%3A101%7D%2C%7B%22name%22%3A%22%E6%B5%99%E6%B1%9F%22%2C%22value%22%3A108%7D%2C%7B%22name%22%3A%22%E5%9B%9B%E5%B7%9D%22%2C%22value%22%3A70%7D%2C%7B%22name%22%3A%22%E6%B2%B3%E5%8D%97%22%2C%22value%22%3A63%7D%2C%7B%22name%22%3A%22%E7%94%98%E8%82%83%22%2C%22value%22%3A48%7D%5D%7D%5D%7D&w=560&h=700)

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `d=` | a opção do ECharts como JSON | — |
| `w=` / `h=` | tamanho da tela | tamanho natural |
| `v=` | congelar a resposta numa versão | a mais recente |

A opção é ECharts comum: `series[].type` é `map`, `series[].map` nomeia a
região, `series[].data` carrega os valores.

## 2. As regiões que vêm com o serviço

| `map=` | região | `data[].name` se escreve em |
|---|---|---|
| `USA` | os 50 estados + DC | inglês — `California`, `New York` |
| `CN` | as províncias chinesas | formas curtas em chinês — `北京`, `广东` |
| `EU` | os 27 Estados-membros da UE | inglês — `Sweden`, `Spain` |
| `JP` | as 47 prefeituras | inglês — `Hokkaido`, `Aomori` |
| `BR` | os estados brasileiros | português — `Acre`, `Amazonas` |
| `AU` | os estados australianos | inglês — `Northern Territory` |
| `DE` | os 16 Länder alemães | alemão — `Hamburg`, `Niedersachsen` |
| `KR` | as 17 regiões coreanas | inglês — `Gyeonggi-do` |

## 3. Para ficar legível

- **`visualMap`** transforma os números numa rampa de cor. `inRange.color` tem
  de ser valores hex concretos — o ECharts não interpola uma variável CSS.
- **`series[].label`** liga os rótulos. `labelLayout.hideOverlap` descarta os
  que não cabem, e é isso que mantém um mapa denso legível.
- **Um rótulo pode se sobrepor aos outros** — um estado pode trazer o próprio
  texto e a própria cor, e assim um estado escuro fica com texto branco:

```json
{"name":"California","value":103,"label":{"formatter":"CA","color":"#ffffff"}}
```

- **A projeção já está aplicada.** O desenhador define `aspectScale: 1` para
  você, porque o GeoJSON que vem junto já está projetado, e não é latitude e
  longitude cruas. Deixe quieto.

## 4. Armadilhas

- **`series[].map` nomeia a região**, não o país: `USA`, `CN`, `EU` … Um nome
  desconhecido é um 400.
- **`data[].name` tem de bater com o GeoJSON à risca** — `California`, não
  `CA`; `北京`, não `北京市`. Um nome que não bate simplesmente não é desenhado.
- **`visualMap` precisa de cores hex** — uma variável CSS em `inRange.color`
  sai como uma rampa quebrada.
- **`w=` / `h=` definem a tela, não o mapa** — o mapa se encaixa no espaço que
  sobra, então deixe um pouco dos dois.
