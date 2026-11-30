---
x-title: "ไอคอน — แผนภาพสถาปัตยกรรมบนคลาวด์ต้องการไอคอน"
x-desc: "คลังไอคอนของ x-cmd/draw: ไอคอนเปิดจาก mingrammer/diagrams (Apache-2.0) ฝังเป็น data URI โหนดสถาปัตยกรรมถือไอคอนได้ (`n=…;aws:ec2`)"
x-sidebar: "ไอคอน"
x-keywords: "ไอคอน, icons, diagrams, aws, azure, gcp, สถาปัตยกรรม, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw ไอคอน"
      inLanguage: "th"
      about: "x-cmd/draw 07-icons"
---

# ไอคอน — แผนภาพสถาปัตยกรรมบนคลาวด์ต้องการไอคอน

แผนภาพสถาปัตยกรรมบนคลาวด์พูดถึง AWS / Azure / GCP **ไม่มีไอคอน
ผู้อ่านแยกไม่ออกว่ากล่องคืออะไร** — «กล่องที่เขียนว่า API» กับ «กล่องที่มี
เครื่องหมายสีส้มของ Lambda» ไม่ใช่สิ่งเดียวกัน

ไอคอนมาจากคลังเปิดใน
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0)
เอาที่ใช้บ่อย: 62 รูป ย่อเป็น 48×48 ลดสีลงเป็นจานสี และ**ฝังเป็น data URI**
— ดังนั้น SVG และ PNG พกมันไปทั้งคู่ ไม่ดึงจากภายนอก และไม่ต้องใช้เครือข่าย

## วิธีใช้

วากยสัมพันธ์ของโหนดได้ช่องเลือกเพิ่มหนึ่งช่อง:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

ไอคอนลงตรงที่ป้ายชนิดอยู่ (สี่เหลี่ยมเล็กมุมซ้ายบน) — มีไอคอนแล้วไม่มีตัวอักษรชนิด

> ช่องไอคอนอยู่ก่อนหรือหลังคำบรรยายรองกับตำแหน่งก็ได้: สิ่งที่ดูเหมือน
> `aws:ec2` คือไอคอน สิ่งที่ดูเหมือน `r0c1` คือตำแหน่ง ที่เหลือคือคำบรรยายรอง

## มีอะไรอยู่

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

อยากได้เพิ่ม? คลังเปิดอยู่ และ
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
รับอีกหนึ่งบรรทัดต่อไอคอน — ดึงไฟล์ ย่อเป็น 48×48 ลดสี แล้วสร้าง
`src/render/icons.ts` ใหม่

## ตัวอย่าง

โปรแกรมเว็บสามชั้นบน AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

เพิ่มเติมในหน้าตัวอย่าง: [สถาปัตยกรรมบนคลาวด์ — แบบจริงห้าแบบ](https://www.x-cmd.com/draw/docs/cloud-architecture)

## รุ่นไอคอนใหญ่: `/draw/cloud`

สำหรับแผนภาพสถาปัตยกรรมบนคลาวด์แนวโปสเตอร์ที่
[diagrams](https://github.com/mingrammer/diagrams) ทำให้เป็นที่รู้จัก — โหนดคือ
ไอคอน ไม่ใช่กล่อง — ให้ใช้ที่อยู่อีกแห่ง:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![สถาปัตยกรรมบนคลาวด์ ไอคอนใหญ่](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

ต่างจาก `/draw/arch2` สองอย่าง: โหนดเป็นไอคอน 64px มีชื่ออยู่ใต้ และเส้นติดที่
ไอคอน (จึงไม่เคยตัดชื่อ) วากยสัมพันธ์ของ `n=` `e=` `b=` เหมือนกัน

## สิ่งที่แลก

- **62 ไอคอน ไม่ใช่สองพัน** คลังมีไอคอนบริการเป็นพัน ๆ การเอาทั้งหมดจะทำให้
  ที่เก็บบวม ใช้บ่อยมาก่อน และการเพิ่มคือหนึ่งบรรทัดของโปรแกรมนั้น
- **ฝัง ไม่โยง** การโยงจะทำให้ SVG เล็ก แต่ผล PNG จะไม่มีไอคอน (resvg ไม่ไป
  ดึง) — และ PNG คือสิ่งที่ลงใน README การฝังกินไม่กี่ KB ต่อ SVG
- **48×48 จานสี** ต้นทางเป็น PNG 512×512 (หลายสิบ KB) ย่อเป็น 48×48 แล้วลดสี
  ไอคอนหนึ่งรูปประมาณ 2KB — เพิ่มยี่สิบ KB สำหรับแผนภาพสิบโหนด ซึ่งพอรับได้
