---
x-title: 'Architecture 3D — l''axe de hauteur, c''est « où le flux aboutit »'
x-desc: 'Architecture 3D d''x-cmd/draw (`/draw/arch3d`) : la même grammaire `n=`/`e=`/`b=` qu''arch2, dessinée comme une scène 3D que l''on peut tourner. L''axe de hauteur est la profondeur du flux — les sources en haut, les puits en bas, les étages calculés à partir des arêtes. Paramètres : `view=flat` pour la version à plat, `bstyle=`/`planes=`/`aux=` pour les guides.'
x-sidebar: architecture 3D
x-keywords: 'diagramme d''architecture 3D, diagramme isométrique, draw, svg, arch3d, architecture'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'architecture 3D de draw'
      inLanguage: 'fr'
      about: 'x-cmd/draw 08-arch3d'
---

# Architecture 3D — l'axe de hauteur, c'est « où le flux aboutit »

`/draw/arch3d` est le jumeau 3D de `/draw/arch2` : les mêmes nœuds `n=`, arêtes `e=` et groupes `b=`, mais l'image est une **scène 3D isométrique** — chaque nœud est une dalle carrée, son icône sur la dalle, son libellé en dessous.

La grande différence avec la version à plat est l'**axe de hauteur**. Ce n'est pas un décor : il montre où le flux aboutit. Le moteur prend chaque composante connexe, casse les cycles et parcourt le plus long chemin : les sources (arêtes sortantes seulement) flottent en haut (SOURCE), les puits (arêtes entrantes seulement) se posent en bas (SINK), et tout le reste reste au milieu (MID). Empilé, le diagramme se lit « d'où une requête entre et où elle atterrit ».

Le SVG statique est une vue isométrique de la caméra par défaut ; sur la [page explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) vous pouvez tourner la même scène à la souris.

## Paramètres

| paramètre | sens |
| --- | --- |
| `n=` | nœud : `id;type;label[;sub][;pos][;icon]` (type : `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), répétable |
| `e=` | arête : `from;to[;label][;main\|dash]`, répétable |
| `b=` | groupe : `label;id id …`, répétable |
| `view=flat` | passer la scène 3D et dessiner la version à plat (un plan par étage, côte à côte) |
| `bstyle=` | guides de groupe : `plain` (défaut, badge seul) / `tint` / `dash` |
| `planes=1` | dessiner le plan de chaque étage (éteint par défaut) |
| `aux=1` | grille du sol et filaires de groupe (éteints par défaut) |

**Le champ de position d'un nœud est ignoré** dans la version 3D — les étages viennent des arêtes, pas d'un placement à la main ; `r0c1` ne fait rien. Le sixième champ `icon` fonctionne : écrivez `provider:name` (par exemple `aws:cloudfront`) et l'icône du fournisseur correspondant se dessine sur la dalle (le jeu d'icônes est livré avec le service).

## Exemples

### Trois étages sur AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · trois étages sur AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Les points d'entrée (`igw`, `cf`) sont hissés à l'étage du haut et les stockages (`rds`, `redis`) descendent en bas — sans légende, le sens de la requête se voit d'un coup d'œil.

### API sans serveur

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API sans serveur](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Pipeline de données

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · pipeline de données](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Limites

- **Les positions sont ignorées.** Les étages se calculent par composante connexe (cycles cassés, plus long chemin parcouru) ; pour déplacer un nœud vers un autre étage, changez les arêtes, pas une coordonnée.
- **L'image statique est une vue fixe.** Le SVG est toujours la caméra isométrique par défaut ; pour tourner, utilisez la page explore (elle reprojette la même scène avec une caméra mobile).
- **Les guides sont tous éteints par défaut.** `bstyle=`, `planes=` et `aux=` dessinent les cadres de groupe, les plans d'étage et la grille du sol — ne les allumez que lorsque l'image doit expliquer la disposition elle-même.
- **Chaque composante connexe s'étage seule.** Quand le graphe a des morceaux séparés, chaque morceau reçoit sa propre pile source/milieu/puits — les morceaux ne sont pas alignés en hauteur.

## En quoi cela diffère des autres types

- **`/draw/arch2`, `/draw/archmap`** — la même grammaire `n=`/`e=`/`b=` en 2D : boîtes, badges, routage orthogonal. Prenez la version à plat pour l'impression et le corps d'un document ; la version 3D pour présenter « où le flux aboutit ». `view=flat` dessine le même graphe comme un plan par étage, côte à côte — commode pour comparer.
- **`/draw/seq`** — un diagramme de séquence dit « qui agit quand » ; l'architecture 3D dit « qui est en amont, qui est en aval » — l'un est un axe de temps, l'autre un axe de profondeur du flux.

D'autres dans la galerie : [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
