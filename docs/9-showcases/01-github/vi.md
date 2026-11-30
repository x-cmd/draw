---
x-title: 'GitHub — issue, pull request và release'
x-desc: 'Tủ trưng bày của x-cmd/draw: issue, pull request và release trên GitHub. Những hình đáng đính kèm: sơ đồ ca sử dụng, sơ đồ trình tự, thành phần mã của một diff, các tệp mà một PR chạm tới, kiến trúc của nền mã và các thư mục quan trọng.'
x-sidebar: GitHub
x-keywords: 'issue GitHub, pull request, ghi chú release, tủ trưng bày draw, kiến trúc từ mã'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'tủ trưng bày draw trên GitHub'
      inLanguage: 'vi'
      about: 'x-cmd/draw 01-github'
---

# GitHub — issue, pull request và release

Không ai đọc biểu đồ số sao. Điều người đọc muốn trên một issue, một pull request hay một release là hình của chính sự việc: nó làm gì, cái gì đã đổi, mã bây giờ trông thế nào.

## Vì sao là một liên kết chứ không phải ảnh chụp màn hình

GitHub là chỗ đầu tiên một liên kết biểu đồ thuộc về — và lý do không phải vì nó đẹp ở đó. Trên GitHub mọi thứ đã là văn bản: một diff, một bình luận, một ghi chú release. Một URL rơi vào thế giới đó mà không đòi ai đổi thói quen, và nó mua được ba thứ ảnh chụp màn hình không thể có.

- **Xem lại được.** Bạn sửa một tham số trong pull request thì hình đổi theo. Ảnh chụp màn hình chỉ có thể bị thay.
- **So được khác biệt.** Hai liên kết khác nhau một tham số thì khác nhau một ký tự, nên một biểu đồ trong pull request là một thay đổi mà ai đó đọc được.
- **Bot đọc được.** Tác tử đang đọc issue có thể lấy liên kết và rút số ra, thay vì đọc số trên điểm ảnh — SVG nhúng dữ liệu dùng để vẽ nó, nên liên kết phân tích ngược thành đặc tả mà nó xuất phát.

Vì thế một liên kết thắng ảnh chụp màn hình ở mọi nơi máy có thể đọc cùng trang với người. Ý tưởng chung có tên và một bản thảo đặc tả: [datalink.ac](https://datalink.ac) — *dữ liệu nằm trong liên kết*.

## Một issue — nó phải làm gì?

### Sơ đồ ca sử dụng

Tác nhân ở bên trái, ca sử dụng ở trong hệ thống, một đường biên quanh chính hệ thống:

```text
https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3
```

[![Sơ đồ ca sử dụng](https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)](https://x-cmd.com/draw/explore/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)

### Sơ đồ trình tự

Thời gian chạy từ trái sang phải: đối tượng là các hộp, thông điệp là các mũi tên.

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560
```

[![Sơ đồ trình tự](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)

## Một PR — cái gì đã đổi?

### Thành phần mã

`tokei` trên các tệp mà diff chạm tới, thẳng vào biểu đồ:

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Thành phần mã](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Thanh chia thành `code`, `comments` và `blanks` — phần tăng mà người duyệt thực sự muốn, không phải cả kho.

### Các tệp nó đã chạm

```text
https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560
```

[![Tệp đã đổi](https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)

## Một release — nền mã bây giờ trông thế nào?

### Kiến trúc

Hãy đọc mã, rồi đặt các hộp lên lưới và đặt tên cho các cạnh:

```text
https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles
```

[![Sơ đồ kiến trúc](https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)](https://x-cmd.com/draw/explore/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)

### Các thư mục quan trọng

```text
https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560
```

[![Bố cục kho](https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)

## Biểu đồ nào cho câu hỏi nào

| câu hỏi | biểu đồ | tham chiếu |
| --- | --- | --- |
| Thứ này làm gì, và cho ai? | sơ đồ kiến trúc | [archmap](../../5-architecture/01-archmap/en.md) |
| Ai làm gì? | sơ đồ ca sử dụng | [archmap](../../5-architecture/01-archmap/en.md) |
| Chuyện gì xảy ra, theo thứ tự nào? | lưu đồ | [mermaid](../../5-architecture/03-mermaid/en.md) |
| PR này đã thêm gì? | thành phần mã | [tokei](../../2-data-charts/10-tokei/en.md) |
| Nó chạm những tệp nào? | sơ đồ tư duy | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Dự án trông thế nào? | sơ đồ kiến trúc | [archmap](../../5-architecture/01-archmap/en.md) |
| Dự án được bố trí ra sao? | sơ đồ tư duy | [mindmap](../../5-architecture/02-mindmap/en.md) |
