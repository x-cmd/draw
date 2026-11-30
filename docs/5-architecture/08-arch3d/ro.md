---
x-title: Arhitectură 3D — axa înălțimii este „unde ajunge fluxul”
x-desc: 'Arhitectură 3D x-cmd/draw (`/draw/arch3d`): aceeași gramatică `n=`/`e=`/`b=` ca la arch2, desenată ca o scenă 3D pe care o puteți roti. Axa înălțimii este adâncimea fluxului — sursele sus, scurgerile jos, straturile calculate din muchii. Parametri: `view=flat` pentru varianta plată, `bstyle=`/`planes=`/`aux=` pentru ghidaje.'
x-sidebar: arhitectură 3D
x-keywords: 'diagramă de arhitectură 3D, diagramă izometrică, draw, svg, arch3d, arhitectură'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'arhitectură 3D draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 08-arch3d'
---

# Arhitectură 3D — axa înălțimii este „unde ajunge fluxul”

`/draw/arch3d` este fratele tridimensional al lui `/draw/arch2`: aceleași noduri `n=`, muchii `e=` și grupuri `b=`, dar imaginea este o **scenă 3D izometrică** — fiecare nod este o placă pătrată, pictograma pe placă, eticheta dedesubt.

Marea diferență față de varianta plată este **axa înălțimii**. Nu este decor: arată unde ajunge fluxul. Motorul ia fiecare componentă conexă, rupe ciclurile și parcurge cel mai lung drum: sursele (doar muchii de ieșire) plutesc sus (SOURCE), scurgerile (doar muchii de intrare) stau jos (SINK), iar restul rămâne la mijloc (MID). Stivuită, diagrama se citește ca „de unde intră cererea și unde aterizează”.

SVG-ul static este o singură vedere izometrică din camera implicită; pe [pagina explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) puteți roti aceeași scenă cu mausul.

## Parametri

| parametru | înțeles |
| --- | --- |
| `n=` | nod: `id;type;label[;sub][;pos][;icon]` (tip: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), repetabil |
| `e=` | muchie: `from;to[;label][;main\|dash]`, repetabilă |
| `b=` | grup: `label;id id …`, repetabil |
| `view=flat` | săriți scena 3D și desenați varianta plată (un plan pe strat, unul lângă altul) |
| `bstyle=` | ghidaje de grup: `plain` (implicit, doar insigna) / `tint` / `dash` |
| `planes=1` | desenați planul fiecărui strat (implicit oprit) |
| `aux=1` | grila podelei și cadrele de sârmă ale grupurilor (implicit oprite) |

**Câmpul de poziție al nodului este ignorat în varianta 3D** — straturile se deduc din muchii, nu din așezarea de mână; `r0c1` nu face nimic. Al șaselea câmp `icon` funcționează: scrieți `provider:name` (de exemplu `aws:cloudfront`) și pictograma potrivită a furnizorului se desenează pe placă (setul de pictograme vine cu serviciul).

## Exemple

### Trei straturi pe AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · trei straturi pe AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Punctele de intrare (`igw`, `cf`) urcă pe stratul de sus, iar depozitele de date (`rds`, `redis`) coboară — fără legendă, direcția cererii se vede dintr-o privire.

### API fără server

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API fără server](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Conductă de date

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · conductă de date](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Limite

- **Pozițiile sunt ignorate.** Straturile se calculează pentru fiecare componentă conexă (cicluri rupte, cel mai lung drum parcurs); ca să mutați un nod pe alt strat, schimbați muchiile, nu o coordonată.
- **Imaginea statică este o singură vedere fixă.** SVG-ul este mereu camera izometrică implicită; ca să rotiți, folosiți pagina explore (reproiectează aceeași scenă cu o cameră mobilă).
- **Ghidajele sunt oprite implicit.** `bstyle=`, `planes=` și `aux=` desenează cadre de grup, plane de strat și grila podelei — porniți-le doar când imaginea trebuie să explice chiar așezarea.
- **Fiecare componentă conexă se stratifică singură.** Când graful are bucăți nelegate, fiecare primește propria stivă sursă/mijloc/scurgere — bucățile nu sunt aliniate pe înălțime.

## Cum diferă de celelalte tipuri

- **`/draw/arch2`, `/draw/archmap`** — aceeași gramatică `n=`/`e=`/`b=` în 2D: casete, insigne, traseu ortogonal. Luați varianta plată pentru tipar și pentru corpul documentului; pe cea 3D, când vreți să arătați „unde ajunge fluxul”. `view=flat` desenează același graf ca un plan plat pe strat, unul lângă altul — potrivit pentru o comparație directă.
- **`/draw/seq`** — o diagramă de secvență spune „cine acționează când”; arhitectura 3D spune „cine este în amonte și cine în aval” — una este o axă de timp, cealaltă o axă a adâncimii fluxului.

Mai mult în galerie: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
