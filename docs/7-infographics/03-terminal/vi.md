---
x-title: Thiết bị đầu cuối — một phiên dòng lệnh, vẽ thành cửa sổ macOS
x-desc: 'Thiết bị đầu cuối của x-cmd/draw (`/draw/tty`): một dòng lệnh và đầu ra của nó, vẽ thành cửa sổ kiểu Apple (đèn tín hiệu và thanh tiêu đề), chuỗi ANSI được trả về màu. Tham số: `cmd=` (mini shell gắn sẵn thực sự chạy nó), `out=` (đầu ra ANSI thô), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: thiết bị đầu cuối
x-keywords: ảnh thiết bị đầu cuối, tty, ANSI, draw, svg, ảnh cho README, dòng lệnh, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'thiết bị đầu cuối của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 03-terminal'
---

# Thiết bị đầu cuối — một phiên dòng lệnh, vẽ thành cửa sổ macOS

Nỗi cũ khi dán «ảnh thiết bị đầu cuối» vào README: bitmap chóng cũ, mỗi lần
đổi giao diện phải chụp lại, và không sửa được gì.
`/draw/tty` **vẽ một phiên dòng lệnh thành SVG**: cửa sổ bo góc với đèn đỏ,
vàng, xanh và một thanh tiêu đề, bên dưới một dòng lệnh (với dấu nhắc `$` và
con trỏ), rồi đến đầu ra — và **chuỗi ANSI trong đầu ra được trả về màu**
(đậm, mờ, 256 màu và màu thật đều được nhận ra).

Đưa `out=` thì đầu ra của bạn được dùng đúng từng chữ; bỏ nó đi thì một **mini
shell gắn sẵn thực sự chạy lệnh**: `help` cho cách dùng, `echo` cho tiếng vọng,
`clear` để xóa (trên hình tĩnh đó là một dòng chú thích) và
`draw <kind> --labels A,B --values 1,2` để vẽ dữ liệu thành tranh ký tự Unicode.
Lệnh không biết nhận quy tắc cũ: `command not found: xxx` — và đó cũng là một
hình hoàn toàn dùng được.

## Tham số

| tham số | nghĩa | mặc định |
|---|---|---|
| `cmd=` | dòng lệnh (dòng trong cửa sổ) | — |
| `out=` | đầu ra (có thể mang chuỗi ANSI); nếu có, mini shell bị bỏ qua | mini shell chạy `cmd=` |
| `cols=` | bề rộng cửa sổ theo cột ký tự (20–200) | 72 |
| `rows=` | chiều cao cửa sổ theo dòng (1–200; phần dư bị cắt) | 24 |
| `title=` | chữ trên thanh tiêu đề | chính lệnh đó |
| `theme=` | `dark` / `light` | dark |

## Ví dụ

### Một biểu đồ bên trong shell

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Thiết bị đầu cuối · biểu đồ trong shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Mini shell biết sáu kiểu biểu đồ — `bar hbar pie line area gauge` — nên cùng
một hình đổi khi `--labels`/`--values` đổi.

### Mini shell tự mô tả

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Thiết bị đầu cuối · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Đầu ra của bạn, ANSI và thanh tiêu đề

Với `out=` bạn đưa đầu ra thô (mã hóa trong URL: xuống dòng `%0A`, ESC `%1B`)
và chuỗi ANSI trở lại thành màu — cách đúng để dán nhật ký CI và các lần chạy
kiểm thử:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Thiết bị đầu cuối · đầu ra CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` đổi thanh tiêu đề (nếu vắng, dùng lệnh); `rows=12` thu cửa sổ còn
mười hai dòng.

## Giới hạn

- **Mini shell chỉ làm vài việc**: `help` / `echo` / `clear` / `draw …`.
  Muốn đầu ra thật, hãy đưa bản in thực của lệnh qua `out=`.
- **`rows=` cắt bớt.** Phần dư bị cắt từ dưới — muốn ảnh đầy đủ thì tăng
  `rows=` hoặc xén đầu ra.
- **Ký tự rộng Đông Á tính là hai cột**, và dòng ngắt ở dấu cách khi có thể
  (không được thì ngắt cứng) — đầu ra CJK vẫn thẳng hàng.
- **`out=` phải được mã hóa.** Chính `%` là `%25`, xuống dòng `%0A`, ESC
  `%1B`; ký tự điều khiển thô không sống sót trong một URL.

## Khác các loại khác ở đâu

Mọi loại khác vẽ **dữ liệu**; thiết bị đầu cuối vẽ một **phiên** — không phải
biểu đồ thống kê, mà là bằng chứng của một lệnh. Bạn đồng hành là trang tương
tác [/draw/explore/tty](https://x-cmd.com/draw/explore/tty): cửa sổ bên trái,
lệnh và đầu ra sửa được bên phải, rồi sao chép URL của ảnh khi hình đã đúng.

Thêm trong thư viện: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
