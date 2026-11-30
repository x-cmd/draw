---
x-title: gráfico de dispersão — análise de correlação
x-desc: 'Referência rápida do x-cmd/draw `type=scatter`. Correlação em duas dimensões (altura × peso / preço × vendas). Parâmetros: `points=x1,y1;x2,y2;...` ou `series=A:x1,y1;...&series=B:x1,y1;...`.'
x-sidebar: dispersão
x-keywords: gráfico de dispersão, correlação, draw, svg, scatter
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico de dispersão do draw'
      inLanguage: 'pt-BR'
      about: 'gráfico de dispersão do x-cmd/draw'
---

# gráfico de dispersão — análise de correlação

## Exemplos (a URL mostra o que você vê; clique para explorar)

**Uma série**

```text
https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency
```

[![Uma série](https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency)

**Valores negativos**

```text
https://x-cmd.com/draw?type=scatter&x=-3,-1,0,1,3&y=2,-2,3,-3,1&title=Drift
```

[![Valores negativos](https://x-cmd.com/draw?type=scatter&x=-3,-1,0,1,3&y=2,-2,3,-3,1&title=Drift)](https://x-cmd.com/draw/explore?type=scatter&x=-3,-1,0,1,3&y=2,-2,3,-3,1&title=Drift)

**Várias séries (x=/y= repetidos)**

```text
https://x-cmd.com/draw?type=scatter&x=1,2,3&y=4,5,6&x=4,5,6&y=1,2,3&title=Groups
```

[![Várias séries (x=/y= repetidos)](https://x-cmd.com/draw?type=scatter&x=1,2,3&y=4,5,6&x=4,5,6&y=1,2,3&title=Groups)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3&y=4,5,6&x=4,5,6&y=1,2,3&title=Groups)

**Todos os rótulos (num=all)**

```text
https://x-cmd.com/draw?type=scatter&x=1,2,3&y=2,4,3&num=all&title=Small%20set
```

[![Todos os rótulos (num=all)](https://x-cmd.com/draw?type=scatter&x=1,2,3&y=2,4,3&num=all&title=Small%20set)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3&y=2,4,3&num=all&title=Small%20set)

Correlação em duas dimensões. **Uso típico**: altura × peso / preço × vendas / idade × renda.

---


**Tendência**

```text
https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5,6,7,8&y=2,4,3,6,5,7,4,8&title=Trend
```

[![Tendência](https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5,6,7,8&y=2,4,3,6,5,7,4,8&title=Trend)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5,6,7,8&y=2,4,3,6,5,7,4,8&title=Trend)

**Rótulo do pico (num=peak)**

```text
https://x-cmd.com/draw?type=scatter&x=1,2,3,4&y=5,3,8,6&num=peak&title=Peak
```

[![Rótulo do pico (num=peak)](https://x-cmd.com/draw?type=scatter&x=1,2,3,4&y=5,3,8,6&num=peak&title=Peak)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4&y=5,3,8,6&num=peak&title=Peak)

## Parâmetros

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `points=x1,y1;x2,y2;...` | um grupo (ponto e vírgula entre os pontos, vírgula entre as coordenadas) | um grupo ✓ |
| `series=A:x1,y1;x2,y2;...&series=B:...` | vários grupos | vários grupos ✓ |
| `names=` | um nome por ponto (separados por vírgula, um para cada ponto) — um ranking sem nome não dá para saber quem é quem | ✗ |
| `xname=` / `yname=` | como cada eixo se chama | ✗ |
| `logx=1` | escala logarítmica no eixo X (quando as grandezas diferem muito — US$ 1 e US$ 20 se amontoam num eixo linear) | ✗ |
| `title=` | título do gráfico | ✗ |

---



---

## Pegadinhas

- **Formato dos dados**: `x1,y1;x2,y2;...` — ponto e vírgula entre os pontos, vírgula entre as coordenadas. É fácil trocar um pelo outro
- **≤ 200 pontos** ainda dá para ler
- **Sem linha de tendência / ajuste**: só desenha os pontos; ainda não há suporte
- **Vários grupos**: cada grupo deve ter ≥ 5 pontos
