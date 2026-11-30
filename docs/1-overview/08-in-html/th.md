---
x-title: 'แผนภูมิในรายงาน HTML — `<script>` บรรทัดเดียว'
x-desc: 'ทางเข้า draw บนเบราว์เซอร์ ใส่สคริปต์หนึ่งตัว แผนภูมิวาดเอง — **ไม่มีการขอไปที่แบ็กเอนด์** พารามิเตอร์คือชุดเดียวกับที่ /draw รับ — สิ่งที่อยู่ใน URL คือแผนภูมิทั้งใบ'
x-sidebar: 'แผนภูมิในรายงาน'
x-keywords: 'รายงาน html, แท็ก script, เรนเดอร์ฝั่งไคลเอนต์, csr, data-draw, ฝังแผนภูมิ, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'แผนภูมิในรายงาน HTML — ทางเข้าเบราว์เซอร์ของ draw'
      inLanguage: 'th'
      about: 'ไลบรารีเรนเดอร์ฝั่งไคลเอนต์ (CSR) ของ x-cmd/draw'
---

# แผนภูมิในรายงาน HTML

---

ใส่สคริปต์หนึ่งตัว แผนภูมิจะวาดเอง — **ไม่มีการขอไปที่แบ็กเอนด์**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

แค่นี้ เปิดหน้าแล้วแผนภูมิอยู่ตรงนั้น รายงานเป็นไฟล์ HTML คงที่ธรรมดาก็ได้ — ไม่ต้องมีเซิร์ฟเวอร์ ไม่ต้องรอเน็ตเวิร์ก

---

## 1. ใช้ได้สองแบบ

### A. เขียนพารามิเตอร์บนอิลิเมนต์ (ง่ายสุด)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

ตอนโหลด สคริปต์จะกวาด `[data-draw]` แล้ววาดทีละอัน **อิลิเมนต์ที่เพิ่มทีหลังก็ถูกวาดด้วย** (ใช้กับรายงานที่สร้างตอนรันไทม์)

### B. เรียกเอง (เมื่อต้องทำอะไรก่อนวาด)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. พารามิเตอร์เป็นชุดเดียวกับที่ `/draw` รับ **ทุกตัว**

นี่คือใจความ **URL คือข้อมูล** สิ่งที่อยู่ในแถบที่อยู่ *คือ* แผนภูมิ — คัดลอกเข้าไปในรายงานได้เลย

| พารามิเตอร์ | ตัวอย่าง | ความหมาย |
|---|---|---|
| `type` | `type=bar` | ชนิดแผนภูมิ (ดูด้านล่าง) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | ข้อมูลของแผนภูมิแบบง่าย |
| `series` | `series=App:1,2&series=Web:3,4` | หลายซีรีส์ (ชื่ออยู่หลังโคลอน) |
| `title` / `unit` | `title=Monthly` | ชื่อและหน่วยบนแผนภูมิ |
| `t` | `t=macaron` | ตระกูลสไตล์ (เหมือน `?t=`) |
| `scheme` | `scheme=light` | สว่าง/มืด (ค่าเริ่มต้น ตามระบบ) |
| `w` / `h` | `w=760&h=420` | ขนาดแคนวาส (ไม่ใส่ก็ใช้ค่าเริ่มต้นของชนิดนั้น) |

⇒ พารามิเตอร์ชุดเดียวกันบนแถบที่อยู่ (`/draw?type=bar&…`) และบนอิลิเมนต์ (`data-draw="type=bar&…"`) ได้ **แผนภูมิเดียวกัน**.

ชนิดใน v1 (ตระกูลแผนภูมิ):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. โต้ตอบได้ ไม่ใช่รูปนิ่ง

- **ชี้** แล้วเห็นค่า / ชื่อ / แถวนั้น
- **คลิกช่องคำอธิบาย** ซ่อนซีรีส์นั้น
- **ชี้ช่องคำอธิบาย** ทั้งซีรีส์สว่างขึ้น

⇒ แผนภูมิในรายงานอ่านได้และไล่ดูได้ ไม่ใช่ภาพหน้าจอ

---

## 4. ไม่ทำให้หน้าเว็บเลอะ

- ตัวแปรสีของสกินอยู่บน `svg.chart` — **ไม่** รั่วไปทั้งหน้า
- ไม่มีป้าย "Edit @X-CMD" (อันนั้นเป็นของหน้าในไซต์เอง)
- จัดสไตล์ได้ตามใจ คอนเทนเนอร์เป็นของคุณ

---

## 5. โฮสต์เอง (ออฟไลน์ / อินทราเน็ต)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ ไม่มีอินเทอร์เน็ตก็วาดได้.

---

## 6. บิลด์เอง (เมื่อจะแก้ตัวเรนเดอร์)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

ตัวเรนเดอร์อยู่ใน `src/render/` — มันประกอบสตริง จึงไม่ผูกกับสภาพแวดล้อม (shim ของ DOM ตัวเล็กใน Worker, DOM จริงในเบราว์เซอร์).

---

**ดูเพิ่ม**: [พารามิเตอร์](/draw/docs/1-overview/07-params/) · [รูปแบบข้อมูล](/draw/docs/1-overview/04-data-and-api/)

---

## 7. โหลดจากที่ไหน (CDN)

| CDN | URL | เหมาะกับ |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | ทั้งโลก |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | ทั้งโลก |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | สำรอง |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / บันเดิลเลอร์ (**ซอร์ส TS** ไม่ใช่บันเดิลเบราว์เซอร์) |

เบราว์เซอร์ต้องการ **IIFE ใน tarball ของ npm** (`dist/*.iife.js`) JSR แจกซอร์ส TypeScript สำหรับ Deno / Node / บันเดิลเลอร์.

ขนาดแพ็กเกจ แผนที่ฐานของลูกโลก (GeoJSON ประมาณครึ่งเมกะไบต์) และข้อมูลโลก **ไม่อยู่** ในแพ็กเกจหลัก — โหลด `@x-cmd/draw/globe` เมื่อวาดลูกโลก (การฉาย + แผนที่ฐาน) และโหลด `@x-cmd/draw/world` เมื่อต้องการแค่ "ประเทศไหน ปีไหน เท่าไร" (ไม่กี่ KB).
