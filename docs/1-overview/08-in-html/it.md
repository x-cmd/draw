---
x-title: 'Grafici in un report HTML — una riga `<script>`'
x-desc: 'L''ingresso di draw nel browser: includi uno script e il grafico si disegna da solo — **nessuna richiesta al backend**. I parametri sono esattamente quelli di /draw — ciò che sta nell''URL è l''intero grafico.'
x-sidebar: 'Grafici nei report'
x-keywords: 'report html, tag script, rendering lato client, csr, data-draw, incorporare un grafico, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Grafici in un report HTML — ingresso browser di draw'
      inLanguage: 'it'
      about: 'libreria di rendering lato client (CSR) di x-cmd/draw'
---

# Grafici in un report HTML

---

Includi uno script e il grafico si disegna da solo — **nessuna richiesta al backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

Basta questo: apri la pagina e il grafico c'è già. Il report può essere un semplice file HTML statico — niente server, niente attesa della rete.

---

## 1. Due modi per usarlo

### A. Parametri sull'elemento (il più semplice)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Al caricamento lo script scorre `[data-draw]` e disegna ognuno; **anche gli elementi aggiunti dopo vengono disegnati** (utile per i report generati a runtime).

### B. Chiamalo tu (quando prima devi fare qualcosa)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. I parametri sono **esattamente** quelli di `/draw`

Il punto è questo: **l'URL sono i dati**. Qualunque cosa ci sia nella barra degli indirizzi *è* il grafico — copiala nel report.

| Parametro | Esempio | Significato |
|---|---|---|
| `type` | `type=bar` | tipo di grafico (vedi sotto) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | dati per i grafici semplici |
| `series` | `series=App:1,2&series=Web:3,4` | più serie (il nome dopo i due punti) |
| `title` / `unit` | `title=Monthly` | titolo e unità sul grafico |
| `t` | `t=macaron` | famiglia di stile (come `?t=`) |
| `scheme` | `scheme=light` | chiaro/scuro (predefinito: seguire il sistema) |
| `w` / `h` | `w=760&h=420` | dimensione della tela (i predefiniti dipendono dal tipo) |

⇒ Gli stessi parametri nella barra degli indirizzi (`/draw?type=bar&…`) e sull'elemento (`data-draw="type=bar&…"`) producono **lo stesso grafico**.

Tipi nella v1 (la famiglia dei grafici):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. È interattivo, non un'immagine

- **Il passaggio del puntatore** mostra il valore / il nome / la riga
- **Un clic su una voce di legenda** nasconde quella serie
- **Il passaggio su una voce di legenda** accende l'intera serie

⇒ un grafico in un report che si può leggere e interrogare, non uno screenshot.

---

## 4. Non sporca la pagina

- Le variabili di colore della skin stanno su `svg.chart` — **non** finiscono nella pagina
- Nessun badge «Edit @X-CMD» (quello appartiene alle pagine del sito)
- Stilizzalo come vuoi: il contenitore è tuo

---

## 5. Ospitalo tu (offline / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Disegna anche senza internet.

---

## 6. Compilalo tu (quando cambi i renderer)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

I renderer stanno in `src/render/` — costruiscono stringhe, quindi non dipendono dall'ambiente (un piccolo shim DOM nel Worker, il DOM vero nel browser).

---

**Vedi anche**: [parametri](/draw/docs/1-overview/07-params/) · [formati dei dati](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Da dove caricarlo (CDN)

| CDN | URL | Adatto a |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | tutto il mondo |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | tutto il mondo |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | ripiego |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / bundler (**il sorgente TS**, non il bundle del browser) |

Il browser vuole l'**IIFE nel tarball npm** (`dist/*.iife.js`); JSR serve il sorgente TypeScript, per Deno / Node / bundler.

Dimensione del bundle: la mappa di base del globo (GeoJSON, mezzo megabyte) e i dati del mondo **non** sono nel bundle principale — carica `@x-cmd/draw/globe` quando disegni un globo (proiezione + mappa di base), e `@x-cmd/draw/world` se ti serve solo «quale paese, quale anno, quanto» (pochi KB).
