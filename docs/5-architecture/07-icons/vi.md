---
x-title: "Biểu tượng — sơ đồ kiến trúc đám mây cần biểu tượng"
x-desc: "Thư viện biểu tượng của x-cmd/draw: biểu tượng mở từ mingrammer/diagrams (Apache-2.0), nhúng thành data URI; nút kiến trúc có thể mang một biểu tượng (`n=…;aws:ec2`)."
x-sidebar: "biểu tượng"
x-keywords: "biểu tượng, icons, diagrams, aws, azure, gcp, kiến trúc, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw biểu tượng"
      inLanguage: "vi"
      about: "x-cmd/draw 07-icons"
---

# Biểu tượng — sơ đồ kiến trúc đám mây cần biểu tượng

Sơ đồ kiến trúc đám mây là về AWS / Azure / GCP. **Không có biểu tượng thì
người đọc không phân biệt được các hộp** — «một hộp ghi API» và «một hộp mang
hình cam của Lambda» không phải một thứ.

Biểu tượng lấy từ thư viện mở trong
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0).
Phần thường gặp được lấy: 62 cái, thu về 48×48, lượng tử hóa vào một bảng màu
và **nhúng thành data URI** — nên SVG và PNG đều mang chúng, không lấy từ
ngoài và không cần mạng.

## Cách dùng

Cú pháp nút thêm một trường tùy chọn:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Biểu tượng nằm ở chỗ huy hiệu kiểu (ô vuông nhỏ góc trên bên trái) — có
biểu tượng thì không còn chữ cái kiểu.

> Trường biểu tượng có thể đứng trước hoặc sau phụ đề và vị trí: cái trông
> như `aws:ec2` là biểu tượng, cái trông như `r0c1` là vị trí, phần còn lại là
> phụ đề.

## Bên trong có gì

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Cần thêm? Thư viện là mở, và
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
nhận thêm một dòng cho mỗi biểu tượng — tải về, thu về 48×48, lượng tử hóa,
rồi sinh lại `src/render/icons.ts`.

## Ví dụ

Một ứng dụng web ba tầng trên AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Thêm ở trang trưng bày: [Kiến trúc đám mây — năm thiết kế thật](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Bản biểu tượng lớn: `/draw/cloud`

Với sơ đồ kiến trúc đám mây kiểu áp phích mà
[diagrams](https://github.com/mingrammer/diagrams) làm nổi tiếng — nút là
biểu tượng, không phải hộp — hãy dùng địa chỉ kia:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Kiến trúc đám mây, biểu tượng lớn](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Hai chỗ khác `/draw/arch2`: nút là biểu tượng 64px với tên ở dưới, và các
cạnh bám vào biểu tượng (nên không bao giờ cắt qua một tên). Cú pháp `n=`
`e=` `b=` giống hệt.

## Đánh đổi

- **62 biểu tượng, không phải hai nghìn.** Thư viện có hàng nghìn biểu tượng
  dịch vụ; lấy hết sẽ làm kho phình ra. Phần thường gặp đi trước, thêm nữa là
  một dòng của chương trình đó.
- **Nhúng, không liên kết.** Một liên kết giữ SVG nhỏ, nhưng đầu ra PNG sẽ
  mất biểu tượng (resvg không đi lấy) — mà PNG mới là thứ vào README. Nhúng tốn
  vài KB mỗi SVG.
- **48×48, bảng màu.** Nguồn là PNG 512×512 (vài chục KB); thu về 48×48 và
  lượng tử hóa, một biểu tượng khoảng 2KB — thêm hai mươi KB cho sơ đồ mười
  nút, mức đó ổn.
