---
x-title: gráfico de colunas — agrupado / empilhado / uma série
x-desc: 'Referência rápida do x-cmd/draw `type=bar`. Agrupado: `labels=` + várias `series=A:...,B:...`. Empilhado: o mesmo mais `stack=1`. Uma série: `labels=` + `values=`. O estilo `t=` inclui `evil` e outros.'
x-sidebar: gráfico de colunas
x-keywords: 'bar chart, gráfico de colunas, draw, evil, grouped bar, stacked bar'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico de colunas'
      inLanguage: 'pt-PT'
      about: 'utilização do gráfico de colunas do x-cmd/draw'
---

# gráfico de colunas — agrupado / empilhado / uma série

## Exemplos (o que vê é o que o URL devolve; clique para explorar)

**Uma série**

```text
https://x-cmd.com/draw?type=bar&labels=Jan,Feb,Mar,Apr,May&values=100,150,120,180,200
```

[![Uma série](https://x-cmd.com/draw?type=bar&labels=Jan,Feb,Mar,Apr,May&values=100,150,120,180,200)](https://x-cmd.com/draw/explore?type=bar&labels=Jan,Feb,Mar,Apr,May&values=100,150,120,180,200)

**evil predefinição (12 meses)**

```text
https://x-cmd.com/draw?type=bar&t=evil&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=Desktop:34,87,51,63,45,78,39,92,65,53,80,27&series=Mobile:18,49,29,39,31,45,23,56,37,36,51,14
```

[![evil predefinição (12 meses)](https://x-cmd.com/draw?type=bar&t=evil&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=Desktop:34,87,51,63,45,78,39,92,65,53,80,27&series=Mobile:18,49,29,39,31,45,23,56,37,36,51,14)](https://x-cmd.com/draw/explore?type=bar&t=evil&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&series=Desktop:34,87,51,63,45,78,39,92,65,53,80,27&series=Mobile:18,49,29,39,31,45,23,56,37,36,51,14)

**Duas séries agrupadas**

```text
https://x-cmd.com/draw?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6
```

[![Duas séries agrupadas](https://x-cmd.com/draw?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6)](https://x-cmd.com/draw/explore?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6)

**Empilhado (stack=1)**

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=Q1,Q2,Q3&series=web:30,42,55&series=cli:12,18,9
```

[![Empilhado (stack=1)](https://x-cmd.com/draw?type=bar&stack=1&labels=Q1,Q2,Q3&series=web:30,42,55&series=cli:12,18,9)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=Q1,Q2,Q3&series=web:30,42,55&series=cli:12,18,9)

**Colunas de tabela (t=grid)**

```text
https://x-cmd.com/draw?type=bar&t=grid&labels=Mon,Tue,Wed,Thu&values=120,180,150,210
```

[![Colunas de tabela (t=grid)](https://x-cmd.com/draw?type=bar&t=grid&labels=Mon,Tue,Wed,Thu&values=120,180,150,210)](https://x-cmd.com/draw/explore?type=bar&t=grid&labels=Mon,Tue,Wed,Thu&values=120,180,150,210)

---

## 1. Parâmetros

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `labels=` | etiquetas do eixo X, separadas por vírgulas | ✓ |
| `values=` | valores de uma série (eixo Y) | uma série ✓ |
| `series=A:v1,v2,...&series=B:v1,v2,...` | várias séries (agrupadas ou empilhadas) | várias séries agrupadas ✓ |
| `title=` | título do gráfico | ✗ |
| `unit=` | unidade numérica | ✗ |
| `t=` | estilo (predefinição `evil`) | — |

---

## 2. Três modos

### Uma série

`values=` para uma série:


### Agrupado (várias séries lado a lado)

Várias `series=A:...,B:...,C:...`:


### Empilhado (várias séries empilhadas)

Acrescente `stack=1`:


---

## 3. Cuidados

- **Agrupado e empilhado**: a predefinição é agrupado; para empilhar, acrescente `stack=1`
- **Etiquetas do eixo X**: ≤ 50 mantém-se legível
- **Nome de várias séries**: `series=A:...` — `A` é o nome da legenda (pode ser chinês)
- **Valores zero**: são ignorados (uma coluna de altura zero não é desenhada) — é o comportamento previsto
