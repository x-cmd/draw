---
x-title: draw — início rápido, no ar em 3 minutos (URL / npm / Deno)
x-desc: 'Os caminhos mais curtos no x-cmd/draw: montar uma URL e renderizar, biblioteca npm + CLI offline, sandbox Deno sem permissões. A tabela completa dos tipos fica no fim.'
x-sidebar: início rápido
x-keywords: draw, início rápido, svg, gráfico, url, npm, deno, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'início rápido do draw'
      inLanguage: 'pt-BR'
      about: 'como começar no x-cmd/draw'
---

# draw — início rápido, no ar em 3 minutos

Todos os dados ficam na URL; renderizar é só montar os parâmetros:

```text
https://x-cmd.com/draw?type=pie&labels=TS,Py,Go&values=48,23,9&title=Stars
```

Abra no navegador e o SVG aparece; `<img src>` e o Markdown `![]()` funcionam do mesmo jeito.

Cada exemplo desta página é um link de clique para explorar — a imagem é o SVG, e o clique abre o aplicativo `/explore` para passar o mouse nos dados, ajustar os parâmetros e editar os valores.

## Três caminhos

**1. Serviço hospedado (zero instalação)** — monte uma URL e pronto. Veja acima.

**2. Biblioteca npm + CLI (offline)**

```sh
npm install @x-cmd/draw
draw --type pie --labels "TS,Py,Go" --values "48,23,9" --out pie.svg
```

```ts
import { draw } from '@x-cmd/draw';
const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });  // sync, no network
```

**3. Deno (JSR, sandbox sem permissões)**

```ts
import { draw } from "jsr:@x-cmd/draw";
const { svg } = draw({ type: "pie", labels: "A,B", values: "3,2" });
```

**Saída PNG** — qualquer URL de gráfico pode rasterizar no lugar: acrescente `&format=png` (`scale=1–3` para retina; `scheme` fica gravado — omitir significa claro; o subconjunto de fonte embutido, por enquanto, só cobre o latino). A CLI escolhe pelo sufixo: `--out chart.png`.

Documentação mais a fundo: [overview](../01-what-is-draw/en.md), [styles](../03-styles/en.md), [self-hosting](../05-self-hosting/en.md), e as referências por tipo a partir de [pie](../../2-data-charts/01-pie/en.md).

## A tabela completa (13 tipos)

| type | gráfico | exemplo |
|---|---|---|
| `pie` | rosca; `donut=0` deixa a pizza sólida<br><br>**<u>≤100 categorias (>9 se fundem sozinhas em Other)</u>** | [![pie example](https://x-cmd.com/draw?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language&w=360)](https://x-cmd.com/draw/explore?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language) |
| `bar` | colunas agrupadas; várias séries com `stack=1` empilham<br><br>**<u>≤30 grupos</u>** | [![bar example](https://x-cmd.com/draw?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6&w=360)](https://x-cmd.com/draw/explore?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6) |
| `hbar` | barras horizontais (rankings; rótulos à esquerda, valores à direita)<br><br>**<u>≤30 barras, uma série (alguns estilos aceitam duas)</u>** | [![hbar example](https://x-cmd.com/draw?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area&w=360)](https://x-cmd.com/draw/explore?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area) |
| `line` | linha suave + área em degradê / várias linhas<br><br>**<u>≤60 pontos</u>** | [![line example](https://x-cmd.com/draw?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars&w=360)](https://x-cmd.com/draw/explore?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars) |
| `area` | área / área de várias séries (preenchimento em degradê)<br><br>**<u>≤60 pontos</u>** | [![area example](https://x-cmd.com/draw?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads&w=360)](https://x-cmd.com/draw/explore?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads) |
| `radar` | gráfico de radar<br><br>**<u>3–12 eixos</u>** | [![radar example](https://x-cmd.com/draw?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8&w=360)](https://x-cmd.com/draw/explore?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8) |
| `gauge` | medidor (arco de 240° + valor no centro)<br><br>**<u>`value`+`max` (padrão 100), value ≤ max; vários anéis ≤8</u>** | [![gauge example](https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100&w=360)](https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100) |
| `scatter` | dispersão (dois eixos numéricos, negativos ok; sem rótulos de valor por padrão)<br><br>**<u>`x=&y=`, ≤200 pontos</u>** | [![scatter example](https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency&w=360)](https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency) |
| `combo` | barras (`series=`) + linha (`line=`) no mesmo gráfico; `stack=1` empilha as barras<br><br>**<u>≤30 grupos, ≤6 séries no total</u>** | [![combo example](https://x-cmd.com/draw?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads&w=360)](https://x-cmd.com/draw/explore?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads) |
| `sankey` | diagrama de fluxo com faixas ponderadas<br><br>**<u>`labels=`+`links=A>B:30`, ≤24 nós/60 ligações</u>** | [![sankey example](https://x-cmd.com/draw?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel&w=360)](https://x-cmd.com/draw/explore?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel) |
| `qr` | QR code<br><br>**<u>`d`=texto (≤1000 caracteres), cores `fg`/`bg`, legendas `title`/`unit`</u>** | [![qr example](https://x-cmd.com/draw?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me&w=360)](https://x-cmd.com/draw/explore?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me) |
| `quadrant` | matriz 2×2, ou só dois eixos cruzados; células `quadrants=`, pontos `items=name@x,y`<br><br>**<u>exatamente 4 células; coordenadas dos pontos 0..1</u>** | [![quadrant example](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Prioritisation&ylabel=Value&xlabel=Cost&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform@0.18,0.82;AI@0.38,0.55;Partners@0.62,0.28;Brand@0.78,0.12&w=360)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Prioritisation&ylabel=Value&xlabel=Cost&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform@0.18,0.82;AI@0.38,0.55;Partners@0.62,0.28;Brand@0.78,0.12) |
| `compass` | quatro setas com rótulo em volta de um centro (`up=` `right=` `down=` `left=`)<br><br>**<u>pelo menos uma direção</u>** | [![compass example](https://x-cmd.com/draw?type=compass&title=Four%20options&center=Core&up=Invest:grow%20share&right=Hold:protect%20cash&down=Shrink:cut%20cost&left=Exit:free%20resources&w=360)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options&center=Core&up=Invest:grow%20share&right=Hold:protect%20cash&down=Shrink:cut%20cost&left=Exit:free%20resources) |
