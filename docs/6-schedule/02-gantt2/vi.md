---
x-title: Biểu đồ Gantt v2 — cùng nguồn, khuôn mặt khác
x-desc: 'Biểu đồ Gantt v2 của x-cmd/draw (`/draw/gantt2`). Cùng nguồn Gantt Mermaid với `/draw/gantt`, vẽ theo kiểu sơ đồ kiến trúc: thanh tô theo trạng thái, một huy hiệu mỗi hàng, chú giải ở dưới.'
x-sidebar: biểu đồ Gantt v2
x-keywords: biểu đồ Gantt, 甘特图, draw, svg, kế hoạch dự án, mốc
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'biểu đồ Gantt v2 của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 02-gantt2'
---

# Biểu đồ Gantt v2 — cùng nguồn, khuôn mặt khác

`/draw/gantt2` nhận **đúng đầu vào** của `/draw/gantt` — nguồn Gantt Mermaid trong `m=` — và vẽ theo kiểu sơ đồ kiến trúc: thanh tô theo trạng thái, huy hiệu trên mỗi hàng, chú giải ở dưới.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Tham số

| tham số | ý nghĩa | mặc định |
|---|---|---|
| `m=` | nguồn Gantt | — |
| `scale=` | trục thời gian: `day`, `week` hoặc `month` | tự động |
| `t=` | vẻ ngoài (họ màu) | — |
| `title=` | tiêu đề biểu đồ | — |
| `w=` / `h=` | cỡ khung vẽ | cỡ tự nhiên |

## 2. Khác `/draw/gantt` ở đâu

Cùng nguồn, cùng việc, cùng ngày. Cái đổi là:

- **Thanh được tô theo trạng thái** — done, active, critical — thay cho xám trung tính, để trạng thái kế hoạch đọc được trong một cái nhìn.
- **Mỗi hàng mang một huy hiệu** — `D` `A` `C` `M` — đúng huy hiệu mà sơ đồ kiến trúc gắn lên nút.
- **Chú giải đếm các trạng thái**, như chú giải của sơ đồ kiến trúc đếm loại nút.

`/draw/gantt` cũ không bị đụng tới và giữ nguyên vẻ của nó.

## 3. Bẫy

- **Nguồn giống hệt địa chỉ cũ** — chỗ đó chạy được thì chỗ này cũng chạy.
- **Chỉ đọc ngày `YYYY-MM-DD`** — cùng quy tắc như trước.
- **`+` trong tên việc phải được mã hóa** (`%2B`) — trong truy vấn, `+` trần nghĩa là dấu cách.
