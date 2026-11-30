---
x-title: "Pictograme — o diagramă de arhitectură în nor le cere"
x-desc: "Bibliotecă de pictograme x-cmd/draw: pictogramele deschise din mingrammer/diagrams (Apache-2.0), încorporate ca data URI; nodurile de arhitectură pot purta o pictogramă (`n=…;aws:ec2`)."
x-sidebar: "pictograme"
x-keywords: "pictograme, icons, diagrams, aws, azure, gcp, arhitectură, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw pictograme"
      inLanguage: "ro"
      about: "x-cmd/draw 07-icons"
---

# Pictograme — o diagramă de arhitectură în nor le cere

O diagramă de arhitectură în nor este despre AWS / Azure / GCP. **Fără
pictograme cititorul nu distinge ce sunt casetele** — „o casetă cu eticheta
API” și „o casetă cu semnul portocaliu al lui Lambda” nu sunt același lucru.

Pictogramele vin din biblioteca deschisă din
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0). S-au
luat cele obișnuite: 62, reduse la 48×48, cuantizate pe o paletă și
**încorporate ca data URI** — astfel SVG și PNG le poartă pe amândouă, fără
cerere externă și fără rețea.

## Cum se folosesc

Sintaxa nodului capătă un câmp opțional:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Pictograma stă unde este marca de tip (pătrățelul acela din colțul stânga
sus) — cu pictogramă nu mai este litera tipului.

> Câmpul pictogramei poate sta înainte sau după subtitlu și poziție: ce arată
> ca `aws:ec2` este pictograma, ce arată ca `r0c1` este poziția, iar restul
> este subtitlul.

## Ce este înăuntru

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Trebuie mai multe? Biblioteca este deschisă, iar
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
ia încă o linie pe pictogramă — descarcă, reduce la 48×48, cuantizează și
regenerează `src/render/icons.ts`.

## Exemplu

O aplicație web pe trei straturi pe AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Mai mult pe pagina de mostră: [Arhitectură în nor — cinci proiecte reale](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Varianta cu pictograme mari: `/draw/cloud`

Pentru diagramele de arhitectură în nor, în stil de afiș, pe care le-a făcut
cunoscute [diagrams](https://github.com/mingrammer/diagrams) — nodul este
pictograma, nu o casetă — se folosește celălalt punct de acces:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Arhitectură în nor, pictograme mari](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Două deosebiri față de `/draw/arch2`: nodul este o pictogramă de 64px cu
numele dedesubt, iar muchiile se prind de pictogramă (așa că nu traversează
niciodată un nume). Sintaxa `n=` `e=` `b=` este aceeași.

## Compromisuri

- **62 de pictograme, nu două mii.** Biblioteca are mii de pictograme de
  serviciu; luarea tuturor ar umfla depozitul. Întâi vin cele obișnuite, iar a
  mai adăuga este o linie din acel program.
- **Încorporate, nu legate.** O legătură ar ține SVG-ul mic, dar ieșirea PNG
  ar pierde pictogramele (resvg nu le aduce) — iar PNG este cel care ajunge
  într-un README. Încorporarea costă câțiva KB pe fiecare SVG.
- **48×48, paletă.** Sursele sunt PNG de 512×512 (zeci de KB); redusă la
  48×48 și cuantizată, o pictogramă are cam 2KB — douăzeci de KB în plus la o
  diagramă cu zece noduri, ceea ce este în regulă.
