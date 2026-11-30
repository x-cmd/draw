---
x-title: 'Sơ đồ kiến trúc — ô do bạn đặt, đường do bộ máy đi'
x-desc: 'Sơ đồ kiến trúc của x-cmd/draw (`/draw/archmap`). Nút đặt trên lưới, cạnh do bộ máy đi, nhóm theo biên. Tham số: `n=` nút (`id;type;label[;sub][;pos]`), `e=` cạnh (`from;to[;label][;variant]`), `b=` biên (`label;id id`), `t=` kiểu (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'sơ đồ kiến trúc'
x-keywords: 'sơ đồ kiến trúc, architecture diagram, draw, svg, tô pô, thiết kế hệ thống, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw sơ đồ kiến trúc'
      inLanguage: 'vi'
      about: 'x-cmd/draw 01-archmap'
---

# Sơ đồ kiến trúc — ô do bạn đặt, đường do bộ máy đi

Hộp được đặt tên và nói rõ hộp nào trỏ tới hộp nào. Bộ máy đo hộp, xếp chúng
lên lưới đã cho, đi đường vòng quanh và vẽ các nhóm biên. Không có gì được đặt
bằng tay.

## Ví dụ (thấy gì là URL đưa nấy; bấm vào để mở trang tương tác)

### Ứng dụng web ba tầng

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

Hộp `Data Layer` là một **biên**: hai nút được nêu trong đó bị đóng khung
chung, nên thấy tầng nào thuộc về ai.

### Cùng sơ đồ ấy ở hai kiểu còn lại

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` bỏ phần tô và chỉ để nét — bản chịu được bản sao. `soft` (bên dưới) là
bản màu nhạt:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Tô pô Kubernetes với một biên không gian tên

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Tham số

| tham số | nghĩa | mặc định |
|---|---|---|
| `n=` | một nút: `id;type;label[;sublabel][;position]` — mỗi nút một lần | — |
| `e=` | một cạnh: `from;to[;label][;variant]` | — |
| `b=` | một biên: `label;id id …` | — |
| `t=` | kiểu: `base`, `mono` (nét) hoặc `soft` (màu nhạt) | `base` |
| `grid=` | ép lưới thành 1–12 cột | tự động |
| `title=` | tiêu đề sơ đồ | — |
| `w=` / `h=` | bề rộng tối thiểu / chiều cao tối thiểu | kích thước tự nhiên |
| `v=` | đóng băng kết quả ở một phiên bản | bản mới nhất |

## 2. Một mặt mới hơn: `/draw/arch2`

Cùng một mô hình URL (`n=` / `e=` / `b=`), mặt khác — kiểu nút được tô màu,
mỗi nút mang một huy hiệu kiểu, và sơ đồ kết bằng chú giải:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` không đổi và vẫn ở chỗ cũ; `/draw/arch2` là mặt để lấy khi sơ
đồ sẽ được đem ra cho người xem. Ở v2 khung biên có màu — màu chọn bằng trường
thứ ba không bắt buộc (`b=AWS Region;cdn lb api;9`), hoặc draw chọn một màu mà
các kiểu nút không dùng. Cạnh phải đi vòng một hộp thì nằm trong khung mà nó
thuộc về.

## 3. Dòng nút

```
n=id;type;label[;sublabel][;position]
```

- **id** — tên dùng trong `e=` và `b=`. Chữ, chữ số, dấu chấm, gạch ngang, gạch dưới; không được bắt đầu bằng chữ số hoặc dấu câu.
- **type** — hộp là gì; điều này quyết định màu và biểu tượng:

| kiểu | là |
|---|---|
| `fe` | giao diện — trình duyệt, ứng dụng, màn hình |
| `be` | máy chủ — dịch vụ, tiến trình, API |
| `db` | cơ sở dữ liệu — Postgres, Redis, một kho |
| `cloud` | đám mây hoặc dịch vụ được quản lý |
| `ext` | hệ thống bên ngoài — bên thứ ba |
| `sec` | bảo mật — xác thực, cổng, WAF |
| `bus` | tuyến — hàng đợi, chủ đề, luồng |
| `svc` | dịch vụ chung |

- **label** — chữ trong hộp.
- **sublabel** — dòng thứ hai, nhỏ hơn, không bắt buộc.
- **position** — hộp đi đâu, không bắt buộc. Một ô `r0c1` (hàng 0, cột 1) hoặc `r0c1w2` để trải hai cột; hoặc điểm ảnh `p40,80` hay `p40,80,120x48` cho một hộp đúng kích thước.

Bỏ vị trí thì bộ máy tự xếp hộp, theo thứ tự đã cho (`/draw/arch2` làm tốt hơn:
xếp đồ thị thành lớp — theo phụ thuộc, ít giao cắt — xem
[URL sơ đồ](../../1-overview/06-diagram-urls/en.md)).

## 4. Dòng cạnh

```
e=from;to[;label][;variant]
```

- **from** / **to** — id của nút. Cả hai phải tồn tại.
- **label** — chữ trên đường.
- **variant** — `main` cho đường của luồng chính, `dash` cho đường phụ.

## 5. Dòng biên

```
b=label;id id …
```

Mọi thứ được nêu sau dấu chấm phẩy bị đóng khung chung dưới tên ấy. Một biên
không có thành viên là 400.

## 6. Bẫy

- **Một cạnh chỉ được trỏ tới nút có thật** — viết sai id là 400, không phải một đường bị bỏ im lặng.
- **Mỗi nút một `n=`.** Id lặp là 400; mỗi hộp cần id của riêng nó.
- **Biên liệt kê thành viên theo id**, cách nhau bằng dấu cách — nó không tạo nút.
- **Vị trí là ô lưới, không phải điểm ảnh**, trừ khi viết dạng `p`. Nút không có vị trí do bộ máy xếp.
- **`grid=` đặt số cột** (1–12) cho các nút được xếp; nút có ô ghi rõ thì giữ chỗ.
