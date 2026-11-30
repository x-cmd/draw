---
x-title: "Symbole — ein Cloud-Architekturdiagramm braucht Symbole"
x-desc: "Symbolbibliothek von x-cmd/draw: die quelloffenen Symbole aus mingrammer/diagrams (Apache-2.0), als data URIs eingebettet; Architekturknoten können ein Symbol tragen (`n=…;aws:ec2`)."
x-sidebar: "Symbole"
x-keywords: "Symbole, icons, diagrams, aws, azure, gcp, Architektur, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw Symbole"
      inLanguage: "de"
      about: "x-cmd/draw 07-icons"
---

# Symbole — ein Cloud-Architekturdiagramm braucht Symbole

Ein Cloud-Architekturdiagramm handelt von AWS / Azure / GCP. **Ohne Symbole
erkennt der Leser nicht, was die Kästen sind** — „ein Kasten mit der Aufschrift
API“ und „ein Kasten mit dem orangefarbenen Zeichen von Lambda“ sind nicht
dasselbe.

Die Symbole stammen aus der quelloffenen Bibliothek in
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0).
Genommen wurden die gängigen: 62, auf 48×48 skaliert, auf eine Palette
quantisiert und **als data URIs eingebettet** — SVG und PNG tragen sie beide,
ohne externen Abruf und ohne Netz.

## So wird es benutzt

Die Knotensyntax bekommt ein optionales Feld dazu:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

Das Symbol sitzt dort, wo die Typmarke ist (das kleine Quadrat oben links) —
mit Symbol gibt es keinen Typbuchstaben.

> Das Symbolfeld kann vor oder nach Untertitel und Position stehen: was wie
> `aws:ec2` aussieht, ist das Symbol, was wie `r0c1` aussieht, ist die Position,
> und alles andere ist der Untertitel.

## Was enthalten ist

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Mehr davon? Die Bibliothek ist quelloffen, und
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
nimmt je Symbol eine weitere Zeile — es lädt herunter, skaliert auf 48×48,
quantisiert und erzeugt `src/render/icons.ts` neu.

## Beispiel

Eine Webanwendung in drei Schichten auf AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Mehr auf der Beispielseite: [Cloud-Architektur — fünf echte Entwürfe](https://www.x-cmd.com/draw/docs/cloud-architecture).

## Die Fassung mit großen Symbolen: `/draw/cloud`

Für die plakatartigen Cloud-Architekturdiagramme, die
[diagrams](https://github.com/mingrammer/diagrams) bekannt gemacht hat — der
Knoten ist das Symbol, kein Kasten — den anderen Endpunkt nehmen:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Cloud-Architektur, große Symbole](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Zwei Unterschiede zu `/draw/arch2`: der Knoten ist ein Symbol von 64px mit
dem Namen darunter, und die Kanten setzen am Symbol an (sie kreuzen also nie
einen Namen). Die Syntax von `n=` `e=` `b=` ist dieselbe.

## Abwägungen

- **62 Symbole, nicht zweitausend.** Die Bibliothek hat Tausende von
  Dienstsymbolen; alle zu nehmen würde das Depot aufblähen. Die gängigen kommen
  zuerst, und weitere sind eine Zeile in dem Programm.
- **Eingebettet, nicht per Verweis.** Ein Verweis hielte das SVG klein, aber die
  PNG-Ausgabe verlöre die Symbole (resvg holt sie nicht) — und das PNG ist das,
  was in einem README landet. Das Einbetten kostet ein paar KB je SVG.
- **48×48, Palette.** Die Quellen sind PNGs mit 512×512 (einige zehn KB); auf
  48×48 skaliert und quantisiert ist ein Symbol etwa 2KB — zwanzig KB mehr für
  ein Diagramm mit zehn Knoten, das geht.
