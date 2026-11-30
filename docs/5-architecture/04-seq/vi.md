---
x-title: Biểu đồ trình tự — ai nói với ai, và theo thứ tự nào
x-desc: 'Biểu đồ trình tự của x-cmd/draw (`/draw/seq`). Bên tham gia ở trên, một thông điệp mỗi dòng, thời gian chạy xuống — thứ tự tham số `e=` là thứ tự thông điệp. Tham số: `n=` bên tham gia, `e=` thông điệp (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: biểu đồ trình tự
x-keywords: biểu đồ trình tự, draw, svg, uml, tương tác, đường sống
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'biểu đồ trình tự của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 04-seq'
---

# Biểu đồ trình tự — ai nói với ai, và theo thứ tự nào

Một biểu đồ trình tự đúng nghĩa: các bên tham gia ngồi trên cùng, mỗi thông
điệp rơi xuống một dòng, thời gian chạy xuống. **Thứ tự các tham số `e=` trong
URL là thứ tự thông điệp** — hãy viết theo đúng lúc chúng xảy ra.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Một yêu cầu](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Tham số

| tham số | ý nghĩa | mặc định |
|---|---|---|
| `n=` | một bên tham gia: `id;type;label[;sub][;pos]` — mỗi bên một mục | — |
| `e=` | một thông điệp: `from;to[;label][;dash]` — lặp lại theo thứ tự xảy ra | — |
| `f=` | một nhánh: `kind;guard;start;end` — chỉ số thông điệp, gồm cả hai đầu | — |
| `title=` | tiêu đề biểu đồ | — |
| `w=` / `h=` | kích thước khung vẽ | kích thước tự nhiên |
| `v=` | đóng băng phản hồi ở một phiên bản | bản mới nhất |

Kiểu bên tham gia giống mọi nơi khác — `fe` (ứng dụng của bạn), `be` (một
dịch vụ), `db` (một kho), `cloud`, `ext`, `sec`, `bus`, `svc` — và chúng tô
màu hộp đầu.

## 2. Vẽ như thế nào

- **Các bên tham gia** ngồi một hàng; `pos` (`r0c0`, `r0c1`, …) nói đó là cột nào.
- **Đường sống** rủ xuống từ hộp của từng bên.
- **Một thông điệp** là mũi tên từ đường sống này sang đường sống kia, trên dòng riêng.
- **Một trả lời** là cùng mũi tên đó vẽ nét đứt — viết `dash` ở trường cuối: `e=worker;app;200 with metadata;dash`.
- **Thanh kích hoạt** — thanh mảnh trên đường sống — đánh dấu khoảng bên đó bận: từ thông điệp nó nhận đến thông điệp tiếp theo nó gửi.

## 3. Phân đoạn — alt / else / opt / loop

Một nhánh là hộp bao các thông điệp mà nó phủ. `f=kind;guard;start;end` nói
những cái nào: **chỉ số thông điệp là thứ tự các tham số `e=`**, đếm từ không.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** theo sau bởi **`else`** dùng chung một hộp, với vạch đứt giữa hai nhánh — cách UML nói «một trong những việc này xảy ra».
- **`opt`** (tuỳ chọn), **`loop`**, **`par`** và **`break`** là hộp thường.
- Loại nằm ở trường đầu, nên nhãn trên hộp đọc là `alt [ok]`.

## 4. Bẫy

- **Thứ tự URL là thứ tự thời gian.** Bộ máy không sắp xếp; nó vẽ thông điệp 1 ở dòng đầu, thông điệp 2 ở dòng sau.
- **`+` trong nhãn phải được mã hoá** (`%2B`) — trong query, `+` trần nghĩa là dấu cách.
- **Thông điệp tới bên không có là 400**, không phải mũi tên bị bỏ.
- **Một bên cần `pos`** (`r0c0`, `r0c1`, …), không thì đè lên bên khác.
- **Chỉ số của phân đoạn phải tồn tại** — `f=alt;ok;0;9` trên ba thông điệp là 400, không phải hộp bị cắt trong im lặng.
