---
x-title: 'Grafice într-un raport HTML — un rând `<script>`'
x-desc: 'Intrarea draw în browser: includeți un script și graficul se desenează singur — **fără cerere către backend**. Parametrii sunt exact cei ai lui /draw — ce este în URL este întregul grafic.'
x-sidebar: 'Grafice în rapoarte'
x-keywords: 'raport html, etichetă script, randare pe client, csr, data-draw, grafic încorporat, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Grafice într-un raport HTML — intrarea draw în browser'
      inLanguage: 'ro'
      about: 'biblioteca de randare pe client (CSR) x-cmd/draw'
---

# Grafice într-un raport HTML

---

Includeți un script și graficul se desenează singur — **fără cerere către backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

Atât: deschideți pagina și graficul este acolo. Raportul poate fi un fișier HTML static simplu — fără server, fără așteptarea rețelei.

---

## 1. Două feluri de a-l folosi

### A. Parametri pe element (cel mai simplu)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

La încărcare scriptul parcurge `[data-draw]` și desenează pe fiecare; **elementele adăugate mai târziu sunt desenate și ele** (util pentru rapoarte generate la rulare).

### B. Îl apelați dvs. (când înainte trebuie făcut ceva)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Parametrii sunt **exact** cei ai lui `/draw`

Asta contează: **URL-ul este data**. Ce este în bara de adresă *este* graficul — copiați-l în raport.

| Parametru | Exemplu | Sens |
|---|---|---|
| `type` | `type=bar` | felul graficului (mai jos) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | date pentru grafice simple |
| `series` | `series=App:1,2&series=Web:3,4` | mai multe serii (numele după două puncte) |
| `title` / `unit` | `title=Monthly` | titlul și unitatea de pe grafic |
| `t` | `t=macaron` | familia de stil (la fel ca `?t=`) |
| `scheme` | `scheme=light` | deschis/închis (implicit: urmează sistemul) |
| `w` / `h` | `w=760&h=420` | mărimea pânzei (implicitele vin din fel) |

⇒ Aceiași parametri în bara de adresă (`/draw?type=bar&…`) și pe element (`data-draw="type=bar&…"`) dau **același grafic**.

Feluri în v1 (familia de grafice):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Este interactiv, nu o poză

- **Trecerea cursorului** arată valoarea / numele / rândul
- **Clic pe un element de legendă** ascunde acea serie
- **Trecerea peste un element de legendă** aprinde toată seria

⇒ un grafic din raport pe care îl poți citi și interoga, nu o captură de ecran.

---

## 4. Nu murdărește pagina

- Variabilele de culoare ale skinului stau pe `svg.chart` — **nu** se scurg în pagină
- Fără insigna „Edit @X-CMD” (aceea ține de paginile site-ului însuși)
- Stilizați cum vreți: containerul este al dvs.

---

## 5. Găzduiți-l dvs. (offline / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Desenează și fără internet.

---

## 6. Construiți-l dvs. (când schimbați motoarele de randare)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Motoarele de randare stau în `src/render/` — construiesc șiruri, deci nu depind de mediu (un shim DOM mic în Worker, DOM-ul real în browser).

---

**Vezi și**: [parametri](/draw/docs/1-overview/07-params/) · [formate de date](/draw/docs/1-overview/04-data-and-api/)

---

## 7. De unde se încarcă (CDN)

| CDN | URL | Potrivit pentru |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | toată lumea |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | toată lumea |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | rezervă |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / bundlere (**sursa TS**, nu pachetul de browser) |

Browserul vrea **IIFE din tarball-ul npm** (`dist/*.iife.js`); JSR servește sursa TypeScript, pentru Deno / Node / bundlere.

Mărimea pachetului: harta de bază a globului (GeoJSON, o jumătate de megaoctet) și datele lumii **nu** sunt în pachetul principal — încărcați `@x-cmd/draw/globe` când desenați un glob (proiecție + hartă de bază), și `@x-cmd/draw/world` când vă trebuie doar „care țară, care an, cât” (câțiva KB).
