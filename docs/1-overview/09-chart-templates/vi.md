---
x-title: 'Mẫu biểu đồ và thay thế tham số — liên kết ngắn, biểu đồ chỉnh sửa được, mẫu có thể đóng góp'
x-desc: 'Mẫu biểu đồ là một biểu đồ hoàn chỉnh — bảng màu, lưới, trục, kiểu chuỗi, nhãn và dữ liệu. Chỉ cần mở ra đã là một ví dụ; URL sau đó chỉ mang phần bạn thay đổi, dưới dạng ánh xạ phẳng từ đường dẫn sang giá trị. Liên kết ngắn, biểu đồ chỉnh sửa được, và cùng một hình ảnh theo cả hai cách.'
x-sidebar: 'Mẫu biểu đồ'
x-keywords: 'datalink, mẫu, template, url, liên kết ngắn, dữ liệu chỉnh sửa được, mẫu biểu đồ, x-cmd/draw, agent, ngữ cảnh ai'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Mẫu biểu đồ và thay thế tham số — liên kết ngắn, biểu đồ chỉnh sửa được, mẫu có thể đóng góp'
      inLanguage: 'vi'
      about: 'Cách x-cmd/draw giữ URL biểu đồ ngắn và chỉnh sửa được nhờ mẫu biểu đồ, và cách đóng góp một mẫu'
---

# Mẫu biểu đồ và thay thế tham số

