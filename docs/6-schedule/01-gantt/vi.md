---
x-title: Biểu đồ Gantt — lịch trong vài dòng
x-desc: 'Biểu đồ Gantt của x-cmd/draw (`/draw/gantt`). Lịch được viết bằng văn bản: mục, việc, thời lượng, phụ thuộc. Tham số: nguồn `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: biểu đồ Gantt
x-keywords: 'biểu đồ Gantt, lịch dự án, draw, svg, kế hoạch sprint, mốc'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'biểu đồ Gantt của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 01-gantt'
---

# Biểu đồ Gantt — lịch trong vài dòng

Lịch được viết bằng văn bản: mục, việc, thời lượng và phụ thuộc. Bộ máy biến nó thành biểu đồ.

## Ví dụ (thứ bạn thấy là thứ URL trả về; bấm để mở explore)

### Một kế hoạch sprint

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Kế hoạch sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` đã xong, `Build` đang chạy và bắt đầu đúng lúc `a1` kết thúc, `Ship` là một mốc, còn `Regression` là đường găng.

### Một kế hoạch ra mắt trải hai mục

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Kế hoạch ra mắt](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Tham số

| tham số | ý nghĩa | mặc định |
| --- | --- | --- |
| `m=` | nguồn Gantt | — |
| `scale=` | trục thời gian: `day`, `week` hoặc `month` | tự động |
| `t=` | giao diện (họ màu) | — |
| `title=` | tiêu đề biểu đồ | — |
| `w=` / `h=` | bề rộng / chiều cao tối thiểu | kích thước tự nhiên |
| `v=` | đóng băng phản hồi ở một phiên bản | mới nhất |

## 2. Định dạng nguồn

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — chỉ hiểu `YYYY-MM-DD`. Khai một định dạng khác thì bị bỏ qua; bản thân ngày vẫn phải là `YYYY-MM-DD`.
- **`section <name>`** — một dải việc trong biểu đồ.
- **Một dòng việc** — `Name :status, id, start, duration`. Mọi phần sau dấu hai chấm đều không bắt buộc, trừ chính việc đó.

| phần | ý nghĩa |
| --- | --- |
| trạng thái | `done`, `active`, `crit` (hoặc `critical`), `milestone` |
| định danh | tên mà việc khác dùng để phụ thuộc vào nó |
| bắt đầu | một ngày (`2026-11-01`), hoặc `after <id>` để bắt đầu khi việc đó kết thúc |
| thời lượng | `3d`, `2w`, `8h` — hoặc một ngày kết thúc |

Thứ tự cờ và định danh là tự do, và bạn cũng có thể thêm phần trăm hoàn thành ở bất kỳ đâu sau dấu hai chấm:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Bẫy

- **Nguồn vào `m=` đã mã hóa URL** — xuống dòng thành `%0A` và dấu cách thành `%20`; `&` hoặc `,` thô trong tên việc làm hỏng phân tích.
- **Định danh việc phải duy nhất** — `after <id>` trỏ tới một việc được khai trước đó.
- **`milestone` có độ dài bằng không** — hãy viết `0d`.
- **Chỉ ngày `YYYY-MM-DD` được đọc** — thứ khác là 400, không phải một phỏng đoán.
- **Không phụ thuộc được vào việc không có định danh** — nó vẫn được vẽ, chỉ là không có tên để trỏ.

## 4. Liên quan

Cùng bộ máy vẽ một nguồn Mermaid `gantt` được đưa tới [điểm cuối sơ đồ luồng](../../5-architecture/03-mermaid).
