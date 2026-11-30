---
x-title: 'แผนภาพสถาปัตยกรรม — คุณวางช่อง เครื่องจัดเส้น'
x-desc: 'แผนภาพสถาปัตยกรรมของ x-cmd/draw (`/draw/archmap`) โหนดอยู่บนตาราง เส้นให้เครื่องเดิน กลุ่มเป็นขอบเขต พารามิเตอร์: `n=` โหนด (`id;type;label[;sub][;pos]`), `e=` เส้นเชื่อม (`from;to[;label][;variant]`), `b=` ขอบเขต (`label;id id`), `t=` สไตล์ (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'แผนภาพสถาปัตยกรรม'
x-keywords: 'แผนภาพสถาปัตยกรรม, architecture diagram, draw, svg, โทโพโลยี, การออกแบบระบบ, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw แผนภาพสถาปัตยกรรม'
      inLanguage: 'th'
      about: 'x-cmd/draw 01-archmap'
---

# แผนภาพสถาปัตยกรรม — คุณวางช่อง เครื่องจัดเส้น

ตั้งชื่อกล่อง แล้วบอกว่ากล่องไหนชี้ไปกล่องไหน เครื่องวัดกล่อง จัดลงตารางที่ให้มา
เดินเส้นอ้อม และวาดกลุ่มขอบเขต ไม่มีตำแหน่งใดที่ต้องวางด้วยมือ

## ตัวอย่าง (สิ่งที่เห็นคือสิ่งที่ URL ให้ คลิกเพื่อเปิดหน้าโต้ตอบ)

### เว็บแอปสามชั้น

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

กล่อง `Data Layer` คือ**ขอบเขต** โหนดสองตัวที่ถูกเรียกชื่อในนั้นถูกใส่กรอบร่วมกัน
จึงเห็นว่าชั้นไหนเป็นของใคร

### แผนภาพเดียวกันในอีกสองสไตล์

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` ทิ้งสีเติม เหลือแต่เส้น แบบที่ถ่ายเอกสารแล้วยังอ่านออก `soft` (ด้านล่าง)
เป็นแบบโทนอ่อน

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### โทโพโลยี Kubernetes พร้อมขอบเขตพื้นที่ชื่อ

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `n=` | โหนดหนึ่งตัว: `id;type;label[;sublabel][;position]` — หนึ่งครั้งต่อโหนด | — |
| `e=` | เส้นเชื่อมหนึ่งเส้น: `from;to[;label][;variant]` | — |
| `b=` | ขอบเขตหนึ่งอัน: `label;id id …` | — |
| `t=` | สไตล์: `base`, `mono` (เส้น) หรือ `soft` (โทนอ่อน) | `base` |
| `grid=` | บังคับตารางให้มี 1–12 คอลัมน์ | อัตโนมัติ |
| `title=` | ชื่อแผนภาพ | — |
| `w=` / `h=` | ความกว้างขั้นต่ำ / ความสูงขั้นต่ำ | ขนาดตามธรรมชาติ |
| `v=` | ตรึงผลลัพธ์ไว้ที่รุ่นหนึ่ง | รุ่นล่าสุด |

## 2. ใบหน้าที่ใหม่กว่า: `/draw/arch2`

โมเดล URL ชุดเดียวกัน (`n=` / `e=` / `b=`) คนละใบหน้า ชนิดของโหนดได้สี แต่ละโหนด
มีป้ายชนิด และแผนภาพจบด้วยคำอธิบายสัญลักษณ์

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` ไม่เปลี่ยน และยังอยู่ที่เดิม แผนภาพที่จะเอาไปให้คนดูใช้
`/draw/arch2` ใน v2 กรอบขอบเขตมีสี เลือกสีได้ด้วยช่องที่สามซึ่งไม่บังคับ
(`b=AWS Region;cdn lb api;9`) หรือให้ draw เลือกสีที่ชนิดของโหนดยังไม่ได้ใช้
เส้นที่ต้องอ้อมกล่องจะอยู่ในกรอบที่มันสังกัด

## 3. บรรทัดโหนด

```
n=id;type;label[;sublabel][;position]
```

- **id** — ชื่อที่ใช้ใน `e=` และ `b=` ตัวอักษร ตัวเลข จุด ขีดกลาง ขีดล่าง ขึ้นต้นด้วยตัวเลขหรือเครื่องหมายวรรคตอนไม่ได้
- **type** — กล่องคืออะไร สีและไอคอนตัดสินจากตรงนี้

| ชนิด | คือ |
|---|---|
| `fe` | ส่วนหน้า — เบราว์เซอร์ แอป หน้าจอ |
| `be` | ส่วนหลัง — บริการ กระบวนการ API |
| `db` | ฐานข้อมูล — Postgres, Redis, ที่เก็บ |
| `cloud` | คลาวด์หรือบริการที่มีคนดูแล |
| `ext` | ระบบภายนอก — บุคคลที่สาม |
| `sec` | ความปลอดภัย — การยืนยันตัว เกตเวย์ WAF |
| `bus` | บัส — คิว หัวข้อ สายข้อมูล |
| `svc` | บริการทั่วไป |

- **label** — ตัวอักษรในกล่อง
- **sublabel** — บรรทัดที่สองที่เล็กกว่า ไม่บังคับ
- **position** — กล่องไปอยู่ที่ไหน ไม่บังคับ ช่อง `r0c1` (แถว 0 คอลัมน์ 1) หรือ `r0c1w2` เพื่อคร่อมสองคอลัมน์ หรือพิกเซล `p40,80` หรือ `p40,80,120x48` สำหรับกล่องขนาดเป๊ะ

ไม่เขียนตำแหน่ง เครื่องจัดกล่องเองตามลำดับที่ให้มา (`/draw/arch2` ทำได้ดีกว่า
วางกราฟเป็นชั้น ตามการพึ่งพา ตัดกันน้อย ดู
[URL ของแผนภาพ](../../1-overview/06-diagram-urls/en.md))

## 4. บรรทัดเส้นเชื่อม

```
e=from;to[;label][;variant]
```

- **from** / **to** — id ของโหนด ทั้งคู่ต้องมีอยู่
- **label** — ตัวอักษรบนเส้น
- **variant** — `main` สำหรับเส้นของกระแสหลัก `dash` สำหรับเส้นรอง

## 5. บรรทัดขอบเขต

```
b=label;id id …
```

สิ่งที่ถูกเรียกชื่อหลังอัฒภาคจะถูกใส่กรอบร่วมกันภายใต้ชื่อนั้น ขอบเขตที่ไม่มีสมาชิกคือ 400

## 6. กับดัก

- **เส้นเชื่อมชี้ได้เฉพาะโหนดที่มีอยู่** id ผิดเป็น 400 ไม่ใช่เส้นที่หายไปเงียบ ๆ
- **หนึ่งโหนดหนึ่ง `n=`** id ซ้ำเป็น 400 ทุกกล่องต้องมี id ของตน
- **ขอบเขตแจกสมาชิกด้วย id** คั่นด้วยช่องว่าง มันไม่สร้างโหนดให้
- **ตำแหน่งเป็นช่องตาราง ไม่ใช่พิกเซล** เว้นแต่เขียนรูป `p` โหนดที่ไม่มีตำแหน่งให้เครื่องจัด
- **`grid=` กำหนดจำนวนคอลัมน์** (1–12) ของโหนดที่ถูกจัด โหนดที่ระบุช่องไว้จะอยู่กับที่
