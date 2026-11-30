---
x-title: Sơ đồ luồng — nguồn Mermaid vào, sơ đồ ra
x-desc: 'Sơ đồ luồng của x-cmd/draw (`/draw/mermaid`). Cú pháp Mermaid vào, SVG ra. Tham số: `m=` nguồn, `t=` kiểu (mono/soft), `title=`, `w=/h=`.'
x-sidebar: sơ đồ luồng
x-keywords: sơ đồ luồng, 流程图, mermaid, draw, svg, cây quyết định, sơ đồ
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'sơ đồ luồng của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 03-mermaid'
---

# Sơ đồ luồng — nguồn Mermaid vào, sơ đồ ra

Sơ đồ được viết bằng cú pháp Mermaid và động cơ vẽ nó — không trình duyệt, không bước chụp màn hình, và kết quả là cùng bộ máy SVG như mọi biểu đồ khác.

## Ví dụ (thứ nhìn thấy là thứ URL trả về; bấm để khám phá)

### Luồng quyết định đăng nhập

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![luồng đăng nhập](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` là một quyết định, `[Send code]` là một hộp, `|yes|` là nhãn cạnh.

### Luồng đơn hàng

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![luồng đơn hàng](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Một nhóm nút

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![nhóm Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Khối `subgraph` trở thành hộp `EDGE` quanh hai nút.

## 1. Tham số

| tham số | ý nghĩa | mặc định |
|---|---|---|
| `m=` | nguồn Mermaid | — |
| `t=` | kiểu: `mono` cho nét vẽ, `soft` cho màu phấn | — |
| `title=` | tiêu đề sơ đồ | — |
| `w=` / `h=` | chiều rộng / chiều cao tối thiểu | kích thước tự nhiên |
| `v=` | đóng băng câu trả lời ở một phiên bản | mới nhất |

## 2. Những sơ đồ nào được hỗ trợ

Một lối vào, phân theo từ khóa đầu của nguồn — mỗi họ được dịch thành tham số của loại draw tương ứng và do động cơ đó vẽ (kiểu, tương tác, PNG và bộ nhớ đệm đều giống nhau):

| từ khóa đầu | vẽ thành |
|---|---|
| `graph` / `flowchart` | sơ đồ luồng (hình nút, cạnh, biên subgraph) |
| `gantt` | [biểu đồ Gantt](../../6-schedule/01-gantt) |
| `sequenceDiagram` | sơ đồ tuần tự (bên tham gia, thông điệp, hộp alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | sơ đồ trạng thái (trạng thái, chuyển tiếp, `[*]` đầu/cuối, trạng thái ghép) |
| `erDiagram` | sơ đồ ER (bảng trường, PK/FK, chân quạ 1:N) |
| `classDiagram` | sơ đồ lớp (bảng thành viên, tầm nhìn, tam giác rỗng cho extends/implements) |
| `mindmap` | sơ đồ tư duy (cây thụt lề) |
| `pie` | biểu đồ tròn |
| `sankey-beta` | sơ đồ sankey |
| `quadrantChart` | biểu đồ bốn góc |
| `xychart-beta` | biểu đồ cột / đường |
| `radar-beta` | biểu đồ radar |
| `timeline` | dòng thời gian (mục + sự kiện) |
| `journey` | hành trình người dùng (mục + việc + mức hài lòng) |
| `gitGraph` | đồ thị git (commit, nhánh, hợp nhất, thẻ) |
| `kanban` | bảng kanban (cột + thẻ) |
| `block-beta` | sơ đồ khối (lưới, nhóm, mũi tên) |
| `packet-beta` | sơ đồ gói (lưới trường bit) |
| `requirementDiagram` | sơ đồ yêu cầu (hộp + satisfies/verifies) |
| `C4Context` và các mức cùng họ | C4 ngữ cảnh / vùng chứa / thành phần / động / triển khai |

Với sơ đồ luồng, tập con là:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — hướng. `LR` chạy từ trái sang phải, `TD` từ trên xuống. `RL` và `BT` cũng chạy được.
- **Hình nút** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Cạnh** — `-->` là mũi tên, `---` là nét thường, `-.->` là nét chấm, `==>` là nét đậm. `-->|label|` đặt chữ lên cạnh.
- **Đồ thị con** — `subgraph Name … end` thành nhóm biên quanh các nút bên trong.

Với sơ đồ tuần tự: `participant` / `actor` khai báo các bên, `->>` và `-->>` vẽ thông điệp (nét đứt là lời đáp), còn `alt` / `else` / `loop` / `opt` / `par` / `break` thành hộp nhánh. `note`, `autonumber` và `activate` tạm thời bị bỏ qua.

Như vậy phủ các họ sơ đồ của mermaid v12 (chỉ còn thiếu `treemap`, `zenuml` và `info` hiếm gặp — chúng thất bại với 400 thay vì vẽ sai).

## 3. Bẫy

- **Nguồn vào `m=` đã mã hóa URL** — `>` thành `%3E`, dấu cách thành `%20`, xuống dòng thành `%0A`. Một `&` thô trong nguồn sẽ cắt tham số.
- **Từ khóa đầu chọn sơ đồ** — dòng đầu nói gì thì vẽ cái đó; họ không biết là 400 kèm danh sách được hỗ trợ.
- **Một khối `subgraph` là một nhóm** — các nút bên trong bị đóng hộp cùng nhau, cả cạnh; cạnh rời khối vẫn được tính là của nhóm đó.
- **Cú pháp hình rất chặt** — `{…}` cho hình thoi, `[(…)]` cho hình trụ; một ngoặc lạc sẽ đổi hình hoặc cách phân tích.

## 4. Liên quan

Cùng một động cơ vẽ [sơ đồ kiến trúc](../01-archmap) — muốn tự đặt các hộp lên lưới thì viết `n=` / `e=` thay cho Mermaid.
