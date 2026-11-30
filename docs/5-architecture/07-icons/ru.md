---
x-title: "Значки — диаграмме архитектуры в облаке они нужны"
x-desc: "Библиотека значков x-cmd/draw: открытые значки из mingrammer/diagrams (Apache-2.0), встроенные как data URI; узлы архитектуры могут нести значок (`n=…;aws:ec2`)."
x-sidebar: "значки"
x-keywords: "значки, icons, diagrams, aws, azure, gcp, архитектура, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw значки"
      inLanguage: "ru"
      about: "x-cmd/draw 07-icons"
---

# Значки — диаграмме архитектуры в облаке они нужны

Диаграмма архитектуры в облаке — про AWS / Azure / GCP. **Без значков
читатель не отличит, что это за рамки** — «рамка с надписью API» и «рамка с
оранжевым знаком Lambda» не одно и то же.

Значки взяты из открытой библиотеки в
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0).
Взяты обычные: 62, уменьшены до 48×48, квантованы в палитру и **встроены как
data URI** — SVG и PNG несут их оба, без внешнего запроса и без сети.

## Как пользоваться

Синтаксис узла получает одно необязательное поле:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Значок садится туда, где метка типа (тот маленький квадрат слева сверху) —
со значком нет буквы типа.

> Поле значка может стоять до подзаголовка и позиции или после: то, что
> похоже на `aws:ec2`, — значок, то, что похоже на `r0c1`, — позиция, а всё
> остальное — подзаголовок.

## Что внутри

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Нужно больше? Библиотека открыта, и
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
берёт ещё одну строку на значок — скачивает, уменьшает до 48×48, квантует и
заново собирает `src/render/icons.ts`.

## Пример

Трёхслойное веб-приложение на AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Ещё на странице показа: [Архитектура в облаке — пять настоящих схем](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Вариант с крупными значками: `/draw/cloud`

Для плакатных диаграмм архитектуры в облаке, которые прославил
[diagrams](https://github.com/mingrammer/diagrams) — узел это значок, не
рамка — берут другой адрес:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Архитектура в облаке, крупные значки](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Два отличия от `/draw/arch2`: узел — значок 64px с именем под ним, а рёбра
крепятся к значку (поэтому никогда не пересекают имя). Синтаксис `n=` `e=`
`b=` тот же.

## Уступки

- **62 значка, не две тысячи.** В библиотеке тысячи значков служб; взять
  все — раздует хранилище. Сначала идут обычные, а добавить ещё — одна строка
  этой программы.
- **Встроены, не связаны ссылкой.** Ссылка оставила бы SVG маленьким, но
  выход PNG потерял бы значки (resvg их не забирает) — а PNG как раз попадает
  в README. Встраивание стоит несколько KB на каждый SVG.
- **48×48, палитра.** Источники — PNG 512×512 (десятки KB); после уменьшения
  до 48×48 и квантования один значок около 2KB — на двадцать KB больше у
  диаграммы из десяти узлов, и это нормально.
