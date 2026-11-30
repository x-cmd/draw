---
x-title: 'Gráfico borboleta — duas séries, costas com costas'
x-desc: 'Gráfico borboleta do x-cmd/draw (`/draw?type=butterfly`). Duas séries de barras se espelham em torno de um eixo central compartilhado; cada lado pode ser empilhado, e qualquer lado pode levar uma linha na própria escala. Parâmetros: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'gráfico borboleta'
x-keywords: 'gráfico borboleta, butterfly chart, gráfico tornado, pirâmide etária, barras divergentes, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico borboleta'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 11-butterfly'
---

# Gráfico borboleta — duas séries, costas com costas

Um gráfico de barras horizontais só responde «qual é mais comprida». Comparar
duas coisas lado a lado significa dois gráficos. Um **gráfico borboleta** põe
as duas séries costas com costas em torno de um único eixo central: os
comprimentos se comparam direto e ele ocupa metade do espaço.

A mesma construção tem outros nomes por aí: **gráfico tornado** quando as
categorias estão ordenadas pelo tamanho, **pirâmide etária** para idade × sexo,
e de modo mais geral **gráfico de barras divergentes** para qualquer coisa em
volta de uma linha de zero. O draw chama isso de gráfico borboleta.

## Exemplos (o que você vê é o que a URL entrega; um clique abre a página interativa)

### Abertos contra fechados, por idade

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Dois motores: pico de memória contra dados no disco

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### População por idade — o mesmo gráfico em pé

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Barras contra uma linha — unidades diferentes, escalas diferentes

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### O mesmo gráfico, quatro visuais — limpo / trilha / marcas / os dois

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Nomes próprios de cada lado (para uma classificação)

Por padrão os dois lados compartilham um único conjunto de nomes de linha. Uma
classificação cuja asa esquerda são placas NVIDIA e cuja asa direita são placas
AMD precisa de **dois nomes de modelo diferentes por linha**. Dê a cada lado os
seus:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Assim que um lado tem nomes próprios, a coluna compartilhada de rótulos some —
cada lado é rotulado na própria borda externa. Na forma JSON isso é
`left.labels` / `right.labels`.

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `labels=` | as categorias — linhas em `lr`, colunas em `tb` | — |
| `llabels=` | os nomes de linha do lado **esquerdo** (uma classificação em que uma linha é uma placa NVIDIA e uma AMD) | os `labels` compartilhados |
| `rlabels=` | os nomes de linha do lado **direito** | os `labels` compartilhados |
| `left=` | a primeira série: `Name:v,v,v`, ou `name:v,v;name:v,v` para empilhar | — |
| `right=` | a segunda série, no mesmo formato | — |
| `line=` | uma linha na própria escala: `Name:v,v,v` | — |
| `lineside=` | em qual metade a linha fica: `left` / `right` | `right` |
| `dir=` | `lr` (barras para a esquerda e a direita) ou `tb` (barras para cima e para baixo) | `lr` |
| `title=` | título do gráfico | — |
| `unit=` | unidade, mostrada na legenda | — |
| `w=` / `h=` | tamanho da tela | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | família de estilo: `base` (padrão — limpo: sem trilha, sem marcas), `track` (uma trilha fraca atrás de cada barra), `grid` (as marcas verticais), `scale` (as duas) | `base` |
| `d=` | a forma JSON (abaixo) | — |

**A forma JSON** — para o que a forma curta não consegue dizer:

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
— eles empilham para fora, a partir do centro.

## 2. As quatro variantes

Um único formato de dados cobre todas:

| variante | como pedir |
|---|---|
| **simples** — duas séries, costas com costas | `left=` + `right=` |
| **empilhada** — cada lado é uma pilha de segmentos | `left=code:1,2;comments:3,4` (ponto e vírgula entre os segmentos) |
| **em pé** — as categorias viram colunas | `dir=tb` |
| **barras contra uma linha** — um lado é uma linha | `line=Name:v,v,v&lineside=right` (e deixe de fora as barras desse lado) |
| **uma linha sobre as barras** — a linha tem a própria escala | `line=…` junto com `left=`/`right=` |

Os dois lados compartilham **uma escala** para as barras — é esse o sentido, os
comprimentos são comparáveis. Uma linha sempre ganha **a própria escala**,
porque a unidade dela costuma ser outra.

## 3. Os quatro visuais (`t=`)

Uma trilha e um conjunto de marcas são «coisas vazias»: o trecho da trilha que
a barra não alcança fica cinza, e as marcas não carregam números. Quem lê toma
o cinza por parte dos dados e as linhas por andaime que sobrou. Por isso o
**padrão é limpo** — barras, o valor na ponta de cada barra e uma legenda:

| `t=` | visual | quando |
|---|---|---|
| `base` (padrão) | sem trilha, sem marcas | o caso comum |
| `track` | acrescenta uma trilha fraca atrás de cada barra | para mostrar até onde este lado poderia chegar |
| `grid` | acrescenta as marcas verticais dos dois lados | para mostrar os intervalos da escala |
| `scale` | trilha + marcas | o visual completo de «isto é uma régua» |

Os valores já ficam na ponta de cada barra, então tirar a trilha e as linhas
**não perde informação** — só as barras ainda se leem.

## 4. Na página explore

`/draw/explore?type=butterfly&…` mostra o gráfico e os parâmetros dele como uma
tabela editável: uma linha por categoria, uma coluna por segmento. Mudou um
valor, o gráfico redesenha; a URL acompanha.

## 5. Pegadinhas

- **A unidade fica na legenda, não no eixo.** Escreva `left=peak memory (GB):…`, e não `unit=GB`: quem acha «1k» debaixo de um eixo não tem como saber que isso quer dizer megabytes. A legenda é o único lugar que a pessoa olha.
- **Os dois lados compartilham a escala das barras.** Se um lado está em GB e o outro em bytes, a figura mente. Converta antes, ou ponha o segundo número numa linha.
- **`+` numa URL é espaço.** Um nome que começa com sinal de mais tem de ser escrito `%2B`.
- **Os nomes são o que se compara.** `Opened` e `Closed` ganham de `série A` e `série B`.
