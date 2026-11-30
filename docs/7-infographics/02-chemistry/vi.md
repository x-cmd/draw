---
x-title: Hóa học — một chuỗi SMILES, một phân tử
x-desc: 'Hóa học của x-cmd/draw (`/draw/chem`): từ SMILES ra công thức cấu tạo, smilesdrawer sắp xếp (đi cùng dịch vụ — không API ngoài). Tham số: `smiles=` (bắt buộc, bí danh `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Thử CCO cho etanol, aspirin và paracetamol.'
x-sidebar: hóa học
x-keywords: cấu trúc hóa học, sơ đồ phân tử, SMILES, hóa học, draw, svg, aspirin, etanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'hóa học của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 02-chemistry'
---

# Hóa học — một chuỗi SMILES, một phân tử

Đưa một chuỗi SMILES, phân tử trở lại: `/draw/chem?smiles=CCO` là etanol. Cách xếp là smilesdrawer (MIT) và hình do dịch vụ vẽ — không API hóa học bên ngoài, thư viện xếp ~200 KB chỉ nạp khi cần: chỉ địa chỉ này trả giá cho nó.

Site mang hai bảng màu: tối (mặc định) lót một thẻ tối, sáng để trang trắng. Nguyên tử mang màu nguyên tố (oxi đỏ, nitơ xanh, lưu huỳnh vàng, …) và ở trang khám phá có thể bấm một nguyên tử để xem tên.

## Tham số

| tham số | ý nghĩa | mặc định |
|---|---|---|
| `smiles=` | chuỗi SMILES (bắt buộc; bí danh `s=`) | — |
| `w=` / `h=` | cỡ khung vẽ (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` tương đương `theme=light`.

## Ví dụ

### Etanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Etanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirin

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirin](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Paracetamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Paracetamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Thêm phân tử (liên kết thư viện)

[Benzen](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Axit axetic](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Cafein](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofen](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nicotin](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamin](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glucozơ](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Saccarozơ](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penicillin](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Cholesterol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Giới hạn

- **SMILES phải phân tích được.** Chuỗi hỏng trả về 400 kèm lỗi của chính smilesdrawer; nhớ mã hóa URL các ký tự như dấu cách, `#` và `%` (`%3DO` là `=O` đã mã hóa).
- **Phân tử lớn bị chật.** Vài chục nguyên tử (cholesterol, ATP) trở nên dày; hãy cho khung lớn hơn mặc định (`w=760&h=560`).
- **`theme` đi theo trang.** Mặc định dark cho README tối; `theme=light` (hoặc `scheme=light`) cho trang tài liệu trắng.

## Khác các loại khác ở chỗ nào

Đây không phải biểu đồ thống kê, mà là **sơ đồ cấu trúc**: dữ liệu không phải giá trị, mà là cách các nguyên tử nối với nhau. Và vì chuỗi SMILES là một dòng chữ, cả hình là một URL — tờ hướng dẫn thuốc, học liệu hóa học, phác thảo phân tử trong README, dán là ra.

Thêm trong thư viện ảnh: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
