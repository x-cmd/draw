---
x-title: "아이콘 — 클라우드 아키텍처 다이어그램은 아이콘을 원한다"
x-desc: "x-cmd/draw 아이콘 모음: mingrammer/diagrams의 열린 아이콘(Apache-2.0)을 data URI로 넣습니다. 아키텍처 노드는 아이콘을 달 수 있습니다(`n=…;aws:ec2`)."
x-sidebar: "아이콘"
x-keywords: "아이콘, icons, diagrams, aws, azure, gcp, 아키텍처, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw 아이콘"
      inLanguage: "ko"
      about: "x-cmd/draw 07-icons"
---

# 아이콘 — 클라우드 아키텍처 다이어그램은 아이콘을 원한다

클라우드 아키텍처 다이어그램은 AWS / Azure / GCP를 그립니다. **아이콘이
없으면 읽는 이는 상자가 무엇인지 가리지 못합니다** — «API라고 적힌 상자»와
«Lambda의 주황 표식이 있는 상자»는 다릅니다.

아이콘은
[mingrammer/diagrams](https://github.com/mingrammer/diagrams)의 열린 모음에서
옵니다(Apache-2.0). 흔한 것 62개를 48×48로 줄이고, 팔레트로 양자화하고,
**data URI로 넣었습니다** — 그래서 SVG와 PNG가 둘 다 지니며, 밖으로 가져오지
않고 망도 필요 없습니다.

## 쓰는 법

노드 문법에 선택 칸이 하나 늘었습니다.
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

아이콘은 타입 표식이 있던 자리에 앉습니다(왼쪽 위 작은 네모) — 아이콘이
있으면 타입 글자는 없습니다.

> 아이콘 칸은 부제와 위치의 앞이나 뒤에 둘 수 있습니다. `aws:ec2`처럼 보이면
> 아이콘, `r0c1`처럼 보이면 위치, 나머지는 부제입니다.

## 안에 있는 것

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

더 필요하면, 모음은 열려 있고
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
가 아이콘마다 한 줄을 더 받습니다 — 받아 오고, 48×48로 줄이고, 양자화하고,
`src/render/icons.ts`를 다시 만듭니다.

## 예

AWS 위의 세 층 웹 앱:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

보여 주는 페이지에 더 있습니다: [클라우드 아키텍처 — 실재하는 설계 다섯](https://www.x-cmd.com/draw/docs/cloud-architecture).

## 큰 아이콘판: `/draw/cloud`

[diagrams](https://github.com/mingrammer/diagrams)가 알린, 포스터 같은
클라우드 아키텍처 다이어그램 — 노드가 상자가 아니라 아이콘 자체 — 에는
다른 주소를 씁니다.

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![클라우드 아키텍처, 큰 아이콘](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

`/draw/arch2`와 다른 점은 둘입니다. 노드는 이름이 아래 있는 64px 아이콘이고,
변은 아이콘에 붙습니다(그래서 이름을 가로지르지 않습니다). `n=` `e=` `b=`
문법은 같습니다.

## 주고받음

- **62개이지, 이천 개가 아닙니다.** 모음에는 서비스 아이콘이 수천 있습니다.
  다 넣으면 보관소가 부풉니다. 흔한 것이 먼저이고, 더하는 일은 그 프로그램의
  한 줄입니다.
- **넣은 것이지, 이은 것이 아닙니다.** 링크면 SVG는 작게 남지만, PNG 출력은
  아이콘을 잃습니다(resvg는 가지러 가지 않습니다) — 그리고 README에 들어가는
  것은 PNG입니다. 넣으면 SVG마다 몇 KB가 듭니다.
- **48×48, 팔레트.** 원본은 512×512 PNG입니다(수십 KB). 48×48로 줄이고
  양자화하면 아이콘 하나가 약 2KB — 열 노드 그림에 이십 KB가 더, 그 정도면
  됩니다.
