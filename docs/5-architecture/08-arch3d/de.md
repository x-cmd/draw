---
x-title: 3D-Architektur — die Höhenachse ist „wo der Fluss ankommt“
x-desc: '3D-Architektur von x-cmd/draw (`/draw/arch3d`): dieselbe Grammatik `n=`/`e=`/`b=` wie arch2, gezeichnet als drehbare 3D-Szene. Die Höhenachse ist die Flusstiefe — Quellen oben, Senken unten, die Schichten rechnet die Engine aus den Kanten. Parameter: `view=flat` für die flache Fassung, `bstyle=`/`planes=`/`aux=` für die Hilfslinien.'
x-sidebar: 3D-Architektur
x-keywords: '3D-Architekturdiagramm, isometrisches Diagramm, draw, svg, arch3d, Architektur'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-3D-Architektur'
      inLanguage: 'de'
      about: 'x-cmd/draw 08-arch3d'
---

# 3D-Architektur — die Höhenachse ist „wo der Fluss ankommt“

`/draw/arch3d` ist das 3D-Gegenstück zu `/draw/arch2`: dieselben Knoten `n=`, Kanten `e=` und Gruppen `b=`, aber das Bild ist eine **isometrische 3D-Szene** — jeder Knoten ist eine quadratische Platte, das Icon auf der Platte, die Beschriftung darunter.

Der große Unterschied zur flachen Fassung ist die **Höhenachse**. Sie ist keine Dekoration: sie zeigt, wo der Fluss ankommt. Die Engine nimmt jede Zusammenhangskomponente, bricht Zyklen und geht den längsten Pfad: Quellen (nur ausgehende Kanten) schweben oben (SOURCE), Senken (nur eingehende Kanten) sitzen unten (SINK), alles andere bleibt in der Mitte (MID). Übereinandergelegt liest sich das Diagramm als „wo eine Anfrage hereinkommt und wo sie landet“.

Das statische SVG ist eine isometrische Ansicht der Standardkamera; auf der [Explore-Seite](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) kannst du dieselbe Szene mit der Maus drehen.

## Parameter

| Parameter | Bedeutung |
| --- | --- |
| `n=` | Knoten: `id;type;label[;sub][;pos][;icon]` (Typ: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), wiederholbar |
| `e=` | Kante: `from;to[;label][;main\|dash]`, wiederholbar |
| `b=` | Gruppe: `label;id id …`, wiederholbar |
| `view=flat` | die 3D-Szene auslassen und die flache Fassung zeichnen (eine Ebene je Schicht, nebeneinander) |
| `bstyle=` | Gruppenhilfslinien: `plain` (Vorgabe, nur das Badge) / `tint` / `dash` |
| `planes=1` | die Ebene jeder Schicht zeichnen (standardmäßig aus) |
| `aux=1` | Bodengitter und Gruppendrahtgitter (standardmäßig aus) |

**Das Positionsfeld eines Knotens wird in der 3D-Fassung ignoriert** — die Schichten kommen aus den Kanten, nicht aus der Hand; `r0c1` bewirkt nichts. Das sechste Feld `icon` wirkt: schreibe `provider:name` (z. B. `aws:cloudfront`), und das passende Hersteller-Icon liegt auf der Platte (der Iconsatz kommt mit dem Dienst).

## Beispiele

### Drei Schichten auf AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · drei Schichten auf AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Die Einstiegspunkte (`igw`, `cf`) werden in die oberste Schicht gehoben, die Datenspeicher (`rds`, `redis`) sinken nach unten — ohne Beschriftung ist die Richtung der Anfrage auf einen Blick sichtbar.

### Serverlose API

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · serverlose API](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Datenpipeline

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · Datenpipeline](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Grenzen

- **Positionen werden ignoriert.** Die Schichten werden je Zusammenhangskomponente berechnet (Zyklen gebrochen, längster Pfad gegangen); um einen Knoten in eine andere Schicht zu schieben, änderst du die Kanten, nicht eine Koordinate.
- **Das statische Bild ist eine feste Ansicht.** Das SVG ist immer die isometrische Standardkamera; zum Drehen nimmst du die Explore-Seite (sie projiziert dieselbe Szene mit einer beweglichen Kamera neu).
- **Hilfslinien sind standardmäßig aus.** `bstyle=`, `planes=` und `aux=` zeichnen Gruppenrahmen, Schichtebenen und das Bodengitter — schalte sie nur ein, wenn das Bild das Layout selbst erklären soll.
- **Jede Zusammenhangskomponente schichtet sich allein.** Hat der Graph getrennte Stücke, bekommt jedes seinen eigenen Stapel Quelle/Mitte/Senke — die Stücke sind in der Höhe nicht ausgerichtet.

## Worin es sich von den anderen Arten unterscheidet

- **`/draw/arch2`, `/draw/archmap`** — dieselbe Grammatik `n=`/`e=`/`b=` in 2D: Kästen, Badges, orthogonale Führung. Die flache Fassung nimmst du für Druck und Dokumenttext; die 3D-Fassung, um zu zeigen, „wo der Fluss ankommt“. `view=flat` zeichnet denselben Graphen als eine flache Ebene je Schicht, nebeneinander — praktisch für den direkten Vergleich.
- **`/draw/seq`** — ein Sequenzdiagramm sagt, „wer wann handelt“; die 3D-Architektur sagt, „wer stromaufwärts und wer stromabwärts liegt“ — eines ist eine Zeitachse, das andere eine Achse der Flusstiefe.

Mehr in der Galerie: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
