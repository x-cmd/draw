---
x-title: 'Gráficos num relatório HTML — uma linha `<script>`'
x-desc: 'A entrada do draw no navegador: inclua um script e o gráfico desenha-se sozinho — **sem pedido ao backend**. Os parâmetros são precisamente os do /draw — o que está no URL é o gráfico inteiro.'
x-sidebar: 'Gráficos nos relatórios'
x-keywords: 'relatório html, etiqueta script, desenho no cliente, csr, data-draw, incorporar gráfico, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Gráficos num relatório HTML — entrada do draw no navegador'
      inLanguage: 'pt-PT'
      about: 'biblioteca de desenho no cliente (CSR) do x-cmd/draw'
---

# Gráficos num relatório HTML

---

Inclua um script e o gráfico desenha-se sozinho — **sem pedido ao backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

É só isto: abra a página e o gráfico já lá está. O relatório pode ser um ficheiro HTML estático simples — sem servidor e sem esperar pela rede.

---

## 1. Duas maneiras de o usar

### A. Parâmetros no elemento (a mais simples)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Ao carregar, o script percorre `[data-draw]` e desenha cada um; **os elementos acrescentados mais tarde também são desenhados** (útil para relatórios gerados em tempo de execução).

### B. Chame-o você (quando é preciso fazer algo primeiro)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Os parâmetros são **precisamente** os do `/draw`

O que importa é isto: **o URL é o dado**. O que está na barra de endereço *é* o gráfico — copie-o para o relatório.

| Parâmetro | Exemplo | Significado |
|---|---|---|
| `type` | `type=bar` | tipo de gráfico (ver em baixo) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | dados para gráficos simples |
| `series` | `series=App:1,2&series=Web:3,4` | várias séries (o nome a seguir aos dois pontos) |
| `title` / `unit` | `title=Monthly` | o título e a unidade no gráfico |
| `t` | `t=macaron` | família de estilo (o mesmo que `?t=`) |
| `scheme` | `scheme=light` | claro/escuro (predefinição: seguir o sistema) |
| `w` / `h` | `w=760&h=420` | tamanho da área de desenho (as predefinições vêm do tipo) |

⇒ Os mesmos parâmetros na barra de endereço (`/draw?type=bar&…`) e no elemento (`data-draw="type=bar&…"`) dão **o mesmo gráfico**.

Tipos na v1 (a família de gráficos):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Dá para interagir, não é uma imagem

- **Passar o rato** mostra o valor / o nome / a linha
- **Clicar num item da legenda** esconde essa série
- **Passar o rato num item da legenda** acende a série toda

⇒ um gráfico no relatório que se pode ler e consultar, não uma captura de ecrã.

---

## 4. Não suja a página

- As variáveis de cor do tema ficam em `svg.chart` — **não** se espalham pela página
- Sem o distintivo "Edit @X-CMD" (esse pertence às páginas do próprio sítio)
- Estilize como quiser: o contentor é seu

---

## 5. Aloje-o você mesmo (offline / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Desenha sem internet na mesma.

---

## 6. Compile o seu (quando alterar os motores de desenho)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Os motores de desenho estão em `src/render/` — constroem cadeias de texto, pelo que não dependem do ambiente (um pequeno shim de DOM no Worker, o DOM real no navegador).

---

**Ver também**: [parâmetros](/draw/docs/1-overview/07-params/) · [formatos de dados](/draw/docs/1-overview/04-data-and-api/)

---

## 7. De onde o carregar (CDN)

| CDN | URL | Adequado a |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | todo o mundo |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | todo o mundo |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | alternativa |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / empacotadores (**o código TS**, não o pacote de browser) |

O browser quer o **IIFE do tarball npm** (`dist/*.iife.js`); o JSR serve o código TypeScript, para Deno / Node / empacotadores.

Tamanho do pacote: o mapa de base do globo (GeoJSON, meio megabyte) e os dados do mundo **não** estão no pacote principal — carregue `@x-cmd/draw/globe` quando desenhar um globo (projeção + mapa de base), e `@x-cmd/draw/world` quando apenas precisar de "que país, que ano, quanto" (alguns KB).
