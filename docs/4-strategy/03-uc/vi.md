---
x-title: 'Sơ đồ ca sử dụng — ai dùng, và để làm gì'
x-desc: 'Sơ đồ ca sử dụng của x-cmd/draw (`/draw/uc`). Tác nhân là người que, ca sử dụng là ôvan, một biên hệ thống và các phụ thuộc `<<include>>` / `<<extend>>`. Tham số: `n=` phần tử (`id;actor|label` hoặc `id;uc|label`), `e=` liên kết, `b=` biên, `title=`, `w=/h=`.'
x-sidebar: sơ đồ ca sử dụng
x-keywords: 'sơ đồ ca sử dụng, draw, svg, uml, tác nhân, biên hệ thống'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'sơ đồ ca sử dụng của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 03-uc'
---

# Sơ đồ ca sử dụng — ai dùng, và để làm gì

Tác nhân bên trái là người que, ca sử dụng bên phải là ôvan, còn chính hệ thống được đóng khung quanh chúng.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![draw dùng để làm gì](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Tham số

| tham số | ý nghĩa | mặc định |
| --- | --- | --- |
| `n=` | một phần tử: `id;actor\|label[;sub]` hoặc `id;uc\|label[;sub]` | — |
| `e=` | một liên kết: `from;to[;label]` | — |
| `b=` | biên hệ thống: `label;id id …` | — |
| `actors=` | đặt tác nhân bên phải thay vì bên trái | `left` |
| `title=` | tiêu đề sơ đồ | — |
| `w=` / `h=` | kích thước khung vẽ | kích thước tự nhiên |
| `v=` | đóng băng phản hồi ở một phiên bản | mới nhất |

## 2. Cách vẽ

- **Tác nhân** là người que trong một cột; **ca sử dụng** là ôvan trong một cột riêng. `actors=right` đổi hai bên cho nhau.
- **Liên kết đi vuông góc** — rời tác nhân, chạy xuống khoảng trống giữa hai cột rồi vào ôvan, nên một tác nhân chạm nhiều ca sử dụng không bao giờ vẽ đè lên một ôvan.
- **Một liên kết** là nét liền. Nhãn `<<include>>` hoặc `<<extend>>` biến nó thành phụ thuộc nét đứt — cách UML nói «ca sử dụng này luôn cần ca kia».
- **Biên hệ thống** (`b=`) là hộp nét đứt bao quanh các ca sử dụng.

## 3. Bẫy

- **Loại là `actor` hoặc `uc`** — thứ khác là một 400.
- **Biên chỉ đóng khung ca sử dụng** — bỏ một tác nhân vào trong thì hộp cũng ôm luôn tác nhân.
- **Các ca sử dụng xếp một cột** — thứ tự trong URL là thứ tự từ trên xuống.
- **Dấu `+` trong nhãn phải được mã hóa** (`%2B`), như mọi nơi khác.
