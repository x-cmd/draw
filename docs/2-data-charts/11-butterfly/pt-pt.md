---
x-title: 'Gráfico em borboleta — duas séries, costas com costas'
x-desc: 'Gráfico em borboleta do x-cmd/draw (`/draw?type=butterfly`). Duas séries de barras espelham-se em torno de um eixo central partilhado; cada lado pode ser empilhado e qualquer um pode levar uma linha na sua própria escala. Parâmetros: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'gráfico em borboleta'
x-keywords: 'gráfico em borboleta, butterfly chart, gráfico tornado, pirâmide etária, barras divergentes, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico em borboleta'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 11-butterfly'
---

# Gráfico em borboleta — duas séries, costas com costas

Um gráfico de barras horizontais só responde a «qual é a mais comprida».
Comparar duas coisas lado a lado implica dois gráficos. Um **gráfico em
borboleta** coloca as duas séries costas com costas em torno de um único eixo
central: os comprimentos comparam-se diretamente e ocupa metade do espaço.

A mesma construção tem outros nomes: **gráfico tornado** quando as categorias
estão ordenadas pela grandeza, **pirâmide etária** para idade × sexo e, de
forma mais geral, **gráfico de barras divergentes** para o que quer que seja
em torno de uma linha de zero. O draw chama-lhe gráfico em borboleta.

## Exemplos (o que se vê é o que o URL entrega; um clique abre a página interativa)

### Abertos face a fechados, por idade

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Dois motores: memória de pico face a dados no disco

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### População por idade — o mesmo gráfico na vertical

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Barras face a uma linha — unidades diferentes, escalas diferentes

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### O mesmo gráfico, quatro aspetos — limpo / rasto / graduações / ambos

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Nomes próprios de cada lado (para uma tabela de posições)

Por predefinição os dois lados partilham um único conjunto de nomes de linha.
Uma tabela de posições cuja asa esquerda são placas NVIDIA e cuja asa direita
são placas AMD precisa de **dois nomes de modelo diferentes por linha**. Dê a
cada lado os seus:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Mal um lado tem nomes próprios, a coluna partilhada de etiquetas desaparece —
cada lado fica etiquetado na sua margem exterior. Na forma JSON são
`left.labels` / `right.labels`.

## 1. Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `labels=` | as categorias — linhas em `lr`, colunas em `tb` | — |
| `llabels=` | os nomes de linha do lado **esquerdo** (uma tabela de posições em que uma linha é uma placa NVIDIA e uma AMD) | as `labels` partilhadas |
| `rlabels=` | os nomes de linha do lado **direito** | as `labels` partilhadas |
| `left=` | a primeira série: `Name:v,v,v`, ou `name:v,v;name:v,v` para empilhar | — |
| `right=` | a segunda série, com a mesma forma | — |
| `line=` | uma linha na sua própria escala: `Name:v,v,v` | — |
| `lineside=` | em que metade fica a linha: `left` / `right` | `right` |
| `dir=` | `lr` (barras para a esquerda e para a direita) ou `tb` (barras para cima e para baixo) | `lr` |
| `title=` | título do gráfico | — |
| `unit=` | unidade, mostrada na legenda | — |
| `w=` / `h=` | tamanho da área | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | família de estilo: `base` (predefinição — limpo: sem rasto, sem graduações), `track` (um rasto ténue atrás de cada barra), `grid` (as graduações verticais), `scale` (ambos) | `base` |
| `d=` | a forma JSON (abaixo) | — |

**A forma JSON** — para aquilo que a forma curta não consegue dizer:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Um lado com vários segmentos usa `"segments": [{"name": "code", "values": [...]}, …]`
— empilham-se para fora, a partir do centro.

## 2. As quatro variantes

Uma única forma de dados cobre todas:

| variante | como a pedir |
|---|---|
| **simples** — duas séries, costas com costas | `left=` + `right=` |
| **empilhada** — cada lado é uma pilha de segmentos | `left=code:1,2;comments:3,4` (ponto e vírgula entre os segmentos) |
| **na vertical** — as categorias passam a colunas | `dir=tb` |
| **barras face a uma linha** — um lado é uma linha | `line=Name:v,v,v&lineside=right` (e omitem-se as barras desse lado) |
| **uma linha sobre as barras** — a linha tem a sua própria escala | `line=…` em conjunto com `left=`/`right=` |

Os dois lados partilham **uma escala** para as barras — é esse o propósito, os
comprimentos são comparáveis. Uma linha recebe sempre **a sua própria escala**,
porque a unidade costuma ser outra.

## 3. Os quatro aspetos (`t=`)

Um rasto e um conjunto de graduações são «coisas vazias»: o troço do rasto que
a barra não alcança fica cinzento, e as graduações não trazem números. Quem lê
toma o cinzento por parte dos dados e as linhas por andaime que ficou. Por isso
a **predefinição é limpa** — barras, o valor na extremidade de cada barra e uma
legenda:

| `t=` | aspeto | quando |
|---|---|---|
| `base` (predefinição) | sem rasto, sem graduações | o caso habitual |
| `track` | acrescenta um rasto ténue atrás de cada barra | para mostrar até onde este lado poderia chegar |
| `grid` | acrescenta as graduações verticais de ambos os lados | para mostrar os intervalos da escala |
| `scale` | rasto + graduações | o aspeto completo de «isto é uma régua» |

Os valores já estão na extremidade de cada barra, pelo que retirar o rasto e as
linhas **não perde informação** — só as barras continuam legíveis.

## 4. Na página explore

`/draw/explore?type=butterfly&…` mostra o gráfico e os respectivos parâmetros
como uma tabela editável: uma linha por categoria, uma coluna por segmento. Um
valor alterado redesenha o gráfico; o URL acompanha.

## 5. Armadilhas

- **A unidade fica na legenda, não no eixo.** Escreva-se `left=peak memory (GB):…` e não `unit=GB`: quem encontra «1k» por baixo de um eixo não tem maneira de saber que isso significa megabytes. A legenda é o único sítio que se olha.
- **Os dois lados partilham a escala das barras.** Se um lado está em GB e o outro em octetos, a figura mente. Converta-se primeiro, ou coloque-se o segundo número numa linha.
- **`+` num URL é um espaço.** Um nome que começa por um sinal de mais tem de se escrever `%2B`.
- **Os nomes são o que se compara.** `Opened` e `Closed` vencem `série A` e `série B`.
