---
x-title: Kiến trúc 3D — trục cao là “luồng kết thúc ở đâu”
x-desc: 'Kiến trúc 3D của x-cmd/draw (`/draw/arch3d`): cùng ngữ pháp `n=`/`e=`/`b=` với arch2, vẽ thành cảnh 3D xoay được. Trục cao là độ sâu của luồng — nguồn ở trên, đích ở dưới, tầng được tính từ các cạnh. Tham số: `view=flat` cho bản phẳng, `bstyle=`/`planes=`/`aux=` cho các đường dẫn.'
x-sidebar: kiến trúc 3D
x-keywords: 'sơ đồ kiến trúc 3D, sơ đồ đẳng cự, draw, svg, arch3d, kiến trúc'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'kiến trúc 3D của draw'
      inLanguage: 'vi'
      about: 'x-cmd/draw 08-arch3d'
---

# Kiến trúc 3D — trục cao là “luồng kết thúc ở đâu”

`/draw/arch3d` là anh em ba chiều của `/draw/arch2`: cùng nút `n=`, cạnh `e=` và nhóm `b=`, nhưng hình là một **cảnh 3D đẳng cự** — mỗi nút là một tấm vuông, biểu tượng trên tấm, nhãn ở bên dưới.

Khác biệt lớn so với bản phẳng là **trục cao**. Đó không phải trang trí: nó cho thấy luồng kết thúc ở đâu. Bộ máy lấy từng thành phần liên thông, phá vòng và đi theo đường dài nhất: nguồn (chỉ có cạnh đi ra) nổi lên trên (SOURCE), đích (chỉ có cạnh đi vào) ngồi ở dưới (SINK), phần còn lại ở giữa (MID). Xếp chồng, sơ đồ đọc được là “yêu cầu đi vào từ đâu và đáp xuống đâu”.

SVG tĩnh là một góc nhìn đẳng cự từ camera mặc định; trên [trang explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) bạn xoay cùng cảnh đó bằng chuột.

## Tham số

| tham số | ý nghĩa |
| --- | --- |
| `n=` | nút: `id;type;label[;sub][;pos][;icon]` (kiểu: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), lặp được |
| `e=` | cạnh: `from;to[;label][;main\|dash]`, lặp được |
| `b=` | nhóm: `label;id id …`, lặp được |
| `view=flat` | bỏ cảnh 3D và vẽ bản phẳng (mỗi tầng một mặt phẳng, đặt cạnh nhau) |
| `bstyle=` | đường dẫn nhóm: `plain` (mặc định, chỉ huy hiệu) / `tint` / `dash` |
| `planes=1` | vẽ mặt phẳng của mỗi tầng (mặc định tắt) |
| `aux=1` | lưới sàn và khung dây của nhóm (mặc định tắt) |

**Trường vị trí của nút bị bỏ qua ở bản 3D** — tầng được suy ra từ cạnh, không phải đặt tay; `r0c1` không làm gì cả. Trường thứ sáu `icon` vẫn chạy: hãy viết `provider:name` (ví dụ `aws:cloudfront`) và biểu tượng nhà cung cấp tương ứng được vẽ lên tấm (bộ biểu tượng đi kèm dịch vụ).

## Ví dụ

### Ba tầng trên AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · ba tầng trên AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Điểm vào (`igw`, `cf`) được nâng lên tầng trên cùng, kho dữ liệu (`rds`, `redis`) chìm xuống — không cần chú thích, hướng của yêu cầu thấy ngay.

### API không máy chủ

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API không máy chủ](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Đường ống dữ liệu

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · đường ống dữ liệu](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Giới hạn

- **Vị trí bị bỏ qua.** Tầng được tính theo từng thành phần liên thông (phá vòng, đi đường dài nhất); muốn chuyển nút sang tầng khác thì đổi cạnh, không đổi tọa độ.
- **Ảnh tĩnh là một góc nhìn cố định.** SVG luôn là camera đẳng cự mặc định; muốn xoay thì dùng trang explore (nó chiếu lại cùng cảnh bằng camera di chuyển được).
- **Đường dẫn mặc định đều tắt.** `bstyle=`, `planes=` và `aux=` vẽ khung nhóm, mặt phẳng tầng và lưới sàn — chỉ bật khi hình cần giải thích chính sự sắp xếp.
- **Mỗi thành phần liên thông tự xếp tầng.** Khi đồ thị có mảnh không nối nhau, mỗi mảnh có chồng nguồn/giữa/đích riêng — các mảnh không thẳng hàng theo chiều cao.

## Khác các loại khác thế nào

- **`/draw/arch2`, `/draw/archmap`** — cùng ngữ pháp `n=`/`e=`/`b=` ở 2D: hộp, huy hiệu, đi dây vuông góc. Dùng bản phẳng để in và để đặt trong thân tài liệu; dùng bản 3D khi muốn trình bày “luồng kết thúc ở đâu”. `view=flat` vẽ cùng đồ thị thành một mặt phẳng mỗi tầng, đặt cạnh nhau — tiện để so trực tiếp.
- **`/draw/seq`** — sơ đồ trình tự nói về “ai hành động khi nào”; kiến trúc 3D nói về “ai ở thượng nguồn, ai ở hạ nguồn” — một cái là trục thời gian, cái kia là trục độ sâu của luồng.

Thêm trong thư viện: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
