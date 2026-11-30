---
x-title: Parâmetros — um conjunto, três entradas (URL / CLI / npm)
x-desc: 'Referência de parâmetros do x-cmd/draw: o mesmo gráfico em três formas, as regras de codificação de URL e qual endpoint cada tipo usa.'
x-sidebar: parâmetros
x-keywords: parâmetros, URL, CLI, npm, codificação, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'parâmetros do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 07-params'
---

# Parâmetros — um conjunto, três entradas (URL / CLI / npm)

**Os mesmos parâmetros, três jeitos de escrever.** A semântica e a saída são
idênticas — trocar de entrada não deve custar raciocínio.

## Três entradas

| entrada | como | serve para |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | colar num README, numa issue ou numa PR; `format=png` para salvar a imagem |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | renderizar na máquina; um sufixo `.png` rasteriza para você |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | desenhar dentro do seu programa; sem rede |

## O mesmo gráfico, três jeitos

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
| rótulos de valor | `num=all` | `--num all` | `{ num: 'all' }` |
| parâmetros repetidos | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Uma flag longa da CLI é o nome do parâmetro de consulta (`--theme` = `t=`,
> `--width` = `w=`), e uma flag desconhecida passa direto como parâmetro de
> consulta; uma flag repetida é um parâmetro repetido. A CLI também aceita uma
> query string crua:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Regras de codificação de URL

| caractere | escreva como | por quê |
|---|---|---|
| espaço | `%20` | não `+` — um `+` na query string é lido como espaço |
| `+` (um mais de verdade) | `%2B` | quando um nome começa com um (`C++`) |
| `&` | `%26` | ele separa parâmetros |
| `=` | `%3D` | ele separa a chave do valor |
| `;` | `%3B` | a sintaxe de nós da arquitetura usa ponto e vírgula; faça escape dentro dos nomes |
| `#` | `%23` | ele abre o fragmento |
| `<` `>` | `%3C` `%3E` | para notação UML como `<<include>>` |
| chinês | codificação percentual | o navegador faz isso; URL escrita à mão precisa de UTF-8 |

`;` `=` `,` `:` `/` `@` não precisam de escape — a sintaxe de arquitetura `n=` `e=` `b=`
depende deles para fatiar os campos.

## Qual endpoint cada tipo de gráfico usa

| entrada | endpoint | tipos |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | a camada ECharts: grafo de forças, relações circulares, sunburst, treemap, funil, theme river, mapas… |
| **arch2** | `/draw/arch2?n=…&e=…` | arquitetura v2 (colorida por tipo, com legenda) |
| **archmap** | `/draw/archmap?n=…&e=…` | arquitetura (caixas simples) |
| **mermaid** | `/draw/mermaid?m=…` | fluxogramas Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | sequência, caso de uso, ERD, classe, fluxo de dados, ciclo de vida |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | mapa mental |
| **tokei** | `/draw/tokei?langs=…` | composição do código |

## Dois links, dois trabalhos

| link | o que é |
|---|---|
| `https://x-cmd.com/draw?type=…` | **a imagem** — SVG/PNG, pronta para incorporar |
| `https://x-cmd.com/draw/explore?type=…` | **o editor** — o gráfico ao lado de uma tabela; mude uma célula e ele redesenha, depois copie a URL da imagem |

Cada cartão na página de demonstração (`/draw/demo`) tem um botão "Copiar URL da imagem",
e ele copia o primeiro.
