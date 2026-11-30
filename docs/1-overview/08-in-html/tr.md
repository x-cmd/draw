---
x-title: 'HTML raporunda grafikler — tek `<script>` satırı'
x-desc: 'draw''ın tarayıcı girişi: bir betik ekleyin, grafik kendini çizer — **backend isteği yok**. Parametreler /draw''ın aldıklarıyla aynıdır — URL''de olan, grafiğin tamamıdır.'
x-sidebar: 'Raporlarda grafikler'
x-keywords: 'html raporu, script etiketi, istemci tarafı çizim, csr, data-draw, grafik gömme, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'HTML raporunda grafikler — draw tarayıcı girişi'
      inLanguage: 'tr'
      about: 'x-cmd/draw istemci tarafı çizim (CSR) kitaplığı'
---

# HTML raporunda grafikler

---

Bir betik ekleyin, grafik kendini çizer — **backend isteği yok**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

Hepsi bu: sayfayı açın, grafik oradadır. Rapor düz bir statik HTML dosyası olabilir — sunucu yok, ağı beklemek yok.

---

## 1. İki kullanım

### A. Parametreler öğenin üzerinde (en kolayı)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Betik yüklenirken `[data-draw]` öğelerini tarar ve her birini çizer; **sonradan eklenen öğeler de çizilir** (çalışırken üretilen raporlar için yararlı).

### B. Kendiniz çağırın (çizmeden önce bir şey yapmak gerektiğinde)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Parametreler `/draw`'ın aldıklarıyla **birebir** aynı

Önemli olan bu: **URL veridir**. Adres çubuğunda olan *grafiğin kendisidir* — rapora kopyalayın.

| Parametre | Örnek | Anlamı |
|---|---|---|
| `type` | `type=bar` | grafik türü (aşağıda) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | basit grafikler için veri |
| `series` | `series=App:1,2&series=Web:3,4` | birkaç seri (ad, iki noktanın ardından) |
| `title` / `unit` | `title=Monthly` | grafikteki başlık ve birim |
| `t` | `t=macaron` | stil ailesi (`?t=` ile aynı) |
| `scheme` | `scheme=light` | açık/koyu (varsayılan: sistemi izle) |
| `w` / `h` | `w=760&h=420` | tuval boyutu (varsayılanlar türe göredir) |

⇒ Adres çubuğundaki (`/draw?type=bar&…`) ve öğedeki (`data-draw="type=bar&…"`) aynı parametreler **aynı grafiği** verir.

v1'deki türler (grafik ailesi):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Etkileşimlidir, resim değildir

- **Üzerine gelmek** değeri / adı / satırı gösterir
- **Bir gösterge öğesine tıklamak** o seriyi gizler
- **Bir gösterge öğesinin üzerine gelmek** serinin tümünü yakar

⇒ raporda okunup sorgulanabilen bir grafik, ekran görüntüsü değil.

---

## 4. Sayfanızı kirletmez

- Kabuğun renk değişkenleri `svg.chart` üzerindedir — sayfaya **sızmaz**
- "Edit @X-CMD" rozeti yok (o, sitenin kendi sayfalarına aittir)
- İstediğiniz gibi biçimleyin: kap sizin

---

## 5. Kendiniz barındırın (çevrimdışı / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ İnternet olmasa da çizer.

---

## 6. Kendiniz derleyin (çizicileri değiştirdiğinizde)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Çiziciler `src/render/` içindedir — dizge kurarlar, bu yüzden ortama bağlı değildir (Worker'da küçük bir DOM shim'i, tarayıcıda gerçek DOM).

---

**Ayrıca bakın**: [parametreler](/draw/docs/1-overview/07-params/) · [veri biçimleri](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Nereden yüklenir (CDN)

| CDN | URL | Uygun olduğu yer |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | dünya geneli |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | dünya geneli |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | yedek |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / bundler'lar (**TS kaynağı**, tarayıcı paketi değil) |

Tarayıcının istediği **npm tarball'ındaki IIFE**'dir (`dist/*.iife.js`); JSR, TypeScript kaynağını sunar, Deno / Node / bundler'lar için.

Paket boyutu: kürenin altlık haritası (GeoJSON, yarım megabayt) ve dünya verisi ana pakette **yoktur** — küre çizerken `@x-cmd/draw/globe` yükleyin (izdüşüm + altlık), yalnızca "hangi ülke, hangi yıl, ne kadar" gerekiyorsa `@x-cmd/draw/world` (birkaç KB).
