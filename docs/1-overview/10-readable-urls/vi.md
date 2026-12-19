---
x-title: 'URL dễ đọc — hiển thị dạng đã giải mã, gửi đi dạng đã mã hóa'
x-desc: 'Một URL có hai dạng: dạng để người đọc dùng ký tự gốc (tiếng Trung là tiếng Trung, JSON là JSON), dạng gửi cho máy luôn được mã hóa phần trăm — query string không mang được ký tự non-ASCII thô, và một dấu ngoặc thô trong liên kết markdown sẽ nuốt mất liên kết. Kết luận: mọi thứ được gửi đi đều được mã hóa, dạng dễ đọc nằm lại trong trình soạn thảo.'
x-sidebar: 'URL dễ đọc'
x-keywords: 'url, mã hóa, mã hóa phần trăm, percent-encoding, dễ đọc, urlencode, query string, utf-8, hiển thị, gửi'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL dễ đọc — hiển thị dạng đã giải mã, gửi đi dạng đã mã hóa'
      inLanguage: 'vi'
      about: 'Vì sao một URL có thể trông như JSON chứa tiếng Trung, và vì sao khi truyền đi nó vẫn phải được mã hóa phần trăm'
---

# URL dễ đọc — hiển thị dạng đã giải mã, gửi đi dạng đã mã hóa

---

## 1. Một URL, hai người đọc

Một URL được người **đọc** và được máy **gửi**. Hai bên cần những thứ khác nhau.

| | cần | vì sao |
|---|---|---|
| **đọc** (hiển thị) | ký tự gốc — tiếng Trung là tiếng Trung, `{"title.text":"…"}` là JSON | người dùng phải biết liên kết đang hiển thị gì |
| **gửi** (trên đường truyền) | mã hóa phần trăm | query string không mang được non-ASCII thô, còn `&`, `=`, `#` sẽ bị hiểu là dấu phân cách |

Tin tốt: **trình duyệt đã làm cả hai** ✓
Nó hiện dạng đã giải mã trên thanh địa chỉ và gửi đi dạng đã mã hóa.
Bạn chưa bao giờ phải nghĩ về chuyện này — và một liên kết bạn công bố cũng không nên bắt ai phải nghĩ.

## 2. Bỏ qua mã hóa thì hỏng gì

Hai giới hạn cứng, cả hai đều đo trên chính dịch vụ này:

```
?d={"title.text":"季度营收"}          →  400   (tiếng Trung thô trong query: edge không nhận)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (tiếng Trung thô)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Lỗi 400 đến từ edge, với **body rỗng** — yêu cầu không bao giờ tới được
renderer. Vì thế "giữ nguyên UTF-8" không phải chuyện phong cách: vượt một ngưỡng nào đó
là liên kết đơn giản không mở được.

`{`, `}`, `[`, `]`, `"` thô trong path thì không sao, nhưng cũng những ký tự đó trong
**query** thì proxy coi là cấu trúc — và một số client (trong đó có curl)
từ chối gửi URL chứa `[` thô.

### Ai mã hóa

Thực ra toàn bộ vấn đề là đây: **chương trình lấy liên kết có biết mình phải mã hóa không?**

