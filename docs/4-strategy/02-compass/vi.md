---
x-title: La bàn bốn mũi tên — nhãn tỏa ra từ tâm
x-desc: 'Tra cứu nhanh x-cmd/draw `type=compass`. Một điểm ở giữa và bốn mũi tên có nhãn (lên / phải / xuống / trái) — biểu đồ kinh doanh còn lại trong họ tứ phân, cạnh ma trận 2×2. Tham số: `up=`, `right=`, `down=`, `left=` (mỗi cái là `label` hoặc `label:note`), `center=`, `title=`.'
x-sidebar: biểu đồ la bàn
x-keywords: 'biểu đồ la bàn, bốn mũi tên, draw, svg, quyết định kinh doanh, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'biểu đồ la bàn của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw biểu đồ la bàn'
---

# La bàn bốn mũi tên — nhãn tỏa ra từ tâm

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Biểu đồ la bàn](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Một điểm ở giữa, bốn mũi tên hướng ra (lên / phải / xuống / trái), mỗi mũi một nhãn. Biểu đồ tứ phân cắt mặt phẳng thành bốn vùng; biểu đồ này bắn bốn mũi tên từ chính giữa — cùng một họ, khác hình.

Cách dùng trong kinh doanh: bốn lựa chọn cho một đơn vị kinh doanh (đầu tư, giữ, thu hẹp, rút), còn chính đơn vị nằm ở giữa.

---

## Tham số

| tham số | ý nghĩa | mặc định |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | nhãn của hướng đó; `label:note` cho dòng thứ hai | — |
| `center=` | chữ ở giữa | — |
| `title=` | tiêu đề biểu đồ | — |
| `d=` | toàn bộ đặc tả dưới dạng JSON | — |

Hướng không có nội dung thì không được vẽ.

## Dạng `d=`

```json
{
  "title": "业务单元的四个选项",
  "center": "核心业务",
  "up": { "label": "加大投入", "note": "抢份额" },
  "right": { "label": "维持现状", "note": "守现金流" },
  "down": { "label": "收缩规模", "note": "降成本" },
  "left": { "label": "退出市场", "note": "腾资源" }
}
```

---

## Bẫy

- **Ít nhất một hướng** — la bàn rỗng là một 400.
- **`up=Self:from within`** — dấu hai chấm tách nhãn khỏi ghi chú; nhãn không thể chứa dấu hai chấm.
- **Không phải biểu đồ tứ phân**: tứ phân cắt một mặt phẳng thành bốn vùng dọc hai trục, la bàn bắn bốn mũi tên từ một tâm.
