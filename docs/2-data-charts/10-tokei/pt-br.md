---
x-title: Composição do código — os números do tokei como gráfico
x-desc: 'Gráfico de composição do código do x-cmd/draw (`/draw/tokei`). Pega o JSON de `tokei --output json` e desenha uma coluna empilhada por linguagem: código, comentários, linhas em branco. Parâmetros: `d=` o json do tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: composição do código
x-keywords: composição do código, tokei, draw, svg, estatísticas do repositório, estatísticas de linguagens
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico de composição do código do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 10-tokei'
---

# Composição do código — os números do tokei como gráfico

`/draw/tokei` pega o JSON que `tokei --output json` imprime e desenha:
uma coluna por linguagem, dividida em **código**, **comentários** e **linhas em branco**.

## Exemplos (a URL mostra o que você vê; clique para explorar)

### As linguagens de um repositório

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Composição do código](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

A mesma figura pelo endpoint de barras comum — `stack=1` e três séries:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Composição do código · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Quatro jeitos de dispor

`?layout=` escolhe a forma. O padrão é a coluna empilhada; os outros três
espalham os dados do mesmo modo que um [gráfico borboleta](../11-butterfly/en.md).

| `layout=` | o que você obtém |
|---|---|
| `bar` (padrão) | uma coluna empilhada por linguagem — código, comentários, linhas em branco — e, quando a entrada traz contagem de arquivos, uma **linha de arquivos no próprio eixo direito** (arquivos e linhas não são a mesma medida; um eixo só mentiria) |
| `butterfly` | código à esquerda, comentários + linhas em branco à direita (uma escala, para os comprimentos se compararem), arquivos como uma linha sobre o lado esquerdo |
| `files` | contagem de arquivos à esquerda, as três contagens de linhas à direita — duas escalas, porque as unidades diferem |
| `tb` | os mesmos dados em pé: as barras crescem para cima e para baixo em vez de para a esquerda e a direita |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Dois jeitos de entregar os números

**O curto — `langs=`, e é o que a gente recomenda:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Cada item é `linguagem:código:comentários:linhas em branco[:arquivos]`, separado por vírgula;
os três últimos podem ficar de fora. Fica cerca de oito vezes mais curto que a forma JSON,
e uma pessoa — ou um agente — lê sem precisar desfazer escape. O quarto número, opcional, é a
**contagem de arquivos**, que a linha de arquivos e o layout `files` desenham.

**O da máquina — `d=`, o JSON que `tokei --output json` imprime:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Os dois dão a mesma figura. A forma JSON aceita a saída do próprio tokei do jeito que vem,
incluindo o detalhe por arquivo: o número de entradas `reports` é a contagem de arquivos,
então uma rodada completa do tokei entrega a linha de arquivos de graça. A forma de propriedades é a que entra num README.

## 3. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `langs=` | a forma curta: `Lang:code:comments:blanks[:files]`, separada por vírgula | — |
| `layout=` | `bar` (padrão), `butterfly`, `files` ou `tb` | `bar` |
| `d=` | a forma JSON (a saída do próprio tokei, ou um subconjunto enxuto) | — |
| `title=` | título do gráfico | — |
| `unit=` | unidade ao lado dos valores | — |
| `w=` / `h=` | tamanho da tela | 760 × 440 |
| `t=` | aparência (as famílias de barras) | — |
| `scheme=` | `dark` / `light` | automático |

## 4. A entrada

`tokei --output json` imprime um objeto por linguagem:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

A saída inteira funciona — os `reports` e `children` de cada arquivo são lidos e
ignorados; só entram os três totais por linguagem. Um objeto enxuto só com
esses três números por linguagem também funciona, e é o que você quer
quando a URL precisa continuar curta.

O endpoint faz duas coisas por você:

- a linha `Total` que o tokei acrescenta **não** vira coluna;
- as linguagens são ordenadas pelo total, **a maior primeiro**.

## 5. POST direto do tokei

O corpo de um POST é o JSON, então o conjunto é um cano só:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Só o que o PR mudou

Num pull request, rode o tokei nos arquivos que o diff toca:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

e envie isso. O gráfico mostra então o acréscimo, não o repositório inteiro —
o número que quem revisa de fato quer. O mesmo truque dá a uma
versão o gráfico de «o que mudou desde a última tag».

## 7. Pegadinhas

- **A entrada tem que ter a forma do tokei** — um objeto `linguagem → {code, comments, blanks}`. Qualquer outra coisa é um 400, com a forma esperada na mensagem.
- **Linguagens vazias são descartadas** — uma linguagem com zero de código, zero de comentários e zero de linhas em branco não ganha coluna.
- **A conta é de linhas, não de bytes** — o `code` do tokei é o número de linhas de código; o gráfico não diz nada sobre o tamanho do arquivo.
- **`t=` escolhe as cores, não a forma** — o gráfico é sempre uma coluna empilhada; para outra forma, use o endpoint comum `type=bar`.
