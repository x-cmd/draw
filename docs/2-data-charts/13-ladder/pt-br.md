---
x-title: Escada e escada borboleta — dois modelos por linha
x-desc: 'A escada (type=ladder) e a escada borboleta (type=butterfly-ladder) do x-cmd/draw: dois modelos por linha, com faixas (S/A/B/C) que agrupam linhas seguidas. Os dados podem ficar num arquivo (src=), então mil linhas não estouram a URL.'
x-sidebar: Escada
x-keywords: escada, escada borboleta, faixa, ranking de hardware, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Escada e escada borboleta — dois modelos por linha'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Escada e escada borboleta — dois modelos por linha

## Dois gráficos

| gráfico | forma | quando |
|---|---|---|
| **Escada** `type=ladder` | um lado, ranqueado | o ranking de um fabricante (GPUs, CPUs) |
| **Escada borboleta** `type=butterfly-ladder` | as duas asas formam uma escada | dois fabricantes frente a frente (NVIDIA contra AMD/Intel) |

A diferença para `type=butterfly`: butterfly é um gráfico **geral** de duas séries (pirâmides populacionais, «ligado contra desligado» por idade) e os dois lados **compartilham um só conjunto de rótulos de linha**. A escada precisa de **dois modelos por linha** e pode ser **dividida em faixas** — outra semântica e outro jeito de ler.

## O modelo de dados: cada lado é uma lista de nome e valor

Nomes e valores não ficam mais separados (o antigo `labels=` era um array paralelo, então uma linha só mostrava um nome):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` são obrigatórios em cada item, `tier` é opcional
- Também existe uma forma curta (nomes e valores separados por vírgula; evite vírgulas dentro dos nomes):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Faixas: uma propriedade da linha

`tier` não faz parte do nome — linhas da mesma faixa **ficam juntas**, uma linha separadora corre entre as faixas, e o nome da faixa (S / A / B / C) é impresso na coluna da esquerda.

A leitura é «primeiro a faixa, depois quem é mais forte dentro dela».

## A ordenação é global, mas se divide em dois grupos

As placas das duas asas formam **uma escada** — ordenada **no conjunto** pela força, não dois rankings separados:

| `match=` | como ordena | o que se lê |
|---|---|---|
| `rank` (padrão) | **totalmente deslocada**: uma escada, o mais forte primeiro; **cada linha segura uma só placa**, no próprio lado, o outro lado vazio | uma escada que se percorre de cima para baixo |
| `value` | **pareada**: cada placa da direita é **erguida** até a linha cuja placa da esquerda é só um pouco mais forte (`left[n] >= right > left[n+1]`); a direita permanece em ordem | «essas duas estão empatadas — qual é mais rápida?» |
| `tier` | **por faixa**: primeiro tudo é ordenado no conjunto, depois a asa direita é erguida **bloco a bloco**, de modo que placas da mesma faixa compartilhem a linha; um bloco ocupa tantas linhas quanto o lado mais longo, então **qualquer asa pode deixar buracos** | «mesma faixa, lado a lado — e onde uma asa não tem nada, a linha fica vazia» |

| `ticks=` | quais linhas de escala desenhar (`1000,2000,3000`); sem isso, elas são escolhidas | onde os números ficam |
| `stripbrand=1` | tirar a marca dos nomes (`GeForce RTX 5090` → `RTX 5090`) — a cor já diz NVIDIA | nomes mais curtos |
| `color=` | a cor de um lado (ou de uma só placa); por padrão o nome decide: **NVIDIA verde, AMD vermelho, Intel azul** | cores de marca |

No modo `rank` as duas asas **compartilham uma escala**, então os comprimentos se comparam de uma asa à outra.

## Dados num arquivo: `src=`

Uma escada pode ter mil linhas — demais para uma URL (os navegadores cortam em alguns milhares de caracteres, os proxies em alguns KB). Então a especificação pode ficar num arquivo JSON e a URL carrega só o link:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

As mesmas regras do `?src=` do onepage: links blob do github viram raw sozinhos; endereços de loopback e privados são recusados; no máximo 1MB.

## Relacionados

- [gráfico borboleta](../11-butterfly/en.md) — o gráfico geral de duas séries
- [barra horizontal](../03-hbar/en.md) — um ranking de um lado só
