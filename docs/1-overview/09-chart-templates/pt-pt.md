---
x-title: 'Modelos de gráfico e substituição de parâmetros — ligações curtas, gráficos editáveis, modelos para contribuir'
x-desc: 'Um modelo de gráfico é um gráfico completo: paleta, grelha, eixos, tipos de série, etiquetas e dados. Abri-lo já é um exemplo; o URL passa a transportar apenas o que alterou, como um mapa plano de caminhos para valores. Ligações curtas, gráficos editáveis e a mesma imagem nos dois casos.'
x-sidebar: 'Modelos de gráfico'
x-keywords: 'datalink, modelo, url, ligação curta, dados editáveis, modelo de gráfico, x-cmd/draw, agente, contexto de ia'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Modelos de gráfico e substituição de parâmetros — ligações curtas, gráficos editáveis, modelos para contribuir'
      inLanguage: 'pt-PT'
      about: 'Como o x-cmd/draw mantém os URL dos gráficos curtos e editáveis com modelos de gráfico, e como contribuir com um'
---

# Modelos de gráfico e substituição de parâmetros

> **O modelo transporta a imagem; a ligação transporta a sua alteração.**
> A mesma ideia, contada do lado da ligação: [datalink.ac](https://datalink.ac).

---

## 1. O problema de “o gráfico inteiro no URL”

Uma opção do ECharts não é pequena. Uma opção decente — título, subtítulo, dois eixos, três séries, uma legenda, uma linha de fonte — tem 2–3 KB de JSON antes de entrar um único valor. Codificada em URL, isso dá 4–6 KB de ligação. Os gráficos que as pessoas realmente publicam — uma série temporal de 36 pontos com anotações, um gráfico de dispersão com 43 pontos e uma etiqueta em cada um — chegam aos **12–15 KB**.

Uma ligação deste tamanho não vai a lado nenhum. O GitHub corta-a num comentário de issue. O Slack parte-a em várias linhas. Um emblema de README com 15 KB de cadeia de consulta deita abaixo o renderizador. O instinto de “partilhar a imagem” deixa de funcionar em silêncio precisamente onde mais falta faz.

A solução habitual é encurtar a ligação descartando os dados — mas, assim, a ligação deixa de *ser* o gráfico. Limita-se a apontar para um. O que fica é a imagem de um número, e o número em si perdeu-se.

## 2. A divisão: o modelo transporta a imagem, a ligação transporta a alteração

Um modelo de gráfico é **um gráfico completo** — paleta, tipos de letra, grelha, estilo dos eixos, tipos de série, etiquetas, legenda *e os dados*. Abra-o e obtém esse gráfico: `?tpl=trend-line` apresenta-o exatamente como está.

A ligação transporta então apenas **o que alterou**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Este é todo o mecanismo:

- **O modelo é o predefinido.** Abri-lo *é* um exemplo — um gráfico pronto com um URL de algumas dezenas de carateres.
- **Os parâmetros substituem.** `d=` é um mapa plano de *caminhos dentro da opção* para valores; o que nomeia é substituído, e tudo o resto fica como o modelo o define.
- **Os caminhos usam o vocabulário do ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ um agente não precisa de sintaxe nova, e uma pessoa consegue editá-los à mão.
- **Qualquer atributo pode ser substituído** — o modelo indica onde o conteúdo está, sem o cercar.

### O conjunto de parâmetros

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Uma só forma, uma só ligação: **o modelo mais o que alterou.** O modelo está sempre lá — o editor mostra-o no painel ao lado do gráfico —, pelo que a ligação nunca precisa de repetir os dados.

## 3. Seis gráficos, seis ligações curtas

Cada um deles é uma única ligação. Abra-a e obtém esse gráfico; altere um número na ligação e o gráfico acompanha.

**Uma tendência com duas séries** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Um mapa de calor dos horários de lançamento** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Barras e uma razão em dois eixos** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Um gráfico de dispersão com etiquetas** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Um fluxo** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Uma cronologia** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Personalizar um deles resume-se a indicar o caminho:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Os modelos disponíveis atualmente

| id | para que serve |
|---|---|
| `trend-line` | tendência de várias séries num eixo ordenado |
| `bar-compare` | dois ou mais grupos lado a lado |
| `bar-rank` | classificação horizontal, nomes longos |
| `combo-bar-line` | barras e uma razão em dois eixos |
| `radar-compare` | painel de pontuação multidimensional |
| `pie-share` | parte de um todo |
| `stacked-bar-share` | composição ao longo do tempo |
| `treemap-share` | parte de um todo, codificada por área |
| `scatter-labeled` | duas medidas, cada ponto com nome |
| `heatmap-matrix` | cruzamento de duas dimensões discretas |
| `sankey-flow` | para onde vai o fluxo |
| `funnel-convert` | conversão passo a passo |
| `timeline-milestone` | uma linha de eventos datados |
| `gauge-kpi` | um único número, agora |
| `candlestick-price` | OHLC ao longo do tempo |

Os estilos sobrepõem-se por camadas: `tpl=trend-line.compact` (grelha mais apertada, sem legenda), `tpl=trend-line.labels` (etiquetas de valor), e combinam-se — `tpl=trend-line.compact.labels`.

## 5. Contribuir com um modelo

Os modelos ficam neste repositório, em [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — a mesma pasta a partir da qual o skill do agente é empacotado, de modo que um skill os pode ler sem rede.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Um ficheiro de modelo é uma opção completa do ECharts mais um bloco `$tpl`:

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

- `content` é o contrato: **os caminhos cujos valores pertencem ao URL**. O editor escreve-os sempre por extenso, pelo que uma ligação construída a partir deste modelo transporta o seu próprio título, etiquetas, nomes de séries e valores.
- Uma camada de estilo é um mapa plano de caminhos para valores, aplicado por cima do modelo base.
- `npm run templates` regenera a cópia incluída e o `index.tsv`; `npm run templates:check` falha se estiverem desatualizados.

Depois abra um pull request. Se quiser que o modelo apareça também no site, diga-o no PR — a galeria lê o mesmo índice.

## 6. Onde tudo isto está

- **O site** — <https://www.x-cmd.com/draw> — o editor, a galeria e o seletor de modelos.
- **A documentação** — <https://www.x-cmd.com/draw/docs/> — esta página e as vizinhas.
- **O conceito, do lado da ligação** — <https://datalink.ac> — a mesma ideia contada como “dados na ligação: contexto para agentes, visão para pessoas”.
- **O repositório** — <https://github.com/x-cmd/draw> — a biblioteca, os modelos, o skill.
