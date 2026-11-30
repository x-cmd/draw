---
x-title: 'Gráficos em um relatório HTML — uma linha `<script>`'
x-desc: 'A entrada do draw no navegador: inclua um script e o gráfico se desenha sozinho — **sem pedido ao backend**. Os parâmetros são exatamente os do /draw — o que está na URL é o gráfico inteiro.'
x-sidebar: 'Gráficos em relatórios'
x-keywords: 'relatório html, tag script, renderização no cliente, csr, data-draw, embutir gráfico, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Gráficos em um relatório HTML — entrada do draw no navegador'
      inLanguage: 'pt-BR'
      about: 'biblioteca de renderização no cliente (CSR) do x-cmd/draw'
---

# Gráficos em um relatório HTML

---

Inclua um script e o gráfico se desenha sozinho — **sem pedido ao backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

É só isso: abra a página e o gráfico já está lá. O relatório pode ser um HTML estático simples — sem servidor e sem esperar a rede.

---

## 1. Duas formas de usar

### A. Parâmetros no elemento (o mais simples)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Ao carregar, o script varre `[data-draw]` e desenha cada um; **elementos acrescentados depois também são desenhados** (útil para relatórios gerados em tempo de execução).

### B. Chame você mesmo (quando precisa fazer algo antes)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Os parâmetros são **exatamente** os do `/draw`

O ponto importante é este: **a URL é o dado**. O que está na barra de endereço *é* o gráfico — copie para o relatório.

| Parâmetro | Exemplo | Significado |
|---|---|---|
| `type` | `type=bar` | tipo de gráfico (veja abaixo) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | dados para gráficos simples |
| `series` | `series=App:1,2&series=Web:3,4` | várias séries (o nome depois dos dois-pontos) |
| `title` / `unit` | `title=Monthly` | o título e a unidade no gráfico |
| `t` | `t=macaron` | família de estilo (igual a `?t=`) |
| `scheme` | `scheme=light` | claro/escuro (padrão: seguir o sistema) |
| `w` / `h` | `w=760&h=420` | tamanho da tela (os padrões vêm do tipo) |

⇒ Os mesmos parâmetros na barra de endereço (`/draw?type=bar&…`) e no elemento (`data-draw="type=bar&…"`) produzem **o mesmo gráfico**.

Tipos na v1 (a família de gráficos):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. É interativo, não é uma figura

- **Passar o mouse** mostra o valor / o nome / a linha
- **Clicar em um item da legenda** esconde essa série
- **Passar o mouse em um item da legenda** acende a série inteira

⇒ um gráfico no relatório que dá para ler e consultar, não um print de tela.

---

## 4. Não suja a sua página

- As variáveis de cor da skin ficam em `svg.chart` — **não** vazam para a página
- Sem o selo "Edit @X-CMD" (esse pertence às páginas do próprio site)
- Estilize como quiser: o contêiner é seu

---

## 5. Hospede você mesmo (offline / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Desenha mesmo sem internet.

---

## 6. Faça o build você mesmo (quando mudar os renderizadores)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Os renderizadores ficam em `src/render/` — montam strings, então não dependem do ambiente (um shim de DOM pequeno no Worker, o DOM de verdade no navegador).

---

**Veja também**: [parâmetros](/draw/docs/1-overview/07-params/) · [formatos de dados](/draw/docs/1-overview/04-data-and-api/)

---

## 7. De onde carregar (CDN)

| CDN | URL | Serve para |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | o mundo todo |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | o mundo todo |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | reserva |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / empacotadores (**o fonte TS**, não o pacote do navegador) |

O navegador quer o **IIFE do tarball npm** (`dist/*.iife.js`); o JSR entrega o fonte TypeScript, para Deno / Node / empacotadores.

Tamanho do pacote: o mapa-base do globo (GeoJSON, meio megabyte) e os dados do mundo **não** estão no pacote principal — carregue `@x-cmd/draw/globe` quando for desenhar um globo (projeção + mapa-base), e `@x-cmd/draw/world` quando só precisar de "qual país, qual ano, quanto" (uns poucos KB).
