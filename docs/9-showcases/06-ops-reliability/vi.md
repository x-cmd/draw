---
x-title: Vận hành và độ tin cậy — bức tường bảng
x-desc: 'Ví dụ x-cmd/draw: vận hành và độ tin cậy. URL thật cho đồng hồ SLA thời gian hoạt động, lưu trữ, một tôpô Kubernetes, luồng quyết định đăng nhập và người dùng hoạt động hàng tuần.'
x-sidebar: vận hành và độ tin cậy
x-keywords: bảng sre, biểu đồ thời gian hoạt động, sơ đồ k8s, ví dụ draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ví dụ draw vận hành và độ tin cậy'
      inLanguage: 'vi'
      about: 'x-cmd/draw showcase 06-ops-reliability'
---

# Vận hành và độ tin cậy — bức tường bảng

Vài tấm ghép nên bảng điều khiển của một dịch vụ.

### Thời gian hoạt động — con số trên tường

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100
```

[![SLA thời gian hoạt động](https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)

Kiểu reliability: vòng chia đoạn có thước, nên 99.95 không trông như 100.

### Lưu trữ — đầy đến đâu

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100
```

[![Lưu trữ đã dùng](https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)

Vòng chuyển sắc đầy lên khi con số tăng.

### Cụm — ai nói với ai

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Tôpô Kubernetes](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

Ingress, dịch vụ, pod và StatefulSet, namespace khung quanh các pod.

### Đường đăng nhập — cây quyết định

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![Luồng đăng nhập](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

Nguồn Mermaid vào, sơ đồ ra: MFA bật hay tắt, mã được nhận hay không.

### Người dùng hoạt động — hai mặt

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users
```

[![Người dùng hoạt động hàng tuần](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)

Hai chuỗi suốt tám tuần; kiểu opendata là kiểu mộc nhất.


## Hình nào cho việc nào

| câu hỏi | hình | tham chiếu |
|---|---|---|
| Thời gian hoạt động hiện là bao nhiêu? | đồng hồ đo | [gauge](../../2-data-charts/07-gauge/en.md) |
| Đĩa đầy đến mức nào? | đồng hồ đo | [gauge](../../2-data-charts/07-gauge/en.md) |
| Trong cụm ai nói với ai? | sơ đồ kiến trúc | [archmap](../../5-architecture/01-archmap/en.md) |
| Khi người dùng đăng nhập thì chuyện gì xảy ra? | lưu đồ | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Có bao nhiêu người đang dùng? | biểu đồ đường | [line](../../2-data-charts/04-line/en.md) |
