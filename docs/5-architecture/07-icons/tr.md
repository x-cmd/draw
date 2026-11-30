---
x-title: "Simgeler — bir bulut mimarisi diyagramı simge ister"
x-desc: "x-cmd/draw simge kitaplığı: mingrammer/diagrams içindeki açık simgeler (Apache-2.0), data URI olarak gömülü; mimari düğümler bir simge taşıyabilir (`n=…;aws:ec2`)."
x-sidebar: "simgeler"
x-keywords: "simgeler, icons, diagrams, aws, azure, gcp, mimari, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw simgeler"
      inLanguage: "tr"
      about: "x-cmd/draw 07-icons"
---

# Simgeler — bir bulut mimarisi diyagramı simge ister

Bir bulut mimarisi diyagramı AWS / Azure / GCP hakkındadır. **Simge
olmadan okur kutuların ne olduğunu ayırt edemez** — «üstü API yazılı bir
kutu» ile «Lambda'nın turuncu işaretini taşıyan bir kutu» aynı şey değildir.

Simgeler
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) içindeki açık
kitaplıktan gelir (Apache-2.0). Yaygın olanlar alındı: 62 tane, 48×48'e
ölçeklendi, bir palete nicelendi ve **data URI olarak gömüldü** — böylece SVG
de PNG de onları taşır, dışarıdan çekmeden ve ağ olmadan.

## Nasıl kullanılır

Düğüm sözdizimi isteğe bağlı bir alan daha kazanır:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Simge, tür rozetinin durduğu yere oturur (sol üstteki küçük kare) — simge
varken tür harfi yoktur.

> Simge alanı alt yazı ve konumun önünde ya da arkasında durabilir: `aws:ec2`
> gibi görünen simgedir, `r0c1` gibi görünen konumdur, geri kalan alt yazıdır.

## İçinde ne var

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Daha mı gerek? Kitaplık açıktır ve
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
her simge için bir satır daha alır — indirir, 48×48'e ölçekler, niceler ve
`src/render/icons.ts` dosyasını yeniden üretir.

## Örnek

AWS üzerinde üç katmanlı bir web uygulaması:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Vitrinde daha fazlası: [Bulut mimarisi — beş gerçek tasarım](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Büyük simgeli sürüm: `/draw/cloud`

[diagrams](https://github.com/mingrammer/diagrams) ile ünlenen, afiş
tarzı bulut mimarisi diyagramları için — düğüm kutu değil, simgenin kendisidir
— diğer adresi kullanın:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Bulut mimarisi, büyük simgeler](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

`/draw/arch2` ile iki fark: düğüm, altında adıyla 64px'lik bir simgedir ve
kenarlar simgeye bağlanır (böylece bir adın üzerinden geçmezler). `n=` `e=`
`b=` sözdizimi aynıdır.

## Ödünler

- **62 simge, iki bin değil.** Kitaplıkta binlerce hizmet simgesi vardır;
  hepsini almak depoyu şişirirdi. Önce yaygılar gelir, fazlasını eklemek o
  programda bir satırdır.
- **Gömülü, bağlı değil.** Bir bağ SVG'yi küçük tutardı, ama PNG çıktısı
  simgeleri yitirirdi (resvg onları çekmez) — README'ye giren de PNG'dir.
  Gömmek her SVG için birkaç KB tutar.
- **48×48, palet.** Kaynaklar 512×512 PNG'dir (onlarca KB); 48×48'e
  ölçeklenip nicelenince bir simge yaklaşık 2KB — on düğümlü bir diyagramda
  yirmi KB fazla, bu da yerindedir.
