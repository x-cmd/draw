---
x-title: 'Диаграммы в HTML-отчёте — одна строка `<script>`'
x-desc: 'Браузерный вход draw: подключите один скрипт, и диаграмма нарисуется сама — **без запроса к бэкенду**. Параметры ровно те, что принимает /draw — то, что в URL, и есть вся диаграмма.'
x-sidebar: 'Диаграммы в отчётах'
x-keywords: 'html-отчёт, тег script, отрисовка на клиенте, csr, data-draw, вставка диаграммы, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Диаграммы в HTML-отчёте — браузерный вход draw'
      inLanguage: 'ru'
      about: 'библиотека клиентской отрисовки (CSR) x-cmd/draw'
---

# Диаграммы в HTML-отчёте

---

Подключите один скрипт, и диаграмма нарисуется сама — **без запроса к бэкенду**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

И всё: откройте страницу — диаграмма уже там. Отчёт может быть обычным статическим HTML — без сервера и без ожидания сети.

---

## 1. Два способа

### A. Параметры на элементе (проще всего)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

При загрузке скрипт обходит `[data-draw]` и рисует каждый; **элементы, добавленные позже, тоже рисуются** (удобно для отчётов, собранных во время работы).

### B. Вызов самим (когда перед отрисовкой нужно что-то сделать)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Параметры **ровно** те, что принимает `/draw`

В этом суть: **URL — это данные**. То, что в адресной строке, *и есть* диаграмма — скопируйте это в отчёт.

| Параметр | Пример | Смысл |
|---|---|---|
| `type` | `type=bar` | вид диаграммы (ниже) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | данные простых диаграмм |
| `series` | `series=App:1,2&series=Web:3,4` | несколько рядов (имя после двоеточия) |
| `title` / `unit` | `title=Monthly` | заголовок и единица на диаграмме |
| `t` | `t=macaron` | семейство стиля (то же, что `?t=`) |
| `scheme` | `scheme=light` | светлая/тёмная (по умолчанию: как в системе) |
| `w` / `h` | `w=760&h=420` | размер холста (значения по умолчанию берутся из вида) |

⇒ Одни и те же параметры в адресной строке (`/draw?type=bar&…`) и на элементе (`data-draw="type=bar&…"`) дают **ту же диаграмму**.

Виды в v1 (семейство диаграмм):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Она интерактивна, это не картинка

- **Наведение** показывает значение / имя / строку
- **Щелчок по пункту легенды** прячет этот ряд
- **Наведение на пункт легенды** подсвечивает весь ряд

⇒ диаграмма в отчёте, которую можно читать и опрашивать, а не снимок экрана.

---

## 4. Страницу она не пачкает

- Цветовые переменные оформления живут на `svg.chart` — в страницу они **не протекают**
- Нет значка «Edit @X-CMD» (он нужен страницам самого сайта)
- Оформляйте как хотите: контейнер ваш

---

## 5. Раздавайте сами (офлайн / интранет)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Рисует и без интернета.

---

## 6. Соберите сами (когда меняете отрисовщики)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Отрисовщики лежат в `src/render/` — они собирают строки, поэтому не зависят от среды (тонкая прокладка DOM в Worker, настоящий DOM в браузере).

---

**См. также**: [параметры](/draw/docs/1-overview/07-params/) · [форматы данных](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Откуда загружать (CDN)

| CDN | URL | Для чего |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | весь мир |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | весь мир |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | запасной |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / сборщики (**исходники TS**, не браузерный пакет) |

Браузеру нужен **IIFE из npm-тарбола** (`dist/*.iife.js`); JSR отдаёт исходники TypeScript, для Deno / Node / сборщиков.

Размер пакета: подложка глобуса (GeoJSON, полмегабайта) и данные мира **не** входят в основной пакет — подключайте `@x-cmd/draw/globe`, когда рисуете глобус (проекция + подложка), и `@x-cmd/draw/world`, когда нужно лишь «какая страна, какой год, сколько» (несколько КБ).
