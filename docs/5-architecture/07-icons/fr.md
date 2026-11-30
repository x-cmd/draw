---
x-title: "Icônes — un diagramme d'architecture dans le nuage en a besoin"
x-desc: "Bibliothèque d'icônes de x-cmd/draw : les icônes libres de mingrammer/diagrams (Apache-2.0), incorporées en data URI ; les nœuds d'architecture peuvent porter une icône (`n=…;aws:ec2`)."
x-sidebar: "icônes"
x-keywords: "icônes, icons, diagrams, aws, azure, gcp, architecture, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw icônes"
      inLanguage: "fr"
      about: "x-cmd/draw 07-icons"
---

# Icônes — un diagramme d'architecture dans le nuage en a besoin

Un diagramme d'architecture dans le nuage parle d'AWS / Azure / GCP.
**Sans icônes, le lecteur ne distingue pas ce que sont les boîtes** — « une
boîte étiquetée API » et « une boîte avec le glyphe orange de Lambda » ne sont
pas la même chose.

Les icônes viennent de la bibliothèque libre dans
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0). Les
courantes ont été prises : 62, ramenées à 48×48, quantifiées sur une palette
et **incorporées en data URI** — le SVG et le PNG les portent tous les deux,
sans récupération externe et sans réseau.

## Mode d'emploi

La syntaxe du nœud gagne un champ facultatif :
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

L'icône se place là où est la marque de type (ce petit carré en haut à
gauche) — avec une icône, il n'y a pas de lettre de type.

> Le champ d'icône peut se placer avant ou après le sous-titre et la
> position : ce qui ressemble à `aws:ec2` est l'icône, ce qui ressemble à
> `r0c1` est la position, et le reste est le sous-titre.

## Ce qu'il y a

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Il en faut davantage ? La bibliothèque est libre, et
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
prend une ligne de plus par icône — il télécharge, ramène à 48×48, quantifie
et régénère `src/render/icons.ts`.

## Exemple

Une application web à trois couches sur AWS :

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Dans la vitrine : [Architecture dans le nuage — cinq conceptions réelles](https://www.x-cmd.com/draw/docs/cloud-architecture).

## La version à grandes icônes : `/draw/cloud`

Pour les diagrammes d'architecture nuage façon affiche que
[diagrams](https://github.com/mingrammer/diagrams) a rendus célèbres — le nœud
est l'icône, pas une boîte — on prend l'autre point d'accès :

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Architecture dans le nuage, grandes icônes](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Deux différences avec `/draw/arch2` : le nœud est une icône de 64px avec le
nom en dessous, et les arêtes se rattachent à l'icône (elles ne traversent
donc jamais un nom). La syntaxe de `n=` `e=` `b=` est identique.

## Compromis

- **62 icônes, pas deux mille.** La bibliothèque en compte des milliers
  pour les services ; toutes les prendre gonflerait le dépôt. Les courantes
  viennent d'abord, et en ajouter est une ligne de ce programme.
- **Incorporées, pas liées.** Un lien garderait le SVG petit, mais la
  sortie PNG perdrait les icônes (resvg ne va pas les chercher) — et le PNG est
  celui qui finit dans un README. Incorporer coûte quelques KB par SVG.
- **48×48, palette.** Les sources sont des PNG de 512×512 (quelques dizaines
  de KB) ; ramenée à 48×48 et quantifiée, une icône pèse environ 2KB — vingt KB
  de plus pour un diagramme de dix nœuds, ce qui va.
