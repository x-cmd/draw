---
x-title: Diagrama de cordas — um anel de arcos e bandas entre eles
x-desc: 'Diagrama de cordas do x-cmd/draw (`/draw/chord`): um único `links=from,to,value;…` chega — os nós nascem das ligações, cada um possui um arco (comprimento ∝ fluxo total) e cada ligação puxa uma banda entre os dois arcos. Parâmetros: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagrama de cordas
x-keywords: diagrama de cordas, draw, svg, relações a dois, fluxo, proporções
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de cordas do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 03-chord'
---

# Diagrama de cordas — um anel de arcos e bandas entre eles

Um diagrama de cordas mostra **fluxos aos pares no interior de um grupo de entidades**. Cada entidade
possui um arco do anel, de comprimento proporcional ao fluxo total da entidade
(entrada + saída); cada ligação corta uma fatia do arco de origem e uma fatia do
arco de destino, e puxa uma banda entre os dois. Quanto mais larga a banda, maior o
fluxo — quem trata com quem, e em que medida, num só olhar.

O draw desenha-o por si: a corda do ECharts exige uma série própria (uma
função `renderItem`), e um URL apenas transporta JSON puro, sem funções; a
disposição circular do sankey é de qualquer modo ignorada pelo SSR. A corda é, por isso, uma
implementação à parte.

**Casos típicos**: géneros musicais que se influenciam, equipas que reveem
o trabalho umas das outras, módulos que se chamam, fluxos de passageiros entre
cidades — qualquer relação do tipo «todos tratam com todos», a contraparte mais simétrica de um
sankey.

## Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `links=` | ligações: `from,to,value;from,to,value;…` (separadas por ponto e vírgula, o valor tem de ser > 0) | — |
| `title=` | título (desenhado em cima à esquerda) | — |
| `w=` / `h=` | tamanho da área de desenho | 560×460 |

**Não é precisa uma lista de nós**: cada nome que surge em `links=` torna-se um nó
por si, ordenado pelo fluxo total e colorido a partir de uma paleta rotativa de 8 cores.

## Exemplos

### Géneros musicais que se influenciam

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Cordas · géneros](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

A banda Rock → Metal é a ligação isolada mais larga (34), e o arco de Classical mostra
três bandas de entrada (Metal 21, Jazz 16, Folk 9) e pouco de regresso — quem
influencia quem lê-se nas bandas.

### Com título, noutra dimensão

Os mesmos dados, mais `title=`, numa área de 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Cordas · géneros com título](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Limites

- **Os valores têm de ser > 0.** As entradas com zero, um negativo ou um valor não numérico são omitidas em silêncio — sem erro, simplesmente não se desenham.
- **Fique-se em cerca de 20 nós.** Os nomes recolhem-se de `links=`; acima de 20, os arcos adelgaçam e os nomes apertam-se. Para relações mais densas, utilize um sankey (`type=sankey`) — a estrutura da esquerda para a direita escala melhor.
- **Direção mais fraca do que um sankey.** As bandas leem-se nos dois sentidos; para uma «conversão de A para B», o fluxo da esquerda para a direita do sankey é mais claro. A corda fala de «entre A e B».
- **Sem vírgulas no interior dos nomes** — a vírgula separa os campos; um nome com vírgula é cortado.

## Em que difere dos outros tipos

- **`type=sankey`**: dirigido, da esquerda para a direita, com etapas pelo meio — funis, conversões, fluxos de energia, tudo o que tenha montante e jusante claros. A corda é redonda e simétrica; fala de relações a dois.
- **`type=pie`**: uma tarte diz como um todo se reparte; uma corda diz como os membros de um grupo transacionam entre si.

Há mais na galeria: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
