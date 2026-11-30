---
x-title: Diagrama de cordas — um anel de arcos e faixas entre eles
x-desc: 'Diagrama de cordas do x-cmd/draw (`/draw/chord`): um único `links=from,to,value;…` basta — os nós nascem dos elos, cada um tem um arco (comprimento ∝ fluxo total) e cada elo puxa uma faixa entre os dois arcos. Parâmetros: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagrama de cordas
x-keywords: diagrama de cordas, draw, svg, relações aos pares, fluxo, proporções
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de cordas do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 03-chord'
---

# Diagrama de cordas — um anel de arcos e faixas entre eles

Um diagrama de cordas mostra **fluxos aos pares dentro de um grupo de entidades**. Cada entidade
tem um arco do anel, com comprimento proporcional ao fluxo total da entidade
(entrada + saída); cada elo corta uma fatia do arco de origem e uma fatia do
arco de destino, e puxa uma faixa entre os dois. Quanto mais larga a faixa, maior o
fluxo — quem trata com quem, e quanto, num relance.

O draw desenha este sozinho: a corda do ECharts precisa de uma série própria (uma
função `renderItem`), e uma URL só carrega JSON puro, sem funções; o
layout circular do sankey o SSR ignora de qualquer jeito. A corda é, portanto, uma
implementação à parte.

**Casos típicos**: gêneros musicais que se influenciam, times que revisam
o trabalho uns dos outros, módulos que se chamam, fluxos de passageiros entre
cidades — qualquer relação de «todo mundo trata com todo mundo», o par mais simétrico de um
sankey.

## Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `links=` | elos: `from,to,value;from,to,value;…` (separados por ponto e vírgula, o valor tem de ser > 0) | — |
| `title=` | título (desenhado no canto superior esquerdo) | — |
| `w=` / `h=` | tamanho da tela | 560×460 |

**Não precisa de lista de nós**: cada nome que aparece em `links=` vira um nó
sozinho, ordenado pelo fluxo total e colorido por uma paleta giratória de 8 cores.

## Exemplos

### Gêneros musicais que se influenciam

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Cordas · gêneros](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

A faixa Rock → Metal é o elo isolado mais largo (34), e o arco de Classical mostra
três faixas de entrada (Metal 21, Jazz 16, Folk 9) e pouco de volta — quem
influencia quem aparece nas faixas.

### Com título, em outro tamanho

Os mesmos dados, mais `title=`, numa tela de 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Cordas · gêneros com título](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Limites

- **Os valores têm de ser > 0.** Entradas com zero, negativo ou valor não numérico são puladas em silêncio — sem erro, só não desenham.
- **Fique em cerca de 20 nós.** Os nomes saem de `links=`; passando de 20, os arcos afinam e os nomes se apertam. Para relações mais densas, use um sankey (`type=sankey`) — a estrutura da esquerda para a direita escala melhor.
- **Direção mais fraca que um sankey.** As faixas se leem nos dois sentidos; para «conversão de A para B», o fluxo da esquerda para a direita do sankey é mais claro. A corda fala de «entre A e B».
- **Sem vírgulas dentro dos nomes** — a vírgula separa os campos; um nome com vírgula é partido.

## Como difere dos outros tipos

- **`type=sankey`**: dirigido, da esquerda para a direita, com etapas no meio — funis, conversões, fluxos de energia, qualquer coisa com montante e jusante claros. A corda é redonda e simétrica; fala em relações aos pares.
- **`type=pie`**: uma pizza diz como um todo se reparte; uma corda diz como os membros de um grupo negociam entre si.

Mais na galeria: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
