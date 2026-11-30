---
x-title: Sơ đồ tư duy — cây các đường, bốn hình
x-desc: 'Sơ đồ tư duy của x-cmd/draw (`/draw/mindmap`). Cây được viết bằng đường ngăn bởi dấu gạch chéo; cha do máy suy ra. Tham số: `n=` đường (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: sơ đồ tư duy
x-keywords: sơ đồ tư duy, 思维导图, draw, svg, sơ đồ cây, lộ trình, bản đồ tính năng
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'sơ đồ tư duy của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 02-mindmap'
---

# Sơ đồ tư duy — cây các đường, bốn hình

Cây được viết bằng đường ngăn bởi dấu gạch chéo. Máy tính các cha dùng chung và xếp nó — theo một trong bốn hình.

## Ví dụ (cái thấy được là cái URL trả về; bấm để khám phá)

### Bản đồ tính năng

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![bản đồ tính năng của draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Cùng một cây dưới dạng danh sách (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![danh sách phát hành](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Một cảnh quan thành bản đồ xuyên tâm (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![nhà cung cấp và tác tử AI](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Bản đồ với nhiều nhãn ngắn (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![bản đồ sản phẩm](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Tham số

| tham số | ý nghĩa | mặc định |
|---|---|---|
| `n=` | một đường mỗi lá: `root/branch/leaf` — lặp cho từng lá | — |
| `style=` | hình: `organic`, `tree`, `radial` hoặc `bubble` | `organic` |
| `t=` | lớp vỏ (họ màu) | — |
| `title=` | tiêu đề sơ đồ | — |
| `w=` / `h=` | bề rộng / chiều cao tối thiểu | cỡ tự nhiên |
| `v=` | đóng băng câu trả lời ở một phiên bản | mới nhất |

## 2. Cách viết cây

Một `n=` mỗi lá, ngăn bởi dấu gạch chéo:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Các đường chung tiền tố thì chung cha. **Cha không bao giờ được viết** — `Launch` và `Launch/Eng` được suy ra, rồi máy sắp theo số con.

Một lá cũng có thể mang `/` của riêng nó khi nhãn hiện ra phải khác đường — đó là trường hợp duy nhất mà đường không phải là cây.

## 3. Bốn hình

| `style=` | trông ra sao | dùng khi |
|---|---|---|
| `organic` | nhánh toả từ gốc bên trái | bản đồ tính năng, cảnh quan |
| `tree` | cây từ trên xuống, cha ở trên con | danh sách, dàn ý |
| `radial` | gốc ở giữa, nhánh toả tròn | phân loại, sơ đồ tư duy |
| `bubble` | viên nang bo tròn, xếp chặt | nhiều nhãn ngắn |

## 4. Bẫy

- **Gốc cần một nhánh** — một đường không có độ sâu là 400; cây cần ít nhất hai tầng.
- **Đường là toàn bộ đầu vào**: nút không chung tiền tố với đường khác thành gốc thứ hai, và điều đó hiếm khi là ý muốn.
- **`style=` không phải chủ đề** — nó đổi bố cục. Màu lấy từ `t=`.
- **Thứ tự không quan trọng** — máy sắp theo kích thước cây con, không theo thứ tự viết đường.
