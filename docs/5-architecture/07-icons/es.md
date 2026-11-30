---
x-title: "Iconos — un diagrama de arquitectura en la nube pide iconos"
x-desc: "Biblioteca de iconos de x-cmd/draw: los iconos de código abierto de mingrammer/diagrams (Apache-2.0), incrustados como data URI; los nodos de arquitectura pueden llevar un icono (`n=…;aws:ec2`)."
x-sidebar: "iconos"
x-keywords: "iconos, icons, diagrams, aws, azure, gcp, arquitectura, draw"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw iconos"
      inLanguage: "es"
      about: "x-cmd/draw 07-icons"
---

# Iconos — un diagrama de arquitectura en la nube pide iconos

Un diagrama de arquitectura en la nube trata de AWS / Azure / GCP. **Sin
iconos el lector no distingue qué son las cajas** — «una caja con el rótulo
API» y «una caja con el glifo naranja de Lambda» no son lo mismo.

Los iconos vienen de la biblioteca de código abierto en
[mingrammer/diagrams](https://github.com/mingrammer/diagrams) (Apache-2.0). Se
tomaron los habituales: 62, escalados a 48×48, cuantizados a una paleta e
**incrustados como data URI** — así el SVG y el PNG los llevan ambos, sin
petición externa y sin red.

## Cómo se usan

La sintaxis del nodo gana un campo opcional:
`n=id;type;label[;subtitle][;position][;icon]`

```text
n=api;be;API service;ECS Fargate;r2c0;aws:ecs
n=db;db;RDS;PostgreSQL;r3c0;aws:rds
```

El icono cae donde está la marca de tipo (ese cuadradito de la esquina
superior izquierda) — con icono no hay letra de tipo.

> El campo del icono puede ir antes o después del subtítulo y la posición: lo
> que parece `aws:ec2` es el icono, lo que parece `r0c1` es la posición, y lo
> demás es el subtítulo.

## Qué hay

**AWS (43)** — `ec2` | `lambda` | `ecs` | `eks` | `fargate` | `batch` | `s3` | `ebs` | `efs` | `rds` | `aurora` | `dynamodb` | `redis` | `redshift` | `apigw` | `cloudfront` | `alb` | `nlb` | `route53` | `vpc` | `nat` | `igw` | `cloudwatch` | `cloudformation` | `cloudtrail` | `eventbridge` | `sns` | `sqs` | `stepfn` | `glue` | `athena` | `kinesis` | `quicksight` | `es` | `secrets` | `kms` | `acm` | `cognito` | `codebuild` | `codepipeline` | `codedeploy` | `ecr` | `opensearch`

**Azure (8)** — `app` | `aci` | `container` | `cosmos` | `sql` | `redis` | `blob` | `ad`

**GCP (11)** — `gce` | `func` | `gke` | `run` | `sql` | `firestore` | `spanner` | `bigtable` | `redis` | `gcs` | `disk`

¿Hacen falta más? La biblioteca es de código abierto, y
[`scripts/vendor-icons.mjs`](https://github.com/x-cmd/draw/blob/main/scripts/vendor-icons.mjs)
admite una línea más por icono — descarga, escala a 48×48, cuantiza y vuelve a
generar `src/render/icons.ts`.

## Ejemplo

Una aplicación web de tres capas en AWS:

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;静态资源;r0c1;aws:s3&n=igw;cloud;Internet Gateway;公网入口;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API 服务;ECS Fargate;r2c0;aws:ecs&n=lam;be;Lambda;异步任务;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;会话缓存;r3c1;aws:redis&e=igw;alb;公网&e=cf;alb;转发&e=cf;s3;静态&e=alb;api&e=api;rds;查询&e=api;redis;缓存&e=api;lam;异步&b=Public subnet;cf s3 igw alb&b=Private subnet;api lam rds redis&title=Three-tier web app on AWS&w=760
```

Más en la muestra: [Arquitectura en la nube — cinco diseños reales](https://www.x-cmd.com/draw/docs/cloud-architecture).

## La versión de iconos grandes: `/draw/cloud`

Para los diagramas de arquitectura en la nube al estilo de cartel que hizo
famosos [diagrams](https://github.com/mingrammer/diagrams) — donde el nodo es
el icono, no una caja — se usa el otro punto de entrada:

```text
https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760
```

![Arquitectura en la nube, iconos grandes](https://x-cmd.com/draw/cloud?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=alb;cloud;ALB;HTTPS 443;r1c0;aws:alb&n=api;be;API;ECS Fargate;r2c0;aws:ecs&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&e=cf;alb;Forward&e=alb;api&e=api;rds;Query&b=Public subnet;cf alb&b=Private subnet;api rds&title=Three-tier on AWS&w=760)

Dos diferencias respecto de `/draw/arch2`: el nodo es un icono de 64px con
el nombre debajo, y las aristas se enganchan al icono (así nunca cruzan un
nombre). La sintaxis de `n=` `e=` `b=` es idéntica.

## Contrapartidas

- **62 iconos, no dos mil.** La biblioteca tiene miles de iconos de
  servicio; llevarlos todos hincharía el repositorio. Primero van los
  habituales, y añadir más es una línea de ese programa.
- **Incrustados, no enlazados.** Un enlace dejaría el SVG pequeño, pero la
  salida PNG perdería los iconos (resvg no los pide) — y el PNG es el que acaba
  en un README. Incrustar cuesta unos KB por SVG.
- **48×48, paleta.** Las fuentes son PNG de 512×512 (decenas de KB);
  escalados a 48×48 y cuantizados, un icono pesa unos 2KB — veinte KB más en un
  diagrama de diez nodos, lo cual está bien.
