---
x-title: "Ikony — diagram architektury w chmurze ich chce"
x-desc: "Biblioteka ikon x-cmd/draw: otwarte ikony z mingrammer/diagrams (Apache-2.0), osadzone jako data URI; węzły architektury mogą nieść ikonę (`n=…;aws:ec2`)."
x-sidebar: "ikony"
x-keywords: "ikony, icons, diagrams, aws, azure, gcp, architektura, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw ikony"
      inLanguage: "pl"
      about: "x-cmd/draw 07-icons"
---

# Ikony — diagram architektury w chmurze ich chce

Diagram architektury w chmurze jest o AWS / Azure / GCP. **Bez ikon czytelnik
nie pozna, czym są ramki** — „ramka z napisem API” i „ramka z pomarańczowym
znakiem Lambda” to nie to samo.

Ikony pochodzą z otwartej biblioteki w
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0).
Wzięto zwykłe: 62, zmniejszone do 48×48, skwantowane do palety i **osadzone
jako data URI** — SVG i PNG niosą je oba, bez zewnętrznego pobrania i bez
sieci.

## Jak się ich używa

Składnia węzła dostaje jedno pole opcjonalne:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Ikona siada tam, gdzie jest znaczek typu (ten mały kwadrat w lewym górnym
rogu) — przy ikonie nie ma litery typu.

> Pole ikony może stać przed podpisem i pozycją albo za nimi: to, co wygląda
> jak `aws:ec2`, jest ikoną, to, co wygląda jak `r0c1`, jest pozycją, a
> wszystko inne jest podpisem.

## Co jest w środku

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Potrzeba więcej? Biblioteka jest otwarta, a
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
bierze jeden wiersz więcej na ikonę — pobiera, zmniejsza do 48×48, kwantuje i
generuje na nowo `src/render/icons.ts`.

## Przykład

Trójwarstwowa aplikacja webowa na AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Więcej na stronie pokazów: [Architektura w chmurze — pięć prawdziwych projektów](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Wersja z dużymi ikonami: `/draw/cloud`

Do plakatowych diagramów architektury w chmurze, które rozsławił
[diagrams](https://github.com/mingrammer/diagrams) — węzeł jest ikoną, nie
ramką — bierze się drugi adres:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Architektura w chmurze, duże ikony](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Dwie różnice wobec `/draw/arch2`: węzeł to ikona 64px z nazwą pod spodem, a
krawędzie zaczepiają się o ikonę (więc nigdy nie przecinają nazwy). Składnia
`n=` `e=` `b=` jest taka sama.

## Kompromisy

- **62 ikony, nie dwa tysiące.** Biblioteka ma tysiące ikon usług; wzięcie
  wszystkich rozdęłoby repozytorium. Najpierw idą zwykłe, a dodanie kolejnej to
  jeden wiersz tego programu.
- **Osadzone, nie podlinkowane.** Łącze zostawiłoby SVG małe, ale wyjście PNG
  zgubiłoby ikony (resvg ich nie pobiera) — a PNG jest tym, co ląduje w README.
  Osadzenie kosztuje kilka KB na każde SVG.
- **48×48, paleta.** Źródła to PNG 512×512 (dziesiątki KB); po zmniejszeniu
  do 48×48 i kwantowaniu jedna ikona ma około 2KB — dwadzieścia KB więcej przy
  diagramie o dziesięciu węzłach, i to wystarcza.
