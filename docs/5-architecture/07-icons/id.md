---
x-title: "Ikon — diagram arsitektur awan menginginkannya"
x-desc: "Pustaka ikon x-cmd/draw: ikon terbuka dari mingrammer/diagrams (Apache-2.0), disematkan sebagai data URI; simpul arsitektur dapat membawa ikon (`n=…;aws:ec2`)."
x-sidebar: "ikon"
x-keywords: "ikon, icons, diagrams, aws, azure, gcp, arsitektur, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw ikon"
      inLanguage: "id"
      about: "x-cmd/draw 07-icons"
---

# Ikon — diagram arsitektur awan menginginkannya

Diagram arsitektur awan adalah tentang AWS / Azure / GCP. **Tanpa ikon
pembaca tidak dapat membedakan kotak-kotak itu** — «kotak berlabel API» dan
«kotak dengan lambang jingga Lambda» bukan hal yang sama.

Ikon berasal dari pustaka terbuka di
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0).
Yang umum diambil: 62, diskalakan ke 48×48, dikuantisasi ke palet, dan
**disematkan sebagai data URI** — jadi SVG dan PNG sama-sama membawanya, tanpa
pengambilan luar dan tanpa jaringan.

## Cara memakai

Sintaks simpul mendapat satu bidang opsional:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Ikon mendarat di tempat lencana tipe (kotak kecil di sudut kiri atas) —
dengan ikon tidak ada huruf tipe.

> Bidang ikon boleh duduk sebelum atau sesudah subjudul dan posisi: yang
> berbentuk `aws:ec2` adalah ikon, yang berbentuk `r0c1` adalah posisi, dan
> yang lain adalah subjudul.

## Apa yang ada

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Perlu lebih banyak? Pustakanya terbuka, dan
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
menerima satu baris lagi per ikon — mengunduh, menskalakan ke 48×48,
mengkuantisasi, dan membuat ulang `src/render/icons.ts`.

## Contoh

Aplikasi web tiga lapis di AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Selebihnya di etalase: [Arsitektur awan — lima rancangan nyata](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Versi ikon besar: `/draw/cloud`

Untuk diagram arsitektur awan bergaya poster yang dimasyhurkan
[diagrams](https://github.com/mingrammer/diagrams) — simpulnya adalah ikon,
bukan kotak — pakai alamat yang lain:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Arsitektur awan, ikon besar](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Dua beda dari `/draw/arch2`: simpul adalah ikon 64px dengan nama di
bawahnya, dan sisi menempel pada ikon (jadi tidak pernah memotong nama).
Sintaks `n=` `e=` `b=` sama.

## Pertukaran

- **62 ikon, bukan dua ribu.** Pustaka punya ribuan ikon layanan; mengambil
  semuanya akan menggembungkan repositori. Yang umum didahulukan, dan menambah
  lagi adalah satu baris program itu.
- **Disematkan, bukan ditautkan.** Tautan akan membuat SVG tetap kecil, tetapi
  keluaran PNG kehilangan ikon (resvg tidak mengambilnya) — dan PNG-lah yang
  masuk ke README. Menyematkan berharga beberapa KB tiap SVG.
- **48×48, palet.** Sumbernya PNG 512×512 (puluhan KB); diskalakan ke 48×48
  dan dikuantisasi, satu ikon sekitar 2KB — dua puluh KB lebih untuk diagram
  sepuluh simpul, dan itu cukup.
