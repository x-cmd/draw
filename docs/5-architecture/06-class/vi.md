---
x-title: "Sơ đồ lớp — các kiểu và cách chúng gắn với nhau"
x-desc: "Sơ đồ lớp của x-cmd/draw (`/draw/class`). Lớp, giao diện và kiểu liệt kê; thành viên nằm trong nút, mỗi dòng một thành viên. Cùng mô hình URL với sơ đồ kiến trúc."
x-sidebar: "sơ đồ lớp"
x-keywords: "sơ đồ lớp, class diagram, 类图, draw, svg, uml, kiểu"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw sơ đồ lớp"
      inLanguage: "vi"
      about: "x-cmd/draw 06-class"
---

# Sơ đồ lớp — các kiểu và cách chúng gắn với nhau

Các kiểu công khai của một thư viện, vẽ theo cách đặt vào tài liệu thiết
kế: thành viên trong mỗi hộp, quan hệ trên mũi tên.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Sơ đồ lớp](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Đây là lối vào của chính draw: `draw()`, phần vẽ từng sơ đồ, và
`DrawResult` mà tất cả đều trả về.

## 1. Tham số

| tham số | ý nghĩa | mặc định |
|---|---|---|
| `n=` | một lớp: `id;type;label;members;pos` | — |
| `e=` | một quan hệ: `from;to[;label]` | — |
| `b=` | một nhóm: `label;id id …` | — |
| `title=` | tiêu đề sơ đồ | — |
| `w=` / `h=` | kích thước khung vẽ | kích thước tự nhiên |

## 2. Cách viết thành viên

Danh sách thành viên là trường thứ tư của nút, **mỗi dòng một thành viên, ngăn bằng `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Hai dòng: `spec: object` và `returns: DrawResult`. Phương thức đọc như khi
viết trong mã — `greet(): void`.

Mỗi dòng được vẽ thành một **dòng thành viên**: tên bên trái, kiểu bên
phải (độ rộng cố định, để các kiểu thẳng cột). Vết cắt nằm ở dấu hai chấm đầu
tiên *ngoài* ngoặc, nên phương thức giữ tham số:
`charge(amount: Money): Result` là thành viên `charge(amount: Money)` có kiểu
`Result`.

**Mức thấy** — Dòng bắt đầu bằng `+`, `-` hoặc `#` thì draw đặt dấu đó phía trước. Dấu
`+` đúng nghĩa phải viết `%2B` (trong chuỗi truy vấn, `+` trần có nghĩa là
dấu cách).

**Quan hệ** — Nhãn của cạnh quyết định ký hiệu: `extends` vẽ nét liền với tam giác rỗng
(kế thừa), `implements` nét đứt với tam giác rỗng. Nhãn khác là liên kết
thường.

## 3. Từ vựng

| kiểu | là gì |
|---|---|
| `class` | một lớp |
| `iface` | một giao diện |
| `enum` | một kiểu liệt kê |

## 4. Bẫy

- **Danh sách thành viên là trường thứ tư** — `id;type;name;members;pos`.
- **`%0A` là xuống dòng** — một dấu cách thường đặt cả danh sách trên một dòng.
- **Quan hệ là cạnh, nhãn là của bạn** — `e=user;repo;implements`.
  draw không biết từ khóa của ngôn ngữ.
