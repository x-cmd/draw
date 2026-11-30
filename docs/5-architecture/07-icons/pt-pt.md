---
x-title: "Ícones — um diagrama de arquitetura na nuvem quer ícones"
x-desc: "Biblioteca de ícones do x-cmd/draw: os ícones abertos do mingrammer/diagrams (Apache-2.0), incorporados como data URI; os nós de arquitetura podem levar um ícone (`n=…;aws:ec2`)."
x-sidebar: "ícones"
x-keywords: "ícones, icons, diagrams, aws, azure, gcp, arquitetura, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw ícones"
      inLanguage: "pt-PT"
      about: "x-cmd/draw 07-icons"
---

# Ícones — um diagrama de arquitetura na nuvem quer ícones

Um diagrama de arquitetura na nuvem trata de AWS / Azure / GCP. **Sem
ícones não se distingue o que são as caixas** — «uma caixa com a etiqueta
API» e «uma caixa com o glifo laranja da Lambda» não são a mesma coisa.

Os ícones vêm da biblioteca aberta em
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0).
Tomaram-se os correntes: 62, reduzidos a 48×48, reduzidos a uma paleta de
cores e **incorporados como data URI** — assim o SVG e o PNG os trazem ambos,
sem pedido de fora e sem rede.

## Como se usam

A sintaxe do nó ganha um campo facultativo:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

O ícone fica onde está o distintivo de tipo (aquele quadradinho no canto
superior esquerdo) — com ícone não há letra de tipo.

> O campo do ícone pode ficar antes ou depois do subtítulo e da posição: o
> que parece `aws:ec2` é o ícone, o que parece `r0c1` é a posição, e o resto é
> o subtítulo.

## O que está lá

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

Fazem falta mais? A biblioteca é aberta, e
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
aceita mais uma linha por ícone — descarrega, reduz a 48×48, reduz à paleta e
volta a gerar `src/render/icons.ts`.

## Exemplo

Uma aplicação web de três camadas na AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Mais na montra: [Arquitetura na nuvem — cinco conceções reais](https://www.x-cmd.com/draw/docs/cloud-architecture).

## A versão de ícones grandes: `/draw/cloud`

Para os diagramas de arquitetura na nuvem em estilo de póster que o
[diagrams](https://github.com/mingrammer/diagrams) tornou célebres — o nó é o
ícone, não uma caixa — usa-se o outro ponto de acesso:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Arquitetura na nuvem, ícones grandes](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Duas diferenças em relação a `/draw/arch2`: o nó é um ícone de 64px com o
nome por baixo, e as arestas prendem-se ao ícone (assim nunca cruzam um
nome). A sintaxe de `n=` `e=` `b=` é a mesma.

## Compromissos

- **62 ícones, não dois mil.** A biblioteca tem milhares de ícones de
  serviço; levá-los todos faria inchar o repositório. Os correntes vêm
  primeiro, e acrescentar mais é uma linha desse programa.
- **Incorporados, não ligados.** Uma ligação manteria o SVG pequeno, mas a
  saída PNG perderia os ícones (o resvg não os vai buscar) — e o PNG é o que
  acaba num README. Incorporar custa alguns KB por SVG.
- **48×48, paleta.** As fontes são PNG de 512×512 (dezenas de KB); reduzido
  a 48×48 e à paleta, um ícone pesa cerca de 2KB — vinte KB a mais num diagrama
  de dez nós, o que é aceitável.
