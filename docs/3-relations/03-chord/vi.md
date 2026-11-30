---
x-title: Biểu đồ dây cung — một vòng cung và các dải ở giữa
x-desc: 'Biểu đồ dây cung của x-cmd/draw (`/draw/chord`): một `links=from,to,value;…` là đủ — nút mọc từ các liên kết, mỗi nút có một cung (độ dài ∝ tổng dòng), và mỗi liên kết kéo một dải giữa hai cung. Tham số: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: biểu đồ dây cung
x-keywords: biểu đồ dây cung, draw, svg, quan hệ từng cặp, dòng chảy, tỷ lệ
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'biểu đồ dây cung của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 03-chord'
---

# Biểu đồ dây cung — một vòng cung và các dải ở giữa

Biểu đồ dây cung cho thấy **dòng chảy từng cặp bên trong một nhóm thực thể**. Mỗi thực thể
sở hữu một cung của vòng, dài tỷ lệ với tổng dòng của thực thể ấy
(vào + ra); mỗi liên kết cắt một lát từ cung nguồn và một lát từ
cung đích, rồi kéo một dải ở giữa. Dải càng rộng, dòng càng lớn —
ai giao dịch với ai, và bao nhiêu, trong một cái nhìn.

draw tự vẽ cái này: dây cung của ECharts cần một chuỗi riêng (hàm
`renderItem`), và URL chỉ mang được JSON thuần, không mang hàm; cách xếp vòng
của sankey thì SSR bỏ qua. Vì vậy dây cung là một phần thực hiện đứng riêng.

**Trường hợp điển hình**: thể loại nhạc ảnh hưởng lẫn nhau, các đội rà soát
việc của nhau, các mô-đun gọi nhau, dòng hành khách giữa các thành phố — mọi
quan hệ kiểu «ai cũng giao dịch với ai», cặp đối xứng hơn của một
sankey.

## Tham số

| tham số | nghĩa | mặc định |
|---|---|---|
| `links=` | liên kết: `from,to,value;from,to,value;…` (ngăn bằng chấm phẩy, giá trị phải > 0) | — |
| `title=` | tiêu đề (vẽ ở góc trên bên trái) | — |
| `w=` / `h=` | kích thước khung vẽ | 560×460 |

**Không cần danh sách nút**: mọi tên xuất hiện trong `links=` tự thành một nút,
xếp theo tổng dòng và tô màu từ một bảng 8 màu xoay vòng.

## Ví dụ

### Các thể loại nhạc ảnh hưởng lẫn nhau

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Dây cung · thể loại](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Dải Rock → Metal là liên kết đơn rộng nhất (34), và cung Classical cho thấy
ba dải đi vào (Metal 21, Jazz 16, Folk 9) với ít chiều về — ai
ảnh hưởng ai nhìn ở các dải là thấy.

### Có tiêu đề, ở kích thước khác

Cùng dữ liệu ấy, thêm `title=`, trên khung 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Dây cung · thể loại có tiêu đề](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Giới hạn

- **Giá trị phải > 0.** Mục có số không, số âm hoặc không phải số thì bị bỏ qua im lặng — không lỗi, chỉ là không vẽ.
- **Giữ khoảng 20 nút.** Tên được gom từ `links=`; quá 20 thì cung mỏng đi và tên chen chúc. Quan hệ dày hơn nên dùng sankey (`type=sankey`) — cấu trúc trái sang phải chịu quy mô tốt hơn.
- **Hướng yếu hơn sankey.** Dải đọc được hai chiều; với «chuyển từ A sang B», dòng trái sang phải của sankey rõ hơn. Dây cung nói về «giữa A và B».
- **Không dấu phẩy trong tên** — dấu phẩy ngăn các trường; tên có dấu phẩy bị cắt.

## Khác các loại kia ở đâu

- **`type=sankey`**: có hướng, trái sang phải, có các chặng ở giữa — phễu, chuyển đổi, dòng năng lượng, thứ gì có thượng nguồn và hạ nguồn rõ. Dây cung tròn và đối xứng; nó nói bằng quan hệ từng cặp.
- **`type=pie`**: hình tròn nói một tổng thể chia thế nào; dây cung nói các thành viên của một nhóm trao đổi với nhau thế nào.

Thêm trong bộ sưu tập: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
