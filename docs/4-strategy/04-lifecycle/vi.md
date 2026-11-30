---
x-title: Sơ đồ vòng đời — các trạng thái và bước chuyển giữa chúng
x-desc: 'Sơ đồ vòng đời của x-cmd/draw (`/draw/lifecycle`). Trạng thái, điểm quyết định và điểm kết; mỗi cạnh nói điều gì kích hoạt bước chuyển. Cùng mô hình URL với sơ đồ kiến trúc.'
x-sidebar: sơ đồ vòng đời
x-keywords: 'sơ đồ vòng đời, máy trạng thái, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'sơ đồ vòng đời của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 04-lifecycle'
---

# Sơ đồ vòng đời — các trạng thái và bước chuyển giữa chúng

Một máy trạng thái vẽ theo cách bạn phác thảo: các trạng thái, điểm quyết định giữa chúng, và điều kích hoạt viết trên mỗi mũi tên.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Vòng đời](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Đây là đời một pull request: mở ra, đang duyệt, CI quyết định.

## 1. Tham số

| tham số | ý nghĩa | mặc định |
| --- | --- | --- |
| `n=` | một nút: `id;type;label[;sub][;pos]` | — |
| `e=` | một chuyển tiếp: `from;to[;trigger]` | — |
| `b=` | một nhóm: `label;id id …` | — |
| `title=` | tiêu đề sơ đồ | — |
| `w=` / `h=` | kích thước khung vẽ | kích thước tự nhiên |

## 2. Từ vựng

| loại | là | hình |
| --- | --- | --- |
| `state` | một trạng thái mà thứ đó có thể ở | hình tròn |
| `decision` | một điểm rẽ nhánh | hình thoi |
| `terminal` | nơi nó bắt đầu hoặc kết thúc | hình tròn |

Nhãn mũi tên là điều kích hoạt — `payment ok`, `fail`, `reopen`. Chính nó biến bức hình thành máy trạng thái chứ không phải lưu đồ.

## 3. Bẫy

- **Loại phải là một trong ba** — `state`, `decision` hoặc `terminal`.
- **Đặt điều kích hoạt lên cạnh** — không có thì người đọc không biết điều gì gây ra bước chuyển.
- **Một vòng lặp vẫn được** — `e=closed;open;reopen` vẽ một nét quay lại, và bộ định tuyến đưa nó vòng qua các hộp.
