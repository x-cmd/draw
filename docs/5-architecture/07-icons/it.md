---
x-title: "Icone — un diagramma di architettura nel cloud le vuole"
x-desc: "Raccolta di icone di x-cmd/draw: le icone aperte di mingrammer/diagrams (Apache-2.0), incorporate come data URI; i nodi di architettura possono portare un'icona (`n=…;aws:ec2`)."
x-sidebar: "icone"
x-keywords: "icone, icons, diagrams, aws, azure, gcp, architettura, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw icone"
      inLanguage: "it"
      about: "x-cmd/draw 07-icons"
---

# Icone — un diagramma di architettura nel cloud le vuole

Un diagramma di architettura nel cloud parla di AWS / Azure / GCP. **Senza
icone chi legge non distingue che cosa siano le caselle** — «una casella con
la scritta API» e «una casella con il glifo arancione di Lambda» non sono la
stessa cosa.

Le icone vengono dalla raccolta aperta in
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0). Si
sono prese quelle comuni: 62, ridotte a 48×48, quantizzate su una tavolozza e
**incorporate come data URI** — così SVG e PNG le portano entrambi, senza una
richiesta esterna e senza rete.

## Come si usano

La sintassi del nodo guadagna un campo facoltativo:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

L'icona sta dove c'è il contrassegno di tipo (quel quadratino in alto a
sinistra) — con l'icona non c'è la lettera del tipo.

> Il campo dell'icona può stare prima o dopo il sottotitolo e la posizione:
> ciò che sembra `aws:ec2` è l'icona, ciò che sembra `r0c1` è la posizione, e
> tutto il resto è il sottotitolo.

## Che cosa c'è

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Ne servono altre? La raccolta è aperta, e
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
prende una riga in più per icona — scarica, riduce a 48×48, quantizza e
rigenera `src/render/icons.ts`.

## Esempio

Un'applicazione web a tre strati su AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Altro nella vetrina: [Architettura nel cloud — cinque progetti reali](https://www.x-cmd.com/draw/docs/cloud-architecture).

## La versione a icone grandi: `/draw/cloud`

Per i diagrammi di architettura nel cloud in stile manifesto che
[diagrams](https://github.com/mingrammer/diagrams) ha reso famosi — dove il
nodo è l'icona, non una casella — si usa l'altro indirizzo:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Architettura nel cloud, icone grandi](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Due differenze rispetto a `/draw/arch2`: il nodo è un'icona di 64px con il
nome sotto, e gli archi si attaccano all'icona (così non attraversano mai un
nome). La sintassi di `n=` `e=` `b=` è identica.

## Compromessi

- **62 icone, non duemila.** La raccolta ha migliaia di icone di servizio;
  prenderle tutte gonfierebbe il deposito. Prima vengono quelle comuni, e
  aggiungerne è una riga di quel programma.
- **Incorporate, non collegate.** Un collegamento terrebbe piccolo l'SVG, ma
  l'uscita PNG perderebbe le icone (resvg non le va a prendere) — e il PNG è
  quello che finisce in un README. Incorporare costa qualche KB per SVG.
- **48×48, tavolozza.** Le fonti sono PNG da 512×512 (decine di KB); ridotta
  a 48×48 e quantizzata, un'icona pesa circa 2KB — venti KB in più per un
  diagramma di dieci nodi, e va bene.
