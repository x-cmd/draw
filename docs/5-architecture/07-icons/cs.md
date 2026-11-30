---
x-title: "Ikony — diagram architektury v cloudu je chce"
x-desc: "Knihovna ikon x-cmd/draw: otevřené ikony z mingrammer/diagrams (Apache-2.0), vložené jako data URI; uzly architektury mohou nést ikonu (`n=…;aws:ec2`)."
x-sidebar: "ikony"
x-keywords: "ikony, icons, diagrams, aws, azure, gcp, architektura, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw ikony"
      inLanguage: "cs"
      about: "x-cmd/draw 07-icons"
---

# Ikony — diagram architektury v cloudu je chce

Diagram architektury v cloudu je o AWS / Azure / GCP. **Bez ikon čtenář
nepozná, co ty rámečky jsou** — „rámeček s nápisem API“ a „rámeček s oranžovým
znakem Lambda“ není totéž.

Ikony pocházejí z otevřené knihovny v
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0).
Vzaly se běžné: 62, zmenšené na 48×48, kvantované na paletu a **vložené jako
data URI** — SVG i PNG je nesou obě, bez vnějšího stažení a bez sítě.

## Jak se používají

Syntaxe uzlu dostane jedno volitelné pole:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Ikona sedí tam, kde je značka typu (ten malý čtvereček vlevo nahoře) — s
ikonou není písmeno typu.

> Pole ikony může být před titulkem i pozicí, nebo za nimi: co vypadá jako
> `aws:ec2`, je ikona, co vypadá jako `r0c1`, je pozice, a všechno ostatní je
> titulek.

## Co je uvnitř

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Je jich málo? Knihovna je otevřená a
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
bere na každou ikonu jeden řádek navíc — stáhne, zmenší na 48×48, kvantuje a
znovu vygeneruje `src/render/icons.ts`.

## Příklad

Třívrstvá webová aplikace na AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Víc na stránce ukázek: [Architektura v cloudu — pět skutečných návrhů](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Verze s velkými ikonami: `/draw/cloud`

Na plakátové diagramy architektury v cloudu, které proslavil
[diagrams](https://github.com/mingrammer/diagrams) — uzel je ikona, ne rámeček
— se bere druhý koncový bod:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Architektura v cloudu, velké ikony](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Dva rozdíly proti `/draw/arch2`: uzel je ikona 64px se jménem pod ní a hrany
se připojují k ikoně (takže nikdy nekříží jméno). Syntaxe `n=` `e=` `b=` je
stejná.

## Ústupky

- **62 ikon, ne dva tisíce.** Knihovna má tisíce ikon služeb; vzít je
  všechny by nafouklo úložiště. Nejdřív jdou běžné a přidat další je jeden
  řádek toho programu.
- **Vložené, ne odkazované.** Odkaz by nechal SVG malé, ale výstup PNG by o
  ikony přišel (resvg je nenačítá) — a PNG je to, co skončí v README. Vložení
  stojí pár KB na každé SVG.
- **48×48, paleta.** Zdroje jsou PNG 512×512 (desítky KB); po zmenšení na
  48×48 a kvantování má jedna ikona asi 2KB — o dvacet KB víc u diagramu s
  deseti uzly, což stačí.
