---
x-title: 'Grafy v HTML reportu — jeden řádek `<script>`'
x-desc: 'Prohlížečový vstup draw: přidejte jeden skript a graf se nakreslí sám — **žádný požadavek na backend**. Parametry jsou přesně ty, které bere /draw — co je v URL, je celý graf.'
x-sidebar: 'Grafy v reportech'
x-keywords: 'html report, značka script, vykreslení na klientu, csr, data-draw, vložený graf, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Grafy v HTML reportu — prohlížečový vstup draw'
      inLanguage: 'cs'
      about: 'knihovna x-cmd/draw pro vykreslení na klientu (CSR)'
---

# Grafy v HTML reportu

---

Přidejte jeden skript a graf se nakreslí sám — **žádný požadavek na backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

To je vše: otevřete stránku a graf už tam je. Report může být obyčejný statický HTML soubor — žádný server, žádné čekání na síť.

---

## 1. Dva způsoby použití

### A. Parametry na prvku (nejjednodušší)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Skript při načtení projde `[data-draw]` a každý prvek vykreslí; **prvky přidané později se vykreslí taky** (hodí se pro reporty vznikající za běhu).

### B. Zavoláte to sami (když před kreslením potřebujete něco udělat)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Parametry jsou **přesně** ty, které bere `/draw`

Tohle je ta podstatná věc: **URL jsou data**. Cokoli je v adresním řádku, *je* graf — zkopírujte to do reportu.

| Parametr | Příklad | Význam |
|---|---|---|
| `type` | `type=bar` | druh grafu (viz níže) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | data pro jednoduché grafy |
| `series` | `series=App:1,2&series=Web:3,4` | víc řad (název za dvojtečkou) |
| `title` / `unit` | `title=Monthly` | titulek a jednotka na grafu |
| `t` | `t=macaron` | rodina stylů (stejné jako `?t=`) |
| `scheme` | `scheme=light` | světlý/tmavý (výchozí: podle systému) |
| `w` / `h` | `w=760&h=420` | velikost plátna (výchozí bere druh grafu) |

⇒ Stejné parametry v adresním řádku (`/draw?type=bar&…`) a na prvku (`data-draw="type=bar&…"`) dají **stejný graf**.

Druhy ve v1 (rodina grafů):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Je interaktivní, není to obrázek

- **Najetí** ukáže hodnotu / název / řádek
- **Kliknutí na položku legendy** skryje tu řadu
- **Najetí na položku legendy** rozsvítí celou řadu

⇒ graf v reportu, který jde číst a dotazovat, ne snímek obrazovky.

---

## 4. Nezašpiní vám stránku

- Barevné proměnné vzhledu žijí na `svg.chart` — do stránky **neprosakují**
- Žádný odznak „Edit @X-CMD“ (ten patří stránkám samotného webu)
- Stylujte si to, jak chcete: kontejner je váš

---

## 5. Hostujte si ho sami (offline / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Kreslí i bez internetu.

---

## 6. Sestavte si vlastní (když měníte vykreslovače)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Vykreslovače jsou v `src/render/` — skládají řetězce, takže jsou nezávislé na prostředí (tenký DOM shim ve Workeru, skutečné DOM v prohlížeči).

---

**Viz také**: [parametry](/draw/docs/1-overview/07-params/) · [formáty dat](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Odkud to načíst (CDN)

| CDN | URL | Hodí se pro |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | celý svět |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | celý svět |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | záloha |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / bundlery (**zdroj v TS**, ne balíček pro prohlížeč) |

Prohlížeč chce **IIFE z npm tarballu** (`dist/*.iife.js`); JSR servíruje zdroj v TypeScriptu, pro Deno / Node / bundlery.

Velikost balíčku: podkladová mapa glóbu (GeoJSON, půl megabajtu) a data světa **nejsou** v hlavním balíčku — `@x-cmd/draw/globe` načtěte, když kreslíte glóbus (projekce + podklad), a `@x-cmd/draw/world`, když stačí „která země, který rok, kolik“ (pár KB).
