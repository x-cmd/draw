---
x-title: 'Діаграми в HTML-звіті — один рядок `<script>`'
x-desc: 'Браузерний вхід draw: підключіть один скрипт, і діаграма намалюється сама — **без запиту до бекенду**. Параметри точно ті, що приймає /draw — те, що в URL, і є вся діаграма.'
x-sidebar: 'Діаграми у звітах'
x-keywords: 'html-звіт, тег script, відтворення на клієнті, csr, data-draw, вбудована діаграма, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Діаграми в HTML-звіті — браузерний вхід draw'
      inLanguage: 'uk'
      about: 'бібліотека клієнтського відтворення (CSR) x-cmd/draw'
---

# Діаграми в HTML-звіті

---

Підключіть один скрипт, і діаграма намалюється сама — **без запиту до бекенду**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

І все: відкрийте сторінку — діаграма вже там. Звіт може бути звичайним статичним HTML — без сервера і без очікування мережі.

---

## 1. Два способи

### A. Параметри на елементі (найпростіше)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Під час завантаження скрипт обходить `[data-draw]` і малює кожен; **елементи, додані пізніше, теж малюються** (зручно для звітів, зібраних під час роботи).

### B. Виклик самим (коли перед малюванням треба щось зробити)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Параметри **точно** ті, що приймає `/draw`

У цьому суть: **URL — це дані**. Те, що в адресному рядку, *і є* діаграма — скопіюйте це у звіт.

| Параметр | Приклад | Зміст |
|---|---|---|
| `type` | `type=bar` | вид діаграми (нижче) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | дані простих діаграм |
| `series` | `series=App:1,2&series=Web:3,4` | кілька рядів (ім'я після двокрапки) |
| `title` / `unit` | `title=Monthly` | заголовок і одиниця на діаграмі |
| `t` | `t=macaron` | родина стилю (те саме, що `?t=`) |
| `scheme` | `scheme=light` | світла/темна (типово: як у системі) |
| `w` / `h` | `w=760&h=420` | розмір полотна (типові значення беруться з виду) |

⇒ Ті самі параметри в адресному рядку (`/draw?type=bar&…`) і на елементі (`data-draw="type=bar&…"`) дають **ту саму діаграму**.

Види у v1 (родина діаграм):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Вона інтерактивна, це не картинка

- **Наведення** показує значення / ім'я / рядок
- **Клік по пункту легенди** ховає цей ряд
- **Наведення на пункт легенди** підсвічує весь ряд

⇒ діаграма у звіті, яку можна читати й опитувати, а не знімок екрана.

---

## 4. Сторінку вона не бруднить

- Кольорові змінні оформлення живуть на `svg.chart` — на сторінку вони **не протікають**
- Немає значка «Edit @X-CMD» (він потрібен сторінкам самого сайту)
- Оформлюйте як хочете: контейнер ваш

---

## 5. Роздавайте самі (офлайн / інтранет)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Малює і без інтернету.

---

## 6. Зберіть самі (коли змінюєте відтворювачі)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Відтворювачі лежать у `src/render/` — вони збирають рядки, тож не залежать від середовища (тонкий shim DOM у Worker, справжній DOM у браузері).

---

**Див. також**: [параметри](/draw/docs/1-overview/07-params/) · [формати даних](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Звідки завантажувати (CDN)

| CDN | URL | Для чого |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | увесь світ |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | увесь світ |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | запасний |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / збирачі (**вихідні TS**, не браузерний пакет) |

Браузеру потрібен **IIFE з npm-тарболу** (`dist/*.iife.js`); JSR віддає вихідні TypeScript, для Deno / Node / збирачів.

Розмір пакета: підкладка глобуса (GeoJSON, пів мегабайта) і дані світу **не** входять до основного пакета — підключайте `@x-cmd/draw/globe`, коли малюєте глобус (проєкція + підкладка), і `@x-cmd/draw/world`, коли потрібно лише «яка країна, який рік, скільки» (кілька КБ).
