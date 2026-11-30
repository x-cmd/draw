---
x-title: Architektura 3D — oś wysokości to „dokąd dopływa strumień”
x-desc: 'Architektura 3D x-cmd/draw (`/draw/arch3d`): ta sama gramatyka `n=`/`e=`/`b=` co arch2, narysowana jako obracalna scena 3D. Oś wysokości to głębokość przepływu — źródła u góry, ujścia na dole, warstwy liczone z krawędzi. Parametry: `view=flat` dla wersji płaskiej, `bstyle=`/`planes=`/`aux=` dla prowadnic.'
x-sidebar: architektura 3D
x-keywords: 'diagram architektury 3D, diagram izometryczny, draw, svg, arch3d, architektura'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'architektura 3D draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 08-arch3d'
---

# Architektura 3D — oś wysokości to „dokąd dopływa strumień”

`/draw/arch3d` to trójwymiarowy odpowiednik `/draw/arch2`: te same węzły `n=`, krawędzie `e=` i grupy `b=`, ale obraz jest **izometryczną sceną 3D** — każdy węzeł to kwadratowa płytka, ikona na płytce, etykieta pod spodem.

Wielka różnica wobec wersji płaskiej to **oś wysokości**. To nie ozdoba: pokazuje, dokąd dopływa strumień. Silnik bierze każdą spójną składową, rozcina cykle i idzie najdłuższą ścieżką: źródła (tylko krawędzie wychodzące) unoszą się u góry (SOURCE), ujścia (tylko krawędzie wchodzące) siedzą na dole (SINK), a reszta zostaje w środku (MID). Ułożony diagram czyta się jako „skąd wchodzi żądanie i gdzie ląduje”.

Statyczny SVG to jeden izometryczny widok z domyślnej kamery; na [stronie explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) możecie obracać tę samą scenę myszą.

## Parametry

| parametr | znaczenie |
| --- | --- |
| `n=` | węzeł: `id;type;label[;sub][;pos][;icon]` (typ: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), powtarzalny |
| `e=` | krawędź: `from;to[;label][;main\|dash]`, powtarzalna |
| `b=` | grupa: `label;id id …`, powtarzalna |
| `view=flat` | pominąć scenę 3D i narysować wersję płaską (jedna płaszczyzna na warstwę, obok siebie) |
| `bstyle=` | prowadnice grupy: `plain` (domyślnie, tylko odznaka) / `tint` / `dash` |
| `planes=1` | narysować płaszczyznę każdej warstwy (domyślnie wyłączone) |
| `aux=1` | siatka podłogi i szkielety grup (domyślnie wyłączone) |

**Pole pozycji węzła jest w wersji 3D ignorowane** — warstwy wynikają z krawędzi, nie z ręcznego układania; `r0c1` nic nie zrobi. Szóste pole `icon` działa: napiszcie `provider:name` (np. `aws:cloudfront`), a pasująca ikona dostawcy pojawi się na płytce (zestaw ikon jedzie z usługą).

## Przykłady

### Trzy warstwy na AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · trzy warstwy na AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Punkty wejścia (`igw`, `cf`) wznoszą się na najwyższą warstwę, a magazyny danych (`rds`, `redis`) opadają na dół — bez podpisu kierunek żądania widać od razu.

### API bezserwerowe

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API bezserwerowe](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Potok danych

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · potok danych](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Granice

- **Pozycje są ignorowane.** Warstwy liczy się dla każdej spójnej składowej (cykle rozcięte, najdłuższa ścieżka przejrzana); żeby przenieść węzeł na inną warstwę, zmieńcie krawędzie, nie współrzędną.
- **Statyczny obraz to jeden stały widok.** SVG to zawsze domyślna kamera izometryczna; żeby obracać, użyjcie strony explore (rzutuje tę samą scenę ruchomą kamerą).
- **Prowadnice są domyślnie wyłączone.** `bstyle=`, `planes=` i `aux=` rysują ramy grup, płaszczyzny warstw i siatkę podłogi — włączajcie je tylko wtedy, gdy obraz ma tłumaczyć sam układ.
- **Każda spójna składowa warstwuje się osobno.** Gdy graf ma rozłączne kawałki, każdy dostaje własny stos źródło/środek/ujście — kawałki nie są wyrównane w wysokości.

## Czym różni się od innych rodzajów

- **`/draw/arch2`, `/draw/archmap`** — ta sama gramatyka `n=`/`e=`/`b=` w 2D: ramki, odznaki, ortogonalne prowadzenie. Wersję płaską bierzcie do druku i do treści dokumentu; 3D, gdy chcecie pokazać, „dokąd dopływa strumień”. `view=flat` rysuje ten sam graf jako jedną płaską płaszczyznę na warstwę, obok siebie — wygodne do bezpośredniego porównania.
- **`/draw/seq`** — diagram sekwencji mówi, „kto kiedy działa”; architektura 3D mówi, „kto jest w górę strumienia, a kto w dół” — jedno to oś czasu, drugie oś głębokości przepływu.

Więcej w galerii: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
