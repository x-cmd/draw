---
x-title: gráfico de barras horizontais — à vontade com etiquetas longas
x-desc: 'Referência rápida do x-cmd/draw `type=hbar`. Gráfico de barras horizontais, adequado a etiquetas longas (nomes / projetos / categorias). Os mesmos parâmetros de bar: labels + values ou series, title / unit / t / scheme / num / w/h.'
x-sidebar: barras horizontais
x-keywords: 'hbar, gráfico de barras horizontais, horizontal bar, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico de barras horizontais'
      inLanguage: 'pt-PT'
      about: 'gráfico de barras horizontais do x-cmd/draw'
---

# gráfico de barras horizontais — à vontade com etiquetas longas

## Exemplos (o que vê é o que o URL devolve; clique para explorar)

**Classificação (base)**

```text
https://x-cmd.com/draw?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area
```

[![Classificação (base)](https://x-cmd.com/draw?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area)](https://x-cmd.com/draw/explore?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area)

**Etiquetas longas**

```text
https://x-cmd.com/draw?type=hbar&labels=Alice,Bob,Charlie,Diana,Edward&values=120,98,150,75,60&title=Reviews
```

[![Etiquetas longas](https://x-cmd.com/draw?type=hbar&labels=Alice,Bob,Charlie,Diana,Edward&values=120,98,150,75,60&title=Reviews)](https://x-cmd.com/draw/explore?type=hbar&labels=Alice,Bob,Charlie,Diana,Edward&values=120,98,150,75,60&title=Reviews)

**Barras em píxel (t=xcmd, %)**

```text
https://x-cmd.com/draw?type=hbar&t=xcmd&labels=TypeScript,Python,Go,Other&values=68,21,9,2&title=Languages
```

[![Barras em píxel (t=xcmd, %)](https://x-cmd.com/draw?type=hbar&t=xcmd&labels=TypeScript,Python,Go,Other&values=68,21,9,2&title=Languages)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd&labels=TypeScript,Python,Go,Other&values=68,21,9,2&title=Languages)

**Borboleta (t=xcmd-issue)**

```text
https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=cli,core,docs,ci,ui&series=open:12,8,15,4,9&series=closed:38,52,20,11,26&title=Issues%20by%20area
```

[![Borboleta (t=xcmd-issue)](https://x-cmd.com/draw?type=hbar&t=xcmd-issue&labels=cli,core,docs,ci,ui&series=open:12,8,15,4,9&series=closed:38,52,20,11,26&title=Issues%20by%20area)](https://x-cmd.com/draw/explore?type=hbar&t=xcmd-issue&labels=cli,core,docs,ci,ui&series=open:12,8,15,4,9&series=closed:38,52,20,11,26&title=Issues%20by%20area)

**Classificação de duas séries (t=rank)**

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Q1,Q2,Q3&series=2025:80,95,110&series=2026:110,85,120&title=Quarterly
```

[![Classificação de duas séries (t=rank)](https://x-cmd.com/draw?type=hbar&t=rank&labels=Q1,Q2,Q3&series=2025:80,95,110&series=2026:110,85,120&title=Quarterly)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Q1,Q2,Q3&series=2025:80,95,110&series=2026:110,85,120&title=Quarterly)

**Linha de referência (t=opendata)**

```text
https://x-cmd.com/draw?type=hbar&t=opendata&labels=alpha,beta,gamma,delta&values=8,6,9,4&ref=7&reflabel=target&title=Sprint%20points
```

[![Linha de referência (t=opendata)](https://x-cmd.com/draw?type=hbar&t=opendata&labels=alpha,beta,gamma,delta&values=8,6,9,4&ref=7&reflabel=target&title=Sprint%20points)](https://x-cmd.com/draw/explore?type=hbar&t=opendata&labels=alpha,beta,gamma,delta&values=8,6,9,4&ref=7&reflabel=target&title=Sprint%20points)

Gráfico de barras horizontais. **Adequado a etiquetas longas** (nomes, nomes de projeto, categorias longas).

---

## Parâmetros

Igual a `bar`:

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `labels=` | etiquetas do eixo Y (horizontal) | ✓ |
| `values=` | valores de uma série | uma série ✓ |
| `series=A:...,B:...` | várias séries | várias séries ✓ |
| `title=` | título do gráfico | ✗ |
| `unit=` | unidade numérica | ✗ |
| `t=` | estilo | — |

---



---

## Quando usar hbar em vez de bar

- **bar** (vertical): série temporal — o eixo X é o tempo, “da esquerda para a direita” sugere a passagem do tempo
- **hbar** (horizontal): comparação de categorias — o eixo Y são categorias com texto longo

Exemplo: nomes de projeto em chinês → hbar; meses → bar.