> **Mẫu mang hình ảnh; liên kết mang thay đổi của bạn.**
> Cùng một ý tưởng, kể từ phía liên kết: [datalink.ac](https://datalink.ac).

---

## 1. Vấn đề của "cả biểu đồ nằm trong URL"

Một option của ECharts không hề nhỏ. Một biểu đồ tử tế — tiêu đề, phụ đề, hai trục, ba chuỗi, chú giải, một dòng nguồn — đã là 2–3 KB JSON trước khi điền một giá trị nào. Sau khi mã hóa URL, đó là 4–6 KB liên kết. Những biểu đồ người ta thực sự xuất bản — chuỗi thời gian 36 điểm có chú thích, hay biểu đồ phân tán 43 điểm mà điểm nào cũng có nhãn — lên tới **12–15 KB**.

Liên kết dài như vậy không đi đâu được. GitHub cắt nó trong bình luận issue. Slack ngắt dòng nó. Một badge README mang 15 KB query string làm hỏng trình kết xuất. Phản xạ "chia sẻ hình ảnh" lặng lẽ ngừng hoạt động đúng chỗ cần nhất.

Cách khắc phục thường thấy là rút ngắn liên kết bằng cách bỏ dữ liệu — nhưng khi đó liên kết không còn *là* biểu đồ nữa. Nó chỉ trỏ tới một biểu đồ. Thứ còn lại là hình của một con số, còn bản thân con số thì mất rồi.

## 2. Phân vai: mẫu mang hình ảnh, liên kết mang thay đổi

Mẫu biểu đồ là **một biểu đồ hoàn chỉnh** — bảng màu, phông chữ, lưới, kiểu trục, kiểu chuỗi, nhãn, chú giải *và cả dữ liệu*. Mở ra là bạn có đúng biểu đồ đó: `?tpl=trend-line` kết xuất nó y như đã định nghĩa.

Liên kết sau đó chỉ mang **phần bạn đã thay đổi**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Toàn bộ cơ chế chỉ có vậy:

- **Mẫu là mặc định.** Mở nó ra *chính là* một ví dụ — biểu đồ dựng sẵn với URL chỉ vài chục ký tự.
- **Tham số thay thế.** `d=` là ánh xạ phẳng từ *đường dẫn bên trong option* sang giá trị; cái gì được nêu tên thì bị thay, mọi thứ còn lại giữ nguyên như trong mẫu.
- **Đường dẫn dùng từ vựng của ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ agent không cần cú pháp mới, con người cũng sửa tay được.
- **Thuộc tính nào cũng thay được** — mẫu chỉ cho biết nội dung nằm ở đâu, không rào nó lại.

### Bộ tham số

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Một dạng, một liên kết: **mẫu cộng với phần bạn thay đổi.** Mẫu luôn có đó — trình chỉnh sửa hiển thị nó ở bảng bên cạnh biểu đồ — nên liên kết không bao giờ phải lặp lại dữ liệu nền.

## 3. Sáu biểu đồ, sáu liên kết ngắn

Mỗi mục dưới đây là một liên kết. Mở ra là có biểu đồ đó; đổi một con số trong liên kết, biểu đồ đổi theo.

**Xu hướng với hai chuỗi** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Bản đồ nhiệt giờ phát hành** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Cột và tỷ lệ trên hai trục** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Biểu đồ phân tán có nhãn** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Một dòng chảy (Sankey)** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Một dòng thời gian** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Tùy biến chỉ là việc nêu tên đường dẫn:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Các mẫu có sẵn hiện nay

| id | dùng để làm gì |
|---|---|
| `trend-line` | xu hướng nhiều chuỗi trên một trục có thứ tự |
| `bar-compare` | hai hoặc nhiều nhóm đặt cạnh nhau |
| `bar-rank` | xếp hạng ngang, hợp với tên dài |
| `combo-bar-line` | cột và tỷ lệ trên hai trục |
| `radar-compare` | bảng điểm nhiều chiều |
| `pie-share` | một phần của tổng thể |
| `stacked-bar-share` | cấu thành theo thời gian |
| `treemap-share` | một phần của tổng thể, mã hóa bằng diện tích |
| `scatter-labeled` | hai thước đo, mỗi điểm có tên |
| `heatmap-matrix` | giao của hai chiều rời rạc |
| `sankey-flow` | dòng chảy đi về đâu |
| `funnel-convert` | chuyển đổi từng bước |
| `timeline-milestone` | trục xương sống của các sự kiện có ngày tháng |
| `gauge-kpi` | một con số, ngay lúc này |
| `candlestick-price` | OHLC theo thời gian |

Các kiểu dáng xếp chồng lên trên: `tpl=trend-line.compact` (lưới sát hơn, không chú giải), `tpl=trend-line.labels` (nhãn giá trị), và chúng kết hợp được với nhau — `tpl=trend-line.compact.labels`.

## 5. Đóng góp một mẫu

Các mẫu nằm trong repository này, dưới [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — cùng thư mục dùng để đóng gói skill của agent, nên skill có thể đọc chúng mà không cần mạng.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Một file mẫu là một option ECharts hoàn chỉnh cộng một khối `$tpl`:

```json
{
  "$tpl": {
    "title": "Trend line",
    "cat": "trend",
    "keywords": ["line", "trend", "timeseries"],
    "desc": "Multi-series trend over an ordered axis.",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "Quarterly revenue" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "Revenue", "type": "line", "data": [120, 168] }]
}
```

- `content` là bản hợp đồng: **các đường dẫn có giá trị cần nằm trong URL.** Trình chỉnh sửa luôn ghi chúng ra, nên liên kết dựng từ mẫu này mang theo tiêu đề, nhãn, tên chuỗi và giá trị của chính nó.
- Lớp kiểu dáng là một ánh xạ phẳng từ đường dẫn sang giá trị, áp lên trên mẫu gốc.
- `npm run templates` tạo lại bản sao đã đóng gói và `index.tsv`; `npm run templates:check` báo lỗi nếu chúng đã cũ.

Sau đó hãy mở một pull request. Nếu muốn mẫu cũng được liệt kê trên trang web, hãy nói trong PR — thư viện mẫu đọc cùng một chỉ mục.

## 6. Mọi thứ nằm ở đâu

- **Trang web** — <https://www.x-cmd.com/draw> — trình chỉnh sửa, thư viện mẫu và bộ chọn mẫu.
- **Tài liệu** — <https://www.x-cmd.com/draw/docs/> — trang này và các trang lân cận.
- **Khái niệm, kể từ phía liên kết** — <https://datalink.ac> — cùng ý tưởng, được kể là "dữ liệu trong liên kết: ngữ cảnh cho agent, hình ảnh cho con người".
- **Repository** — <https://github.com/x-cmd/draw> — thư viện, các mẫu, skill.
