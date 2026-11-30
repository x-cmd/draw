---
x-title: 'Тривимірна архітектура — вісь висоти показує, «куди доходить потік»'
x-desc: 'Тривимірна архітектура x-cmd/draw (`/draw/arch3d`): та сама граматика `n=`/`e=`/`b=`, що й в arch2, намальована як обертова 3D-сцена. Вісь висоти — це глибина потоку: джерела зверху, стоки знизу, шари рахуються з ребер. Параметри: `view=flat` для плоскої версії, `bstyle=`/`planes=`/`aux=` для напрямних.'
x-sidebar: тривимірна архітектура
x-keywords: 'діаграма тривимірної архітектури, ізометрична діаграма, draw, svg, arch3d, архітектура'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'тривимірна архітектура draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 08-arch3d'
---

# Тривимірна архітектура — вісь висоти показує, «куди доходить потік»

`/draw/arch3d` — тривимірний брат `/draw/arch2`: ті самі вузли `n=`, ребра `e=` і групи `b=`, але малюнок — **ізометрична 3D-сцена**: кожен вузол це квадратна плитка, піктограма на плитці, підпис під нею.

Велика відмінність від плоскої версії — **вісь висоти**. Це не прикраса: вона показує, куди доходить потік. Рушій бере кожну компоненту зв’язності, розриває цикли й іде найдовшим шляхом: джерела (лише вихідні ребра) спливають угору (SOURCE), стоки (лише вхідні ребра) сідають униз (SINK), а решта лишається посередині (MID). Стос читається як «звідки запит входить і куди він падає».

Статичний SVG — один ізометричний вид із камери за замовчуванням; на [сторінці explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) ту саму сцену можна обертати мишею.

## Параметри

| параметр | значення |
| --- | --- |
| `n=` | вузол: `id;type;label[;sub][;pos][;icon]` (тип: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), повторюваний |
| `e=` | ребро: `from;to[;label][;main\|dash]`, повторюване |
| `b=` | група: `label;id id …`, повторювана |
| `view=flat` | пропустити 3D-сцену й намалювати пласку версію (одна площина на шар, поруч) |
| `bstyle=` | напрямні групи: `plain` (типово, лише значок) / `tint` / `dash` |
| `planes=1` | намалювати площину кожного шару (типово вимкнено) |
| `aux=1` | сітка підлоги й каркаси груп (типово вимкнено) |

**Поле позиції вузла в 3D-версії ігнорується** — шари виводяться з ребер, а не з ручного розміщення; `r0c1` нічого не зробить. Шосте поле `icon` працює: напишіть `provider:name` (наприклад `aws:cloudfront`), і на плитку ляже відповідна піктограма постачальника (набір піктограм постачається разом зі службою).

## Приклади

### Три шари на AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · три шари на AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Точки входу (`igw`, `cf`) піднімаються на верхній шар, а сховища даних (`rds`, `redis`) опускаються вниз — без підпису напрям запиту видно одразу.

### Безсерверне API

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · безсерверне API](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Конвеєр даних

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · конвеєр даних](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Межі

- **Позиції ігноруються.** Шари рахуються для кожної компоненти зв’язності (цикли розірвано, найдовший шлях пройдено); щоб перенести вузол на інший шар, змініть ребра, а не координату.
- **Статичне зображення — один фіксований вид.** SVG завжди знято типовою ізометричною камерою; щоб обертати, відкрийте сторінку explore (вона наново проєктує ту саму сцену рухомою камерою).
- **Напрямні типово вимкнені.** `bstyle=`, `planes=` і `aux=` малюють рамки груп, площини шарів і сітку підлоги — вмикайте їх лише тоді, коли малюнок має пояснювати саме розкладку.
- **Кожна компонента зв’язності шарується окремо.** Якщо граф має незв’язні шматки, кожен отримує власний стос джерело/середина/стік — за висотою шматки не вирівняні.

## Чим відрізняється від інших видів

- **`/draw/arch2`, `/draw/archmap`** — та сама граматика `n=`/`e=`/`b=` у 2D: рамки, значки, ортогональне проведення. Плоску версію беріть для друку й для тіла документа; тривимірну — коли треба показати, «куди доходить потік». `view=flat` малює той самий граф як одну плоску площину на шар, поруч — зручно для прямого порівняння.
- **`/draw/seq`** — діаграма послідовності про те, «хто коли діє»; тривимірна архітектура про те, «хто вище за потоком, а хто нижче» — одна вісь часу, інша вісь глибини потоку.

Ще в галереї: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
