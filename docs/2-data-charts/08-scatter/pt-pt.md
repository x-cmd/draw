---
x-title: nuvem de pontos — análise de correlação
x-desc: 'Referência rápida do x-cmd/draw `type=scatter`. Correlação a duas dimensões (altura face ao peso / preço face às vendas). Parâmetros: `points=x1,y1;x2,y2;...` ou `series=A:x1,y1;...&series=B:x1,y1;...`.'
x-sidebar: nuvem de pontos
x-keywords: nuvem de pontos, correlação, draw, svg, scatter
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'nuvem de pontos do draw'
      inLanguage: 'pt-PT'
      about: 'nuvem de pontos do x-cmd/draw'
---

# nuvem de pontos — análise de correlação

## Exemplos (o URL mostra o que se obtém; clique para explorar)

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

**Todas as etiquetas (num=all)**

```text
https://x-cmd.com/draw?type=scatter&x=1,2,3&y=2,4,3&num=all&title=Small%20set
```

[![Todas as etiquetas (num=all)](https://x-cmd.com/draw?type=scatter&x=1,2,3&y=2,4,3&num=all&title=Small%20set)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3&y=2,4,3&num=all&title=Small%20set)

Correlação a duas dimensões. **Utilização típica**: altura face ao peso / preço face às vendas / idade face ao rendimento.

---


**Tendência**

```text
https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5,6,7,8&y=2,4,3,6,5,7,4,8&title=Trend
```

[![Tendência](https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5,6,7,8&y=2,4,3,6,5,7,4,8&title=Trend)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5,6,7,8&y=2,4,3,6,5,7,4,8&title=Trend)

**Etiqueta do pico (num=peak)**

```text
https://x-cmd.com/draw?type=scatter&x=1,2,3,4&y=5,3,8,6&num=peak&title=Peak
```

[![Etiqueta do pico (num=peak)](https://x-cmd.com/draw?type=scatter&x=1,2,3,4&y=5,3,8,6&num=peak&title=Peak)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4&y=5,3,8,6&num=peak&title=Peak)

## Parâmetros

| parâmetro | significado | exigido |
| --- | --- | --- |
| `points=x1,y1;x2,y2;...` | um grupo (ponto e vírgula entre os pontos, vírgula entre as coordenadas) | um grupo ✓ |
| `series=A:x1,y1;x2,y2;...&series=B:...` | vários grupos | vários grupos ✓ |
| `names=` | um nome por ponto (separados por vírgula, um para cada ponto) — uma tabela de classificação sem nome não deixa distinguir quem é quem | ✗ |
| `xname=` / `yname=` | como se chama cada eixo | ✗ |
| `logx=1` | escala logarítmica no eixo X (quando as grandezas diferem muito — 1 € e 20 € amontoam-se num eixo linear) | ✗ |
| `title=` | título do gráfico | ✗ |

---



---

## Armadilhas

- **Formato dos dados**: `x1,y1;x2,y2;...` — ponto e vírgula entre os pontos, vírgula entre as coordenadas. Os dois sinais confundem-se com facilidade
- **≤ 200 pontos** mantêm-se legíveis
- **Sem linha de tendência / ajuste**: desenha apenas os pontos; de momento não é suportado
- **Vários grupos**: cada grupo deve ter ≥ 5 pontos
