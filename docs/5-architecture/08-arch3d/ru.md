---
x-title: 'Трёхмерная архитектура — ось высоты показывает, «куда приходит поток»'
x-desc: 'Трёхмерная архитектура x-cmd/draw (`/draw/arch3d`): та же грамматика `n=`/`e=`/`b=`, что у arch2, нарисованная как поворачиваемая 3D-сцена. Ось высоты — это глубина потока: источники сверху, стоки снизу, слои считаются по рёбрам. Параметры: `view=flat` для плоской версии, `bstyle=`/`planes=`/`aux=` для направляющих.'
x-sidebar: трёхмерная архитектура
x-keywords: 'диаграмма трёхмерной архитектуры, изометрическая диаграмма, draw, svg, arch3d, архитектура'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'трёхмерная архитектура draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 08-arch3d'
---

# Трёхмерная архитектура — ось высоты показывает, «куда приходит поток»

`/draw/arch3d` — трёхмерный собрат `/draw/arch2`: те же узлы `n=`, рёбра `e=` и группы `b=`, но картинка — **изометрическая 3D-сцена**: каждый узел это квадратная плитка, значок на плитке, подпись под ней.

Главное отличие от плоской версии — **ось высоты**. Это не украшение: она показывает, куда приходит поток. Движок берёт каждую компоненту связности, разрывает циклы и идёт по самому длинному пути: источники (только исходящие рёбра) всплывают наверх (SOURCE), стоки (только входящие рёбра) садятся вниз (SINK), а всё остальное остаётся посередине (MID). Стопка читается как «откуда запрос входит и куда он падает».

Статический SVG — один изометрический вид с камеры по умолчанию; на [странице explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) ту же сцену можно повернуть мышью.

## Параметры

| параметр | смысл |
| --- | --- |
| `n=` | узел: `id;type;label[;sub][;pos][;icon]` (тип: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), повторяемый |
| `e=` | ребро: `from;to[;label][;main\|dash]`, повторяемое |
| `b=` | группа: `label;id id …`, повторяемая |
| `view=flat` | пропустить 3D-сцену и нарисовать плоскую версию (одна плоскость на слой, рядом) |
| `bstyle=` | направляющие группы: `plain` (по умолчанию, только значок) / `tint` / `dash` |
| `planes=1` | нарисовать плоскость каждого слоя (по умолчанию выключено) |
| `aux=1` | сетка пола и каркасы групп (по умолчанию выключено) |

**Поле позиции узла в 3D-версии игнорируется** — слои выводятся из рёбер, а не из ручной расстановки; `r0c1` ничего не сделает. Шестое поле `icon` работает: напишите `provider:name` (например `aws:cloudfront`), и на плитку ляжет подходящий значок поставщика (набор значков поставляется со службой).

## Примеры

### Три слоя на AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · три слоя на AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Точки входа (`igw`, `cf`) поднимаются на верхний слой, а хранилища данных (`rds`, `redis`) опускаются вниз — без подписи направление запроса видно сразу.

### Бессерверное API

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · бессерверное API](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Конвейер данных

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · конвейер данных](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Пределы

- **Позиции игнорируются.** Слои считаются для каждой компоненты связности (циклы разорваны, пройден самый длинный путь); чтобы перенести узел на другой слой, меняйте рёбра, а не координату.
- **Статическая картинка — один фиксированный вид.** SVG всегда снят камерой изометрии по умолчанию; чтобы повернуть, откройте страницу explore (она заново проецирует ту же сцену подвижной камерой).
- **Направляющие по умолчанию выключены.** `bstyle=`, `planes=` и `aux=` рисуют рамки групп, плоскости слоёв и сетку пола — включайте их, только когда картинка должна объяснять саму раскладку.
- **Каждая компонента связности складывается отдельно.** Если в графе есть несвязные куски, у каждого своя стопка источник/середина/сток — по высоте куски не выровнены.

## Чем отличается от других видов

- **`/draw/arch2`, `/draw/archmap`** — та же грамматика `n=`/`e=`/`b=` в 2D: рамки, значки, ортогональная проводка. Плоскую версию берите для печати и для тела документа; трёхмерную — когда нужно показать, «куда приходит поток». `view=flat` рисует тот же граф как одну плоскую плоскость на слой, рядом — удобно для прямого сравнения.
- **`/draw/seq`** — диаграмма последовательности о том, «кто когда действует»; трёхмерная архитектура о том, «кто выше по потоку, а кто ниже» — одна ось времени, другая ось глубины потока.

Ещё в галерее: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
