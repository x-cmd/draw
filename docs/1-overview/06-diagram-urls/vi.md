---
x-title: URL sơ đồ — một ngữ pháp, tám loại
x-desc: 'Cách viết URL của một sơ đồ draw: `n=` nút (`id;type;label[;sub][;pos]`), `e=` cạnh (`from;to[;label][;variant]`), `b=` nhóm (`label;id id`). Một ngữ pháp cho archmap, arch2, seq, uc, dataflow, lifecycle, erd và class — kèm bảng kiểu nút của từng loại.'
x-sidebar: URL sơ đồ
x-keywords: url sơ đồ, sơ đồ kiến trúc, sơ đồ tuần tự, ca sử dụng, erd, sơ đồ lớp, vòng đời, luồng dữ liệu, cú pháp nút, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL sơ đồ draw — một ngữ pháp, tám loại'
      inLanguage: 'vi'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URL sơ đồ — một ngữ pháp, tám loại

Biểu đồ dữ liệu nhận tham số phẳng (`labels=`, `values=`, `series=`).
Sơ đồ nhận một **bảng thuộc tính**: mỗi nút, mỗi cạnh và mỗi nhóm là một dòng
`id;type;label` ngăn bằng dấu chấm phẩy.

Điểm của trang này: **chỉ học một lần.** Sơ đồ kiến trúc, sơ đồ tuần tự,
sơ đồ ca sử dụng, luồng dữ liệu, vòng đời, ERD và sơ đồ lớp đều đọc cùng ba
tham số, cùng thứ tự, cùng dấu phân tách. Chỉ *từ vựng* đổi — loại nào chấp
nhận những tên kiểu nào.

## 1. Ba dòng

```text
n=id;type;label[;sub][;pos]     một nút    (lặp lại)
e=from;to[;label][;variant]      một cạnh   (lặp lại)
b=label;id id …                  một nhóm   (lặp lại)
```

### n= — một nút

