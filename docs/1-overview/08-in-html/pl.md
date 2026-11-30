---
x-title: 'Wykresy w raporcie HTML — jeden wiersz `<script>`'
x-desc: 'Wejście draw w przeglądarce: dołącz jeden skrypt, a wykres narysuje się sam — **bez żądania do backendu**. Parametry są dokładnie te, które bierze /draw — to, co jest w URL, jest całym wykresem.'
x-sidebar: 'Wykresy w raportach'
x-keywords: 'raport html, znacznik script, renderowanie po stronie klienta, csr, data-draw, osadzony wykres, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Wykresy w raporcie HTML — wejście draw w przeglądarce'
      inLanguage: 'pl'
      about: 'biblioteka renderowania po stronie klienta (CSR) x-cmd/draw'
---

# Wykresy w raporcie HTML

---

Dołącz jeden skrypt, a wykres narysuje się sam — **bez żądania do backendu**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

Tyle: otwórz stronę i wykres już jest. Raport może być zwykłym statycznym plikiem HTML — bez serwera i bez czekania na sieć.

---

## 1. Dwa sposoby użycia

### A. Parametry na elemencie (najprościej)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Przy ładowaniu skrypt przegląda `[data-draw]` i rysuje każdy; **elementy dodane później też są rysowane** (przydatne w raportach składanych w czasie działania).

### B. Wywołaj sam (gdy przed rysowaniem trzeba coś zrobić)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Parametry są **dokładnie** te, które bierze `/draw`

O to chodzi: **URL jest danymi**. Cokolwiek jest w pasku adresu, *jest* wykresem — skopiuj to do raportu.

| Parametr | Przykład | Znaczenie |
|---|---|---|
| `type` | `type=bar` | rodzaj wykresu (niżej) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | dane prostych wykresów |
| `series` | `series=App:1,2&series=Web:3,4` | kilka serii (nazwa po dwukropku) |
| `title` / `unit` | `title=Monthly` | tytuł i jednostka na wykresie |
| `t` | `t=macaron` | rodzina stylu (to samo co `?t=`) |
| `scheme` | `scheme=light` | jasny/ciemny (domyślnie: za systemem) |
| `w` / `h` | `w=760&h=420` | rozmiar płótna (domyślne biorą się z rodzaju) |

⇒ Te same parametry w pasku adresu (`/draw?type=bar&…`) i na elemencie (`data-draw="type=bar&…"`) dają **ten sam wykres**.

Rodzaje w v1 (rodzina wykresów):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Jest interaktywny, to nie obrazek

- **Najechanie** pokazuje wartość / nazwę / wiersz
- **Kliknięcie pozycji legendy** ukrywa tę serię
- **Najechanie na pozycję legendy** podświetla całą serię

⇒ wykres w raporcie, który da się czytać i odpytać, a nie zrzut ekranu.

---

## 4. Nie brudzi strony

- Zmienne kolorów skórki żyją na `svg.chart` — **nie** wyciekają na stronę
- Nie ma plakietki „Edit @X-CMD” (ona należy do stron samego serwisu)
- Ostyluj, jak chcesz: kontener jest twój

---

## 5. Hostuj u siebie (offline / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Rysuje się i bez internetu.

---

## 6. Zbuduj własny (gdy zmieniasz renderery)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Renderery są w `src/render/` — składają napisy, więc nie zależą od środowiska (cienki shim DOM w Workerze, prawdziwy DOM w przeglądarce).

---

**Zobacz też**: [parametry](/draw/docs/1-overview/07-params/) · [formaty danych](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Skąd to ładować (CDN)

| CDN | URL | Do czego |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | cały świat |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | cały świat |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | zapas |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / bundlery (**źródło TS**, nie paczka przeglądarkowa) |

Przeglądarka chce **IIFE z tarballa npm** (`dist/*.iife.js`); JSR serwuje źródło TypeScript, dla Deno / Node / bundlerów.

Rozmiar paczki: mapa podkładowa globu (GeoJSON, pół megabajta) i dane świata **nie** są w głównej paczce — ładuj `@x-cmd/draw/globe`, gdy rysujesz glob (rzutowanie + podkład), i `@x-cmd/draw/world`, gdy potrzebujesz tylko „który kraj, który rok, ile” (kilka KB).
