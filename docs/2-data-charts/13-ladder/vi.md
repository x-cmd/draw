---
x-title: Thang và thang cánh bướm — hai mẫu mỗi dòng
x-desc: 'Thang (type=ladder) và thang cánh bướm (type=butterfly-ladder) trong x-cmd/draw: hai mẫu mỗi dòng, bậc (S/A/B/C) gom các dòng liền nhau. Dữ liệu có thể nằm trong tệp (src=), nên một nghìn dòng không làm URL phình ra.'
x-sidebar: Thang
x-keywords: thang, thang cánh bướm, bậc, xếp hạng phần cứng, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Thang và thang cánh bướm — hai mẫu mỗi dòng'
      inLanguage: 'vi'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Thang và thang cánh bướm — hai mẫu mỗi dòng

## Hai biểu đồ

| biểu đồ | hình | khi nào |
|---|---|---|
| **Thang** `type=ladder` | một bên, xếp theo sức | bảng xếp hạng của một hãng (GPU, CPU) |
| **Thang cánh bướm** `type=butterfly-ladder` | hai cánh hợp thành một thang | hai hãng đối đầu (NVIDIA với AMD/Intel) |

Khác với `type=butterfly`: butterfly là biểu đồ hai chuỗi **chung** (tháp dân số, «bật với tắt» theo tuổi) và hai bên **dùng chung một bộ nhãn dòng**. Thang cần **hai mẫu mỗi dòng** và có thể **chia bậc** — một nghĩa khác, một cách đọc khác.

## Mô hình dữ liệu: mỗi bên là danh sách tên và giá trị

Tên và giá trị không còn sống riêng (`labels=` cũ là mảng song song, nên một dòng chỉ hiện một tên):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` bắt buộc trên mỗi mục, `tier` thì tùy
- Cũng có dạng ngắn (tên và giá trị cách nhau bằng dấu phẩy; tránh dấu phẩy trong tên):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Bậc: một tính chất của dòng

`tier` không thuộc về tên — các dòng cùng bậc **ngồi cạnh nhau**, giữa các bậc có một vạch ngăn, và tên bậc (S / A / B / C) in ở cột bên trái.

Cách đọc là «bậc trước, rồi ai mạnh hơn trong bậc đó».

## Thứ tự là toàn cục, nhưng tách thành hai nhóm

Các thẻ của hai cánh hợp thành **một thang** — sắp **cả khối** theo sức mạnh, không phải hai bảng xếp hạng riêng:

| `match=` | sắp thế nào | đọc ra gì |
|---|---|---|
| `rank` (mặc định) | **lệch hẳn**: một thang, mạnh nhất đứng trước; **mỗi dòng chỉ giữ một thẻ**, ở phía của nó, phía kia trống | một thang đọc từ trên xuống |
| `value` | **ghép cặp**: mỗi thẻ bên phải được **nâng** lên dòng có thẻ trái vừa mạnh hơn (`left[n] >= right > left[n+1]`); bên phải giữ nguyên thứ tự | «hai thẻ này xấp xỉ nhau — thẻ nào nhanh hơn?» |
| `tier` | **theo bậc**: sắp cả khối trước, rồi nâng cánh phải **từng khối**, để thẻ cùng bậc chung một dòng; một khối lấy số dòng bằng phía dài hơn, nên **cánh nào cũng có thể để trống** | «cùng bậc thì đặt cạnh nhau — chỗ cánh nào không có gì, dòng đó để trống» |

| `ticks=` | vẽ những vạch thước nào (`1000,2000,3000`); không đưa thì được chọn hộ | số đứng ở đâu |
| `stripbrand=1` | bỏ thương hiệu khỏi tên (`GeForce RTX 5090` → `RTX 5090`) — màu đã nói NVIDIA | tên ngắn hơn |
| `color=` | màu của một phía (hoặc một thẻ); mặc định tên quyết định: **NVIDIA xanh lục, AMD đỏ, Intel xanh lam** | màu thương hiệu |

Ở chế độ `rank` hai cánh **dùng chung một thước**, nên độ dài so được từ cánh này sang cánh kia.

## Dữ liệu trong tệp: `src=`

Một thang có thể có một nghìn dòng — quá nhiều với URL (trình duyệt cắt ở vài nghìn ký tự, proxy ở vài KB). Nên đặc tả có thể nằm trong tệp JSON và URL chỉ mang liên kết:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Cùng quy tắc với `?src=` của onepage: liên kết blob trên github tự thành raw; địa chỉ loopback và địa chỉ riêng bị từ chối; tối đa 1MB.

## Liên quan

- [biểu đồ cánh bướm](../11-butterfly/en.md) — biểu đồ hai chuỗi chung
- [cột ngang](../03-hbar/en.md) — bảng xếp hạng một phía
