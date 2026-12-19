---
x-title: 'Phòng thủ nằm ở đâu — dữ liệu, URL và yêu cầu đi ra'
x-desc: 'draw đặt cả biểu đồ vào URL, nên chính URL là nội dung. Vì vậy phòng thủ không phải chuyện "chặn tấn công" chung chung mà nằm ở ba chỗ: nơi chuỗi được dán vào HTML, nơi URL đi vào điều hướng, và nơi chúng ta tải thứ gì đó thay người dùng. Trang này liệt kê những việc đã làm và biến chúng thành một danh sách kiểm tra cho lần thêm lối ra mới.'
x-sidebar: 'Phòng thủ nằm ở đâu'
x-keywords: 'bảo mật, phòng thủ, xss, ssrf, thoát ký tự, mã hóa, csp, referrer, quyền riêng tư, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Phòng thủ nằm ở đâu — dữ liệu, URL và yêu cầu đi ra'
      inLanguage: 'vi'
      about: 'x-cmd/draw dồn công sức bảo mật vào đâu: dán vào HTML, URL đi vào điều hướng, và yêu cầu đi ra thay người dùng'
---

# Phòng thủ nằm ở đâu — dữ liệu, URL và yêu cầu đi ra

---

## 0. Một điều cần nhớ: **URL chính là dữ liệu**

Một liên kết draw mang **cả biểu đồ** (`?d=<toàn bộ JSON của biểu đồ>` / `?tpl=<mẫu>&d=<thay đổi của bạn>`) ⇒ **liên kết là nội dung** ⇒ và điều đó kéo theo hệ quả:

