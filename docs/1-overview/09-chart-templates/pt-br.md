---
x-title: 'Modelos de gráfico e substituição de parâmetros — links curtos, gráficos editáveis, modelos para contribuir'
x-desc: 'Um modelo de gráfico é um gráfico completo: paleta, grade, eixos, tipos de série, rótulos e dados. Abri-lo já é um exemplo; a URL passa a carregar só o que você mudou, como um mapa plano de caminhos para valores. Links curtos, gráficos editáveis e a mesma imagem nos dois casos.'
x-sidebar: 'Modelos de gráfico'
x-keywords: 'datalink, modelo, url, link curto, dados editáveis, modelo de gráfico, x-cmd/draw, agente, contexto de ia'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Modelos de gráfico e substituição de parâmetros — links curtos, gráficos editáveis, modelos para contribuir'
      inLanguage: 'pt-BR'
      about: 'Como o x-cmd/draw mantém URLs de gráfico curtas e editáveis com modelos de gráfico, e como contribuir com um'
---

# Modelos de gráfico e substituição de parâmetros

> **O modelo carrega a imagem; o link carrega a sua mudança.**
> A mesma ideia, contada do lado do link: [datalink.ac](https://datalink.ac).

---

## 1. O problema de “o gráfico inteiro na URL”

Uma opção do ECharts não é pequena. Uma opção decente — título, subtítulo, dois eixos, três séries, uma legenda, uma linha de fonte — tem 2–3 KB de JSON antes de entrar um único valor. Codificada em URL, isso vira 4–6 KB de link. Os gráficos que as pessoas realmente publicam — uma série temporal de 36 pontos com anotações, um gráfico de dispersão com 43 pontos e um rótulo em cada um — chegam a **12–15 KB**.

Um link desse tamanho não vai a lugar nenhum. O GitHub o corta num comentário de issue. O Slack o quebra em várias linhas. Um badge de README com 15 KB de query string derruba o renderizador. O instinto de “compartilhar a imagem” deixa de funcionar em silêncio justamente onde mais faz falta.

O jeito comum de resolver é encurtar o link descartando os dados — mas aí o link deixa de *ser* o gráfico. Ele só aponta para um. O que sobra é a imagem de um número, e o número em si se perdeu.

## 2. A divisão: o modelo carrega a imagem, o link carrega a mudança

Um modelo de gráfico é **um gráfico completo** — paleta, fontes, grade, estilo dos eixos, tipos de série, rótulos, legenda *e os dados*. Abra-o e você recebe aquele gráfico: `?tpl=trend-line` o renderiza exatamente como ele é.

O link carrega então apenas **o que você mudou**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Esse é o mecanismo inteiro:

- **O modelo é o padrão.** Abri-lo *é* um exemplo — um gráfico pronto com uma URL de algumas dezenas de caracteres.
- **Os parâmetros substituem.** `d=` é um mapa plano de *caminhos dentro da opção* para valores; o que ele nomeia é substituído, e todo o resto fica como o modelo define.
- **Os caminhos usam o vocabulário do ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ um agente não precisa de sintaxe nova, e uma pessoa consegue editá-los à mão.
- **Qualquer atributo pode ser substituído** — o modelo diz onde o conteúdo fica, sem cercá-lo.

### O conjunto de parâmetros

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Uma forma, um link: **o modelo mais o que você mudou.** O modelo está sempre lá — o editor o mostra no painel ao lado do gráfico —, então o link nunca precisa repetir os dados.

## 3. Seis gráficos, seis links curtos

Cada um deles é um único link. Abra-o e você recebe aquele gráfico; mude um número no link e o gráfico acompanha.

**Uma tendência com duas séries** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Um mapa de calor dos horários de release** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Barras e uma razão em dois eixos** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Um gráfico de dispersão com rótulos** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Um fluxo** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Uma linha do tempo** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Personalizar um deles é só uma questão de nomear o caminho:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Os modelos disponíveis hoje

| id | para que serve |
|---|---|
| `trend-line` | tendência de várias séries em um eixo ordenado |
| `bar-compare` | dois ou mais grupos lado a lado |
| `bar-rank` | ranking horizontal, nomes longos |
| `combo-bar-line` | barras e uma razão em dois eixos |
| `radar-compare` | painel de pontuação multidimensional |
| `pie-share` | parte de um todo |
| `stacked-bar-share` | composição ao longo do tempo |
| `treemap-share` | parte de um todo, codificada por área |
| `scatter-labeled` | duas medidas, cada ponto com nome |
| `heatmap-matrix` | cruzamento de duas dimensões discretas |
| `sankey-flow` | para onde o fluxo vai |
| `funnel-convert` | conversão passo a passo |
| `timeline-milestone` | uma linha de eventos datados |
| `gauge-kpi` | um único número, agora |
| `candlestick-price` | OHLC ao longo do tempo |

Estilos entram em camadas por cima: `tpl=trend-line.compact` (grade mais justa, sem legenda), `tpl=trend-line.labels` (rótulos de valor), e eles se combinam — `tpl=trend-line.compact.labels`.

## 5. Contribuindo com um modelo

Os modelos ficam neste repositório, em [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — a mesma pasta de onde o skill do agente é empacotado, de modo que um skill pode lê-los sem rede.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Um arquivo de modelo é uma opção completa do ECharts mais um bloco `$tpl`:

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

- `content` é o contrato: **os caminhos cujos valores pertencem à URL**. O editor sempre os escreve por extenso, então um link construído a partir desse modelo carrega o próprio título, os rótulos, os nomes das séries e os valores.
- Uma camada de estilo é um mapa plano de caminhos para valores, aplicado por cima do modelo base.
- `npm run templates` regenera a cópia embutida e o `index.tsv`; `npm run templates:check` falha se eles estiverem desatualizados.

Depois abra um pull request. Se quiser que o modelo apareça também no site, diga isso no PR — a galeria lê o mesmo índice.

## 6. Onde tudo isso fica

- **O site** — <https://www.x-cmd.com/draw> — o editor, a galeria e o seletor de modelos.
- **A documentação** — <https://www.x-cmd.com/draw/docs/> — esta página e as vizinhas.
- **O conceito, do lado do link** — <https://datalink.ac> — a mesma ideia contada como “dados no link: contexto para agentes, visão para pessoas”.
- **O repositório** — <https://github.com/x-cmd/draw> — a biblioteca, os modelos, o skill.
