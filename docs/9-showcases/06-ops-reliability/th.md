---
x-title: ปฏิบัติการและความเชื่อถือได้ — ผนังแดชบอร์ด
x-desc: 'ตัวอย่าง x-cmd/draw เรื่องปฏิบัติการและความเชื่อถือได้. URL จริงของเกจ SLA เวลาทำงาน พื้นที่เก็บ โทโพโลยี Kubernetes เส้นทางตัดสินใจเข้าสู่ระบบ และผู้ใช้ที่ใช้งานรายสัปดาห์.'
x-sidebar: ปฏิบัติการและความเชื่อถือได้
x-keywords: แดชบอร์ด sre, กราฟเวลาทำงาน, แผนภาพ k8s, ตัวอย่าง draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ตัวอย่าง draw ปฏิบัติการและความเชื่อถือได้'
      inLanguage: 'th'
      about: 'x-cmd/draw showcase 06-ops-reliability'
---

# ปฏิบัติการและความเชื่อถือได้ — ผนังแดชบอร์ด

แผงไม่กี่แผงที่ประกอบเป็นแดชบอร์ดของบริการ.

### เวลาทำงาน — ตัวเลขบนผนัง

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100
```

[![SLA เวลาทำงาน](https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)

รูปแบบ reliability: วงแหวนแบ่งช่วงพร้อมสเกล ดังนั้น 99.95 จึงไม่ดูเหมือน 100.

### ที่เก็บ — เต็มแค่ไหน

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100
```

[![ที่เก็บที่ใช้ไป](https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)

วงแหวนไล่สีจะเต็มขึ้นเมื่อตัวเลขสูงขึ้น.

### คลัสเตอร์ — ใครคุยกับใคร

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![โทโพโลยี Kubernetes](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

Ingress, บริการ, พอด และ StatefulSet โดย namespace ล้อมพอดไว้.

### เส้นทางเข้าสู่ระบบ — ต้นไม้ตัดสินใจ

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![กระแสการเข้าสู่ระบบ](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

ใส่ต้นทาง Mermaid แล้วได้แผนภาพ: MFA เปิดหรือปิด รหัสผ่านหรือไม่ผ่าน.

### ผู้ใช้ที่ใช้งาน — สองผิว

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users
```

[![ผู้ใช้ที่ใช้งานรายสัปดาห์](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)

สองชุดตลอดแปดสัปดาห์. รูปแบบ opendata เป็นแบบเรียบที่สุด.


## รูปใดสำหรับเรื่องใด

| คำถาม | รูป | อ้างอิง |
|---|---|---|
| ตอนนี้เวลาทำงานเท่าไร? | เกจ | [gauge](../../2-data-charts/07-gauge/en.md) |
| ดิสก์เต็มแค่ไหน? | เกจ | [gauge](../../2-data-charts/07-gauge/en.md) |
| ในคลัสเตอร์ใครคุยกับใคร? | แผนภาพสถาปัตยกรรม | [archmap](../../5-architecture/01-archmap/en.md) |
| เมื่อผู้ใช้เข้าสู่ระบบเกิดอะไรขึ้น? | ผังงาน | [mermaid](../../5-architecture/03-mermaid/en.md) |
| มีคนใช้กี่คน? | กราฟเส้น | [line](../../2-data-charts/04-line/en.md) |
