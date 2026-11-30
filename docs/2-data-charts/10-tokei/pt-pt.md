---
x-title: Composição do código — os números do tokei como gráfico
x-desc: 'Gráfico da composição do código do x-cmd/draw (`/draw/tokei`). Toma o JSON de `tokei --output json` e desenha uma coluna empilhada por linguagem: código, comentários, linhas em branco. Parâmetros: `d=` o json do tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: composição do código
x-keywords: composição do código, tokei, draw, svg, estatísticas do repositório, estatísticas de linguagens
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico da composição do código do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 10-tokei'
---

# Composição do código — os números do tokei como gráfico

`/draw/tokei` toma o JSON que `tokei --output json` imprime e desenha-o:
uma coluna por linguagem, repartida em **código**, **comentários** e **linhas em branco**.

## Exemplos (o URL mostra o que se obtém; clique para explorar)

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

## 1. Quatro formas de dispor

`?layout=` escolhe a forma. A predefinição é a coluna empilhada; as outras três
estendem os dados do mesmo modo que um [gráfico borboleta](../11-butterfly/en.md).

| `layout=` | o que se obtém |
|---|---|
| `bar` (predefinição) | uma coluna empilhada por linguagem — código, comentários, linhas em branco — e, quando a entrada traz contagens de ficheiros, uma **linha de ficheiros no próprio eixo direito** (ficheiros e linhas não são a mesma medida; um único eixo mentiria) |
| `butterfly` | código à esquerda, comentários + linhas em branco à direita (uma escala, para os comprimentos se compararem), ficheiros como uma linha sobre o lado esquerdo |
| `files` | contagens de ficheiros à esquerda, as três contagens de linhas à direita — duas escalas, porque as unidades diferem |
| `tb` | os mesmos dados de pé: as barras crescem para cima e para baixo em vez de para a esquerda e para a direita |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Duas formas de entregar os números

**A curta — `langs=`, e é a que recomendamos:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Cada elemento é `linguagem:código:comentários:linhas em branco[:ficheiros]`, separado por vírgulas;
os três últimos podem omitir-se. Fica cerca de oito vezes mais curta do que a forma JSON,
e uma pessoa — ou um agente — lê-a sem ter de remover escapes. O quarto número, facultativo, é a
**contagem de ficheiros**, que a linha de ficheiros e a disposição `files` desenham.

**A da máquina — `d=`, o JSON que `tokei --output json` imprime:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Qualquer das duas dá a mesma figura. A forma JSON aceita a saída do próprio tokei tal como vem,
incluindo o pormenor por ficheiro: o número de entradas `reports` é a contagem de ficheiros,
pelo que uma execução completa do tokei oferece a linha de ficheiros. A forma de propriedades é a que se coloca num README.

## 3. Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `langs=` | a forma curta: `Lang:code:comments:blanks[:files]`, separada por vírgulas | — |
| `layout=` | `bar` (predefinição), `butterfly`, `files` ou `tb` | `bar` |
| `d=` | a forma JSON (a saída do próprio tokei, ou um subconjunto reduzido) | — |
| `title=` | título do gráfico | — |
| `unit=` | unidade junto dos valores | — |
| `w=` / `h=` | tamanho da área de desenho | 760 × 440 |
| `t=` | aparência (as famílias de barras) | — |
| `scheme=` | `dark` / `light` | automático |

## 4. A entrada

`tokei --output json` imprime um objeto por linguagem:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

A saída inteira funciona — os `reports` e `children` de cada ficheiro são lidos e
ignorados; usam-se apenas os três totais por linguagem. Um objeto reduzido só com
esses três números por linguagem também funciona, e é o que se quer
quando o URL tem de permanecer curto.

O endpoint faz duas coisas por si:

- a linha `Total` que o tokei acrescenta **não** é desenhada como coluna;
- as linguagens ordenam-se pelo total, **a maior primeiro**.

## 5. POST direto a partir do tokei

O corpo de um POST é o JSON, pelo que o conjunto é um único tubo:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Apenas o que o PR alterou

Num pull request, execute o tokei sobre os ficheiros que o diff toca:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

e envie isso. O gráfico mostra então o incremento, não o repositório inteiro —
o número que quem revê realmente quer. O mesmo artifício dá a uma
versão o gráfico de «o que mudou desde a última etiqueta».

## 7. Armadilhas

- **A entrada tem de ter a forma do tokei** — um objeto `linguagem → {code, comments, blanks}`. Qualquer outra coisa é um 400, com a forma esperada na mensagem.
- **As linguagens vazias são descartadas** — uma linguagem com zero de código, zero de comentários e zero de linhas em branco não recebe coluna.
- **A contagem é de linhas, não de bytes** — o `code` do tokei é o número de linhas de código; o gráfico nada diz sobre o tamanho do ficheiro.
- **`t=` escolhe as cores, não a forma** — o gráfico é sempre uma coluna empilhada; para outra forma, utilize o endpoint comum `type=bar`.
