---
x-title: Biểu đồ bốn góc — ma trận quyết định 2×2
x-desc: 'Tra cứu nhanh x-cmd/draw `type=quadrant`. Một họ sơ đồ quyết định kinh doanh: ma trận 2×2 (BCG, Eisenhower) và chữ thập hai trục (xếp ưu tiên). Tham số: `quadrants=` bốn tên ô, `quaddescs=` bốn ghi chú, `quadlabels=` nhãn thêm mỗi ô, `frame=box|cross`, `xlabel=`/`ylabel=` tên trục, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` hai đầu trục, `items=` điểm (`name@x,y`, 0..1).'
x-sidebar: biểu đồ bốn góc
x-keywords: biểu đồ bốn góc, draw, svg, ma trận BCG, ma trận Eisenhower, ma trận quyết định, ma trận 2x2, ưu tiên
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'biểu đồ bốn góc của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 01-quadrant'
---

# Biểu đồ bốn góc — ma trận quyết định 2×2

Hai khung, một loại biểu đồ.

**Khung ma trận** (`frame=box`, mặc định khi có ô) — bốn ô có nhãn
trong một tấm bo góc, hai trục có mũi tên. Ma trận tăng trưởng–thị phần BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Ma trận BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Ma trận khẩn–quan trọng của Eisenhower:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Ma trận Eisenhower](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Khung chữ thập** (`frame=cross`) — chỉ hai trục có mũi tên cắt nhau ở
giữa, nhãn ở bốn đầu, điểm đặt theo tọa độ. Dùng khi không có ô, chỉ có trục và mục —
chẳng hạn xếp hạng sáng kiến theo chi phí đối với giá trị chiến lược:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Xếp ưu tiên](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Tham số

| tham số | ý nghĩa | mặc định |
| --- | --- | --- |
| `quadrants=` | bốn tên ô, cách nhau bằng dấu phẩy — **trên trái, trên phải, dưới trái, dưới phải** | — |
| `quaddescs=` | bốn ghi chú của ô, cách nhau bằng **dấu chấm phẩy** (cùng thứ tự) | — |
| `quadlabels=` | nhãn thêm mỗi ô: bốn nhóm cách nhau bằng `;`, nhãn trong nhóm bằng `\|` | — |
| `frame=` | `box` (ma trận) hoặc `cross` (chỉ trục) | `box` khi có ô, nếu không thì `cross` |
| `xlabel=` / `ylabel=` | tên trục, vẽ cạnh đầu dương | — |
| `xlow=` / `xhigh=` | nhãn hai đầu trục ngang | `低` / `高` |
| `ylow=` / `yhigh=` | nhãn hai đầu trục dọc | `低` / `高` |
| `items=` | điểm: `name@x,y`, cách nhau bằng dấu chấm phẩy; `x`/`y` là 0..1 | — |
| `d=` | toàn bộ đặc tả dưới dạng JSON | — |
| `title=` | tiêu đề biểu đồ | — |

Ô là **không bắt buộc**: biểu đồ chỉ có nhãn trục vẽ khung chữ thập,
và biểu đồ chỉ có `items=` vẽ trục cùng các điểm.

## Dạng `d=`

```json
{
  "title": "BCG 增长-份额矩阵",
  "xlabel": "相对市场份额", "ylabel": "市场增长率",
  "xlow": "低", "xhigh": "高", "ylow": "低", "yhigh": "高",
  "groups": [
    { "name": "问题业务", "note": "高增长 · 低份额 —— 要么投钱翻盘,要么及时止损" },
    { "name": "明星业务", "note": "高增长 · 高份额 —— 加投资源守住份额" },
    { "name": "瘦狗业务", "note": "低增长 · 低份额 —— 收缩或剥离,别再投钱" },
    { "name": "现金牛", "note": "低增长 · 高份额 —— 收割现金,反哺主业" }
  ],
  "items": [{ "name": "新业务", "x": 0.82, "y": 0.86 }]
}
```

Một ô có thể mang tên, ghi chú và nhãn bên thêm:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Bẫy

- **Thứ tự ô là cố định**: trên trái, trên phải, dưới trái, dưới phải — thứ tự khi đọc. Sai thứ tự không phải lỗi, chỉ là một biểu đồ khác.
- **Đúng bốn ô khi bạn đưa ô**: ít hơn hoặc nhiều hơn là 400. Không có ô nào thì được khung chữ thập (chỉ trục).
- **`quaddescs=` tách bằng dấu chấm phẩy** — ghi chú thường có dấu phẩy, và dấu phẩy dành cho tên ô.
- **Tọa độ điểm là 0..1** (0 = đầu thấp của trục, 1 = đầu cao); giá trị ngoài khoảng bị kẹp, không bị từ chối.
- **Nhãn đầu trục mặc định là 低/高** — với người đọc không dùng tiếng Trung, hãy đặt `xlow`/`xhigh`/`ylow`/`yhigh`.
