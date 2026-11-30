---
x-title: Tham số — một bộ, ba lối vào (URL / CLI / npm)
x-desc: 'Tham chiếu tham số x-cmd/draw: cùng một biểu đồ theo ba dạng, quy tắc mã hóa URL và mỗi loại dùng điểm cuối nào.'
x-sidebar: tham số
x-keywords: tham số, URL, CLI, npm, mã hóa, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'tham số draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 07-params'
---

# Tham số — một bộ, ba lối vào (URL / CLI / npm)

**Cùng một bộ tham số, ba cách viết.** Ngữ nghĩa và kết quả giống hệt — đổi lối vào
không phải nghĩ thêm.

## Ba lối vào

| lối vào | cách gọi | hợp với |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | dán vào README, issue hoặc PR; `format=png` để lưu ảnh |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | kết xuất tại máy; hậu tố `.png` sẽ raster giúp bạn |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | vẽ trong chương trình của bạn; không cần mạng |

## Cùng một biểu đồ, ba cách

| tham số | URL | CLI | npm |
|---|---|---|---|
| loại biểu đồ | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| hạng mục | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| giá trị | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| tiêu đề | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| đơn vị | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| kiểu | `t=evil` | `--theme evil` (hoặc `--t evil`) | `{ t: 'evil' }` |
| sáng/tối | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| kích thước | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| nhãn giá trị | `num=all` | `--num all` | `{ num: 'all' }` |
| tham số lặp | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Cờ dài của CLI chính là tên tham số truy vấn (`--theme` = `t=`, `--width` = `w=`),
> cờ không nhận ra được truyền thẳng thành tham số truy vấn; cờ lặp là tham số lặp.
> CLI cũng nhận chuỗi truy vấn trần:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Quy tắc mã hóa URL

| ký tự | viết thành | vì sao |
|---|---|---|
| dấu cách | `%20` | không phải `+` — `+` trong chuỗi truy vấn được đọc là dấu cách |
| `+` (dấu cộng thật) | `%2B` | khi tên bắt đầu bằng dấu cộng (`C++`) |
| `&` | `%26` | nó tách tham số |
| `=` | `%3D` | nó tách khóa và giá trị |
| `;` | `%3B` | cú pháp nút kiến trúc dùng dấu chấm phẩy; phải thoát chúng trong tên |
| `#` | `%23` | nó mở fragment |
| `<` `>` | `%3C` `%3E` | cho ký hiệu UML như `<<include>>` |
| tiếng Trung | mã hóa phần trăm | trình duyệt làm hộ; URL viết tay cần UTF-8 |

`;` `=` `,` `:` `/` `@` không cần thoát — cú pháp kiến trúc `n=` `e=` `b=` dựa vào
chúng để tách trường.

## Mỗi loại biểu đồ dùng điểm cuối nào

| lối vào | điểm cuối | loại |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | lớp phủ ECharts: đồ thị lực, quan hệ vòng, sunburst, treemap, phễu, theme river, bản đồ… |
| **arch2** | `/draw/arch2?n=…&e=…` | kiến trúc v2 (tô màu theo kiểu, có chú giải) |
| **archmap** | `/draw/archmap?n=…&e=…` | kiến trúc (khung trơn) |
| **mermaid** | `/draw/mermaid?m=…` | lưu đồ Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | tuần tự, ca sử dụng, ERD, lớp, luồng dữ liệu, vòng đời |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | sơ đồ tư duy |
| **tokei** | `/draw/tokei?langs=…` | thành phần mã |

## Hai liên kết, hai việc

| liên kết | là gì |
|---|---|
| `https://x-cmd.com/draw?type=…` | **ảnh** — SVG/PNG, nhúng được ngay |
| `https://x-cmd.com/draw/explore?type=…` | **trình sửa** — biểu đồ cạnh bảng; sửa một ô là vẽ lại, rồi chép URL ảnh |

Mỗi thẻ trên trang demo (`/draw/demo`) có nút "Chép URL ảnh", và nút đó chép liên kết
thứ nhất.
