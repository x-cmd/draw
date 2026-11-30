---
x-title: Escada e escada em borboleta — dois modelos por linha
x-desc: 'A escada (type=ladder) e a escada em borboleta (type=butterfly-ladder) do x-cmd/draw: dois modelos por linha, com patamares (S/A/B/C) que agrupam linhas seguidas. Os dados podem residir num ficheiro (src=), para que mil linhas não rebentem o URL.'
x-sidebar: Escada
x-keywords: escada, escada em borboleta, patamar, classificação de hardware, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Escada e escada em borboleta — dois modelos por linha'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Escada e escada em borboleta — dois modelos por linha

## Dois gráficos

| gráfico | forma | quando |
|---|---|---|
| **Escada** `type=ladder` | um lado, ordenado | a classificação de um fabricante (GPU, CPU) |
| **Escada em borboleta** `type=butterfly-ladder` | as duas asas formam uma escada | dois fabricantes frente a frente (NVIDIA contra AMD/Intel) |

A diferença face a `type=butterfly`: o butterfly é um gráfico **geral** de duas séries (pirâmides populacionais, «ligado contra desligado» por idade) e os dois lados **partilham um único conjunto de etiquetas de linha**. A escada precisa de **dois modelos por linha** e pode ser **dividida em patamares** — outra semântica e outra forma de ler.

## O modelo de dados: cada lado é uma lista de nome e valor

Os nomes e os valores já não vivem separados (o antigo `labels=` era um array paralelo, pelo que uma linha só mostrava um nome):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` são obrigatórios em cada item, `tier` é opcional
- Há também uma forma curta (nomes e valores separados por vírgula; evite vírgulas dentro dos nomes):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Patamares: uma propriedade da linha

`tier` não faz parte do nome — as linhas do mesmo patamar **ficam juntas**, um traço separador corre entre patamares, e o nome do patamar (S / A / B / C) é impresso na coluna da esquerda.

Lê-se como «primeiro o patamar, depois quem é mais forte dentro dele».

## A ordenação é global, mas divide-se em dois grupos

As placas das duas asas formam **uma escada** — ordenada **no conjunto** pela força, e não duas classificações separadas:

| `match=` | como se ordena | o que se lê |
|---|---|---|
| `rank` (predefinição) | **totalmente desfasada**: uma escada, o mais forte primeiro; **cada linha segura uma só placa**, no respetivo lado, o outro lado vazio | uma escada que se percorre de cima para baixo |
| `value` | **emparelhada**: cada placa da direita é **elevada** até à linha cuja placa da esquerda é apenas mais forte (`left[n] >= right > left[n+1]`); a direita mantém a ordem | «estas duas estão empatadas — qual é a mais rápida?» |
| `tier` | **por patamar**: primeiro tudo é ordenado no conjunto, depois a asa direita é elevada **bloco a bloco**, de modo que placas do mesmo patamar partilhem a linha; um bloco ocupa tantas linhas quanto o lado mais comprido, pelo que **qualquer asa pode deixar lacunas** | «o mesmo patamar, lado a lado — e onde uma asa não tem nada, a linha fica vazia» |

| `ticks=` | que linhas de escala desenhar (`1000,2000,3000`); sem isso, são escolhidas | onde ficam os números |
| `stripbrand=1` | retirar a marca dos nomes (`GeForce RTX 5090` → `RTX 5090`) — a cor já diz NVIDIA | nomes mais curtos |
| `color=` | a cor de um lado (ou de uma só placa); por predefinição o nome decide: **NVIDIA verde, AMD vermelho, Intel azul** | cores de marca |

No modo `rank` as duas asas **partilham uma escala**, pelo que os comprimentos se comparam de uma asa à outra.

## Dados num ficheiro: `src=`

Uma escada pode ter mil linhas — demasiado para um URL (os navegadores limitam-se a uns milhares de caracteres e os proxies a uns KB). A especificação pode portanto residir num ficheiro JSON e o URL traz apenas a ligação:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

As mesmas regras do `?src=` do onepage: as ligações blob do github passam a raw por si; os endereços de loopback e os privados são recusados; no máximo 1MB.

## Relacionados

- [gráfico em borboleta](../11-butterfly/en.md) — o gráfico geral de duas séries
- [barra horizontal](../03-hbar/en.md) — uma classificação de um só lado