| bên lấy | tự mã hóa không? |
|---|---|
| **trình duyệt** | **có, luôn luôn** — thanh địa chỉ hiện dạng đã giải mã, yêu cầu mang dạng đã mã hóa |
| `curl` | không, mặc định thì không (byte thô ⇒ lỗi 400 ở trên); `-G --data-urlencode` ⇒ 200 |
| proxy ảnh (GitHub camo) | lấy **phía máy chủ**, nên URL ảnh phải đến nơi ở dạng đã mã hóa |
| script bằng ngôn ngữ bất kỳ | phải tự yêu cầu (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Liên kết dễ đọc không phải là "hiển thị xấu"** — mà là **không gửi được**.
Trình duyệt mã hóa hộ bạn ✓, nhưng đó là khi **chính bạn** mở nó ✓
Khoảnh khắc bạn **đưa liên kết cho người khác** (issue, README, cửa sổ chat)
⇒ việc mã hóa chuyển sang họ ✗
⇒ liên kết bạn công bố phải **tự mang theo phần mã hóa của nó** ✓

## 3. Quy tắc chúng tôi theo

> **Mọi thứ được gửi đi đều mã hóa phần trăm; dạng dễ đọc nằm lại trong trình soạn thảo.**

Đây là phán quyết của [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Ba lý do, đều đã đo:

1. **Edge từ chối non-ASCII thô** — một query chứa tiếng Trung thô trả về
   400 với body rỗng ⇒ yêu cầu không bao giờ tới renderer ✗
   ⇒ "giữ nguyên UTF-8" không phải chuyện phong cách: liên kết đơn giản
   không mở được ✗
2. **Không phải client nào cũng mã hóa hộ bạn** — trình duyệt luôn làm ✓; curl mặc định thì
   **không** ✗; proxy, SDK và cửa sổ chat mỗi thứ hỏng theo cách riêng
   ⇒ "thường mở được" và "luôn mở được" là hai chuyện khác nhau ✓
3. **Markdown nuốt liên kết** — một `<`, `(` hoặc `)` thô trong đích liên kết
   làm cụt liên kết hoặc giết hẳn nó ⇒ GitHub khi đó in URL thô ra
   dưới dạng văn bản ⇒ **rác trên màn hình**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Cụ thể, trong draw:

- **Mọi URL chúng tôi tạo ra đều được mã hóa phần trăm.** Client nào cũng dùng được —
  trình duyệt, curl, proxy, trình tải ảnh. URL ảnh trong README phải
  được mã hóa, vì proxy ảnh lấy chúng **phía máy chủ**.
- **Menu chia sẻ, đoạn markdown, liên kết issue, README ⇒ dạng đã mã hóa.**
  Luôn luôn.
- **Dạng dễ đọc được hạ xuống thành thứ trình soạn thảo hiển thị** ✓ — đó là nơi
  người ta đọc và sửa nó ✓
  Muốn có một bản sao? Dòng cuối của menu chia sẻ, nhãn "Readable link" ✓
  ⇒ không ai dán nhầm ✓
- **"Người muốn hiểu, muốn sửa" ⇒ trình soạn thảo**
  (`/draw/explore/echarts`) ✓
  Đổi một con số ở đó ⇒ tham số trên thanh địa chỉ đi theo ✓
  ⇒ bạn đang sửa **tham số**, không phải một chuỗi vài KB ✓

Hai dạng là cùng một URL. `readableUrl()` trong thư viện chính là toàn bộ
phần hiện thực của dạng *hiển thị*:

```ts
export function readableUrl(u: string): string {
  // Một chuỗi %XX có thể là một ký tự UTF-8 ⇒ giải mã cả chuỗi cùng lúc
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // Dấu & đó là ký tự nguyên văn trong tham số; giải mã sẽ cắt đôi query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Nó **chỉ để hiển thị** ✗ — gửi nó đi chính là cái bẫy ở điểm 3
phía trên ✓

Còn phía mã hóa chỉ giữ lại những gì bắt buộc — dấu phẩy, dấu hai chấm và dấu nháy là
hợp lệ trong query string nên được để nguyên; nếu không, một JSON 11 KB
sẽ tốn 9 KB cho `%2C` và `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Dùng liên kết dễ đọc từ dòng lệnh

Thứ bạn sao chép là dạng dễ đọc. Có hai cách lấy nó:

**URL đã mã hóa (loại chúng tôi tạo ra) — cứ dùng thẳng:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**Dạng dễ đọc (tiếng Trung là tiếng Trung) — để công cụ mã hóa:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` không có `--data-urlencode`, nên hãy đưa cho nó URL đã mã hóa — hoặc mã hóa
giá trị trước:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Một cái bẫy đáng biết: **`encodeURIComponent` bỏ qua `(` và `)`**, mà một dấu `)`
> trần trong liên kết markdown sẽ kết thúc liên kết. Vì vậy payload mã hóa chúng
> (`%28` / `%29`) — nếu không thì `[text](…MB/s (faster…)` hoàn toàn không phải là liên kết.

## 5. Vì sao điều này quan trọng

Một liên kết là **một câu nói về một bức ảnh**. Nếu câu đó là một bức tường
`%E5%AD%A3%E5%BA%A6`, sẽ chẳng ai đọc, chẳng ai sửa, và một agent được yêu cầu
"sửa tiêu đề" phải giải mã nó trước đã.

⇒ Vậy nên "người muốn hiểu, muốn sửa" được **gỡ khỏi URL** và giao cho
trình soạn thảo ✓
Liên kết chỉ cần **mở được ở bất cứ đâu** ✓ — đó là việc nó làm tốt ✓

Và một khi liên kết đã được **công bố** (issue, README, cửa sổ chat, proxy)
⇒ nó không còn để cho ai đọc nữa ✗ mà là thứ máy phải mở ⇒
nên nó theo luật của máy ⇒ **mã hóa, luôn luôn** ✓

Dạng dễ đọc không mất đi ✓ — nó chỉ chuyển vào trình soạn thảo ✓
Đó là chỗ của con người: đổi một con số, sửa một tiêu đề, dịch một
câu — tất cả đều làm ở đó ✓

Xem thêm: [mẫu biểu đồ và thay thế tham số](09-chart-templates/en.md).
