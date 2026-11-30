---
x-title: gráfico de pizza — 6 estilos (opendata / evil / evil-mono / market-mono / progress / revenue)
x-desc: 'Referência rápida do x-cmd/draw `type=pie`. 6 estilos: opendata (rótulos fora + título editorial), evil (fatias arredondadas + valores dentro), evil-mono (linhas de chamada para fora), market-mono (escala de cinza + total no centro), progress (anel de progresso pontilhado), revenue (fatias em degradê + legenda à direita). Parâmetros completos: labels / values / title / unit / donut / t / scheme / num / w/h.'
x-sidebar: gráfico de pizza
x-keywords: 'pie chart, gráfico de pizza, draw, svg, opendata, evil, market-mono, progress, revenue, donut'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico de pizza'
      inLanguage: 'pt-BR'
      about: 'uso do gráfico de pizza do x-cmd/draw'
---

# gráfico de pizza — 6 estilos (opendata / evil / evil-mono / market-mono / progress / revenue)

## Exemplos (o que você vê é o que a URL entrega; clique para explorar)

**OpenData (padrão, rótulos fora)**

```text
https://x-cmd.com/draw?type=pie&t=opendata&title=Chrome%20holds&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4
```

[![OpenData (padrão, rótulos fora)](https://x-cmd.com/draw?type=pie&t=opendata&title=Chrome%20holds&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4)](https://x-cmd.com/draw/explore?type=pie&t=opendata&title=Chrome%20holds&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4)

**Evil (fatias arredondadas, valores dentro)**

```text
https://x-cmd.com/draw?type=pie&t=evil&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90
```

[![Evil (fatias arredondadas, valores dentro)](https://x-cmd.com/draw?type=pie&t=evil&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90)](https://x-cmd.com/draw/explore?type=pie&t=evil&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90)

**Evil-mono (linhas de chamada, impressão)**

```text
https://x-cmd.com/draw?type=pie&t=evil-mono&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90
```

[![Evil-mono (linhas de chamada, impressão)](https://x-cmd.com/draw?type=pie&t=evil-mono&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90)](https://x-cmd.com/draw/explore?type=pie&t=evil-mono&title=Browser%20market&labels=Chrome,Safari,Firefox,Edge,Other&values=275,200,187,173,90)

**Market Mono (escala de cinza + total no centro)**

```text
https://x-cmd.com/draw?type=pie&t=market-mono&unit=B&title=Market%20share&labels=Skyline,Datawell,Cloudpeak,Taskbridge,Streamforge&values=27,21,13,21,12
```

[![Market Mono (escala de cinza + total no centro)](https://x-cmd.com/draw?type=pie&t=market-mono&unit=B&title=Market%20share&labels=Skyline,Datawell,Cloudpeak,Taskbridge,Streamforge&values=27,21,13,21,12)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&unit=B&title=Market%20share&labels=Skyline,Datawell,Cloudpeak,Taskbridge,Streamforge&values=27,21,13,21,12)

**Progress (anel pontilhado)**

```text
https://x-cmd.com/draw?type=pie&t=progress&unit=responses&title=Where%20the%20workday%20leaks&labels=Additional%20support%20requests,Inaccurate%20forecasts&values=48,67
```

[![Progress (anel pontilhado)](https://x-cmd.com/draw?type=pie&t=progress&unit=responses&title=Where%20the%20workday%20leaks&labels=Additional%20support%20requests,Inaccurate%20forecasts&values=48,67)](https://x-cmd.com/draw/explore?type=pie&t=progress&unit=responses&title=Where%20the%20workday%20leaks&labels=Additional%20support%20requests,Inaccurate%20forecasts&values=48,67)

**Revenue (degradê + legenda à direita)**

```text
https://x-cmd.com/draw?type=pie&t=revenue&unit=orders&title=Revenue&labels=Direct,Marketplace,Wholesale,Affiliate&values=52400,38900,24150,16300
```

[![Revenue (degradê + legenda à direita)](https://x-cmd.com/draw?type=pie&t=revenue&unit=orders&title=Revenue&labels=Direct,Marketplace,Wholesale,Affiliate&values=52400,38900,24150,16300)](https://x-cmd.com/draw/explore?type=pie&t=revenue&unit=orders&title=Revenue&labels=Direct,Marketplace,Wholesale,Affiliate&values=52400,38900,24150,16300)

**Pizza sólida (donut=0)**

```text
https://x-cmd.com/draw?type=pie&donut=0&title=Share&labels=TS,Py,Go&values=48,23,9
```

[![Pizza sólida (donut=0)](https://x-cmd.com/draw?type=pie&donut=0&title=Share&labels=TS,Py,Go&values=48,23,9)](https://x-cmd.com/draw/explore?type=pie&donut=0&title=Share&labels=TS,Py,Go&values=48,23,9)

---

## 1. Parâmetros

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `labels=` | rótulos das fatias, separados por vírgula | ✓ |
| `values=` | valores das fatias, separados por vírgula | ✓ |
| `title=` | título do gráfico | ✗ |
| `unit=` | unidade numérica (p. ex., `B`, `responses`, `%`) | ✗ |
| `donut=` | `0` sólida / `>0` largura da rosca | ✗ |
| `t=` | estilo (veja a tabela abaixo) | ✗ |

Parâmetros comuns (`scheme` / `num` / `w/h` / `v`) — veja [overview](../../1-overview/01-what-is-draw/en.md) §2.

---

## 2. Os 6 estilos (`t=`)

| estilo (`t=`) | visual | uso |
| --- | --- | --- |
| `opendata` (padrão) | rótulos fora, título editorial | geral, mercado de navegadores |
| `evil` | fatias arredondadas, vão branco, valores dentro | receita / fatia de mercado |
| `evil-mono` | sólida + linhas de chamada para fora, nome em cinza / valor em tinta | impressão em preto e branco |
| `market-mono` | cinza pela profundidade da fatia, total no centro, legenda em 2 colunas | relatórios de negócio |
| `progress` | anel de progresso pontilhado, porcentagem grande no centro | pesquisas / enquetes |
| `revenue` | degradê diagonal, círculo interno tracejado, legenda à direita com valores | análise de receita |



---

## 3. Sólida e rosca

`donut=0` força uma pizza sólida (sem o centro da rosca):


> **O mesmo modelo, um parâmetro troca a forma** — esse é o núcleo do x-cmd/draw: o estilo vem do parâmetro, sem trocar de modelo.

---

## 4. Pegadinhas

- **Número de rótulos ≤ 100**; acima de 9 eles se juntam sozinhos em "Other"
- Sólida e rosca é só `donut=` — não troque o estilo para "ficar sólida"
- Esquema de cor: `scheme=dark\|light`. O contraste de alguns estilos muda no modo escuro
- Espaços no título precisam de codificação de URL: use `%20`
