---
x-title: draw — arranque rápido, a funcionar em 3 minutos (URL / npm / Deno)
x-desc: 'Os caminhos mais curtos no x-cmd/draw: construir um URL e desenhar, biblioteca npm + CLI sem rede, sandbox Deno sem permissões. A tabela completa dos tipos fica no fim.'
x-sidebar: arranque rápido
x-keywords: draw, arranque rápido, svg, gráfico, url, npm, deno, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'arranque rápido do draw'
      inLanguage: 'pt-PT'
      about: 'como começar no x-cmd/draw'
---

# draw — arranque rápido, a funcionar em 3 minutos

Todos os dados vivem no URL; desenhar é apenas juntar os parâmetros:

```text
https://x-cmd.com/draw?type=pie&labels=TS,Py,Go&values=48,23,9&title=Stars
```

Abra-o num navegador para obter o SVG; `<img src>` e o Markdown `![]()` funcionam da mesma forma.

Cada exemplo desta página é uma ligação de clique para explorar — a imagem é o SVG, e o clique abre a aplicação `/explore` para pairar sobre os dados, afinar os parâmetros e editar os valores.

## Três vias

**1. Serviço alojado (zero instalação)** — construa um URL e está feito. Veja acima.

**2. Biblioteca npm + CLI (sem rede)**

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

**Saída PNG** — qualquer URL de gráfico pode, em alternativa, ser rasterizado: acrescente `&format=png` (`scale=1–3` para ecrãs retina; `scheme` fica gravado — omiti-lo significa claro; o subconjunto de letra embutido, por agora, só cobre o latino). A CLI escolhe pela extensão: `--out chart.png`.

Documentação mais funda: [overview](../01-what-is-draw/en.md), [styles](../03-styles/en.md), [self-hosting](../05-self-hosting/en.md), e as referências por tipo a partir de [pie](../../2-data-charts/01-pie/en.md).

## A tabela completa (13 tipos)

<table>
<thead><tr><th>type</th><th>gráfico</th></tr></thead>
<tbody>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>pie</code></td><td>donut; <code>donut=0</code> para um círculo sólido<br><br><strong><u>≤100 categorias (>9 fundem-se sozinhas em Other)</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language"><img src="https://x-cmd.com/draw?type=pie&labels=TS,Py,Go,Rust&values=4821,2312,980,645&title=Stars%20by%20language" alt="pie example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>bar</code></td><td>colunas agrupadas; várias séries com <code>stack=1</code> ficam empilhadas<br><br><strong><u>≤30 grupos</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6"><img src="https://x-cmd.com/draw?type=bar&labels=Mon,Tue,Wed&series=dev:12,18,9&series=ci:8,11,6" alt="bar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>hbar</code></td><td>barras horizontais (classificações; etiquetas à esquerda, valores à direita)<br><br><strong><u>≤30 barras, uma série (alguns estilos aceitam duas)</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area"><img src="https://x-cmd.com/draw?type=hbar&labels=cli,core,docs,ui&values=42,31,18,9&title=Commits%20by%20area" alt="hbar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>line</code></td><td>linha suave + área em gradiente / várias linhas<br><br><strong><u>≤60 pontos</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars"><img src="https://x-cmd.com/draw?type=line&labels=Jan,Feb,Mar,Apr,May,Jun&values=12,19,15,25,22,30&title=Stars" alt="line example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>area</code></td><td>área / área de várias séries (preenchimento em gradiente)<br><br><strong><u>≤60 pontos</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads"><img src="https://x-cmd.com/draw?type=area&labels=Q1,Q2,Q3,Q4&values=8,14,23,37&title=Downloads" alt="area example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>radar</code></td><td>gráfico de radar<br><br><strong><u>3–12 eixos</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8"><img src="https://x-cmd.com/draw?type=radar&t=evil&labels=perf,docs,tests,dx&series=v1:7,5,8,6&series=v2:8,8,9,8" alt="radar example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>gauge</code></td><td>indicador (arco de 240° + valor ao centro)<br><br><strong><u><code>value</code>+<code>max</code> (predefinição 100), value ≤ max; vários anéis ≤8</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=gauge&title=CI%20pass%20rate&value=87&max=100"><img src="https://x-cmd.com/draw?type=gauge&title=CI%20pass%20rate&value=87&max=100" alt="gauge example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>scatter</code></td><td>dispersão (dois eixos numéricos, negativos admitidos; sem etiquetas de valor por predefinição)<br><br><strong><u><code>x=&y=</code>, ≤200 pontos</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency"><img src="https://x-cmd.com/draw?type=scatter&x=1,2,3,4,5&y=4,5,3,6,5&title=Latency" alt="scatter example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>combo</code></td><td>barras (<code>series=</code>) + linha (<code>line=</code>) no mesmo gráfico; <code>stack=1</code> empilha as barras<br><br><strong><u>≤30 grupos, ≤6 séries no total</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads"><img src="https://x-cmd.com/draw?type=combo&labels=Mon,Tue,Wed,Thu,Fri&series=dl:120,180,150,210,240&line=growth:3.1,3.4,3.2,3.8,4.1&title=Downloads" alt="combo example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>sankey</code></td><td>diagrama de fluxo com faixas pesadas<br><br><strong><u><code>labels=</code>+<code>links=A>B:30</code>, ≤24 nós/60 ligações</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel"><img src="https://x-cmd.com/draw?type=sankey&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Stars>Forks:17;Forks>PRs:9;PRs>Merged:7&title=Contributor%20funnel" alt="sankey example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>qr</code></td><td>código QR<br><br><strong><u><code>d</code>=texto (≤1000 caracteres), cores <code>fg</code>/<code>bg</code>, legendas <code>title</code>/<code>unit</code></u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me"><img src="https://x-cmd.com/draw?type=qr&d=https://github.com/x-cmd/draw&title=scan%20me" alt="qr example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>quadrant</code></td><td>matriz 2×2, ou apenas dois eixos cruzados; células <code>quadrants=</code>, pontos <code>items=name@x,y</code><br><br><strong><u>exatamente 4 células; coordenadas dos pontos 0..1</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Prioritisation&ylabel=Value&xlabel=Cost&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform@0.18,0.82;AI@0.38,0.55;Partners@0.62,0.28;Brand@0.78,0.12"><img src="https://x-cmd.com/draw?type=quadrant&frame=cross&title=Prioritisation&ylabel=Value&xlabel=Cost&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform@0.18,0.82;AI@0.38,0.55;Partners@0.62,0.28;Brand@0.78,0.12" alt="quadrant example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
<tr class="bg-$vp-c-table-bg-diff-row"><td><code>compass</code></td><td>quatro setas legendadas em volta de um centro (<code>up=</code> <code>right=</code> <code>down=</code> <code>left=</code>)<br><br><strong><u>pelo menos uma direção</u></strong></td></tr>
<tr class="bg-x-bg!"><td colspan="2" style="text-align:center"><a href="https://x-cmd.com/draw/explore?type=compass&title=Four%20options&center=Core&up=Invest:grow%20share&right=Hold:protect%20cash&down=Shrink:cut%20cost&left=Exit:free%20resources"><img src="https://x-cmd.com/draw?type=compass&title=Four%20options&center=Core&up=Invest:grow%20share&right=Hold:protect%20cash&down=Shrink:cut%20cost&left=Exit:free%20resources" alt="compass example" loading="lazy" style="display:inline-block;border-radius:12px"></a></td></tr>
</tbody>
</table>
