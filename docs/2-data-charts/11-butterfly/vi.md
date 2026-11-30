---
x-title: 'Biểu đồ cánh bướm — hai chuỗi, lưng đối lưng'
x-desc: 'Biểu đồ cánh bướm của x-cmd/draw (`/draw?type=butterfly`). Hai chuỗi cột phản chiếu quanh một trục giữa dùng chung; mỗi bên có thể xếp chồng, và một bên có thể mang một đường trên thang đo riêng. Tham số: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'biểu đồ cánh bướm'
x-keywords: 'biểu đồ cánh bướm, butterfly chart, biểu đồ lốc xoáy, tháp dân số, cột phân kỳ, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw biểu đồ cánh bướm'
      inLanguage: 'vi'
      about: 'x-cmd/draw 11-butterfly'
---

# Biểu đồ cánh bướm — hai chuỗi, lưng đối lưng

Biểu đồ cột ngang chỉ trả lời «cái nào dài hơn». So hai thứ đặt cạnh nhau là phải
vẽ hai biểu đồ. **Biểu đồ cánh bướm** đặt hai chuỗi lưng đối lưng quanh một trục
giữa: độ dài so được ngay, và chỉ chiếm một nửa chỗ.

Cùng một hình ấy còn tên khác: **biểu đồ lốc xoáy** khi các hạng được xếp theo độ lớn,
**tháp dân số** cho tuổi × giới, và nói rộng hơn là **biểu đồ cột phân kỳ** cho
mọi thứ quanh một đường không. draw gọi nó là biểu đồ cánh bướm.

## Ví dụ (thấy gì là URL đưa nấy; bấm vào để mở trang tương tác)

### Mở so với đóng, theo tuổi

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Hai động cơ: bộ nhớ đỉnh so với dữ liệu trên đĩa

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Dân số theo tuổi — cùng biểu đồ ấy đứng lên

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Cột đối đường — đơn vị khác, thang đo khác

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Cùng một biểu đồ, bốn dáng — sạch / rãnh / vạch / cả hai

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Tên riêng từng bên (cho một bảng xếp hạng)

Mặc định hai bên dùng chung một bộ tên hàng. Bảng xếp hạng có cánh trái là card
NVIDIA và cánh phải là card AMD cần **hai tên mẫu khác nhau trên mỗi hàng**. Hãy
cho mỗi bên tên của chính nó:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Hễ một bên có tên riêng, cột nhãn dùng chung bị bỏ — mỗi bên được ghi nhãn ở mép
ngoài của nó. Trong dạng JSON đó là `left.labels` / `right.labels`.

## 1. Tham số

| tham số | nghĩa | mặc định |
|---|---|---|
| `labels=` | các hạng — hàng khi `lr`, cột khi `tb` | — |
| `llabels=` | tên hàng riêng của bên **trái** (bảng xếp hạng mà một hàng là một card NVIDIA và một card AMD) | `labels` dùng chung |
| `rlabels=` | tên hàng riêng của bên **phải** | `labels` dùng chung |
| `left=` | chuỗi thứ nhất: `Name:v,v,v`, hoặc `name:v,v;name:v,v` để xếp chồng | — |
| `right=` | chuỗi thứ hai, cùng dạng | — |
| `line=` | một đường trên thang đo riêng: `Name:v,v,v` | — |
| `lineside=` | đường nằm ở nửa nào: `left` / `right` | `right` |
| `dir=` | `lr` (cột sang trái và phải) hoặc `tb` (cột lên và xuống) | `lr` |
| `title=` | tiêu đề biểu đồ | — |
| `unit=` | đơn vị, hiện trong chú giải | — |
| `w=` / `h=` | kích thước khung vẽ | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | họ kiểu: `base` (mặc định — sạch: không rãnh, không vạch), `track` (một rãnh mờ sau mỗi cột), `grid` (các vạch dọc), `scale` (cả hai) | `base` |
| `d=` | dạng JSON (bên dưới) | — |

**Dạng JSON** — cho những gì dạng ngắn không nói được:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Một bên có nhiều đoạn dùng `"segments": [{"name": "code", "values": [...]}, …]`
— chúng xếp chồng từ giữa ra ngoài.

## 2. Bốn biến thể

Một dạng dữ liệu phủ cả bốn:

| biến thể | cách yêu cầu |
|---|---|
| **trơn** — hai chuỗi, lưng đối lưng | `left=` + `right=` |
| **xếp chồng** — mỗi bên là một chồng đoạn | `left=code:1,2;comments:3,4` (dấu chấm phẩy giữa các đoạn) |
| **đứng lên** — các hạng thành cột | `dir=tb` |
| **cột đối đường** — một bên là đường | `line=Name:v,v,v&lineside=right` (và đừng đưa cột của bên ấy) |
| **một đường phủ lên cột** — đường có thang đo riêng | `line=…` cùng với `left=`/`right=` |

Hai bên dùng chung **một thang đo** cho cột — đó chính là ý của biểu đồ, độ dài
so được. Đường luôn có **thang đo riêng**, vì đơn vị của nó thường khác.

## 3. Bốn dáng (`t=`)

Rãnh và một bộ vạch đều là «thứ rỗng»: phần rãnh mà cột không chạm tới thì xám,
còn vạch không mang số. Người đọc tưởng màu xám là một phần dữ liệu và các đường
là khung thừa. Vì vậy **mặc định là sạch** — cột, giá trị ở đầu mỗi cột, và chú
giải:

| `t=` | dáng | khi nào |
|---|---|---|
| `base` (mặc định) | không rãnh, không vạch | trường hợp thường |
| `track` | thêm một rãnh mờ sau mỗi cột | để thấy bên này có thể vươn tới đâu |
| `grid` | thêm vạch dọc hai bên | để thấy các khoảng của thang đo |
| `scale` | rãnh + vạch | dáng đầy đủ «đây là thước» |

Giá trị vốn đã nằm ở đầu mỗi cột, nên bỏ rãnh và vạch **không mất thông tin** —
chỉ còn cột vẫn đọc được.

## 4. Trong trang explore

`/draw/explore?type=butterfly&…` hiện biểu đồ và các tham số của nó thành bảng
sửa được: một hàng mỗi hạng, một cột mỗi đoạn. Đổi một giá trị thì biểu đồ vẽ
lại; URL đi theo.

## 5. Bẫy

- **Đơn vị thuộc về chú giải, đừng để lên trục.** Viết `left=peak memory (GB):…`, đừng viết `unit=GB`: ai thấy «1k» dưới một trục thì không có cách nào biết đó là megabyte. Chú giải là chỗ duy nhất họ nhìn.
- **Hai bên dùng chung thang đo của cột.** Một bên tính bằng GB, bên kia bằng byte thì hình nói dối. Đổi đơn vị trước, hoặc đưa số thứ hai lên một đường.
- **`+` trong URL là dấu cách.** Tên bắt đầu bằng dấu cộng phải viết thành `%2B`.
- **Tên là thứ người đọc đem ra so.** `Opened` và `Closed` hơn `chuỗi A` và `chuỗi B`.
