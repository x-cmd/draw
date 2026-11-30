---
x-title: Sơ đồ luồng dữ liệu — dữ liệu đi đâu
x-desc: 'Sơ đồ luồng dữ liệu của x-cmd/draw (`/draw/dataflow`). Nút là tiến trình, kho, nguồn và lối ra; cạnh mang dữ liệu. Cùng mô hình URL với sơ đồ kiến trúc: `n=` / `e=` / `b=`.'
x-sidebar: luồng dữ liệu
x-keywords: sơ đồ luồng dữ liệu, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'sơ đồ luồng dữ liệu của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 02-dataflow'
---

# Sơ đồ luồng dữ liệu — dữ liệu đi đâu

Bốn loại nút, một kiểu cạnh, và dữ liệu được gọi tên trên cạnh. Cùng mô hình URL với sơ đồ kiến trúc: bố cục nằm trong URL.

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![Luồng dữ liệu](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

Đây là pipeline của chính draw: một URL đi vào, được phân tích, chọn một giao diện, thành SVG — hoặc đi tới kho liên kết ngắn.

## 1. Tham số

| tham số | ý nghĩa | mặc định |
|---|---|---|
| `n=` | một nút: `id;type;label[;sub][;pos]` | — |
| `e=` | một luồng: `from;to[;label]` | — |
| `b=` | một nhóm: `label;id id …` | — |
| `title=` | tiêu đề sơ đồ | — |
| `w=` / `h=` | cỡ khung vẽ | cỡ tự nhiên |

## 2. Từ vựng

| kiểu | là gì | hình |
|---|---|---|
| `process` | thứ biến đổi dữ liệu | hộp |
| `store` | nơi dữ liệu dừng lại | hình trụ |
| `source` | nơi dữ liệu đi vào | hình tròn |
| `sink` | nơi dữ liệu đi ra | hình tròn |

Chú giải ở dưới đếm từng loại, giống sơ đồ kiến trúc.

## 3. Bẫy

- **Kiểu phải là một trong bốn** — thứ khác là một 400 liệt kê chúng.
- **Nút không có vị trí được xếp hộ** — từng hàng, tối đa mười hai cột. Hãy đưa vị trí (`r0c1`) khi muốn một chỗ nhất định.
- **Ghi tên dữ liệu lên cạnh** (`e=parse;store;write parquet`) — nhãn cạnh mới biến nó thành *luồng dữ liệu*, chứ không phải một phụ thuộc thường.
