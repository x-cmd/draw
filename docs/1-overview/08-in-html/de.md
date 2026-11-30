---
x-title: 'Diagramme in einem HTML-Bericht — eine `<script>`-Zeile'
x-desc: 'Der Browser-Einstieg von draw: ein Skript einbinden, und das Diagramm zeichnet sich selbst — **kein Backend-Aufruf**. Die Parameter sind genau die von /draw — was in der URL steht, ist das ganze Diagramm.'
x-sidebar: 'Diagramme in Berichten'
x-keywords: 'html-bericht, script-tag, clientseitiges rendern, csr, data-draw, diagramm einbetten, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Diagramme in einem HTML-Bericht — der Browser-Einstieg von draw'
      inLanguage: 'de'
      about: 'Clientseitige Rendering-Bibliothek (CSR) von x-cmd/draw'
---

# Diagramme in einem HTML-Bericht

---

Ein Skript einbinden, und das Diagramm zeichnet sich selbst — **kein Backend-Aufruf**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

Das ist alles: Seite öffnen, das Diagramm ist da. Der Bericht darf eine schlichte statische HTML-Datei sein — kein Server, kein Warten auf das Netz.

---

## 1. Zwei Arten, es zu benutzen

### A. Parameter am Element (am einfachsten)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Das Skript sucht beim Laden `[data-draw]` und zeichnet jedes; **später hinzugefügte Elemente werden auch gezeichnet** (nützlich für Berichte, die zur Laufzeit entstehen).

### B. Selbst aufrufen (wenn vorher noch etwas zu tun ist)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Die Parameter sind **genau** die von `/draw`

Darauf kommt es an: **die URL ist die Daten**. Was in der Adressleiste steht, *ist* das Diagramm — in den Bericht kopieren.

| Parameter | Beispiel | Bedeutung |
|---|---|---|
| `type` | `type=bar` | Diagrammart (siehe unten) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | Daten für einfache Diagramme |
| `series` | `series=App:1,2&series=Web:3,4` | mehrere Reihen (Name nach dem Doppelpunkt) |
| `title` / `unit` | `title=Monthly` | Titel und Einheit auf dem Diagramm |
| `t` | `t=macaron` | Stilfamilie (dasselbe wie `?t=`) |
| `scheme` | `scheme=light` | hell/dunkel (Standard: dem System folgen) |
| `w` / `h` | `w=760&h=420` | Größe der Zeichenfläche (Standards kommen von der Art) |

⇒ Dieselben Parameter in der Adressleiste (`/draw?type=bar&…`) und am Element (`data-draw="type=bar&…"`) ergeben **dasselbe Diagramm**.

Arten in v1 (die Diagrammfamilie):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Es ist interaktiv, kein Bild

- **Zeigen** zeigt den Wert / den Namen / die Zeile
- **Ein Legendenelement anklicken** blendet diese Reihe aus
- **Über ein Legendenelement zeigen** hebt die ganze Reihe hervor

⇒ ein Diagramm im Bericht, das man lesen und abfragen kann, kein Screenshot.

---

## 4. Es macht die Seite nicht schmutzig

- Die Farbvariablen der Oberfläche liegen auf `svg.chart` — sie **sickern nicht** in die Seite
- Kein „Edit @X-CMD“-Abzeichen (das gehört zu den Seiten der Website selbst)
- Gestalten Sie es, wie Sie wollen: der Container gehört Ihnen

---

## 5. Selbst hosten (offline / Intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Zeichnet auch ohne Internet.

---

## 6. Selbst bauen (wenn Sie die Renderer ändern)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Die Renderer liegen in `src/render/` — sie bauen Zeichenketten, deshalb sind sie umgebungsunabhängig (ein kleiner DOM-Shim im Worker, das echte DOM im Browser).

---

**Siehe auch**: [Parameter](/draw/docs/1-overview/07-params/) · [Datenformate](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Woher laden (CDN)

| CDN | URL | Geeignet für |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | weltweit |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | weltweit |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | Ausweich |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / Bundler (**der TS-Quelltext**, nicht das Browser-Bündel) |

Der Browser will das **IIFE im npm-Tarball** (`dist/*.iife.js`); JSR liefert den TypeScript-Quelltext, für Deno / Node / Bundler.

Paketgröße: die Basiskarte des Globus (GeoJSON, ein halbes Megabyte) und die Weltdaten sind **nicht** im Hauptpaket — `@x-cmd/draw/globe` laden, wenn Sie einen Globus zeichnen (Projektion + Basiskarte), und `@x-cmd/draw/world`, wenn nur „welches Land, welches Jahr, wie viel“ gebraucht wird (ein paar KB).
