---
x-title: "アイコン — クラウドのアーキテクチャ図にはアイコンが要る"
x-desc: "x-cmd/draw のアイコン集: mingrammer/diagrams のオープンなアイコン（Apache-2.0）を data URI として埋め込みます。アーキテクチャのノードはアイコンを持てます（`n=…;aws:ec2`）。"
x-sidebar: "アイコン"
x-keywords: "アイコン, icons, diagrams, aws, azure, gcp, アーキテクチャ, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw アイコン"
      inLanguage: "ja"
      about: "x-cmd/draw 07-icons"
---

# アイコン — クラウドのアーキテクチャ図にはアイコンが要る

クラウドのアーキテクチャ図が描くのは AWS / Azure / GCP です。**アイコンが
無いと、読み手は箱が何なのか見分けられません** — 「API と書いた箱」と
「Lambda の橙色の印が付いた箱」は別物です。

アイコンは
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) のオープンな
集から取りました（Apache-2.0）。よく使う 62 個を、48×48 に縮め、パレットへ
量子化し、**data URI として埋め込みます** — だから SVG も PNG もそれを持ち、
外へ取りに行かず、ネットワークも要りません。

## 使い方

ノードの書き方に、任意の欄が 1 つ増えます。
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

アイコンは型の印の場所に乗ります（左上の小さい四角）— アイコンがあると
型の文字はありません。

> アイコンの欄は、副題や位置の前でも後でも置けます。`aws:ec2` に見えるものが
> アイコン、`r0c1` に見えるものが位置、それ以外が副題です。

## 中身

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

もっと欲しいときは、集はオープンで、
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
がアイコン 1 つにつき 1 行を受けます — 取り寄せ、48×48 に縮め、量子化し、
`src/render/icons.ts` を作り直します。

## 例

AWS 上の三層ウェブアプリ:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

実例のページに続きます: [クラウドのアーキテクチャ — 実在する五つの設計](https://www.x-cmd.com/draw/docs/cloud-architecture)。

## 大きいアイコン版: `/draw/cloud`

[diagrams](https://github.com/mingrammer/diagrams) が広めた、ポスターのような
クラウドのアーキテクチャ図 — ノードは箱ではなくアイコンそのもの — には、
もう一方のアドレスを使います。

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![クラウドのアーキテクチャ、大きいアイコン](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

`/draw/arch2` との違いは二つです。ノードは 64px のアイコンで名前がその下に
あり、辺はアイコンに付きます（だから名前を横切らない）。`n=` `e=` `b=` の
書き方は同じです。

## 引き換え

- **62 個であって、二千個ではない。** 集にはサービスのアイコンが何千もあります。
  全部入れると保管庫が膨らみます。よく使うものから入れ、足すのはそのプログラムの
  1 行です。
- **埋め込みであって、リンクではない。** リンクなら SVG は小さく済みますが、
  PNG の出力はアイコンを失います（resvg は取りに行かない）— そして README に
  入るのは PNG です。埋め込みは SVG ごとに数 KB かかります。
- **48×48、パレット。** 元は 512×512 の PNG（数十 KB）です。48×48 に縮めて
  量子化すると、アイコン 1 つが約 2KB — 十ノードの図で二十 KB 増、これで足ります。
