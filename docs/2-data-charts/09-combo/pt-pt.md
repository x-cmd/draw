---
x-title: gráfico misto — barras com linha sobreposta
x-desc: 'Referência rápida do x-cmd/draw `type=combo`. Barras com linha sobreposta (barra = valor absoluto / linha = tendência ou taxa). Parâmetros: série de barras `series=A:...` + série de linha `series=B:...&kind=line`. `kind` distingue a barra da linha.'
x-sidebar: misto
x-keywords: gráfico misto, barras e linha, draw, svg, combo
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico misto do draw'
      inLanguage: 'pt-PT'
      about: 'gráfico misto do x-cmd/draw'
---

# gráfico misto — barras com linha sobreposta

## Exemplos (o URL mostra o que se obtém; clique para explorar)

**Barras + linha (eixo y duplo automático)**

```text
https://x-cmd.com/draw?type=combo&labels=Jan,Feb,Mar,Apr,May&series=Sales:100,150,120,180,200&line=Conversion%20rate:3.2,4.1,3.8,4.5,5.2&title=Funnel
```

[![Barras + linha (eixo y duplo automático)](https://x-cmd.com/draw?type=combo&labels=Jan,Feb,Mar,Apr,May&series=Sales:100,150,120,180,200&line=Conversion%20rate:3.2,4.1,3.8,4.5,5.2&title=Funnel)](https://x-cmd.com/draw/explore?type=combo&labels=Jan,Feb,Mar,Apr,May&series=Sales:100,150,120,180,200&line=Conversion%20rate:3.2,4.1,3.8,4.5,5.2&title=Funnel)

**Várias barras + várias linhas**

```text
https://x-cmd.com/draw?type=combo&labels=Q1,Q2,Q3,Q4&series=Revenue:52400,38900,24150,16300&series=Cost:31200,28700,19800,14500&line=Margin:39,26,18,11&unit=%25
```

[![Várias barras + várias linhas](https://x-cmd.com/draw?type=combo&labels=Q1,Q2,Q3,Q4&series=Revenue:52400,38900,24150,16300&series=Cost:31200,28700,19800,14500&line=Margin:39,26,18,11&unit=%25)](https://x-cmd.com/draw/explore?type=combo&labels=Q1,Q2,Q3,Q4&series=Revenue:52400,38900,24150,16300&series=Cost:31200,28700,19800,14500&line=Margin:39,26,18,11&unit=%25)

**Transferências face ao crescimento de estrelas**

```text
https://x-cmd.com/draw?type=combo&labels=Mon,Tue,Wed,Thu,Fri,Sat,Sun&series=Downloads:120,180,150,210,240,200,260&line=Star%20growth:3.1,3.4,3.2,3.8,4.1,3.9,4.5&title=Weekly
```

[![Transferências face ao crescimento de estrelas](https://x-cmd.com/draw?type=combo&labels=Mon,Tue,Wed,Thu,Fri,Sat,Sun&series=Downloads:120,180,150,210,240,200,260&line=Star%20growth:3.1,3.4,3.2,3.8,4.1,3.9,4.5&title=Weekly)](https://x-cmd.com/draw/explore?type=combo&labels=Mon,Tue,Wed,Thu,Fri,Sat,Sun&series=Downloads:120,180,150,210,240,200,260&line=Star%20growth:3.1,3.4,3.2,3.8,4.1,3.9,4.5&title=Weekly)

**Barras empilhadas + linha**

```text
https://x-cmd.com/draw?type=combo&stack=1&labels=Q1,Q2,Q3&series=web:3,4,2&series=cli:1,2,3&line=total:4,6,5&title=Mixed
```

[![Barras empilhadas + linha](https://x-cmd.com/draw?type=combo&stack=1&labels=Q1,Q2,Q3&series=web:3,4,2&series=cli:1,2,3&line=total:4,6,5&title=Mixed)](https://x-cmd.com/draw/explore?type=combo&stack=1&labels=Q1,Q2,Q3&series=web:3,4,2&series=cli:1,2,3&line=total:4,6,5&title=Mixed)

**Estilo evil**

```text
https://x-cmd.com/draw?type=combo&t=evil&labels=Mon,Tue,Wed&series=dl:9,12,15&line=growth:1.1,1.4,1.8&title=Weekly
```

[![Estilo evil](https://x-cmd.com/draw?type=combo&t=evil&labels=Mon,Tue,Wed&series=dl:9,12,15&line=growth:1.1,1.4,1.8&title=Weekly)](https://x-cmd.com/draw/explore?type=combo&t=evil&labels=Mon,Tue,Wed&series=dl:9,12,15&line=growth:1.1,1.4,1.8&title=Weekly)

Barras com uma linha sobreposta. **Utilização típica**: barra = valor absoluto (vendas), linha = taxa (conversão).

---

## Parâmetros

| parâmetro | significado | exigido |
| --- | --- | --- |
| `labels=` | eixo X | ✓ |
| `series=A:v1,v2,...&kind=bar` | série de barras | ✓ |
| `series=B:v1,v2,...&kind=line` | série de linha (podem ser várias) | ✓ |
| `title=` | título do gráfico | ✗ |
| `unit=` | unidade | ✗ |

`kind` distingue barra / linha: `bar` / `line`. Cada série pode especificar o kind de forma independente.

---



---

## Armadilhas

- **Eixo Y duplo de barra / linha**: adapta-se sozinho, mas atenção à diferença de unidade (por exemplo, percentagem face ao dólar)
- **Várias séries**: cada uma precisa de `kind` — em falta, recua para a barra
- **Nem todos os estilos suportam o combo**: a compatibilidade de `t=` acompanha a da barra simples