| trường | bắt buộc | là gì |
|---|---|---|
| `id` | có | tên dùng trong `e=` và `b=`. Chữ, chữ số, dấu chấm, gạch ngang, gạch dưới; không được bắt đầu bằng dấu câu |
| `type` | có | nút *là* gì — quyết định màu, huy hiệu và hình. Mỗi loại có từ vựng riêng (§3) |
| `label` | có | chữ trên nút |
| `sub` | không | dòng thứ hai, nhỏ hơn. `%0A` bên trong xuống thêm dòng — bảng ERD liệt kê trường bằng cách này |
| `pos` | không | đặt ở đâu. Ô lưới `r0c1`, khoảng trải `r0c1w2`, hoặc pixel `p40,80[,120x48]`. Bỏ trống thì bộ máy xếp đồ theo lớp (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
vị trí = hàng 1, cột 0, rộng hai cột.

Dấu chấm phẩy thừa ở cuối bị bỏ qua — `n=api;be;API Gateway;;` là cùng một nút.

### e= — một cạnh

```text
e=from;to[;label][;variant]
```

`from` và `to` là id của nút; cả hai phải tồn tại, nếu không là 400. `label`
là chữ trên đường. `variant` là cách vẽ đường:

| loại | variant | vẽ ra cái gì |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | đường mang luồng chính (đậm hơn, dày hơn) |
| cùng các loại đó | `dash` | đường phụ (nét đứt) |
| seq | `dash` | một phản hồi — trường cuối của dòng thông điệp |
| uc | — | nhãn `<<include>>` / `<<extend>>` vẽ đường nét đứt |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — một nhóm

```text
b=label;id id …
```

Mọi thứ được nêu sau dấu chấm phẩy được đóng khung chung dưới nhãn đó: ranh
giới hệ thống trong sơ đồ kiến trúc, làn trong sơ đồ tuần tự, hộp hệ thống
trong sơ đồ ca sử dụng. Id phải đã tồn tại — nhóm không bao giờ tạo nút.
Viết `b=` nhiều lần để vẽ nhiều nhóm.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

**Trường thứ ba**, tùy chọn, chọn màu của khung — số bảng màu 1–10
(`b=AWS Region;cdn lb api;9`). Bỏ trống thì draw chọn một màu mà các kiểu nút
của sơ đồ không dùng, nên khung không lẫn vào các hộp mà nó bao quanh.

## 2. Vị trí

| dạng | nghĩa |
|---|---|
| `r0c1` | hàng 0, cột 1 |
| `r0c1w2` | hàng 0, cột 1, rộng hai cột |
| `r1c0h2` | hàng 1, cột 0, cao hai hàng |
| `p40,80` | 40 pixel từ bên trái, 80 từ phía trên |
| `p40,80,120x48` | như vậy, với hộp đúng 120×48 |

Ô lưới đếm từ không. Hai nút trong cùng một ô là 400.

**Bỏ vị trí**, bộ máy tự đặt nút — với sơ đồ kiến trúc, vòng đời, luồng dữ liệu
và lớp thì đó là **bố cục phân lớp**: xếp theo phụ thuộc (nguồn trước, đích
sau), thứ tự trong một lớp để cạnh khỏi cắt nhau, và căn với nút lân cận.
Nhóm (`b=`) thành hộp chặt của riêng chúng — nút không liên quan không bị
kéo vào. Một sơ đồ không có vị trí nào vẫn đọc được:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (mặc định) đặt các lớp cạnh nhau — sơ đồ kiến trúc đọc từ trái sang phải.
- `dir=tb` xếp chồng — máy trạng thái đọc từ trên xuống dưới.
- `grid=N` xin lưới thay vào đó: N nút mỗi hàng, theo thứ tự đã viết.
- Chỉ cho vị trí một phần nút thì những nút còn lại rơi cạnh lân cận, không nằm ở góc trên bên trái.

> **Với người dùng thư viện**: gói `@x-cmd/draw` mang cách đặt *chung*
> (điền lưới theo thứ tự đã viết) — các thuật toán tốt hơn không được phát
> hành cùng gói. Thư viện để một điểm gắn: bên gọi có thể cắm bộ máy riêng
> (`renderArchCore({ layout })`). URL không có tham số bộ máy — chọn bộ máy
> là việc của bên gọi.

Trong **sơ đồ tuần tự**, vị trí là cột mà bên tham gia đứng (`r0c0`, `r0c1`,
… — một hàng, nhiều cột). Trong **sơ đồ ca sử dụng**, vị trí là tùy chọn;
bỏ trống thì tác nhân xếp bên trái và ca sử dụng thành một cột bên phải.

## 3. Từ vựng của từng loại

Cùng ngữ pháp, khác tên kiểu. Đây là thứ duy nhất phải tra theo loại.

| loại | đường dẫn | kiểu nút | trông như thế nào |
|---|---|---|---|
| Kiến trúc | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | hộp màu + huy hiệu kiểu |
| Kiến trúc (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | hộp trơn |
| Tuần tự | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | hộp tiêu đề trên đường đời |
| Ca sử dụng | `/draw/uc` | `actor` `uc` | người que / ôvan |
| Luồng dữ liệu | `/draw/dataflow` | `process` `store` `source` `sink` | hình chữ nhật / hình trụ / hình tròn |
| Vòng đời | `/draw/lifecycle` | `state` `decision` `terminal` | hình tròn / hình thoi / hình tròn |
| ERD | `/draw/erd` | `table` `view` | hộp có danh sách trường |
| Lớp | `/draw/class` | `class` `iface` `enum` | hộp có danh sách thành viên |

Tám kiểu kiến trúc:

| kiểu | là gì |
|---|---|
| `fe` | front-end — trình duyệt, ứng dụng, UI |
| `be` | back-end — dịch vụ, worker, API |
| `db` | cơ sở dữ liệu — Postgres, Redis, một kho |
| `cloud` | dịch vụ đám mây hoặc được quản lý |
| `sec` | bảo mật — auth, gateway, WAF |
| `bus` | bus — hàng đợi, topic, luồng |
| `svc` | dịch vụ chung |
| `ext` | hệ thống bên ngoài — bên thứ ba |

Dùng một kiểu mà loại sơ đồ không biết sẽ ra 400, kèm danh sách những kiểu
nó biết — lỗi nói cho biết phải viết gì.

## 4. Một ví dụ làm trọn

Một luồng dữ liệu, bốn nút, ba cạnh, một kho:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — một nguồn, không có dòng thứ hai, tại hàng 0 cột 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — một tiến trình có dòng phụ.
- `e=raw;extract;rows` — một cạnh có nhãn. Cả hai id đều tồn tại, nên vẽ được.
- `store` là `store`, nên được hình trụ; `dash` là `process`, nên được hình chữ nhật.

Cùng ngữ pháp với từ vựng khác là một sơ đồ ca sử dụng:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Chữ nhiều dòng

`%0A` trong trường `sub` ngắt dòng. Bảng ERD liệt kê trường và lớp liệt kê
thành viên bằng cách này:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

Trong **ERD** và **class**, mỗi dòng được vẽ thành một hàng: tên bên trái,
kiểu bên phải bằng mặt chữ đơn cách, và huy hiệu khóa ở phía trước. Dòng
tách tại dấu hai chấm đầu tiên *ở ngoài* dấu ngoặc, nên một phương thức giữ
nguyên tham số — `charge(amount: Money): Result` là thành viên
`charge(amount: Money)` có kiểu `Result`.

| dòng | đọc là |
|---|---|
| `id:int (pk)` | tên `id`, kiểu `int`, khóa chính |
| `user_id:int (fk)` | tên `user_id`, kiểu `int`, khóa ngoại |
| `slug:text (uk)` | tên `slug`, kiểu `text`, khóa duy nhất |
| `greet(): void` | tên `greet()`, kiểu `void` |
| `+ id:int` | `+` là dấu khả năng hiển thị UML (trong URL viết `%2B`) |

## 6. Mã hóa

Các dấu phân tách `;` `=` `,` `:` `/` `@` và `-` giữ nguyên. Mọi thứ khác có
nghĩa trong URL phải được thoát:

| ký tự | viết thành | vì sao |
|---|---|---|
| dấu cách | `%20` | `+` cũng có nghĩa là dấu cách trong chuỗi truy vấn, nên đừng viết `+` thô |
| `+` | `%2B` | dấu cộng đúng nghĩa |
| `&` | `%26` | nó ngăn tham số |
| `#` | `%23` | nó mở phân đoạn |
| `<` `>` | `%3C` `%3E` | cho `<<include>>` |
| xuống dòng | `%0A` | cho chữ nhiều dòng |

## 7. Thử trên trình duyệt

Mỗi loại sơ đồ có một trang explore: `/draw/explore/arch2?n=…` (và tương tự
cho `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

Trang hiện sơ đồ và **tham số dưới dạng bảng sửa được** — một hàng cho mỗi
`n=` / `e=` / `b=`. Đổi một giá trị thì sơ đồ vẽ lại khi đang gõ; thêm một
hàng để thêm nút hoặc cạnh; xóa một hàng để bỏ đi. Viết sai thì lời phàn nàn
của máy chủ hiện nguyên văn ("unknown type "Postgres" (one of
ext/fe/be/db/cloud/sec/bus/svc)"), còn sơ đồ giữ bản cuối cùng đã vẽ được.

**Copy Markdown** / **Copy HTML** sau đó đưa URL vừa dựng — sơ đồ là một liên
kết, không phải ảnh của một sơ đồ.

## 8. Cờ kết xuất

| tham số | làm gì |
|---|---|
| `legend=0` | không có chú giải ở dưới |
| `paper=1` | trải một lưới ô nhạt dưới sơ đồ — sơ đồ lớn có một “tờ giấy” để ngồi lên |
| `dir=lr\|tb` | hướng của bố cục tự động: các lớp cạnh nhau (mặc định) hoặc xếp chồng |
| `bstyle=tint\|dash\|faint\|glow\|plain` | nhóm (`b=`) được vẽ thế nào: vùng tô (mặc định, không viền) / khung nét đứt / nét đứt nhạt hơn / đường phát sáng / chỉ nhãn |
| `title=` | tiêu đề sơ đồ |
| `w=` / `h=` | chiều rộng / chiều cao tối thiểu |
| `v=N` | đóng băng phản hồi ở một phiên bản |

**Tiêu đề nằm ở đâu.** Mọi loại biểu đồ — loại lõi và lớp ECharts như nhau —
đặt tiêu đề ở **góc trên bên trái**, và dành dải bên dưới để phần vẽ không
bắt đầu chui xuống dưới tiêu đề. Ở lớp ECharts, vị trí tiêu đề có thể ghi đè
(`title.left` / `title.top`); nếu làm vậy, dải được dành từ chỗ tiêu đề được đặt.

## 9. Loại khác, ngữ pháp khác

Ba đường sơ đồ không dùng bảng thuộc tính, vì chúng có chuẩn riêng:

| đường dẫn | tham số | nhận gì |
|---|---|---|
| `/draw/mindmap` | `n=` | một đường: `n=Gốc/Con/Cháu`, một đường cho mỗi nhánh |
| `/draw/mermaid` | `m=` | nguồn flowchart Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | nguồn Gantt Mermaid |

## 10. Bẫy

- **Một cạnh chỉ có thể trỏ tới nút đang tồn tại.** Gõ sai id là 400, không bao giờ là một đường bị bỏ im lặng.
- **Một `n=` cho mỗi nút.** Id lặp là 400.
- **Nhóm liệt kê id, không tạo ra chúng.**
- **Vị trí là ô lưới, không phải pixel**, trừ khi viết dạng `p`.
- **Từ vựng kiểu đi theo loại.** `process` không phải kiểu của sơ đồ kiến trúc; `fe` không phải kiểu của sơ đồ luồng dữ liệu.
- **Nhãn rộng hơn khoảng trống giữa hai nút sẽ đẩy các cột ra** — bộ máy nới cột để nhãn có chỗ, thay vì đè lên một nút.
