---
x-title: สถาปัตยกรรม 3 มิติ — แกนความสูงคือ “กระแสไปจบที่ไหน”
x-desc: 'สถาปัตยกรรม 3 มิติของ x-cmd/draw (`/draw/arch3d`): ไวยากรณ์ `n=`/`e=`/`b=` ชุดเดียวกับ arch2 วาดเป็นฉาก 3 มิติที่หมุนได้ แกนความสูงคือความลึกของกระแส — ต้นทางอยู่บน สุดทางอยู่ล่าง ชั้นคำนวณจากเส้นเชื่อม พารามิเตอร์: `view=flat` สำหรับแบบแบน, `bstyle=`/`planes=`/`aux=` สำหรับเส้นนำ'
x-sidebar: สถาปัตยกรรม 3 มิติ
x-keywords: 'แผนภาพสถาปัตยกรรม 3 มิติ, แผนภาพไอโซเมตริก, draw, svg, arch3d, สถาปัตยกรรม'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'สถาปัตยกรรม 3 มิติของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 08-arch3d'
---

# สถาปัตยกรรม 3 มิติ — แกนความสูงคือ “กระแสไปจบที่ไหน”

`/draw/arch3d` คือพี่น้องสามมิติของ `/draw/arch2`: โหนด `n=` เส้นเชื่อม `e=` และกลุ่ม `b=` ชุดเดียวกัน แต่ภาพเป็น **ฉาก 3 มิติแบบไอโซเมตริก** — แต่ละโหนดเป็นแผ่นสี่เหลี่ยม มีไอคอนบนแผ่น และป้ายอยู่ข้างใต้

สิ่งที่ต่างจากแบบแบนอย่างชัดคือ **แกนความสูง** ไม่ใช่ของตกแต่ง: มันบอกว่ากระแสไปจบที่ไหน เอนจินหยิบแต่ละส่วนที่เชื่อมถึงกัน ตัดวงวน แล้วเดินตามเส้นทางที่ยาวที่สุด ต้นทาง (มีแต่เส้นออก) ลอยอยู่บน (SOURCE) สุดทาง (มีแต่เส้นเข้า) นั่งอยู่ล่าง (SINK) ที่เหลืออยู่ตรงกลาง (MID) เมื่อซ้อนกัน แผนภาพอ่านได้ว่า “คำขอเข้าตรงไหน และไปตกที่ไหน”

SVG แบบนิ่งเป็นมุมไอโซเมตริกเดียวจากกล้องปริยาย บน[หน้า explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) คุณหมุนฉากเดียวกันนี้ด้วยเมาส์ได้

## พารามิเตอร์

| พารามิเตอร์ | ความหมาย |
| --- | --- |
| `n=` | โหนด: `id;type;label[;sub][;pos][;icon]` (ชนิด: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`) ใส่ซ้ำได้ |
| `e=` | เส้นเชื่อม: `from;to[;label][;main\|dash]` ใส่ซ้ำได้ |
| `b=` | กลุ่ม: `label;id id …` ใส่ซ้ำได้ |
| `view=flat` | ข้ามฉาก 3 มิติ แล้ววาดแบบแบน (ระนาบละชั้น วางเรียงกัน) |
| `bstyle=` | เส้นนำของกลุ่ม: `plain` (ปริยาย มีแค่ป้าย) / `tint` / `dash` |
| `planes=1` | วาดระนาบของแต่ละชั้น (ปิดไว้เป็นปริยาย) |
| `aux=1` | ตารางพื้นและโครงลวดของกลุ่ม (ปิดไว้เป็นปริยาย) |

**ช่องตำแหน่งของโหนดถูกละเว้นในแบบ 3 มิติ** — ชั้นถูกอนุมานจากเส้นเชื่อม ไม่ได้วางด้วยมือ `r0c1` ไม่มีผล ช่องที่หก `icon` ใช้ได้: เขียน `provider:name` (เช่น `aws:cloudfront`) แล้วไอคอนผู้ให้บริการที่ตรงกันจะถูกวาดบนแผ่น (ชุดไอคอนมากับบริการ)

## ตัวอย่าง

### สามชั้นบน AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · สามชั้นบน AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

จุดเข้า (`igw`, `cf`) ถูกยกขึ้นชั้นบนสุด และที่เก็บข้อมูล (`rds`, `redis`) จมลงล่าง — ไม่ต้องมีคำบรรยาย ทิศของคำขอเห็นได้ในพริบตา

### API แบบไม่ใช้เซิร์ฟเวอร์

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API แบบไม่ใช้เซิร์ฟเวอร์](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### ท่อข้อมูล

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · ท่อข้อมูล](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## ข้อจำกัด

- **ตำแหน่งถูกละเว้น** ชั้นถูกคำนวณต่อส่วนที่เชื่อมถึงกัน (ตัดวงวน เดินเส้นทางที่ยาวที่สุด) ถ้าจะย้ายโหนดไปอีกชั้น ให้แก้เส้นเชื่อม ไม่ใช่พิกัด
- **ภาพนิ่งเป็นมุมมองเดียวที่ตรึงไว้** SVG เป็นกล้องไอโซเมตริกปริยายเสมอ ถ้าจะหมุน ให้ใช้หน้า explore (มันฉายฉากเดิมอีกครั้งด้วยกล้องที่ขยับได้)
- **เส้นนำปิดไว้ทั้งหมดเป็นปริยาย** `bstyle=`, `planes=` และ `aux=` วาดกรอบกลุ่ม ระนาบชั้น และตารางพื้น — เปิดเมื่อภาพตั้งใจจะอธิบายการจัดวางเอง
- **แต่ละส่วนที่เชื่อมถึงกันแบ่งชั้นของตัวเอง** ถ้ากราฟมีชิ้นที่ไม่ได้ต่อกัน แต่ละชิ้นได้กองต้นทาง/กลาง/สุดทางของตัวเอง — ชิ้นเหล่านั้นไม่ได้เสมอกันตามความสูง

## ต่างจากชนิดอื่นอย่างไร

- **`/draw/arch2`, `/draw/archmap`** — ไวยากรณ์ `n=`/`e=`/`b=` ชุดเดียวกันใน 2 มิติ: กล่อง ป้าย การเดินสายตั้งฉาก ใช้แบบแบนสำหรับพิมพ์และเนื้อเอกสาร ใช้แบบ 3 มิติเมื่ออยากแสดง “กระแสไปจบที่ไหน” `view=flat` วาดกราฟเดียวกันเป็นระนาบแบนละชั้น วางเรียงกัน — สะดวกเวลาเทียบตรง ๆ
- **`/draw/seq`** — แผนภาพลำดับพูดถึง “ใครทำเมื่อไร” สถาปัตยกรรม 3 มิติพูดถึง “ใครอยู่ต้นน้ำ ใครอยู่ปลายน้ำ” — อันหนึ่งเป็นแกนเวลา อีกอันเป็นแกนความลึกของกระแส

มีอีกในแกลเลอรี: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