| Hệ quả | Chúng tôi làm gì |
|---|---|
| Gửi liên kết là gửi nội dung | Mọi thứ đi ra đều được **mã hóa phần trăm** (hub#239) — dạng dễ đọc vẫn ở trong trình chỉnh sửa, dành cho con người |
| Script bên thứ ba trên trang đọc được cả biểu đồ | **Không có script bên thứ ba trên trang có URL mang dữ liệu** (quảng cáo cũng tính ⇒ trang chỉnh sửa không có quảng cáo) |
| Liên kết rơi vào nhật ký hay một dòng phân tích là nội dung nằm trong hệ thống của người khác | Telemetry và nhật ký lỗi ghi **đường dẫn và danh mục, không bao giờ ghi query** |

Mọi thứ bên dưới đều xuất phát từ một sự thật này.

## 1. Nơi chuỗi được dán vào HTML

Các trang được ghép bằng cách nối chuỗi (`views/*.html` chứa các ô trống, phía TypeScript điền vào) ⇒ **một ô không được thoát ký tự là một lỗ hổng injection**.

**Quy tắc: mọi thứ người dùng đưa vào đều qua `esc()` trước khi tới HTML.**

- Một hàm thoát ký tự duy nhất an toàn ở cả ngữ cảnh văn bản lẫn thuộc tính: `&` `<` `>` `"` `'`
- Thuộc tính luôn đặt trong dấu nháy kép, nên không thể bị đóng
- "Do người dùng cung cấp" bao gồm: tiêu đề, phụ đề, tên chuỗi dữ liệu, tên danh mục, giá trị, lệnh terminal, văn bản chú thích, tên trong chú giải — **mọi thứ có thể đến từ một URL**

**Những lỗ hổng chúng tôi đã gặp** (đều ghi lại trong [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- Trang terminal dán nguyên query vào `value="…"` ⇒ một dấu `"` đóng thuộc tính và gắn thêm một trình xử lý sự kiện
- Trang annotate dán một khối JSON vào `<div>` ⇒ JSON **không** thoát `<` hay `/` ⇒ `</div><script>` đóng được div
- **Tên chuỗi / tên danh mục / giá trị** của trình chỉnh sửa biểu đồ đi vào `innerHTML` mà không được thoát
- `start` / `end` của thẻ gantt bị sót, trong khi mọi trường khác trong cùng hàm đều đã được thoát

⇒ **Bài học**: khi việc thoát ký tự làm tại nơi gọi, ô tiếp theo sẽ là ô bị quên
⇒ nên **thêm một ô là một lần rà soát bảo mật** (danh sách kiểm tra ở mục 8).

## 2. Nơi URL đi vào điều hướng

Một địa chỉ do người dùng cung cấp cuối cùng nằm trong `href` / `src` / `location` / `window.open`
⇒ **quy tắc: chỉ cho phép `http:` và `https:`.**

- `javascript:` / `data:` / `vbscript:` bị từ chối
  (`new URL('javascript:alert(1)')` *chấp nhận* chúng ⇒ không kiểm tra là không phòng thủ)
- Kiểm tra một lần ở máy chủ, một lần nữa trong trình duyệt trước khi tới `href` ⇒ phòng thủ nhiều lớp

**Và điều sâu hơn**: bất kỳ script bên thứ ba nào trên trang đều đọc được `location.href` — toàn bộ URL
⇒ **không có script bên thứ ba trên trang có URL mang dữ liệu** (mạnh hơn nhiều so với chính sách referrer).

## 3. Nơi chúng tôi tải thay người dùng

Một số endpoint tải tệp giúp người dùng (`?src=<liên kết tới một tệp>`) ⇒ đó là **một yêu cầu do chúng tôi gửi thay họ**
⇒ **quy tắc: danh sách cho phép giao thức + kiểm tra dải địa chỉ + kiểm tra lại ở mỗi chặng + timeout + giới hạn kích thước.**

| Chốt chặn | Cách làm |
|---|---|
| Giao thức | Chỉ `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` không bao giờ tới được bước đó |
| Địa chỉ | Xét **theo dải địa chỉ**, không theo tiền tố chuỗi ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10`, và IPv6 ánh xạ IPv4 |
| Chuyển hướng | **Không tự động đi theo** ⇒ chúng tôi tự đi theo ⇒ **mỗi chặng đều được kiểm tra lại** ⇒ một URL công khai 302 sang `169.254.169.254` vẫn bị từ chối |
| Thời gian | Có timeout ⇒ nguồn chậm không thể làm treo trang |
| Kích thước | Nội dung tải về bị giới hạn ⇒ 1MB |

Phần triển khai đó nằm trong **thư viện**, nên Worker của trang và lớp HTTP của chính thư viện dùng chung **một** bản.

## 4. Chốt chặn về kích thước và hình dạng

Kết xuất là việc tốn kém ⇒ nó có chốt chặn:

| Chốt chặn | Ví dụ |
|---|---|
| Độ dài tham số | `?d=` 16000 ký tự · `?m=` (mermaid) 6000 · QR 1000 · đặc tả tải về 1MB · thân yêu cầu 64KB |
| Kích thước canvas | Bị kẹp trong 200–1600 × 140–1200 ⇒ không thể dùng làm đòn khuếch đại |
| Thời gian | Yêu cầu đi ra có timeout |

## 5. Bộ nhớ đệm

Sai ở bộ nhớ đệm nghĩa là **hiện biểu đồ của người này cho người khác**, nên:

- **Khóa bộ nhớ đệm chứa toàn bộ query** ⇒ hai `?d=` khác nhau không bao giờ lẫn vào nhau
- **Đánh địa chỉ theo nội dung cộng với kiểm tra toàn vẹn** ⇒ một kho lưu trữ bị sửa sẽ không khớp dấu vân tay ⇒ bị từ chối
- **Tắt rõ ràng bộ nhớ đệm phủ định** ⇒ không thể "làm nóng" một hash sai, và một trục trặc giới hạn tần suất không bị đóng băng
- **Phản hồi đã xác thực không bao giờ vào bộ nhớ đệm công khai** ⇒ `no-store` + `Vary: Authorization`

## 6. Xác thực và quyền riêng tư

| | Chúng tôi làm gì |
|---|---|
| Xác thực | **Giao hoàn toàn cho hub** ⇒ không so khớp mật khẩu cục bộ, không có bí mật viết cứng trong mã |
| Cookie | **Không có** ⇒ không có session fixation, không cần token CSRF |
| Telemetry | Chỉ ghi **danh mục** (trang/kết xuất/PNG/loại biểu đồ) và mã trạng thái ⇒ không query, không IP, không user agent, không cookie |
| Nhật ký lỗi | Stack đi vào nhật ký máy chủ; phía máy khách chỉ nhận `internal error (ref <rid>)` ⇒ không stack, không đường dẫn nội bộ ⇒ và **query không được ghi** |
| Bên thứ ba | Không có script bên thứ ba trên trang mang dữ liệu; `Referer` của script quảng cáo là `no-referrer` ⇒ ngay cả đường dẫn cũng không gửi |

## 7. Header phản hồi (thứ CSP cần có trước)

**Hiện trang không có CSP / `nosniff` / `X-Frame-Options`** — không phải vì quên, mà vì CSP **chưa thể áp dụng**:

1. Trình chỉnh sửa biểu đồ có **5 lời gọi `new Function`** (chúng chạy **mã nguồn hàm tĩnh của chính thư viện** do máy chủ gửi xuống — không phải dữ liệu người dùng).
   ⇒ **Ngay khi một tham số URL có thể chạm tới đảo dữ liệu đó, đó là RCE phía máy khách** ⇒ cần import trực tiếp trước.
2. **Hai khối `<script>` nội tuyến** (một IIFE cố định và mã nguồn của một hàm được biên dịch sẵn) ⇒ chuyển sang tệp, hoặc dùng nonce/hash.
3. Script bên thứ ba (Scalar từ CDN, script thống kê) cần **SRI**.

⇒ Tin tốt: **không có trình xử lý sự kiện trong thuộc tính HTML** ở bất kỳ đâu ⇒ `script-src` không cần `unsafe-inline` cho chúng.

⇒ Thứ tự: ① bỏ các lời gọi `new Function` ② tách script nội tuyến ra tệp ③ rồi tới CSP ④ rồi `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Sáu câu hỏi cần đặt ra trước khi thêm một lối ra

Đây là phần của trang được viết ra để dùng.

1. **Giá trị này có do người dùng cung cấp không?** ⇒ đã thoát ký tự trước khi tới HTML chưa? đã kiểm tra scheme trước khi tới `href`/`src` chưa?
2. **URL của trang này có mang dữ liệu không?** ⇒ nếu có, **không script bên thứ ba** (kể cả quảng cáo).
3. **Địa chỉ này có do người dùng cung cấp không?** ⇒ chúng ta có tải nó thay họ không? ⇒ đã kiểm tra giao thức / dải địa chỉ / từng chặng chưa?
4. **Giá trị này có giới hạn không?** ⇒ độ dài, số lượng, độ sâu, timeout.
5. **Phản hồi này có được lưu đệm không?** ⇒ khóa bộ nhớ đệm có mang sự khác biệt không? ⇒ nếu nó mang dữ liệu thì không được vào bộ nhớ đệm công khai.
6. **Nó có rơi vào nhật ký hay phân tích không?** ⇒ nếu mang query thì đó là ghi nội dung của người dùng vào hệ thống của người khác ⇒ đừng làm.

⇒ Khi còn nghi ngờ, hãy mở danh sách kiểm tra trong [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Tìm thấy lỗ hổng? Ghi vào một issue (kèm **cách tái hiện** và **số đo**) ⇒ sửa ở **lớp dùng chung**
(sửa một lần trong thư viện, cả trang lẫn CLI cùng hưởng lợi).

---

Xem thêm: [URL dễ đọc](10-readable-urls/en.md) · [Mẫu biểu đồ và thay thế tham số](09-chart-templates/en.md) · [Tự triển khai](05-self-hosting/en.md)
