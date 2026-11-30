---
x-title: gráfico circular — 6 estilos (opendata / evil / evil-mono / market-mono / progress / revenue)
x-desc: 'Referência rápida do x-cmd/draw `type=pie`. 6 estilos: opendata (etiquetas no exterior + título editorial), evil (sectores arredondados + valores no interior), evil-mono (linhas de chamada para fora), market-mono (escala de cinzentos + total ao centro), progress (anel de progresso ponteado), revenue (sectores em gradiente + legenda à direita). Parâmetros completos: labels / values / title / unit / donut / t / scheme / num / w/h.'
x-sidebar: gráfico circular
x-keywords: 'pie chart, gráfico circular, draw, svg, opendata, evil, market-mono, progress, revenue, donut'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico circular'
      inLanguage: 'pt-PT'
      about: 'utilização do gráfico circular do x-cmd/draw'
---

# gráfico circular — 6 estilos (opendata / evil / evil-mono / market-mono / progress / revenue)

## Exemplos (o que vê é o que o URL devolve; clique para explorar)

**OpenData (predefinição, etiquetas no exterior)**

```text
https://x-cmd.com/draw?type=pie&t=opendata&title=Chrome%20holds&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4
```

[![OpenData (predefinição, etiquetas no exterior)](https://x-cmd.com/draw?type=pie&t=opendata&title=Chrome%20holds&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4)](https://x-cmd.com/draw/explore?type=pie&t=opendata&title=Chrome%20holds&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4)

**Evil (sectores arredondados, valores no interior)**

```text
https://x-cmd.com/draw?type=pie&t=evil&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90
```

[![Evil (sectores arredondados, valores no interior)](https://x-cmd.com/draw?type=pie&t=evil&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90)](https://x-cmd.com/draw/explore?type=pie&t=evil&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90)

**Evil-mono (linhas de chamada, impressão)**

```text
https://x-cmd.com/draw?type=pie&t=evil-mono&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90
```

[![Evil-mono (linhas de chamada, impressão)](https://x-cmd.com/draw?type=pie&t=evil-mono&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90)](https://x-cmd.com/draw/explore?type=pie&t=evil-mono&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90)

**Market Mono (escala de cinzentos + total ao centro)**

```text
https://x-cmd.com/draw?type=pie&t=market-mono&unit=B&title=Market%20share&labels=Skyline,Datawell,Cloudpeak,Taskbridge,Streamforge&values=27,21,13,21,12
```

[![Market Mono (escala de cinzentos + total ao centro)](https://x-cmd.com/draw?type=pie&t=market-mono&unit=B&title=Market%20share&labels=Skyline,Datawell,Cloudpeak,Taskbridge,Streamforge&values=27,21,13,21,12)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&unit=B&title=Market%20share&labels=Skyline,Datawell,Cloudpeak,Taskbridge,Streamforge&values=27,21,13,21,12)

**Progress (anel ponteado)**

```text
https://x-cmd.com/draw?type=pie&t=progress&unit=responses&title=Where%20the%20workday%20leaks&labels=Additional%20support%20requests,Inaccurate%20forecasts&values=48,67
```

[![Progress (anel ponteado)](https://x-cmd.com/draw?type=pie&t=progress&unit=responses&title=Where%20the%20workday%20leaks&labels=Additional%20support%20requests,Inaccurate%20forecasts&values=48,67)](https://x-cmd.com/draw/explore?type=pie&t=progress&unit=responses&title=Where%20the%20workday%20leaks&labels=Additional%20support%20requests,Inaccurate%20forecasts&values=48,67)

**Revenue (gradiente + legenda à direita)**

```text
https://x-cmd.com/draw?type=pie&t=revenue&unit=orders&title=Revenue&labels=Direct,Marketplace,Wholesale,Affiliate&values=52400,38900,24150,16300
```

[![Revenue (gradiente + legenda à direita)](https://x-cmd.com/draw?type=pie&t=revenue&unit=orders&title=Revenue&labels=Direct,Marketplace,Wholesale,Affiliate&values=52400,38900,24150,16300)](https://x-cmd.com/draw/explore?type=pie&t=revenue&unit=orders&title=Revenue&labels=Direct,Marketplace,Wholesale,Affiliate&values=52400,38900,24150,16300)

**Círculo sólido (donut=0)**

```text
https://x-cmd.com/draw?type=pie&donut=0&title=Share&labels=TS,Py,Go&values=48,23,9
```

[![Círculo sólido (donut=0)](https://x-cmd.com/draw?type=pie&donut=0&title=Share&labels=TS,Py,Go&values=48,23,9)](https://x-cmd.com/draw/explore?type=pie&donut=0&title=Share&labels=TS,Py,Go&values=48,23,9)

---

## 1. Parâmetros

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `labels=` | etiquetas dos sectores, separadas por vírgulas | ✓ |
| `values=` | valores dos sectores, separados por vírgulas | ✓ |
| `title=` | título do gráfico | ✗ |
| `unit=` | unidade numérica (p. ex., `B`, `responses`, `%`) | ✗ |
| `donut=` | `0` sólido / `>0` largura do anel | ✗ |
| `t=` | estilo (veja a tabela em baixo) | ✗ |

Parâmetros comuns (`scheme` / `num` / `w/h` / `v`) — veja [overview](../../1-overview/01-what-is-draw/en.md) §2.

---

## 2. Os 6 estilos (`t=`)

| estilo (`t=`) | aspeto | utilização |
| --- | --- | --- |
| `opendata` (predefinição) | etiquetas no exterior, título editorial | geral, mercado de navegadores |
| `evil` | sectores arredondados, intervalo branco, valores no interior | receita / quota de mercado |
| `evil-mono` | sólido + linhas de chamada para fora, nome a cinzento / valor a tinta | impressão a preto e branco |
| `market-mono` | cinzento segundo a profundidade da quota, total ao centro, legenda em 2 colunas | relatórios de negócio |
| `progress` | anel de progresso ponteado, percentagem grande ao centro | inquéritos / votações |
| `revenue` | gradiente diagonal, círculo interior tracejado, legenda à direita com valores | análise de receita |



---

## 3. Sólido e anel

`donut=0` força um círculo sólido (sem o centro do anel):


> **O mesmo modelo, um parâmetro muda a forma** — este é o núcleo do x-cmd/draw: o estilo é conduzido pelo parâmetro, sem trocar de modelo.

---

## 4. Cuidados

- **Número de etiquetas ≤ 100**; acima de 9 fundem-se sozinhas em "Other"
- Sólido e anel é apenas `donut=` — não mude de estilo para "ficar sólido"
- Esquema de cor: `scheme=dark\|light`. O contraste de alguns estilos muda no modo escuro
- Os espaços no título têm de ir codificados no URL: use `%20`
