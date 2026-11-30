---
x-title: Y tế — thời gian chờ, công suất giường và lộ trình
x-desc: 'Ví dụ x-cmd/draw: y tế. URL thật cho thời gian chờ theo khoa, lượt khám ngoại trú, công suất giường, cơ cấu ca bệnh, thời gian nằm viện theo tuổi, lộ trình người bệnh và các hệ thống lâm sàng.'
x-sidebar: y tế
x-keywords: biểu đồ y tế, bảng bệnh viện, dữ liệu người bệnh, ví dụ draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ví dụ draw y tế'
      inLanguage: 'vi'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Y tế — thời gian chờ, công suất giường và lộ trình

Những bảng trên tường bệnh viện, và hai sơ đồ mà cuộc họp khoa thực sự tranh cãi.

### Thời gian chờ theo khoa — thứ hạng

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Thời gian chờ theo khoa](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Đơn vị nằm ở góc; lượt chờ dài nhất ở chỗ mắt nhìn tới trước.

### Lượt khám ngoại trú trong năm — xu hướng

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Lượt khám ngoại trú](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

Mười hai tháng khối lượng, tô dưới đường.

### Công suất giường — một số, ngay lúc này

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Công suất giường](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

Kiểu reliability: vòng chia đoạn có thang, nên 78% được đọc là 78%.

### Cơ cấu ca bệnh — hình tròn

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Cơ cấu ca bệnh](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Vòng xám in sạch trên một bản tóm tắt.

### Thời gian nằm viện theo tuổi — phân tán

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Thời gian nằm viện theo tuổi](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Một người bệnh một điểm; độ dốc là câu chuyện.

### Lộ trình người bệnh — cây quyết định

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Lộ trình người bệnh](https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])](https://x-cmd.com/draw/explore/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])

Nguồn Mermaid vào, sơ đồ ra.

### Các hệ thống lâm sàng — cái gì nói với cái gì

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Hệ thống lâm sàng](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Sơ đồ kiến trúc: một ranh giới quanh lõi lâm sàng.


## Hình nào cho việc nào

| câu hỏi | hình | tham chiếu |
|---|---|---|
| Khoa nào vượt công suất? | cột ngang | [hbar](../../2-data-charts/03-hbar/en.md) |
| Khối lượng đang đi theo hướng nào? | vùng | [area](../../2-data-charts/05-area/en.md) |
| Giường đầy đến mức nào lúc này? | đồng hồ đo | [gauge](../../2-data-charts/07-gauge/en.md) |
| Cơ cấu ca bệnh là gì? | tròn | [pie](../../2-data-charts/01-pie/en.md) |
| Tuổi có kéo dài ngày nằm viện không? | phân tán | [scatter](../../2-data-charts/08-scatter/en.md) |
| Người bệnh đi qua những gì? | lưu đồ | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Cái gì nói với cái gì? | sơ đồ kiến trúc | [archmap](../../5-architecture/01-archmap/en.md) |
