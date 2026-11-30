---
x-title: gráfico de linhas — a predefinição para séries temporais
x-desc: 'Referência rápida do x-cmd/draw `type=line`. A predefinição para séries temporais. Parâmetros: `x=` etiquetas de tempo / `y=` uma série / `series=A:...,B:...` várias séries / `title=` / `unit=`. Pontos e linhas recebem estilo à parte.'
x-sidebar: gráfico de linhas
x-keywords: 'line chart, gráfico de linhas, draw, svg, time series'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico de linhas'
      inLanguage: 'pt-PT'
      about: 'gráfico de linhas do x-cmd/draw'
---

# gráfico de linhas — a predefinição para séries temporais

## Exemplos (o que vê é o que o URL devolve; clique para explorar)

**Uma linha (shadcn predefinição)**

```text
https://x-cmd.com/draw?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars
```

[![Uma linha (shadcn predefinição)](https://x-cmd.com/draw?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars)](https://x-cmd.com/draw/explore?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars)

**Várias linhas (series=)**

```text
https://x-cmd.com/draw?type=line&labels=Mon,Tue,Wed,Thu&series=day:12,18,9,14&series=night:8,7,9,8&title=Traffic
```

[![Várias linhas (series=)](https://x-cmd.com/draw?type=line&labels=Mon,Tue,Wed,Thu&series=day:12,18,9,14&series=night:8,7,9,8&title=Traffic)](https://x-cmd.com/draw/explore?type=line&labels=Mon,Tue,Wed,Thu&series=day:12,18,9,14&series=night:8,7,9,8&title=Traffic)

**Brilho (t=evil-glow)**

```text
https://x-cmd.com/draw?type=line&t=evil-glow&labels=Q1,Q2,Q3,Q4&values=3.1,3.4,3.2,3.8&title=Growth
```

[![Brilho (t=evil-glow)](https://x-cmd.com/draw?type=line&t=evil-glow&labels=Q1,Q2,Q3,Q4&values=3.1,3.4,3.2,3.8&title=Growth)](https://x-cmd.com/draw/explore?type=line&t=evil-glow&labels=Q1,Q2,Q3,Q4&values=3.1,3.4,3.2,3.8&title=Growth)

**Etiquetas no fim da linha (t=opendata)**

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=v0.1,v0.2,v0.3&values=120,240,410&title=Downloads
```

[![Etiquetas no fim da linha (t=opendata)](https://x-cmd.com/draw?type=line&t=opendata&labels=v0.1,v0.2,v0.3&values=120,240,410&title=Downloads)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=v0.1,v0.2,v0.3&values=120,240,410&title=Downloads)

**Mono (t=evil-mono)**

```text
https://x-cmd.com/draw?type=line&t=evil-mono&labels=Mon,Tue,Wed,Thu,Fri&values=42,38,50,46,58&title=Builds
```

[![Mono (t=evil-mono)](https://x-cmd.com/draw?type=line&t=evil-mono&labels=Mon,Tue,Wed,Thu,Fri&values=42,38,50,46,58&title=Builds)](https://x-cmd.com/draw/explore?type=line&t=evil-mono&labels=Mon,Tue,Wed,Thu,Fri&values=42,38,50,46,58&title=Builds)

---

## Parâmetros

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `x=` | etiquetas do eixo X (tempo / categoria) | ✓ |
| `y=` | valores de uma série | uma série ✓ |
| `series=A:v1,v2,...&series=B:v1,v2,...` | várias séries | várias séries ✓ |
| `title=` / `unit=` | título / unidade | ✗ |
| `t=` | estilo | — |

---



---

## Cuidados

- **Pontos e etiquetas X**: etiquetas X ≥ pontos de dados, senão faltam valores; etiquetas X < pontos de dados usa os primeiros N
- **Alinhamento de várias séries**: todas as séries têm de ter o mesmo comprimento, senão o traço vai até à mais curta
- **Extremos**: o eixo Y ajusta-se sozinho; fixe o intervalo com `ymin=` / `ymax=`
