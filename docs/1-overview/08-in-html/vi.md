---
x-title: 'Biểu đồ trong báo cáo HTML — một dòng `<script>`'
x-desc: 'Lối vào trình duyệt của draw: nhúng một script và biểu đồ tự vẽ — **không có yêu cầu tới backend**. Tham số đúng là những gì /draw nhận — thứ nằm trong URL là toàn bộ biểu đồ.'
x-sidebar: 'Biểu đồ trong báo cáo'
x-keywords: 'báo cáo html, thẻ script, kết xuất phía máy khách, csr, data-draw, nhúng biểu đồ, draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Biểu đồ trong báo cáo HTML — lối vào trình duyệt của draw'
      inLanguage: 'vi'
      about: 'thư viện kết xuất phía máy khách (CSR) của x-cmd/draw'
---

# Biểu đồ trong báo cáo HTML

---

Nhúng một script và biểu đồ tự vẽ — **không có yêu cầu tới backend**.

```html
<script src="https://cdn.jsdelivr.net/npm/@x-cmd/draw@latest/client"></script>

<div data-draw="type=bar&labels=Jan,Feb,Mar&values=120,145,138&title=Monthly"></div>
```

Chỉ vậy: mở trang là biểu đồ đã ở đó. Báo cáo có thể là một file HTML tĩnh thuần — không máy chủ, không chờ mạng.

---

## 1. Hai cách dùng

### A. Tham số trên phần tử (đơn giản nhất)

```html
<div data-draw="type=line&labels=W1,W2,W3&series=App:120,145,138&series=Web:80,95,110"></div>
```

Khi tải, script quét `[data-draw]` và vẽ từng cái; **phần tử thêm sau cũng được vẽ** (hợp với báo cáo sinh ra lúc chạy).

### B. Tự gọi (khi cần làm gì đó trước lúc vẽ)

```js
import { renderChartTo, autoRender } from '@x-cmd/draw/client';

renderChartTo(document.querySelector('#chart'), 'type=pie&labels=A,B&values=1,2');
autoRender(document);   // scans [data-draw]
```

---

## 2. Tham số **đúng** là những gì `/draw` nhận

Chỗ quan trọng là đây: **URL là dữ liệu**. Thứ trong thanh địa chỉ *chính là* biểu đồ — chép vào báo cáo.

| Tham số | Ví dụ | Ý nghĩa |
|---|---|---|
| `type` | `type=bar` | loại biểu đồ (xem dưới) |
| `labels` / `values` | `labels=Jan,Feb&values=1,2` | dữ liệu cho biểu đồ đơn giản |
| `series` | `series=App:1,2&series=Web:3,4` | nhiều chuỗi (tên đứng sau dấu hai chấm) |
| `title` / `unit` | `title=Monthly` | tiêu đề và đơn vị trên biểu đồ |
| `t` | `t=macaron` | họ kiểu (giống `?t=`) |
| `scheme` | `scheme=light` | sáng/tối (mặc định: theo hệ thống) |
| `w` / `h` | `w=760&h=420` | kích thước canvas (mặc định lấy từ loại) |

⇒ Cùng tham số trên thanh địa chỉ (`/draw?type=bar&…`) và trên phần tử (`data-draw="type=bar&…"`) ra **cùng một biểu đồ**.

Các loại trong v1 (họ biểu đồ):

`pie` `bar` `hbar` `line` `area` `gauge` `scatter` `combo` `sankey` `radar`
`qr` `quadrant` `compass` `butterfly` `calendar` `ladder` `butterfly-ladder`

---

## 3. Tương tác được, không phải một ảnh

- **Rê chuột** hiện giá trị / tên / dòng đó
- **Bấm một mục chú giải** ẩn chuỗi đó
- **Rê vào một mục chú giải** làm sáng cả chuỗi

⇒ biểu đồ trong báo cáo đọc được và tra được, không phải ảnh chụp màn hình.

---

## 4. Không làm bẩn trang

- Biến màu của giao diện nằm trên `svg.chart` — **không** rò ra trang
- Không có huy hiệu "Edit @X-CMD" (cái đó thuộc các trang của chính site)
- Định kiểu tùy ý: khung chứa là của bạn

---

## 5. Tự host (ngoại tuyến / intranet)

```sh
npm pack @x-cmd/draw        # or just copy dist/draw-client.iife.js (255 KB, minified IIFE)
```

```html
<script src="./draw-client.iife.js"></script>
<div data-draw="type=bar&labels=A,B&values=1,2"></div>
```

⇒ Không có internet vẫn vẽ được.

---

## 6. Tự build (khi bạn sửa bộ kết xuất)

```sh
git clone https://github.com/x-cmd/draw
cd draw && npm i && npm run build:client
# ⇒ dist/draw-client.iife.js
```

Bộ kết xuất nằm ở `src/render/` — chúng ghép chuỗi, nên không phụ thuộc môi trường (shim DOM nhỏ trong Worker, DOM thật trong trình duyệt).

---

**Xem thêm**: [tham số](/draw/docs/1-overview/07-params/) · [định dạng dữ liệu](/draw/docs/1-overview/04-data-and-api/)

---

## 7. Tải từ đâu (CDN)

| CDN | URL | Hợp với |
|---|---|---|
| jsDelivr (Fastly) | `https://cdn.jsdelivr.net/npm/@x-cmd/draw@<version>/dist/draw-client.iife.js` | toàn cầu |
| unpkg (Cloudflare) | `https://unpkg.com/@x-cmd/draw@<version>/dist/draw-client.iife.js` | toàn cầu |
| npm registry | `https://registry.npmjs.org/@x-cmd/draw/-/draw-client.iife.js` | dự phòng |
| **JSR** | `npx jsr add @x-cmd/draw` | Deno / Node / bundler (**mã nguồn TS**, không phải gói trình duyệt) |

Trình duyệt cần **IIFE trong tarball npm** (`dist/*.iife.js`); JSR phát mã nguồn TypeScript, cho Deno / Node / bundler.

Kích thước gói: bản đồ nền của quả cầu (GeoJSON, nửa megabyte) và dữ liệu thế giới **không** nằm trong gói chính — hãy tải `@x-cmd/draw/globe` khi vẽ quả cầu (phép chiếu + bản đồ nền), và `@x-cmd/draw/world` khi chỉ cần "nước nào, năm nào, bao nhiêu" (vài KB).
