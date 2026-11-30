---
x-title: "Піктограми — діаграмі архітектури в хмарі вони потрібні"
x-desc: "Бібліотека піктограм x-cmd/draw: відкриті піктограми з mingrammer/diagrams (Apache-2.0), вбудовані як data URI; вузли архітектури можуть нести піктограму (`n=…;aws:ec2`)."
x-sidebar: "піктограми"
x-keywords: "піктограми, icons, diagrams, aws, azure, gcp, архітектура, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw піктограми"
      inLanguage: "uk"
      about: "x-cmd/draw 07-icons"
---

# Піктограми — діаграмі архітектури в хмарі вони потрібні

Діаграма архітектури в хмарі — про AWS / Azure / GCP. **Без піктограм
читач не відрізнить, що це за рамки** — «рамка з написом API» і «рамка з
помаранчевим знаком Lambda» не одне й те саме.

Піктограми взято з відкритої бібліотеки в
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0).
Взято звичайні: 62, зменшено до 48×48, квантовано в палітру і **вбудовано як
data URI** — SVG і PNG несуть їх обидва, без зовнішнього запиту і без мережі.

## Як користуватися

Синтаксис вузла отримує одне необов'язкове поле:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Піктограма сідає туди, де мітка типу (той маленький квадрат ліворуч
зверху) — з піктограмою немає літери типу.

> Поле піктограми може стояти до підзаголовка й позиції або після: те, що
> схоже на `aws:ec2`, — піктограма, те, що схоже на `r0c1`, — позиція, а все
> інше — підзаголовок.

## Що всередині

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Потрібно більше? Бібліотека відкрита, і
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
бере ще один рядок на піктограму — звантажує, зменшує до 48×48, квантує і
наново збирає `src/render/icons.ts`.

## Приклад

Тришаровий вебзастосунок на AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Ще на сторінці показу: [Архітектура в хмарі — п'ять справжніх схем](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Варіант із великими піктограмами: `/draw/cloud`

Для плакатних діаграм архітектури в хмарі, які уславив
[diagrams](https://github.com/mingrammer/diagrams) — вузол це піктограма, не
рамка — беруть іншу адресу:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Архітектура в хмарі, великі піктограми](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Дві відмінності від `/draw/arch2`: вузол — піктограма 64px з іменем під
ним, а ребра кріпляться до піктограми (тому ніколи не перетинають ім'я).
Синтаксис `n=` `e=` `b=` той самий.

## Поступки

- **62 піктограми, не дві тисячі.** У бібліотеці тисячі піктограм служб;
  взяти всі — роздує сховище. Спершу йдуть звичайні, а додати ще — один рядок
  цієї програми.
- **Вбудовані, не зв'язані посиланням.** Посилання лишило б SVG малим, але
  вихід PNG втратив би піктограми (resvg їх не забирає) — а PNG саме потрапляє
  в README. Вбудовування коштує кілька KB на кожен SVG.
- **48×48, палітра.** Джерела — PNG 512×512 (десятки KB); після зменшення
  до 48×48 і квантування одна піктограма близько 2KB — на двадцять KB більше в
  діаграми з десяти вузлів, і це нормально.
