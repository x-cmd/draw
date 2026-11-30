---
x-title: Parâmetros — um conjunto, três entradas (URL / CLI / npm)
x-desc: 'Referência dos parâmetros do x-cmd/draw: o mesmo gráfico em três formas, as regras de codificação do URL e o endpoint que cada tipo utiliza.'
x-sidebar: parâmetros
x-keywords: parâmetros, URL, CLI, npm, codificação, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'parâmetros do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 07-params'
---

# Parâmetros — um conjunto, três entradas (URL / CLI / npm)

**Os mesmos parâmetros, três formas de os escrever.** A semântica e o resultado são
idênticos — mudar de entrada não deve exigir reflexão.

## Três entradas

| entrada | como | serve para |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | colar num README, numa issue ou numa PR; `format=png` para guardar a imagem |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | desenhar no próprio computador; um sufixo `.png` faz a rasterização |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | desenhar dentro do programa; sem rede |

## O mesmo gráfico, três formas

| parâmetro | URL | CLI | npm |
|---|---|---|---|
| tipo de gráfico | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| categorias | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| valores | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| título | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| unidade | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| estilo | `t=evil` | `--theme evil` (ou `--t evil`) | `{ t: 'evil' }` |
| claro/escuro | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| tamanho | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| etiquetas de valor | `num=all` | `--num all` | `{ num: 'all' }` |
| parâmetros repetidos | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Uma opção longa da CLI é o nome do parâmetro de consulta (`--theme` = `t=`,
> `--width` = `w=`), e uma opção desconhecida passa tal como está como parâmetro de
> consulta; uma opção repetida é um parâmetro repetido. A CLI também aceita uma
> cadeia de consulta nua:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Regras de codificação do URL

| carácter | escreva-o como | porquê |
|---|---|---|
| espaço | `%20` | não `+` — um `+` numa cadeia de consulta lê-se como espaço |
| `+` (um mais verdadeiro) | `%2B` | quando um nome começa por um (`C++`) |
| `&` | `%26` | separa os parâmetros |
| `=` | `%3D` | separa a chave do valor |
| `;` | `%3B` | a sintaxe dos nós de arquitetura usa ponto e vírgula; escape-os dentro dos nomes |
| `#` | `%23` | abre o fragmento |
| `<` `>` | `%3C` `%3E` | para notação UML como `<<include>>` |
| chinês | codificação por percentagem | o navegador trata disso; um URL escrito à mão exige UTF-8 |

`;` `=` `,` `:` `/` `@` não precisam de escape — a sintaxe de arquitetura `n=` `e=` `b=`
apoia-se neles para dividir os campos.

## Que endpoint utiliza cada tipo de gráfico

| entrada | endpoint | tipos |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | a sobreposição ECharts: grafo de forças, relações circulares, sunburst, treemap, funil, theme river, mapas… |
| **arch2** | `/draw/arch2?n=…&e=…` | arquitetura v2 (colorida por tipo, com legenda) |
| **archmap** | `/draw/archmap?n=…&e=…` | arquitetura (caixas lisas) |
| **mermaid** | `/draw/mermaid?m=…` | diagramas de fluxo Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | sequência, caso de utilização, ERD, classe, fluxo de dados, ciclo de vida |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | mapa mental |
| **tokei** | `/draw/tokei?langs=…` | composição do código |

## Duas ligações, dois trabalhos

| ligação | o que é |
|---|---|
| `https://x-cmd.com/draw?type=…` | **a imagem** — SVG/PNG, pronta a embutir |
| `https://x-cmd.com/draw/explore?type=…` | **o editor** — o gráfico ao lado de uma tabela; altere uma célula e ele volta a desenhar, depois copie o URL da imagem |

Cada ficha na página de demonstração (`/draw/demo`) tem um botão "Copiar URL da imagem",
e esse botão copia a primeira.
