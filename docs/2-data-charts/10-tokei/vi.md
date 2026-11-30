---
x-title: Thành phần mã — số của tokei thành biểu đồ
x-desc: 'Biểu đồ thành phần mã của x-cmd/draw (`/draw/tokei`). Lấy JSON từ `tokei --output json` và vẽ một cột chồng cho mỗi ngôn ngữ: mã, chú thích, dòng trống. Tham số: `d=` json của tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: thành phần mã
x-keywords: thành phần mã, tokei, draw, svg, thống kê kho, thống kê ngôn ngữ
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'biểu đồ thành phần mã của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 10-tokei'
---

# Thành phần mã — số của tokei thành biểu đồ

`/draw/tokei` lấy JSON mà `tokei --output json` in ra rồi vẽ:
một cột cho mỗi ngôn ngữ, chia thành **mã**, **chú thích** và **dòng trống**.

## Ví dụ (URL cho đúng cái bạn thấy; nhấp để mở trang xem)

### Ngôn ngữ của một kho

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Thành phần mã](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Cùng một hình qua đầu cuối cột thường — `stack=1` và ba chuỗi:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Thành phần mã · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Bốn cách bày

`?layout=` chọn hình dạng. Mặc định là cột chồng; ba cách kia
trải dữ liệu như một [biểu đồ cánh bướm](../11-butterfly/en.md).

| `layout=` | bạn nhận được gì |
|---|---|
| `bar` (mặc định) | một cột chồng cho mỗi ngôn ngữ — mã, chú thích, dòng trống — và khi đầu vào có số tệp, một **đường số tệp trên trục phải riêng** (tệp và dòng không cùng thước đo; một trục sẽ nói dối) |
| `butterfly` | mã bên trái, chú thích + dòng trống bên phải (một thang, để chiều dài so được với nhau), số tệp là một đường phủ lên phía trái |
| `files` | số tệp bên trái, ba số dòng bên phải — hai thang, vì đơn vị khác nhau |
| `tb` | cùng dữ liệu ấy đứng lên: cột mọc lên và xuống thay vì sang trái và phải |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Hai cách đưa số

**Cách ngắn — `langs=`, và đây là cách chúng tôi khuyên:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Mỗi mục là `ngôn ngữ:mã:chú thích:dòng trống[:tệp]`, ngăn bằng dấu phẩy;
ba số cuối có thể bỏ. Nó ngắn hơn dạng JSON khoảng tám lần,
và một người — hoặc một tác nhân — đọc được mà không phải gỡ escape. Số thứ tư, không bắt buộc, là
**số tệp**, thứ mà đường số tệp và bố cục `files` vẽ.

**Cách cho máy — `d=`, JSON mà `tokei --output json` in ra:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Cả hai cho cùng một hình. Dạng JSON nhận đúng đầu ra của tokei,
kể cả chi tiết từng tệp: số mục `reports` chính là số tệp,
nên một lần chạy tokei đủ sẽ có đường số tệp mà không tốn thêm. Dạng thuộc tính là dạng để đặt trong README.

## 3. Tham số

| tham số | nghĩa | mặc định |
|---|---|---|
| `langs=` | dạng ngắn: `Lang:code:comments:blanks[:files]`, ngăn bằng dấu phẩy | — |
| `layout=` | `bar` (mặc định), `butterfly`, `files` hoặc `tb` | `bar` |
| `d=` | dạng JSON (đầu ra của chính tokei, hoặc một tập con đã cắt) | — |
| `title=` | tiêu đề biểu đồ | — |
| `unit=` | đơn vị cạnh các giá trị | — |
| `w=` / `h=` | kích thước khung vẽ | 760 × 440 |
| `t=` | vẻ ngoài (các họ cột) | — |
| `scheme=` | `dark` / `light` | tự động |

## 4. Đầu vào

`tokei --output json` in một đối tượng cho mỗi ngôn ngữ:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Cả đầu ra đều dùng được — `reports` và `children` theo từng tệp được đọc rồi
bỏ; chỉ dùng ba tổng theo ngôn ngữ. Một đối tượng đã cắt, chỉ còn ba số ấy
cho mỗi ngôn ngữ, cũng dùng được, và đó là thứ bạn muốn
khi URL phải giữ cho ngắn.

Đầu cuối làm hai việc giúp bạn:

- hàng `Total` mà tokei thêm vào **không** được vẽ thành cột;
- ngôn ngữ được sắp theo tổng, **lớn nhất trước**.

## 5. POST thẳng từ tokei

Thân của POST là JSON ấy, nên cả việc là một ống:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Chỉ phần PR đã đổi

Với một pull request, hãy chạy tokei trên các tệp mà diff đụng tới:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

rồi gửi kết quả. Biểu đồ lúc đó hiện phần tăng thêm, không phải cả kho —
con số người duyệt thực sự muốn. Cùng mẹo ấy cho một
bản phát hành biểu đồ «đã đổi gì kể từ thẻ trước».

## 7. Bẫy

- **Đầu vào phải đúng hình của tokei** — một đối tượng `ngôn ngữ → {code, comments, blanks}`. Cái khác là 400, và thông báo ghi hình dạng được chờ.
- **Ngôn ngữ trống bị bỏ** — ngôn ngữ có mã bằng không, chú thích bằng không và dòng trống bằng không thì không có cột.
- **Đếm dòng, không đếm byte** — `code` của tokei là số dòng mã; biểu đồ không nói gì về kích thước tệp.
- **`t=` chọn màu, không chọn hình** — biểu đồ luôn là cột chồng; muốn hình khác thì dùng đầu cuối thường `type=bar`.
